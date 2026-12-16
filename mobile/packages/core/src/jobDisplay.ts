/**
 * @cargoone/core — display-only helpers for job details.
 *
 * These only turn stored job fields into text. They never change a price,
 * a fee, a bid or a booking. The website copy is frontend/src/lib/jobDisplay.js.
 */

/** "2026-12-17" or an ISO timestamp → "17-12-2026". Empty when there is no date. */
export function ukDate(value: unknown): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value ?? ""));
  return m ? `${m[3]}-${m[2]}-${m[1]}` : "";
}

/** Dates the customer chose. ASAP jobs have no chosen date, so both are empty. */
export function jobDates(job: any): { collection: string; delivery: string } {
  if (!job || job.service_timing === "asap") return { collection: "", delivery: "" };
  return { collection: ukDate(job.collection_date), delivery: ukDate(job.delivery_date) };
}

/** Weight, item count and size as text. Sizes are stored in metres and shown in cm. */
export function jobLoad(job: any): { weight: string; items: string; size: string } {
  const cm = [job?.dimensions_l_m, job?.dimensions_w_m, job?.dimensions_h_m]
    .filter(Boolean)
    .map((x) => Math.round(Number(x) * 1000) / 10);
  const count = Number(job?.item_count || 0);
  return {
    weight: job?.weight_kg ? `${job.weight_kg} kg` : "",
    items: count > 0 ? `${count} item${count === 1 ? "" : "s"}` : "",
    size: cm.length ? `${cm.join(" × ")} cm` : String(job?.dimensions || ""),
  };
}

/**
 * The figure shown to drivers. "Max" only when the customer set a maximum;
 * CargoOne's own figure is an "Estimate".
 */
export function jobPrice(job: any): { amount: number | null; text: string; label: "Fixed" | "Max" | "Estimate" | "No estimate" } {
  const show = (amount: number, label: "Fixed" | "Max" | "Estimate") => ({ amount, text: `£${amount.toFixed(2)}`, label });
  if (job?.pricing_type === "fixed") return show(Number(job.fixed_price || 0), "Fixed");
  if (Number(job?.max_budget) > 0) return show(Number(job.max_budget), "Max");
  if (Number(job?.suggested_price) > 0) return show(Number(job.suggested_price), "Estimate");
  return { amount: null, text: "—", label: "No estimate" };
}

function accessSide(floor: unknown, lift: unknown): string {
  const known = floor !== null && floor !== undefined && floor !== "" && Number.isFinite(Number(floor));
  if (!known) return lift ? "Lift available" : "";
  if (Number(floor) === 0) return lift ? "Ground floor, lift available" : "Ground floor";
  return `Floor ${Number(floor)}, ${lift ? "lift available" : "no lift"}`;
}

/**
 * Floors, lift and parking from Edit job. The parking note is free text and isn't
 * checked for contact details, so drivers see it only once the booking fee is paid.
 */
export function jobAccess(job: any, paid: boolean): { pickup: string; dropoff: string; parking: string } {
  const a = job?.access || {};
  const parking = String(a.parking || "").trim();
  return {
    pickup: accessSide(a.pickup_floor, a.pickup_lift),
    dropoff: accessSide(a.dropoff_floor, a.dropoff_lift),
    parking: !parking ? "" : paid ? parking : "Note added. You'll see it once the booking fee is paid.",
  };
}

/** Vehicle name for display, never a raw code such as 7_5_tonne. `names` maps code → name. */
export function jobVehicleName(job: any, names: Record<string, string>): string {
  if (job?.requested_vehicle_name) return String(job.requested_vehicle_name);
  const key = String(job?.vehicle_required || "");
  if (key) {
    return names[key] || key.replace(/(\d)_(\d)/g, "$1.$2").replace(/_/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase());
  }
  return String(job?.recommended_vehicle || "");
}
