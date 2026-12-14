"""2b — private bid chat: filter, AI check (mocked), strikes, access, states, push, no email.
In-process against an isolated throwaway DB; AI, push and email are faked; no real sends."""
import asyncio
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import bid_chat as bc  # noqa: E402
from services import email as email_svc  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r97_bidchat_test"
CUST = {"id": "c1", "role": "customer", "name": "Cara Cust", "email": "c1@example.com", "status": "active"}
CUST2 = {"id": "c2", "role": "customer", "name": "Other Cust", "email": "c2@example.com", "status": "active"}
ADMIN = {"id": "a1", "role": "admin", "name": "Admin", "email": "a1@example.com"}
DRV = {"id": "d1", "role": "driver", "name": "Dan Driver", "email": "d1@example.com", "status": "active"}
DRV2 = {"id": "d2", "role": "driver", "name": "Other Driver", "email": "d2@example.com", "status": "active"}
JOB = {"id": "j1", "customer_id": "c1", "title": "Sofa", "pricing_type": "bidding", "status": "posted",
       "assigned_driver_id": None, "deleted_at": None, "created_at": "2026-12-01T10:00:00"}

PUSHES, EMAILS = [], []


async def _push(*a, **k):
    PUSHES.append((a, k))


def _email(*a, **k):
    EMAILS.append(a)

    async def _x():
        return {"status": "skipped"}
    return _x()


def run(fn, ai=None, monkeypatch=None):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r97_bidchat_test")
        await client.drop_database(TEST_DB)
        PUSHES.clear()
        EMAILS.clear()
        saved = (server.db, server.push_notification, bc.ai_check)
        server.db, server.push_notification = client[TEST_DB], _push

        async def _ai(text):
            return ai(text) if ai else {"block": False, "reason": ""}
        bc.ai_check = _ai
        try:
            await server.db.users.insert_many([dict(u) for u in (CUST, CUST2, ADMIN, DRV, DRV2)])
            await server.db.jobs.insert_one(dict(JOB))
            await server.db.bids.insert_one({"id": "b1", "job_id": "j1", "driver_id": "d1", "amount": 200,
                                             "message": "Can do Tuesday", "status": "pending",
                                             "created_at": "2026-12-01T11:00:00"})
            await fn(server.db)
        finally:
            server.db, server.push_notification, bc.ai_check = saved
            await client.drop_database(TEST_DB)
    if monkeypatch:
        for name in dir(email_svc):
            if name.startswith("send_") and callable(getattr(email_svc, name)):
                monkeypatch.setattr(email_svc, name, _email)
    asyncio.new_event_loop().run_until_complete(go())


async def start(user=CUST, driver_id="d1"):
    return await server.bid_chat_start("j1", server.BidChatStart(driver_id=driver_id if user["role"] == "customer" else None), user=user)


async def send(tid, text, user=CUST):
    return await server.bid_chat_send(tid, server.BidChatSend(text=text), user=user)


async def err(coro):
    with pytest.raises(HTTPException) as e:
        await coro
    return e.value


BLOCK = ["07700 900123", "0 7 7 0 0 9 0 0 1 2 3", "zero seven seven double oh nine double oh one two three",
         "john at gmail dot com", "add me on insta", "whatsapp me", "call me", "find me on facebook",
         "o7 nine double four 5 6 7 8 9 0 1", "seven-nine-eight-four-five-six-one-two-three-four",
         "john(at)hot mail[dot]com", "pay me direct", "cash outside the app", "my socials", "text me later",
         "search my company", "7.7.0.0/9-0-0 1 2 3 4", "my number is 07700 900123",
         "0 7 7 0 0 9 0 0 1 2 3 and it is 2 x 3 m", "077 009 001 23 - 50 kg"]
ALLOW = ["Facebook Marketplace", "£250", "pickup SE16 at 9am", "it's 2 x 3 m and 400 kg", "collection 15 Dec",
         "It's 10 ft, L3 area", "Collect 15/12/2026 at 10:30 for £1,250",
         "Will you snap a photo when loaded?", "Can you check my phone booking later",
         "Please send me my number of items again", "Dims 200 150 120 100 90 cm",
         "sofa 210 95 85 cm, 60 kg"]


def test_filter_blocks_and_allows():
    assert [t for t in BLOCK if not bc.filter_blocks(t)] == []
    assert [t for t in ALLOW if bc.filter_blocks(t)] == []


