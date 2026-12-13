import React, { useEffect, useState } from "react";
import { Camera, Trash2 } from "lucide-react";
import { API_BASE, api, apiUpload } from "@/lib/api";

export const MAX_JOB_PHOTOS = 8;
const ACCEPT = "image/jpeg,image/png,image/heic,image/heif,.heic,.heif,.jpg,.jpeg,.png";

function PrivateImg({ id, className }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    let url = null;
    let alive = true;
    fetch(`${API_BASE}/job-photos/${id}`, { credentials: "include" })
      .then((r) => (r.ok ? r.blob() : null))
      .then((b) => {
        if (b && alive) {
          url = URL.createObjectURL(b);
          setSrc(url);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id]);
  return src ? <img src={src} alt="Job" className={className} /> : <div className={`${className} animate-pulse bg-[#F4F4F4]`} />;
}

function Thumbs({ ids, onDelete, testId }) {
  return (
    <div className="grid grid-cols-4 gap-2" data-testid={testId}>
      {ids.map((id) => (
        <div key={id} className="relative">
          <a href={`${API_BASE}/job-photos/${id}`} target="_blank" rel="noreferrer">
            <PrivateImg id={id} className="aspect-square w-full rounded-[10px] object-cover" />
          </a>
          {onDelete ? (
            <button type="button" onClick={() => onDelete(id)} aria-label="Delete photo" data-testid={`job-photo-delete-${id}`}
              className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-[#DC2626] shadow">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** Stored job photos for a job. canDelete: customer owner or admin. */
export function JobPhotoGallery({ jobId, canDelete, reloadKey, testId = "job-photo-gallery" }) {
  const [items, setItems] = useState([]);
  const load = () => api(`/jobs/${jobId}/photos`).then(setItems).catch(() => setItems([]));
  useEffect(() => { load(); }, [jobId, reloadKey]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!items.length) return null;
  const del = async (id) => {
    await api(`/job-photos/${id}`, { method: "DELETE" }).catch(() => {});
    load();
  };
  return <Thumbs ids={items.map((p) => p.id)} onDelete={canDelete ? del : null} testId={testId} />;
}

/** Upload picker. With jobId → attaches straight to the job; without → returns pending ids via onIds. */
export function JobPhotoUploader({ jobId, ids = [], onIds, existing = 0, onUploaded, testId = "job-photo-uploader" }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const room = MAX_JOB_PHOTOS - existing - (jobId ? 0 : ids.length);
  const pick = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, Math.max(0, room));
    e.target.value = "";
    if (!files.length) return;
    setBusy(true); setErr(null);
    const added = [];
    for (const f of files) {
      if (f.size > 10 * 1024 * 1024) { setErr("Each photo must be 10 MB or smaller."); continue; }
      try {
        const rec = await apiUpload(jobId ? `/jobs/${jobId}/photos` : "/job-photos", f);
        added.push(rec.id);
      } catch (x) { setErr(x.message); }
    }
    setBusy(false);
    if (!jobId && onIds) onIds([...ids, ...added]);
    if (jobId && onUploaded) onUploaded();
  };
  const removePending = async (id) => {
    await api(`/job-photos/${id}`, { method: "DELETE" }).catch(() => {});
    onIds(ids.filter((x) => x !== id));
  };
  return (
    <div data-testid={testId}>
      {!jobId && ids.length ? <div className="mb-2"><Thumbs ids={ids} onDelete={removePending} testId={`${testId}-pending`} /></div> : null}
      {room > 0 ? (
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E7EB] px-4 py-2 text-[13px] font-semibold text-[#111111] hover:bg-[#F4F4F4]">
          <Camera className="h-4 w-4" /> {busy ? "Uploading…" : "Add photos"}
          <input type="file" accept={ACCEPT} multiple className="hidden" onChange={pick} disabled={busy} data-testid={`${testId}-input`} />
        </label>
      ) : null}
      <p className="mt-1 text-[12px] text-[#6B7280]">Up to {MAX_JOB_PHOTOS} photos, JPG, PNG or HEIC, 10 MB each. Location data is removed.</p>
      {err ? <p className="mt-1 text-[12px] text-[#DC2626]" data-testid={`${testId}-error`}>{err}</p> : null}
    </div>
  );
}
