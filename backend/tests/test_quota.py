"""Hermetic tests for the assessment seats that n8n copies from the clinic's sheet to the site.

In-memory Mongo: nothing here touches the network or production.
Run from backend/: pip install mongomock-motor "httpx<0.28" && pytest tests/test_quota.py
"""
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from mongomock_motor import AsyncMongoMockClient

os.environ.setdefault("MONGO_URL", "mongodb://127.0.0.1:1")
os.environ.setdefault("DB_NAME", "test")
sys.path.insert(0, str(Path(__file__).parents[1]))
import server  # noqa: E402


@pytest.fixture
def api(monkeypatch):
    monkeypatch.setattr(server, "db", AsyncMongoMockClient()["test"])
    return TestClient(server.app)


def test_the_page_reads_what_n8n_wrote_last(api):
    assert api.get("/api/quota").json() == {"left": None}
    for left in (7, 0, 99):
        assert api.put("/api/quota", json={"left": left}).status_code == 204
        assert api.get("/api/quota").json() == {"left": left}


@pytest.mark.parametrize("broken", [
    {"left": True}, {"left": "7"}, {"left": 7.5}, {"left": -1}, {"left": 100}, {"left": None}, {"left": "#REF!"}, {},
])
def test_a_broken_sheet_never_replaces_the_last_good_number(api, broken):
    api.put("/api/quota", json={"left": 5})
    assert api.put("/api/quota", json=broken).status_code == 422
    assert api.get("/api/quota").json() == {"left": 5}
