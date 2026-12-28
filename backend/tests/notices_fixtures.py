"""Shared throwaway-DB fixture for driver notices / docs reminders tests. No network, no real sleeping."""
import asyncio
import os
from types import SimpleNamespace

from motor.motor_asyncio import AsyncIOMotorClient

import server
from services import email as email_mod


def make_env(monkeypatch, suffix):
    pushes, emails, sleeps = [], [], []

    async def fake_push(user_id, title, body, data):
        pushes.append({"user_id": user_id, "title": title, "body": body, "data": data})

    async def fake_send(db, **kw):
        emails.append(kw)
        return {"status": "sent"}

    async def fake_sleep(sec):
        sleeps.append(sec)

    monkeypatch.setattr(server, "_deliver_expo_push", fake_push)
    monkeypatch.setattr(email_mod, "_send_and_log", fake_send)
    loop = asyncio.new_event_loop()
    client = AsyncIOMotorClient(os.environ["MONGO_URL"], io_loop=loop)
    name = os.environ["DB_NAME"] + suffix
    assert name.endswith("_test")
    db = client[name]
    old = server.db
    server.db = db

    def run(coro):
        return loop.run_until_complete(coro)

    async def drain():
        for _ in range(5):
            here = asyncio.get_running_loop()
            tasks = [t for t in list(server._bg_tasks) if not t.done() and t.get_loop() is here]
            if not tasks:
                break
            await asyncio.gather(*tasks, return_exceptions=True)

    run(client.drop_database(name))
    env = SimpleNamespace(db=db, run=run, drain=drain, pushes=pushes, emails=emails, sleeps=sleeps, fake_sleep=fake_sleep)

    def close():
        run(drain())
        server.db = old
        run(client.drop_database(name))
        loop.close()
    return env, close


def notice_env_impl(monkeypatch):
    from services import driver_notices
    monkeypatch.setattr(driver_notices, "_indexed", False)
    env, close = make_env(monkeypatch, "_driver_notices_test")
    yield env
    close()


def reminder_env_impl(monkeypatch):
    from services import docs_reminders
    env, close = make_env(monkeypatch, "_docs_reminders_test")
    monkeypatch.setattr(docs_reminders.asyncio, "sleep", env.fake_sleep)
    monkeypatch.setenv("DOCS_REMINDER_START_DATE", "2026-12-29")
    monkeypatch.delenv("DOCS_REMINDERS_ENABLED", raising=False)
    yield env
    close()
