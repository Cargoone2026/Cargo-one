import React, { useEffect, useState } from "react";
import { X as XIcon } from "lucide-react";
import { Button } from "@/components/ui-portal/Button";

// Driver-facing wording. Edit presets here only.
export const GENERIC_REJECT_PRESETS = [
  "This document is unclear or cut off. Please upload a clear photo with all edges and details readable.",
];

export const REJECT_PRESETS = {
  driving_licence: [
    "Your driving licence photo is unclear. Please upload a clear photo of your full UK driving licence with all four corners and every detail readable.",
    "Your driving licence has expired. Please upload your current, in-date licence.",
    "Please upload both the front and the back of your driving licence.",
    "A provisional licence cannot be accepted. Please upload your full driving licence.",
    "The name on this licence does not match your account. Please upload your own driving licence.",
  ],
  insurance: [
    "Your insurance has expired. Please upload your current, in-date insurance certificate.",
    "Your insurance must cover hire and reward or courier use. Social, domestic and pleasure or commuting cover is not enough. Please upload a certificate showing business or hire and reward cover.",
    "The vehicle on your insurance does not match your registered vehicle. Please upload the insurance for the vehicle you will use for jobs.",
    "Please upload the full insurance certificate showing your name, the vehicle registration, the cover dates and the type of use.",
  ],
  vehicle_registration: [
    "Please upload a clear photo of your V5C logbook showing the registration, make, model and body type.",
    "Your V5C shows a car, not a van. Please change your vehicle type to Car in your profile, or upload the V5C for the van you will use.",
    "Your V5C does not match the vehicle type in your profile. Please correct your vehicle type or upload the V5C for the right vehicle.",
    "If your vehicle is leased or hired, please upload the lease or hire agreement showing your name and the vehicle registration.",
  ],
  vehicle_photos: [
    "Please upload clear photos of your vehicle from the front, side and back, with the registration plate visible.",
    "Your photos must show the vehicle you will use for jobs, matching your V5C and insurance.",
    "Your photos are unclear or too dark. Please upload clearer photos taken in daylight.",
  ],
  profile_photo: [
    "Your profile photo must be a clear, plain photo of your face. Please remove any logos, company names, phone numbers or social media handles and upload a new photo.",
    "Your profile photo is unclear. Please upload a clear photo of your face looking at the camera, with no sunglasses or hat.",
    "Please upload a photo of yourself, not a vehicle, logo or other image.",
  ],
  proof_of_address: [
    "Please upload a proof of address dated within the last 3 months, such as a utility bill, bank statement or council tax letter.",
    "The name or address on this document does not match your account. Please upload a document showing your name and current address.",
    "This document is unclear or cut off. Please upload a clear photo showing the full page.",
  ],
  goods_in_transit: [
    "Your goods in transit insurance has expired. Please upload your current certificate.",
    "Please upload the full goods in transit certificate showing your name, the cover amount and the dates.",
  ],
  public_liability: [
    "Your public liability insurance has expired. Please upload your current certificate.",
    "Please upload the full public liability certificate showing your name, the cover amount and the dates.",
  ],
};

export const CHANGES_PRESETS = [
  "Please upload your missing documents in the CargoOne app so we can finish checking your account.",
  "Some of your documents could not be accepted. Please check the notes on each document in the app and upload new copies.",
  "Your profile photo must be a clear, plain photo of your face with no logos, company names, phone numbers or social media handles.",
  "Your insurance must cover hire and reward or courier use, not only social, domestic and pleasure or commuting.",
  "The vehicle type in your profile does not match your V5C. Please correct your vehicle type or upload the right V5C.",
];

export const rejectPresetsFor = (docType) => [...(REJECT_PRESETS[docType] || []), ...GENERIC_REJECT_PRESETS];

export function PresetChips({ presets, onPick, testPrefix, active }) {
  return (
    <div className="flex flex-col gap-1.5" data-testid={`${testPrefix}-chips`}>
      {presets.map((p, i) => (
        <button
          key={p}
          type="button"
          onClick={() => onPick(p)}
          data-testid={`${testPrefix}-chip-${i}`}
          className={`rounded-[10px] px-3 py-1.5 text-left text-[12px] leading-snug ${active === p ? "bg-[#111111] text-white" : "bg-[#F4F4F4] text-[#111111] hover:bg-[#E5E7EB]"}`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

export function RejectReasonModal({ docType, docLabel, busy, onCancel, onSubmit }) {
  const presets = rejectPresetsFor(docType);
  const [text, setText] = useState(presets[0]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" role="dialog" aria-modal="true" data-testid="admin-reject-modal">
      <div className="flex max-h-[90vh] w-full flex-col overflow-hidden bg-white sm:max-w-[520px] sm:rounded-[20px]">
        <header className="flex items-center gap-2 border-b border-[#E5E7EB] px-4 py-3">
          <div className="flex-1">
            <p className="text-[11px] font-bold tracking-[1.5px] text-[#D62828]">REJECT DOCUMENT</p>
            <h2 className="text-[18px] font-bold text-[#111111]" data-testid="admin-reject-heading">Reject {docLabel}</h2>
            <p className="text-[12px] text-[#6B7280]">The driver sees this message in their notification.</p>
          </div>
          <button type="button" onClick={onCancel} aria-label="Close" data-testid="admin-reject-close">
            <XIcon className="h-5 w-5 text-[#111111]" />
          </button>
        </header>
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
          <PresetChips presets={presets} onPick={setText} testPrefix="reject-preset" active={text} />
          <label className="block">
            <span className="mb-1 block text-[13px] font-semibold text-[#111111]">Message to driver (≥5 characters)</span>
            <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} data-testid="admin-reject-input" className="w-full resize-none rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-[14px] outline-none focus:border-[#111111]" />
          </label>
        </div>
        <footer className="flex gap-2 border-t border-[#E5E7EB] p-3">
          <Button title="Cancel" variant="ghost" fullWidth={false} onClick={onCancel} testID="admin-reject-cancel" />
          <Button title="Reject document" variant="primary" loading={busy} disabled={text.trim().length < 5} onClick={() => onSubmit(text.trim())} testID="admin-reject-submit" />
        </footer>
      </div>
    </div>
  );
}
