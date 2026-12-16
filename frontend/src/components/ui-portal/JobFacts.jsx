import React from "react";
import { jobAccess, jobDates } from "@/lib/jobDisplay";

/** Collection and delivery dates. With `access`, also floors, lift and parking (driver pages only). */
export function JobFacts({ job, access = false, paid = false }) {
  const d = jobDates(job);
  const a = access ? jobAccess(job, paid) : {};
  const rows = [
    ["Collection date", d.collection],
    ["Delivery date", d.delivery],
    ["Pickup access", a.pickup],
    ["Drop-off access", a.dropoff],
    ["Parking", a.parking],
  ].filter(([, value]) => value);
  if (!rows.length) return null;
  return (
    <dl className="space-y-2 rounded-[12px] border border-[#E5E7EB] bg-white p-4 text-[14px]" data-testid="job-facts">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt className="shrink-0 text-[#6B7280]">{label}</dt>
          <dd className="min-w-0 break-words text-right font-semibold text-[#111111]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
