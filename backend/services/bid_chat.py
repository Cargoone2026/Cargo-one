"""2b — private bid chat: chat-only contact filter (wraps job_rules) and AI check."""
from __future__ import annotations

import asyncio
import json
import logging
import os
import re
import uuid
from typing import Optional

from services.job_rules import contains_contact_details

log = logging.getLogger(__name__)

TEXT_MAX = 1000
STRIKE_LIMIT = 3
CLOSED_MSG = "This chat is closed."
PAUSED_MSG = ("Your chat is paused because 3 messages included contact details. "
              "Please contact CargoOne support.")
WARNING_CUSTOMER = (
    "Messages are checked automatically, including by AI, to keep contact details private until you book. "
    "Don't share phone numbers, emails, social media, websites or company names before booking. "
    "After 3 blocked messages your chat is paused. Once you book and pay the deposit, you'll see each "
    "other's contact details in your booking."
)
WARNING_DRIVER = (
    "Messages are checked automatically, including by AI, to keep contact details private until the job is "
    "booked. Don't share phone numbers, emails, social media, websites or company names before booking. "
    "After 3 blocked messages your chat is paused. Once the customer books you and pays the deposit, you'll "
    "see each other's contact details in the booking."
)


def blocked_msg(strike: int) -> str:
    return (f"Contact details can't be shared before booking. This message wasn't sent. "
            f"Strike {min(strike, STRIKE_LIMIT)} of {STRIKE_LIMIT}.")


_F = re.IGNORECASE
_MARKETPLACE = re.compile(r"\b(?:facebook|fb)\s*market\s*place\b", _F)
_NUM_WORDS = {"zero": "0", "nought": "0", "oh": "0", "o": "0", "one": "1", "two": "2", "three": "3", "four": "4",
              "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9"}
_REPEAT = {"double": 2, "triple": 3}
_EMAIL_FIXES = [
    (re.compile(r"[(\[{]\s*at\s*[)\]}]", _F), " at "),
    (re.compile(r"[(\[{]\s*dot\s*[)\]}]", _F), " dot "),
    (re.compile(r"\bg\s+mail\b", _F), "gmail"),
    (re.compile(r"\bhot\s+mail\b", _F), "hotmail"),
    (re.compile(r"\bi\s+cloud\b", _F), "icloud"),
]
_EXTRA = [
    re.compile(r"\b(?:gmail|hotmail|yahoo|outlook|icloud|btinternet|protonmail)\b", _F),
    re.compile(r"\b(?:messenger|wechat|viber|linkedin|twitter|socials|dm\s*me)\b", _F),
    re.compile(r"\bwa\.?\s*me\b", _F),
    re.compile(r"\bfb\b", _F),
    re.compile(r"\b(?:call|ring|text|phone|bell|buzz|email|e-mail|mail|whatsapp)\s+me\b", _F),
    re.compile(r"\b(?:find|add|follow|look)\s+(?:me|us)\s+(?:up|on)\b", _F),
    re.compile(r"\bsearch\s+(?:for\s+)?(?:my|our)\s+(?:company|business|name|page|firm)\b", _F),
    re.compile(r"\bgoogle\s+(?:me|us|my|our)\b", _F),
    re.compile(r"\b(?:my|our)\s+(?:number|mobile|phone|email|e-mail|website)\s*(?:is\b|:|\d)", _F),
    re.compile(r"\bpay\s+(?:me\s+)?(?:direct(?:ly)?|cash|outside|off)\b", _F),
    re.compile(r"\b(?:cash|bank\s+transfer|paypal)\b.{0,30}\b(?:outside|off|instead|direct)\b", _F),
    re.compile(r"\b(?:outside|off)\s+(?:the\s+)?(?:app|site|platform|cargo\s*one)\b", _F),
]


_DATES_TIMES = re.compile(r"\b\d{1,2}[/.\-]\d{1,2}[/.\-]\d{2,4}\b|\b\d{1,2}[:.]\d{2}\s*(?:am|pm)?\b", _F)


