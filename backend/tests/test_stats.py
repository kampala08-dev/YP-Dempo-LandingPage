"""Hermetic tests for the visit counters and the recap.

In-memory Mongo: nothing here touches the network or production.
Run from backend/: pip install mongomock-motor "httpx<0.28" && pytest tests/test_stats.py
"""
import asyncio
import html
import os
import re
import sys
from datetime import date, datetime, timezone
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from mongomock_motor import AsyncMongoMockClient

os.environ.setdefault("MONGO_URL", "mongodb://127.0.0.1:1")
os.environ.setdefault("DB_NAME", "test")
sys.path.insert(0, str(Path(__file__).parents[1]))
import server  # noqa: E402

BROWSER = {"User-Agent": "Mozilla/5.0 (Linux; Android 14) Chrome/130 Mobile Safari/537.36"}
LEAD = {
    "parent_name": "Ibu Contoh",
    "whatsapp": "0812-3456-7890",
    "child_age": "2 tahun",
    "concern": "Anak belum bisa bicara dengan jelas.",
}


@pytest.fixture
def api(monkeypatch):
    monkeypatch.setattr(server, "db", AsyncMongoMockClient()["test"])
    return TestClient(server.app)


def today_doc():
    return asyncio.run(server.db.stats.find_one({"_id": server.today_wib().isoformat()})) or {}


def shown(text):
    """What Telegram displays: tags dropped, entities decoded. Fails on markup that Telegram would refuse."""
    bare = re.sub(r"<b>([^<>]*)</b>", r"\1", text)
    assert "<" not in bare and ">" not in bare
    return html.unescape(bare)


def test_the_form_works_when_counting_fails(api, monkeypatch):
    class Broken:
        async def update_one(self, *_, **__):
            raise RuntimeError("stats down")

    monkeypatch.setattr(server.db, "stats", Broken(), raising=False)
    assert api.post("/api/leads", json=LEAD).status_code == 201


# ---------- counting ----------
def test_visit_and_click_are_counted_and_crawlers_are_not(api):
    assert api.post("/api/track", json={"event": "visit"}, headers=BROWSER).status_code == 204
    assert api.post("/api/track", json={"event": "wa_click"}, headers=BROWSER).status_code == 204
    for crawler in ("Mozilla/5.0 (compatible; Googlebot/2.1)", "HeadlessChrome/130", "Mozilla/5.0 (compatible; GoogleOther)"):
        api.post("/api/track", json={"event": "visit"}, headers={"User-Agent": crawler})
    doc = today_doc()
    assert (doc["visit"], doc["wa_click"]) == (1, 1)
    api.post("/api/track", json={"event": "visit"}, headers={"User-Agent": "Mozilla/5.0 (Linux; Android 11; CUBOT NOTE 20) Mobile"})
    assert today_doc()["visit"] == 2  # a phone brand, not a crawler


def test_browser_cannot_forge_a_lead_count(api):
    assert api.post("/api/track", json={"event": "lead"}, headers=BROWSER).status_code == 422
    assert api.post("/api/track", json={"event": "visit; drop"}, headers=BROWSER).status_code == 422
    assert today_doc() == {}


def test_a_visit_also_counts_where_it_came_from(api):
    for source in ("l.instagram.com", "ig", "www.google.co.id", ""):
        assert api.post("/api/track", json={"event": "visit", "source": source}, headers=BROWSER).status_code == 204
    api.post("/api/track", json={"event": "wa_click", "source": "ig"}, headers=BROWSER)
    doc = today_doc()
    assert doc["visit"] == 4 and doc["source"] == {"instagram": 2, "google": 1, "other": 1}
    assert api.post("/api/track", json={"event": "visit", "source": "x" * 101}, headers=BROWSER).status_code == 422


