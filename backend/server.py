from fastapi import FastAPI, APIRouter, Header, HTTPException, Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio
import json
import os
import logging
import re
import urllib.error
import urllib.request
from collections import Counter
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import Dict, List, Literal, Optional
import uuid
from datetime import date, datetime, timedelta, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="YAMET Palembang Dempo API")

# Configure logging early so route handlers can use logger safely
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============================================================
# Models
# ============================================================
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class LeadCreate(BaseModel):
    """Lead form: Nama Orang Tua, No. WhatsApp, Keluhan/Kebutuhan."""
    parent_name: str = Field(..., min_length=2, max_length=120)
    whatsapp: str = Field(..., min_length=8, max_length=20)
    child_age: Optional[str] = Field(default=None, max_length=40)
    concern: str = Field(..., min_length=5, max_length=2000)

    @field_validator("parent_name")
    @classmethod
    def _validate_name(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Nama orang tua wajib diisi")
        return v

    @field_validator("whatsapp")
    @classmethod
    def _validate_whatsapp(cls, v: str) -> str:
        v = v.strip()
        # Keep only digits/plus to normalize
        cleaned = re.sub(r"[^\d+]", "", v)
        if len(cleaned) < 8:
            raise ValueError("Nomor WhatsApp tidak valid")
        return cleaned

    @field_validator("concern")
    @classmethod
    def _validate_concern(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 5:
            raise ValueError("Mohon ceritakan kebutuhan singkat (min 5 karakter)")
        return v


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    parent_name: str
    whatsapp: str
    child_age: Optional[str] = None
    concern: str
    source: str = "landing_page"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class TrackEvent(BaseModel):
    event: Literal["visit", "wa_click"]
    source: str = Field(default="", max_length=100)  # utm_source or the referring host name, sent with a visit


class Quota(BaseModel):
    left: int = Field(strict=True, ge=0, le=99)  # the sticker on the page has room for two digits


# ============================================================
# Stats: one document per day (WIB) in `stats`,
# e.g. {_id: "2026-12-24", visit: 31, wa_click: 9, lead: 2, source: {instagram: 20, other: 11}}
# Counts only, no cookies, IPs or visitor ids. "visit" is one per browser tab session.
# ============================================================
WIB = timezone(timedelta(hours=7))  # no daylight saving here, and ZoneInfo would need tzdata on the server
# Crawlers and link-preview fetchers that happen to run JavaScript must not inflate the numbers. (Cubot makes phones.)
BOT_UA = re.compile(r"(?<!cu)bot|crawl|spider|headless|preview|monitor|google(other|-)", re.IGNORECASE)
STATS = (("visit", "kunjungan"), ("wa_click", "klik WhatsApp"), ("lead", "form"))
# key: (label, pattern). The first match wins; "other" is what is left.
SOURCES = {
    "instagram": ("Instagram", r"instagram|^ig$"),
    "facebook": ("Facebook", r"facebook|^(fb|msg|an)$|\bFB(AN|AV)/"),
    "tiktok": ("TikTok", r"tiktok|musical_ly|bytedance"),
    "whatsapp": ("WhatsApp", r"whatsapp|^wa$"),
    "ai": ("ChatGPT/AI lain", r"chatgpt|openai|perplexity|claude\.ai|gemini\.google|copilot\.microsoft"),
    "google": ("Google", r"google"),
    "other": ("Langsung/lain", None),
}
MONTHS = ("Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des")


def today_wib() -> date:
    return datetime.now(WIB).date()


def visit_source(source: str, user_agent: str) -> str:
    """The SOURCES key for a visit. When the source says nothing we know, an in-app browser still names its app."""
    for text in (source, user_agent):
        for key, (_, pattern) in SOURCES.items():
            if pattern and re.search(pattern, text, re.IGNORECASE):
                return key
    return "other"


async def count_event(*fields: str) -> None:
    """Best effort: a failed counter must never break the page or the form."""
    try:
        await db.stats.update_one({"_id": today_wib().isoformat()}, {"$inc": {f: 1 for f in fields}}, upsert=True)
    except Exception:
        logger.exception("Failed to count %s", fields)


def day_month(d: date) -> str:
    return f"{d.day} {MONTHS[d.month - 1]}"


def _recap_block(title: str, rows: Dict[str, dict], today: date, first_ago: int, last_ago: int) -> str:
    """The sums for the days between `last_ago` and `first_ago` days back (inclusive)."""
    keys = {(today - timedelta(days=n)).isoformat() for n in range(last_ago, first_ago + 1)}
    docs = [doc for key, doc in rows.items() if key in keys]
    return f"<b>{title}</b>\n" + ", ".join(f"{sum(d.get(k, 0) for d in docs)} {label}" for k, label in STATS)


def _sources_block(rows: Dict[str, dict], today: date) -> str:
    counts = Counter()
    for n in range(7):
        counts.update(rows.get((today - timedelta(days=n)).isoformat(), {}).get("source", {}))
    lines = [f"{SOURCES[key][0]}: {count}" for key, count in counts.most_common()]
    return "\n".join(["<b>Asal pengunjung, 7 hari terakhir</b>", *lines]) if lines else ""


def format_recap(rows: Dict[str, dict], today: date) -> str:
    if not rows:
        return "Belum ada data. Hitungan mulai dari kunjungan pertama setelah penghitung dipasang."
    first = date.fromisoformat(min(rows))
    blocks = (
        f"📊 <b>Rekap website</b>\nYAMET Palembang Dempo, {day_month(today)} {today.year}",
        _recap_block("Hari ini", rows, today, 0, 0),
        _recap_block("Kemarin", rows, today, 1, 1),
        _recap_block("7 hari terakhir", rows, today, 6, 0),
        _recap_block(f"Total sejak {day_month(first)} {first.year}", rows, today, (today - first).days, 0),
        _sources_block(rows, today),
    )
    return "\n\n".join(block for block in blocks if block)


# ============================================================
# Routes
# ============================================================
@api_router.get("/")
async def root():
    return {"message": "YAMET Palembang Dempo API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/leads", response_model=Lead, status_code=201)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    try:
        await db.leads.insert_one(doc)
    except Exception as e:
        logger.exception("Failed to insert lead: %s", e)
        raise HTTPException(status_code=500, detail="Gagal menyimpan data. Coba lagi nanti.")
    await count_event("lead")
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads(limit: int = 200):
    """List recent leads. Admin endpoint placeholder (no auth in MVP)."""
    cursor = db.leads.find({}, {"_id": 0}).sort("created_at", -1).limit(min(limit, 1000))
    items = await cursor.to_list(length=limit)
    for it in items:
        if isinstance(it.get('created_at'), str):
            it['created_at'] = datetime.fromisoformat(it['created_at'])
    return items


@api_router.post("/track", status_code=204)
async def track(payload: TrackEvent, user_agent: str = Header(default="")):
    if not BOT_UA.search(user_agent):
        source = [f"source.{visit_source(payload.source, user_agent)}"] if payload.event == "visit" else []
        await count_event(payload.event, *source)
    return Response(status_code=204)


@api_router.get("/report")
async def report():
    """The recap as Telegram HTML, fetched by n8n for the report bot. No login here, so counts only: never add leads to it."""
    rows = {doc["_id"]: doc async for doc in db.stats.find({})}
    return {"text": format_recap(rows, today_wib())}


@api_router.get("/quota")
async def get_quota():
    """Seats left for the assessment, shown on the registration page. null until the first write."""
    doc = await db.settings.find_one({"_id": "assessment_quota"})
    return {"left": doc["left"] if doc else None}


@api_router.put("/quota", status_code=204)
async def set_quota(quota: Quota):
    """n8n copies the number here from the clinic's sheet. No login: nginx lets only this server's own network write."""
    await db.settings.update_one({"_id": "assessment_quota"}, {"$set": {"left": quota.left}}, upsert=True)


# ============================================================
# Lead notifications (n8n webhook -> Google Sheet + Telegram)
# ============================================================
# Secret: whoever knows this URL can post fake leads. Set it on the server, never in this repo.
LEAD_WEBHOOK_URL = os.environ.get('LEAD_WEBHOOK_URL')
CHECK_SECONDS = 60
RETRY_SECONDS = 600


def post_lead(lead: dict) -> None:
    request = urllib.request.Request(
        LEAD_WEBHOOK_URL,
        data=json.dumps(lead, default=str).encode(),
        headers={'Content-Type': 'application/json'},
    )
    # Generous: giving up while n8n is still working would announce the lead twice.
    urllib.request.urlopen(request, timeout=120).close()


async def send_pending_leads() -> bool:
    """Send every lead without notified_at, oldest first. False if any of them was refused."""
    all_sent = True
    async for lead in db.leads.find({"notified_at": None}, {"_id": 0}).sort("created_at", 1):
        try:
            await asyncio.to_thread(post_lead, lead)
        except urllib.error.HTTPError as e:
            # One refused lead must not block the ones after it.
            logger.error("Lead %s not notified: HTTP %s", lead["id"], e.code)
            all_sent = False
            continue
        await db.leads.update_one(
            {"id": lead["id"]},
            {"$set": {"notified_at": datetime.now(timezone.utc).isoformat()}},
        )
    return all_sent


async def notify_loop() -> None:
    while True:
        try:
            all_sent = await send_pending_leads()
        except Exception as e:
            logger.error("Lead notification failed, will retry: %s", e)
            all_sent = False
        await asyncio.sleep(CHECK_SECONDS if all_sent else RETRY_SECONDS)


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_notify_loop():
    if not LEAD_WEBHOOK_URL:
        logger.warning("LEAD_WEBHOOK_URL is not set: leads are stored but nobody is notified")
        return
    app.state.notify_task = asyncio.create_task(notify_loop())


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