def test_thread_get_or_create_and_bid_entries():
    async def t(db):
        a = await start()
        b = await start(DRV)
        assert a["id"] == b["id"] and a["state"] == "open"
        await db.bids.update_one({"id": "b1"}, {"$set": {"status": "replaced", "replaced_at": "2026-12-01T12:00:00"}})
        await db.bids.insert_one({"id": "b2", "job_id": "j1", "driver_id": "d1", "amount": 180, "message": "New price",
                                  "status": "pending", "created_at": "2026-12-01T12:00:00"})
        await send(a["id"], "Can you bring straps?")
        out = await server.bid_chat_messages(a["id"], user=CUST)
        assert [i.get("label") or i["text"] for i in out["items"]] == ["Bid £200.00", "Bid £180.00", "Can you bring straps?"]
        assert out["state"] == "open" and out["warning"] == bc.WARNING_CUSTOMER
        assert (await server.bid_chat_messages(a["id"], user=DRV))["warning"] == bc.WARNING_DRIVER
        assert "'email'" not in str(out) and "'phone'" not in str(out) and "example.com" not in str(out)
    run(t)


def test_no_live_bid_cannot_start():
    async def t(db):
        e = await err(start(DRV2))
        assert e.status_code == 400
        e = await err(start(CUST, "d2"))
        assert e.status_code == 400
    run(t)


def test_ai_block_allow_timeout(monkeypatch):
    verdicts = {"Ring Smith Removals Ltd": {"block": True, "reason": "Company name"}, "See you Tuesday": {"block": False, "reason": ""}}

    async def t(db):
        tid = (await start())["id"]
        e = await err(send(tid, "Ring Smith Removals Ltd"))
        assert e.status_code == 400 and e.detail.endswith("Strike 1 of 3.")
        assert (await send(tid, "See you Tuesday"))["text"] == "See you Tuesday"
        r = await send(tid, "Timeout please")
        assert r["text"] == "Timeout please"
        flags = await server.admin_bid_chat_flags(user=ADMIN)
        by = {f["text"]: f for f in flags}
        assert by["Ring Smith Removals Ltd"]["source"] == "ai" and by["Ring Smith Removals Ltd"]["status"] == "blocked"
        assert by["Timeout please"]["status"] == "not_ai_checked"
        assert "See you Tuesday" not in by
        items = [i["text"] for i in (await server.bid_chat_messages(tid, user=DRV))["items"]]
        assert "Ring Smith Removals Ltd" not in items and "Timeout please" in items
    run(t, ai=lambda text: verdicts.get(text), monkeypatch=monkeypatch)


def test_ai_real_function_handles_timeout_and_bad_json(monkeypatch):
    async def slow(text):
        await asyncio.sleep(1)
        return '{"block": true}'

    async def bad(text):
        return "not json"
    monkeypatch.setattr(bc, "AI_TIMEOUT", 0.05)
    monkeypatch.setattr(bc, "_ask_ai", slow)
    assert asyncio.new_event_loop().run_until_complete(bc.ai_check("x")) is None
    monkeypatch.setattr(bc, "_ask_ai", bad)
    assert asyncio.new_event_loop().run_until_complete(bc.ai_check("x")) is None


def test_three_strikes_pause_unpause_booking_chat_unaffected(monkeypatch):
    async def t(db):
        tid = (await start())["id"]
        for i, txt in enumerate(["07700 900123", "whatsapp me", "call me"], start=1):
            e = await err(send(tid, txt))
            assert e.status_code == 400 and e.detail == bc.blocked_msg(i)
        assert await server.bid_chat_my_status(user=CUST) == {"strikes": 3, "paused": True}
        e = await err(send(tid, "Hello"))
        assert e.status_code == 403 and e.detail == bc.PAUSED_MSG
        assert (await server.bid_chat_messages(tid, user=CUST))["paused"] is True
        # booking chat still works for a paused user
        await db.bookings.insert_one({"id": "bk1", "job_id": "j9", "customer_id": "c1", "driver_id": "d1", "payment_status": "paid"})
        await server.send_message("bk1", server.MessageCreate(text="Booking hello"), user=CUST)
        assert await db.messages.count_documents({"booking_id": "bk1"}) == 1
        assert not any(p[0][3].get("target") == "bid_chat" for p in PUSHES if len(p[0]) > 3)
        await server.admin_bid_chat_unpause("c1", user=ADMIN)
        assert await server.bid_chat_my_status(user=CUST) == {"strikes": 0, "paused": False}
        assert (await send(tid, "Hello again"))["text"] == "Hello again"
    run(t, monkeypatch=monkeypatch)


