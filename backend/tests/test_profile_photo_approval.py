"""Approved drivers' new profile photos wait for admin review. Throwaway DB, real HTTP app, pushes mocked."""
import os

import httpx
import pytest
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from tests.notices_fixtures import make_env  # noqa: E402

OLD, NEW, NEWER = "data:image/jpeg;base64,OLD", "data:image/jpeg;base64,NEW", "data:image/jpeg;base64,NEWER"
TYPES = sorted(server.REQUIRED_DOC_TYPES)


@pytest.fixture
def env(monkeypatch):
    e, close = make_env(monkeypatch, "_profile_photo_test")
    yield e
    close()


def user(uid, role="driver", status="active", **kw):
    u = {"id": uid, "role": role, "name": f"{uid} Test", "email": f"{uid}@mailbox.co.uk", "status": status,
         "deleted_at": None, "profile_photo": OLD, "documents_verified": True, "total_jobs": 2}
    u.update(kw)
    return u


def docs(uid, status="approved"):
    return [{"id": f"{uid}-{t}", "user_id": uid, "doc_type": t, "base64": OLD if t == "profile_photo" else "data:x",
             "status": status, "active": True, "uploaded_at": "2026-12-01T10:00:00+00:00"} for t in TYPES]


def seed(e, users, documents=()):
    async def go():
        await e.db.users.insert_many([dict(u) for u in users])
        if documents:
            await e.db.documents.insert_many([dict(d) for d in documents])
    e.run(go())


def call(e, method, url, uid, role, **kw):
    async def go():
        h = {"Authorization": f"Bearer {server.create_token(uid, role)}"}
        async with httpx.AsyncClient(transport=httpx.ASGITransport(app=server.app), base_url="http://test") as c:
            r = await c.request(method, url, headers=h, **kw)
        await e.drain()
        return r
    return e.run(go())


def u(e, uid):
    return e.run(e.db.users.find_one({"id": uid}, {"_id": 0}))


def upload(e, uid, b64=NEW):
    return call(e, "POST", "/api/users/me/documents", uid, "driver", json={"doc_type": "profile_photo", "base64": b64})


def review(e, doc_id, action, reason=None):
    return call(e, "POST", f"/api/admin/documents/{doc_id}/review", "a1", "admin", json={"action": action, "reason": reason})


@pytest.fixture
def approved(env):
    seed(env, [user("d1"), user("a1", role="admin"), user("c1", role="customer")], docs("d1"))
    return env


def test_approved_driver_upload_is_held_for_review(approved):
    e = approved
    r = upload(e, "d1")
    assert r.status_code == 200 and r.json()["photo_change"] == "pending" and r.json()["status"] == "pending"
    d = u(e, "d1")
    assert d["profile_photo"] == OLD and d["documents_verified"] is True and d["profile_photo_pending"] is True
    me = call(e, "GET", "/api/auth/me", "d1", "driver").json()
    assert me["profile_photo"] == OLD and me["profile_photo_pending"] is True and me["verified_driver"] is True
    mine = call(e, "GET", "/api/users/me/documents", "d1", "driver").json()
    photos = [x for x in mine["documents"] if x["doc_type"] == "profile_photo"]
    assert len(photos) == 1 and photos[0]["status"] == "approved"
    assert mine["pending_profile_photo"]["id"] == r.json()["id"] and "base64" not in mine["pending_profile_photo"]
    admin_docs = call(e, "GET", "/api/admin/documents/d1", "a1", "admin").json()
    assert [x["status"] for x in admin_docs if x["doc_type"] == "profile_photo" and not x.get("photo_change")] == ["approved"]
    assert [x["label"] for x in admin_docs if x.get("photo_change") == "pending"] == ["New profile photo (waiting for review)"]
    detail = call(e, "GET", "/api/admin/drivers/d1", "a1", "admin").json()
    assert detail["pending_photo"]["id"] == r.json()["id"] and detail["user"]["profile_photo"] == OLD
    assert len([x for x in detail["documents"] if x["doc_type"] == "profile_photo"]) == 1
    row = [x for x in call(e, "GET", "/api/admin/drivers/overview", "a1", "admin").json() if x["id"] == "d1"][0]
    assert row["photo_change_pending"] is True and row["stage"] == "approved" and row["docs"]["approved"] == 6
    assert e.pushes == []


def test_admin_approve_swaps_photo_and_archives_old(approved):
    e = approved
    new_id = upload(e, "d1").json()["id"]
    r = review(e, new_id, "approve")
    assert r.status_code == 200 and r.json() == {"ok": True, "status": "approved"}
    d = u(e, "d1")
    assert d["profile_photo"] == NEW and d["profile_photo_pending"] is False and d["documents_verified"] is True
    old = e.run(e.db.documents.find_one({"id": "d1-profile_photo"}, {"_id": 0}))
    assert old["active"] is False and old["archived_at"] and old["status"] == "approved"
    live = e.run(e.db.documents.find({"user_id": "d1", "doc_type": "profile_photo", "active": True}, {"_id": 0}).to_list(5))
    assert [x["id"] for x in live] == [new_id] and live[0]["status"] == "approved"
    assert [p["title"] for p in e.pushes] == ["Document approved"]
    row = [x for x in call(e, "GET", "/api/admin/drivers/overview", "a1", "admin").json() if x["id"] == "d1"][0]
    assert row["photo_change_pending"] is False
    assert review(e, new_id, "reject", "second click").status_code == 409


