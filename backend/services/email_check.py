"""Prompt 3 — sign-up email checks: format, typo domains, TLD typos, mail server (DNS, cached)."""
from __future__ import annotations

import asyncio
import logging
import re
import time
from typing import Optional

import dns.asyncresolver
import dns.exception
import dns.resolver

log = logging.getLogger(__name__)

FORMAT_MSG = "Please check your email address – it doesn't look right."
NO_MAIL_MSG = "We can't find this email domain. Please check your email address."
DNS_TIMEOUT = 3.0
CACHE_TTL = 24 * 3600

# Shared typo → correct domain map (mirrors frontend EmailVerification.jsx DOMAIN_FIXES).
DOMAIN_FIXES = {
    "gmial.com": "gmail.com", "gamil.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com",
    "gmail.co": "gmail.com", "gmail.con": "gmail.com",
    "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.co.uk", "hotmail.con": "hotmail.com",
    "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com",
    "yaho.co.uk": "yahoo.co.uk", "yahoo.co": "yahoo.co.uk", "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com",
    "icloud.co": "icloud.com", "iclod.com": "icloud.com", "icloud.con": "icloud.com",
    "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.cm": "gmail.com", "gmail.om": "gmail.com",
    "gmail.comm": "gmail.com", "gmail.co.uk": "gmail.com", "gmali.com": "gmail.com", "gmsil.com": "gmail.com",
    "gmil.com": "gmail.com", "gmaio.com": "gmail.com", "gmail.cpm": "gmail.com", "googlemail.co": "googlemail.com",
    "hotmai.com": "hotmail.com", "hotmail.cm": "hotmail.com", "hotmil.com": "hotmail.com", "hotmali.com": "hotmail.com",
    "hotmail.couk": "hotmail.co.uk", "hotmail.co.um": "hotmail.co.uk", "hitmail.com": "hotmail.com",
    "outllok.com": "outlook.com", "outlook.con": "outlook.com", "outlook.cm": "outlook.com", "otlook.com": "outlook.com",
    "live.co": "live.co.uk", "live.con": "live.com",
    "yahooo.com": "yahoo.com", "yahoo.cm": "yahoo.com", "yhoo.com": "yahoo.com", "yahoo.couk": "yahoo.co.uk",
    "icoud.com": "icloud.com", "icloud.cm": "icloud.com", "iclould.com": "icloud.com",
    "btinternet.co": "btinternet.com", "btinterent.com": "btinternet.com", "btinternet.con": "btinternet.com",
    "aol.co": "aol.com", "aol.con": "aol.com",
}
WELL_KNOWN = {"gmail.com", "googlemail.com", "hotmail.com", "hotmail.co.uk", "outlook.com", "live.com", "live.co.uk",
              "yahoo.com", "yahoo.co.uk", "icloud.com", "me.com", "aol.com", "btinternet.com", "sky.com",
              "virginmedia.com"}
_PROVIDER_NAMES = {d.split(".")[0] for d in WELL_KNOWN}
_TLD_FIXES = [(".couk", ".co.uk"), (".co.um", ".co.uk"), (".org.um", ".org.uk"),
              (".con", ".com"), (".cmo", ".com"), (".comm", ".com")]
_LABEL = re.compile(r"^[a-z0-9-]+$")
_cache: dict[str, tuple[float, bool]] = {}


def _result(problem=None, message=None, suggestion=None) -> dict:
    return {"ok": problem is None, "problem": problem, "suggestion": suggestion, "message": message}


def _format_bad(email: str) -> bool:
    if " " in email or "\t" in email or email.count("@") != 1 or ".." in email:
        return True
    local, domain = email.split("@")
    if not local or not domain or local[0] == "." or local[-1] == "." or domain[0] == "." or "." not in domain:
        return True
    labels = domain.split(".")
    if any(not lb or lb[0] == "-" or lb[-1] == "-" or not _LABEL.match(lb) for lb in labels):
        return True
    tld = labels[-1]
    return len(tld) < 2 or not tld.isalpha()


def _tld_fix(domain: str) -> Optional[str]:
    for bad, good in _TLD_FIXES:
        if domain.endswith(bad):
            return domain[: -len(bad)] + good
    if domain.endswith(".cm") and domain[:-3] in _PROVIDER_NAMES:
        return domain[:-3] + ".com"
    return None


async def _has_mail_server(domain: str) -> Optional[bool]:
    """True/False when DNS gives a clear answer, None on timeout or any other error."""
    hit = _cache.get(domain)
    if hit and time.monotonic() - hit[0] < CACHE_TTL:
        return hit[1]
    resolver = dns.asyncresolver.Resolver()
    deadline = time.monotonic() + DNS_TIMEOUT
    try:
        found = False
        for rtype in ("MX", "A", "AAAA"):
            left = deadline - time.monotonic()
            if left <= 0:
                raise dns.exception.Timeout()
            try:
                await resolver.resolve(domain, rtype, lifetime=left)
                found = True
                break
            except dns.resolver.NoAnswer:
                continue
    except dns.resolver.NXDOMAIN:
        found = False
    except Exception as e:  # noqa: BLE001 — never block real people because DNS is slow
        log.warning("email check DNS lookup failed for domain=%s: %s", domain, type(e).__name__)
        return None
    _cache[domain] = (time.monotonic(), found)
    return found


async def check_email(email: str) -> dict:
    e = (email or "").strip().lower()
    if _format_bad(e):
        return _result("format", FORMAT_MSG)
    local, domain = e.split("@")
    fix = DOMAIN_FIXES.get(domain)
    if fix:
        s = f"{local}@{fix}"
        return _result("typo", f"Did you mean {s}?", s)
    tfix = _tld_fix(domain)
    if tfix:
        s = f"{local}@{tfix}"
        return _result("tld", f"Did you mean {s}?", s)
    if domain not in WELL_KNOWN and await _has_mail_server(domain) is False:
        return _result("no_mail_server", NO_MAIL_MSG)
    return _result()


async def check_many(emails: list[str], concurrency: int = 20) -> list[dict]:
    sem = asyncio.Semaphore(concurrency)

    async def one(x):
        async with sem:
            return await check_email(x)
    return await asyncio.gather(*(one(x) for x in emails))