@pytest.mark.parametrize("source, user_agent, expected", [
    ("ig", "", "instagram"),
    ("fb", "", "facebook"),
    ("lm.facebook.com", "", "facebook"),
    ("msg", "", "facebook"),  # Meta Ads tags: fb, ig, msg, an
    ("com.google.android.googlequicksearchbox", "", "google"),
    ("gemini.google.com", "", "ai"),
    ("chatgpt.com", "", "ai"),
    ("claude.ai", "", "ai"),
    ("com.whatsapp", "", "whatsapp"),
    ("www.tiktok.com", "", "tiktok"),
    ("", "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148 Instagram 312.0.0", "instagram"),
    ("", "Mozilla/5.0 (iPhone) Mobile/15E148 [FBAN/FBIOS;FBAV/440.0]", "facebook"),
    ("google", "Mozilla/5.0 (iPhone) Mobile/15E148 Instagram 312.0.0", "google"),
    ("linktr.ee", "Mozilla/5.0 (iPhone) Mobile/15E148 musical_ly_36.1.0 BytedanceWebview/d8a21c6", "tiktok"),
    ("", BROWSER["User-Agent"], "other"),
    ("blog.contoh.com", BROWSER["User-Agent"], "other"),
    ("$where.a.b", "", "other"),
])
def test_visit_source_groups(source, user_agent, expected):
    assert server.visit_source(source, user_agent) == expected


def test_only_an_accepted_form_is_counted(api):
    assert api.post("/api/leads", json=LEAD).status_code == 201
    assert today_doc()["lead"] == 1
    assert api.post("/api/leads", json={**LEAD, "parent_name": ""}).status_code == 422
    assert today_doc()["lead"] == 1


# ---------- the recap ----------
def test_report_gives_the_counts_and_never_a_parents_data(api):
    assert api.get("/api/report").json() == {"text": server.format_recap({}, server.today_wib())}
    api.post("/api/track", json={"event": "visit", "source": "ig"}, headers=BROWSER)
    api.post("/api/track", json={"event": "visit"}, headers=BROWSER)
    api.post("/api/leads", json=LEAD)
    response = api.get("/api/report")
    assert response.status_code == 200 and list(response.json()) == ["text"]
    text = shown(response.json()["text"])
    assert "Hari ini\n2 kunjungan, 0 klik WhatsApp, 1 form\n" in text and "Instagram: 1" in text
    for private in ("Ibu Contoh", "3456", "2 tahun", "belum bisa bicara"):
        assert private not in response.text


def test_recap_windows():
    rows = {
        "2026-12-24": {"visit": 3, "wa_click": 1},
        "2026-12-23": {"visit": 2, "lead": 1},
        "2026-12-18": {"visit": 4},  # the last day inside the week
        "2026-12-17": {"visit": 100},  # the first day outside it
        "2026-12-10": {"visit": 10},
    }
    assert shown(server.format_recap(rows, date(2026, 12, 24))) == """\
📊 Rekap website
YAMET Palembang Dempo, 24 Des 2026

Hari ini
3 kunjungan, 1 klik WhatsApp, 0 form

Kemarin
2 kunjungan, 0 klik WhatsApp, 1 form

7 hari terakhir
9 kunjungan, 1 klik WhatsApp, 1 form

Total sejak 10 Des 2026
119 kunjungan, 1 klik WhatsApp, 1 form"""
    assert "Belum ada data" in server.format_recap({}, date(2026, 12, 24))


def test_recap_lists_the_weeks_sources_biggest_first():
    rows = {
        "2026-12-24": {"visit": 4, "source": {"google": 1, "other": 3}},
        "2026-12-18": {"visit": 9, "source": {"instagram": 9}},
        "2026-12-17": {"visit": 50, "source": {"google": 50}},  # eight days back: outside the week
    }
    assert shown(server.format_recap(rows, date(2026, 12, 24))).endswith("""

Asal pengunjung, 7 hari terakhir
Instagram: 9
Langsung/lain: 3
Google: 1""")
    assert "Asal" not in server.format_recap({"2026-12-24": {"visit": 1}}, date(2026, 12, 24))


def test_day_rolls_over_at_midnight_wib_not_utc(monkeypatch):
    class Clock(datetime):
        @classmethod
        def now(cls, tz=None):
            return datetime(2026, 12, 23, 18, 30, tzinfo=timezone.utc).astimezone(tz)  # 01:30 WIB on the 24th

    monkeypatch.setattr(server, "datetime", Clock)
    assert server.today_wib() == date(2026, 12, 24)