def test_admin_reject_keeps_old_photo_and_sends_existing_rejection(approved):
    e = approved
    new_id = upload(e, "d1").json()["id"]
    r = review(e, new_id, "reject", "Please upload a selfie, not a logo")
    assert r.status_code == 200 and r.json()["status"] == "rejected"
    d = u(e, "d1")
    assert d["profile_photo"] == OLD and d["profile_photo_pending"] is False and d["documents_verified"] is True
    rej = e.run(e.db.documents.find_one({"id": new_id}, {"_id": 0}))
    assert rej["active"] is False and rej["status"] == "rejected" and rej["rejection_reason"] == "Please upload a selfie, not a logo"
    assert e.run(e.db.documents.find_one({"id": "d1-profile_photo"}, {"_id": 0}))["active"] is True
    assert e.pushes == [{"user_id": "d1", "title": "Document rejected", "body": "Your profile photo was rejected. Reason: Please upload a selfie, not a logo",
                         "data": {"doc_id": new_id}}]
    assert call(e, "GET", "/api/users/me/documents", "d1", "driver").json()["pending_profile_photo"] is None


def test_second_upload_replaces_first_pending(approved):
    e = approved
    first = upload(e, "d1").json()["id"]
    second = upload(e, "d1", NEWER).json()["id"]
    assert call(e, "GET", "/api/admin/drivers/d1", "a1", "admin").json()["pending_photo"]["id"] == second
    assert review(e, first, "approve").status_code == 409
    assert review(e, second, "approve").status_code == 200
    assert u(e, "d1")["profile_photo"] == NEWER


@pytest.mark.parametrize("status", ["pending", "changes_requested"])
def test_not_yet_approved_driver_unchanged(env, status):
    seed(env, [user("d2", status=status, documents_verified=False, profile_photo=None), user("a1", role="admin")],
         [d for d in docs("d2", "pending") if d["doc_type"] != "profile_photo"])
    r = upload(env, "d2")
    assert r.status_code == 200 and "photo_change" not in r.json() and r.json()["active"] is True
    d = u(env, "d2")
    assert d["profile_photo"] == NEW and not d.get("profile_photo_pending")
    assert review(env, r.json()["id"], "approve").json()["status"] == "approved"


def test_active_driver_without_approved_photo_doc_unchanged(env):
    seed(env, [user("d3", profile_photo=None, documents_verified=False)], [d for d in docs("d3") if d["doc_type"] != "profile_photo"])
    r = upload(env, "d3")
    assert "photo_change" not in r.json() and u(env, "d3")["profile_photo"] == NEW


def test_put_auth_me_cannot_change_driver_photo_but_customer_can(approved):
    e = approved
    r = call(e, "PUT", "/api/auth/me", "d1", "driver", json={"profile_photo": None, "name": "D1 Renamed"})
    assert r.status_code == 200 and r.json()["profile_photo"] == OLD and r.json()["name"] == "D1 Renamed"
    call(e, "PUT", "/api/auth/me", "d1", "driver", json={"profile_photo": NEW})
    assert u(e, "d1")["profile_photo"] == OLD
    r = call(e, "PUT", "/api/auth/me", "c1", "customer", json={"profile_photo": None})
    assert r.status_code == 200 and u(e, "c1")["profile_photo"] is None
    call(e, "PUT", "/api/auth/me", "c1", "customer", json={"profile_photo": NEW})
    assert u(e, "c1")["profile_photo"] == NEW


def test_request_changes_leaves_pending_photo_alone(approved):
    e = approved
    new_id = upload(e, "d1").json()["id"]
    e.run(e.db.documents.update_many({"user_id": "d1", "active": True, "doc_type": "insurance"}, {"$set": {"status": "rejected"}}))
    e.run(server._recompute_documents_verified("d1"))
    assert u(e, "d1")["documents_verified"] is False
    assert e.run(e.db.documents.find_one({"id": new_id}))["photo_change"] == "pending"


def test_route_wiring_unchanged():
    found = {(m, r.path): r.name for r in server.app.routes for m in (getattr(r, "methods", None) or ())}
    assert found[("POST", "/api/users/me/documents")] == "upload_document"
    assert found[("GET", "/api/users/me/documents")] == "my_documents"
    assert found[("GET", "/api/admin/documents/{user_id}")] == "admin_user_documents"
    assert found[("POST", "/api/admin/documents/{doc_id}/review")] == "admin_review_document"
    assert found[("GET", "/api/admin/drivers/{driver_id}")] == "admin_driver_detail"
    assert found[("GET", "/api/admin/drivers/overview")] == "admin_drivers_overview"
    assert found[("PUT", "/api/auth/me")] == "update_me"