def test_access_other_users_404():
    async def t(db):
        tid = (await start())["id"]
        for u in (DRV2, CUST2):
            assert (await err(server.bid_chat_messages(tid, user=u))).status_code == 404
            assert (await err(send(tid, "hi", u))).status_code == 404
        assert (await err(server.bid_chat_list("j1", user=CUST2))).status_code == 404
        assert await server.bid_chat_list("j1", user=DRV2) == []
        assert (await server.bid_chat_messages(tid, user=ADMIN))["state"] == "open"
        assert (await err(send(tid, "hi", ADMIN))).status_code == 403
    run(t)


def test_logged_out_401():
    from fastapi.testclient import TestClient
    c = TestClient(server.app)
    assert c.get("/api/bid-chats/x/messages").status_code == 401
    assert c.post("/api/bid-chats/x/messages", json={"text": "hi"}).status_code == 401
    assert c.get("/api/jobs/j1/bid-chats").status_code == 401


@pytest.mark.parametrize("case", ["withdrawn", "replaced", "removed", "other_driver", "paid", "deleted"])
def test_states_closed(case):
    async def t(db):
        tid = (await start())["id"]
        if case == "withdrawn":
            await db.bids.update_one({"id": "b1"}, {"$set": {"status": "withdrawn", "withdrawn_reason": "driver_withdrew"}})
        elif case == "replaced":
            await db.bids.update_one({"id": "b1"}, {"$set": {"status": "replaced", "replaced_at": "x"}})
        elif case == "removed":
            await db.bids.update_one({"id": "b1"}, {"$set": {"status": "removed_by_admin", "removed_at": "x"}})
        elif case == "other_driver":
            await db.jobs.update_one({"id": "j1"}, {"$set": {"status": "accepted", "assigned_driver_id": "d2"}})
        elif case == "paid":
            await db.jobs.update_one({"id": "j1"}, {"$set": {"status": "accepted", "assigned_driver_id": "d1"}})
            await db.bookings.insert_one({"id": "bk", "job_id": "j1", "driver_id": "d1", "customer_id": "c1", "payment_status": "paid"})
        else:
            await db.jobs.update_one({"id": "j1"}, {"$set": {"deleted_at": "x"}})
        out = await server.bid_chat_messages(tid, user=CUST)
        assert out["state"] == "closed" and out["warning"] == bc.CLOSED_MSG
        e = await err(send(tid, "hello"))
        assert e.status_code == 400 and e.detail == "This chat is closed."
    run(t)


def test_accepted_unpaid_still_open_and_filtered():
    async def t(db):
        tid = (await start())["id"]
        await db.jobs.update_one({"id": "j1"}, {"$set": {"status": "accepted", "assigned_driver_id": "d1"}})
        assert (await server.bid_chat_messages(tid, user=DRV))["state"] == "accepted"
        assert (await send(tid, "Thanks for accepting", DRV))["text"]
        assert (await err(send(tid, "07700 900123", DRV))).status_code == 400
    run(t)


def test_limits():
    async def t(db):
        tid = (await start())["id"]
        assert (await err(send(tid, "   "))).status_code == 400
        assert (await err(send(tid, "a" * 1001))).status_code == 400
        assert (await send(tid, "a" * 1000))["text"]
    run(t)


def test_push_once_per_delivered_never_blocked_no_email(monkeypatch):
    async def t(db):
        tid = (await start())["id"]
        await send(tid, "Can you do Tuesday?")
        await err(send(tid, "whatsapp me"))
        await send(tid, "Yes, Tuesday works", DRV)
        assert len(PUSHES) == 2
        (uid, title, body, data), _ = PUSHES[0]
        assert uid == "d1" and title == "New message from Cara" and body == "About your Sofa job"
        assert data == {"job_id": "j1", "thread_id": tid, "target": "bid_chat"} and "booking_id" not in data
        assert "Tuesday" not in title + body
        assert PUSHES[1][0][0] == "c1"
        assert EMAILS == []
        lst = await server.bid_chat_list("j1", user=CUST)
        assert lst[0]["unread"] == 1
        await server.bid_chat_messages(tid, user=CUST)
        assert (await server.bid_chat_list("j1", user=CUST))[0]["unread"] == 0
    run(t, monkeypatch=monkeypatch)
