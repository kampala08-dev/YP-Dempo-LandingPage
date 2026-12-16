"""Lead notifications: a lead is marked only after the webhook accepted it. No MongoDB needed."""
import asyncio
import json
import os
import sys
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from types import SimpleNamespace
from urllib.error import URLError

import pytest

os.environ.setdefault("MONGO_URL", "mongodb://127.0.0.1:1")
os.environ.setdefault("DB_NAME", "test")
sys.path.insert(0, str(Path(__file__).parents[1]))
import server  # noqa: E402


class FakeLeads:
    def __init__(self, docs):
        self.docs = docs

    def find(self, _query, _projection):
        pending = [dict(d) for d in self.docs if d.get("notified_at") is None]

        async def cursor():
            for doc in pending:
                yield doc

        return SimpleNamespace(sort=lambda *_: cursor())

    async def update_one(self, query, update):
        next(d for d in self.docs if d["id"] == query["id"]).update(update["$set"])


@pytest.fixture
def webhook(monkeypatch):
    received, refused = [], set()

    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            lead = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            received.append(lead["id"])
            self.send_response(500 if lead["id"] in refused else 200)
            self.end_headers()

        def log_message(self, *_):
            pass

    httpd = HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    monkeypatch.setattr(server, "LEAD_WEBHOOK_URL", f"http://127.0.0.1:{httpd.server_port}/")
    yield SimpleNamespace(received=received, refused=refused)
    httpd.shutdown()


def use_leads(monkeypatch, *ids):
    leads = FakeLeads([{"id": i} for i in ids])
    monkeypatch.setattr(server, "db", SimpleNamespace(leads=leads))
    return leads


def marked(leads):
    return [d["id"] for d in leads.docs if d.get("notified_at")]


def test_each_lead_is_sent_once(monkeypatch, webhook):
    leads = use_leads(monkeypatch, "a", "b")
    assert asyncio.run(server.send_pending_leads()) is True
    assert asyncio.run(server.send_pending_leads()) is True
    assert webhook.received == ["a", "b"]
    assert marked(leads) == ["a", "b"]


def test_refused_lead_is_retried_and_does_not_block_others(monkeypatch, webhook):
    leads = use_leads(monkeypatch, "a", "b")
    webhook.refused.add("a")
    assert asyncio.run(server.send_pending_leads()) is False
    assert marked(leads) == ["b"]
    webhook.refused.clear()
    assert asyncio.run(server.send_pending_leads()) is True
    assert webhook.received == ["a", "b", "a"]


def test_unreachable_webhook_leaves_leads_pending(monkeypatch):
    leads = use_leads(monkeypatch, "a")
    monkeypatch.setattr(server, "LEAD_WEBHOOK_URL", "http://127.0.0.1:1/")
    with pytest.raises(URLError):
        asyncio.run(server.send_pending_leads())
    assert marked(leads) == []