_UNITS = re.compile(r"\d\s*(?:cm|mm|m|kg|x)\b|\bx\s*\d", _F)
# Every number 2-3 digits and none starting with 0 (phone numbers start with 0, sizes don't).
_SHORT_SPACED = re.compile(r"(?<!\d)(?<!\d )[1-9]\d{1,2}(?: +[1-9]\d{1,2})+(?! ?\d)")


def _split_measurements(text: str) -> str:
    """Sizes/weights like "200 150 120 cm": keep short space-separated numbers apart."""
    if not _UNITS.search(text or ""):
        return text or ""
    return _SHORT_SPACED.sub(lambda m: " ; ".join(m.group(0).split()), text)


def _digit_runs(text: str) -> list[str]:
    """Collapse number words, o/oh, double/triple and any separators into runs of digits."""
    text = _DATES_TIMES.sub(" ; ", text)
    t = re.sub(r"(?<=\d)[oO]|[oO](?=\d)", "0", text)
    tokens = re.findall(r"[A-Za-z]+|\d+|;", t)
    runs, cur, repeat = [], "", 1
    for i, tok in enumerate(tokens):
        low = tok.lower()
        if low in _REPEAT:
            repeat = _REPEAT[low]
            continue
        digit = tok if tok.isdigit() else _NUM_WORDS.get(low)
        if low in ("o", "oh") and not (cur or (i + 1 < len(tokens) and (tokens[i + 1].isdigit() or tokens[i + 1].lower() in _NUM_WORDS))):
            digit = None
        if digit is None:
            if cur:
                runs.append(cur)
            cur, repeat = "", 1
            continue
        cur += digit * repeat if len(digit) == 1 else digit
        repeat = 1
    if cur:
        runs.append(cur)
    return runs


def filter_blocks(text: str) -> bool:
    """Chat-only filter: base job_rules check plus disguised numbers, emails, socials and off-platform asks."""
    text = _split_measurements(text)
    if contains_contact_details(text):
        return True
    t = _MARKETPLACE.sub(" marketplace ", text)
    for pat, rep in _EMAIL_FIXES:
        t = pat.sub(rep, t)
    if contains_contact_details(t) or any(p.search(t) for p in _EXTRA):
        return True
    return any(len(r) >= 10 for r in _digit_runs(t))


_AI_SYSTEM = (
    "You moderate a pre-booking chat between a customer and a transport driver on CargoOne, a UK delivery "
    "marketplace. Block a message if it shares or asks for contact details (phone, email, social media, "
    "messaging apps, websites, addresses meant for contact), including disguised forms (numbers in words, "
    "spacing, symbols), or company/trading names someone could search for, or tries to move the "
    "conversation or payment off CargoOne. Allow normal job talk: towns, pickup areas, postcode districts, "
    "item sizes, weights, prices, dates, times, 'Facebook Marketplace' as where an item was bought. "
    'Reply with strict JSON only: {"block": true|false, "reason": "<short, plain words>"}'
)
AI_MODEL = ("openai", "gpt-5.4-mini")
AI_TIMEOUT = 8


async def _ask_ai(text: str) -> str:
    from emergentintegrations.llm.chat import LlmChat, UserMessage
    chat = LlmChat(api_key=os.environ.get("EMERGENT_LLM_KEY"), session_id=f"bidchat-{uuid.uuid4()}",
                   system_message=_AI_SYSTEM).with_model(*AI_MODEL)
    return await chat.send_message(UserMessage(text=text))


async def ai_check(text: str) -> Optional[dict]:
    """{"block": bool, "reason": str}, or None if the AI failed, timed out or replied badly."""
    try:
        raw = await asyncio.wait_for(_ask_ai(text), timeout=AI_TIMEOUT)
        m = re.search(r"\{.*\}", raw or "", re.S)
        data = json.loads(m.group(0)) if m else None
        if not isinstance(data, dict) or not isinstance(data.get("block"), bool):
            return None
        return {"block": data["block"], "reason": str(data.get("reason") or "")[:200]}
    except Exception as e:  # noqa: BLE001 — never break chat because AI is down
        log.warning("bid chat AI check failed: %s", type(e).__name__)
        return None
