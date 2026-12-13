"""Private job photos in Emergent object storage. Never public: served only through the backend."""
from __future__ import annotations

import io
import logging
import os
import uuid

import requests
from PIL import Image, ImageOps

try:
    from pillow_heif import register_heif_opener
    register_heif_opener()
except Exception:  # HEIC support optional at import time
    pass

logger = logging.getLogger("cargoone.job_photos")

STORAGE_BASE = (os.environ.get("INTEGRATION_PROXY_URL") or "").strip() or "https://integrations.emergentagent.com"
STORAGE_URL = STORAGE_BASE.rstrip("/") + "/objstore/api/v1/storage"
APP_PREFIX = "cargoone/job-photos"
MAX_PHOTOS = 8
MAX_BYTES = 10 * 1024 * 1024
MAX_EDGE = 2000
ALLOWED = {"image/jpeg", "image/png", "image/heic", "image/heif", "image/jpg"}
_storage_key = None


class PhotoError(ValueError):
    pass


def _key(force: bool = False) -> str:
    global _storage_key
    if _storage_key and not force:
        return _storage_key
    r = requests.post(f"{STORAGE_URL}/init", json={"emergent_key": os.environ.get("EMERGENT_LLM_KEY")}, timeout=30)
    r.raise_for_status()
    _storage_key = r.json()["storage_key"]
    return _storage_key


def _request(method: str, path: str, **kw) -> requests.Response:
    for attempt in (0, 1):
        r = requests.request(method, f"{STORAGE_URL}/objects/{path}", headers={"X-Storage-Key": _key(force=attempt == 1), **kw.pop("headers", {})}, timeout=120, **kw)
        if r.status_code != 404 or attempt == 1 or method != "PUT":
            break
    r.raise_for_status()
    return r


def process_image(raw: bytes, content_type: str, filename: str) -> bytes:
    """Validate, fix orientation, resize, and re-encode as JPEG with no EXIF/GPS."""
    ext = (filename or "").lower().rsplit(".", 1)[-1]
    if (content_type or "").lower() not in ALLOWED and ext not in ("jpg", "jpeg", "png", "heic", "heif"):
        raise PhotoError("Photos must be JPG, PNG or HEIC.")
    if len(raw) > MAX_BYTES:
        raise PhotoError("Each photo must be 10 MB or smaller.")
    try:
        img = Image.open(io.BytesIO(raw))
        img = ImageOps.exif_transpose(img)
    except Exception as exc:
        raise PhotoError("We couldn't read that photo. Please try another.") from exc
    if img.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", img.size, (255, 255, 255))
        img = img.convert("RGBA")
        bg.paste(img, mask=img.split()[-1])
        img = bg
    else:
        img = img.convert("RGB")
    img.thumbnail((MAX_EDGE, MAX_EDGE))
    out = io.BytesIO()
    img.save(out, "JPEG", quality=82, optimize=True)  # no exif= → metadata dropped
    return out.getvalue()


def store(job_or_owner_id: str, data: bytes) -> dict:
    path = f"{APP_PREFIX}/{job_or_owner_id}/{uuid.uuid4()}.jpg"
    res = _request("PUT", path, data=data, headers={"Content-Type": "image/jpeg"}).json()
    return {"storage_path": res.get("path") or path, "size": res.get("size") or len(data)}


def fetch(path: str) -> bytes:
    return _request("GET", path).content


def wipe(path: str) -> None:
    """Storage has no delete call: overwrite the object with zero bytes so the image is gone."""
    try:
        _request("PUT", path, data=b"", headers={"Content-Type": "image/jpeg"})
    except Exception:
        logger.exception("job photo wipe failed")
