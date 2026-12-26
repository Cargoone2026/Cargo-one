import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCategories } from "@/hooks/useCatalog";
import { AddressAutocomplete } from "@/components/ui-portal/AddressAutocomplete";

export function QuickStartBox() {
  const { data: categories, loading } = useCategories();
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);

  const submit = () => {
    let saved = false;
    if (pickup || dropoff) {
      try {
        sessionStorage.setItem("cargoone_quickstart", JSON.stringify({ pickup: pickup || null, dropoff: dropoff || null }));
        saved = true;
      } catch (e) {
        saved = false;
      }
    }
    const q = new URLSearchParams();
    if (category) q.set("category", category);
    if (saved) q.set("quickstart", "1");
    const qs = q.toString();
    navigate(`/get-quote${qs ? `?${qs}` : ""}`);
  };

  return (
    <div className="rounded-[20px] bg-white p-4 text-left shadow-lg md:p-5" data-testid="quickstart-box">
      <div className="grid grid-cols-1 gap-x-3 md:grid-cols-3">
        <label className="mb-3 block">
          <span className="mb-1 block text-[13px] font-semibold text-[#111111]">What are you moving?</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
            data-testid="qs-category"
            className="w-full rounded-[12px] border border-[#E5E7EB] bg-white px-3 py-3 text-[15px] text-[#111111] hover:border-[#111111]"
          >
            {loading ? (
              <option value="">Loading…</option>
            ) : (
              <>
                <option value="">Choose a service</option>
                {(categories || []).map((c) => (
                  <option key={c.key} value={c.key}>{c.name}</option>
                ))}
              </>
            )}
          </select>
        </label>
        <AddressAutocomplete label="From" value={pickup} placeholder="Collection address or postcode" onSelect={setPickup} testID="qs-from" />
        <AddressAutocomplete label="To" value={dropoff} placeholder="Delivery address or postcode" onSelect={setDropoff} testID="qs-to" />
      </div>
      <button
        type="button"
        onClick={submit}
        data-testid="qs-submit"
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#D62828] px-6 py-3 text-[16px] font-bold text-white transition-colors hover:bg-[#B01F1F]"
      >
        Post your job free
      </button>
      <p className="mt-3 text-[13px] text-[#6B7280]" data-testid="qs-asap-line">
        Need it today?{" "}
        <Link to="/get-quote/asap" className="font-semibold text-[#D62828]" data-testid="qs-asap-transport">ASAP Transport</Link>
        {" · "}
        <Link to="/get-quote/asap?mode=recovery" className="font-semibold text-[#D62828]" data-testid="qs-asap-recovery">ASAP Recovery</Link>
      </p>
    </div>
  );
}
