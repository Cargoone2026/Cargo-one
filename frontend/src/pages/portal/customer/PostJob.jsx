import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ChevronLeft,
  Package,
  Sparkles,
  Megaphone,
  Tag,
  Navigation,
  Clock,
  PoundSterling,
  Plane,
  Truck,
  Check,
} from "lucide-react";
import { api } from "@/lib/api";
import { useCategories, useVehicles, requestRecommendation } from "@/hooks/useCatalog";
import { Button } from "@/components/ui-portal/Button";
import { Input } from "@/components/ui-portal/Input";
import { AddressAutocomplete } from "@/components/ui-portal/AddressAutocomplete";
import { PhotoUpload } from "@/components/ui-portal/PhotoUpload";
import { JobPhotoUploader } from "@/components/ui-portal/JobPhotos";
import { RouteMap } from "@/components/ui-portal/RouteMap";
import { trackConversion } from "@/lib/analytics";
import { useAuth } from "@/context/AuthContext";
import { QuoteAccountStep } from "@/components/ui-portal/QuoteAccountStep";
// R48 — leaf components extracted out of this file. Behaviour unchanged;
// see `./postjob/` for the widgets and metadata.
import {
  volumeFromDims,
  fmtDur,
  cmToM,
  mToCm,
  QuoteStat,
  Toggle,
  VehicleCard,
  PriceTab,
  SummaryRow,
  FixedPriceNudge,
  CATEGORY_META,
} from "./postjob";

const STEP_COUNT = 5;
const NOT_SURE_KEY = "__not_sure__";
// 2a — large loads + specialist-only vehicles (Bid Jobs only, no suggested price).
const SPECIALIST_VEHICLES = ["low_loader", "boat_transporter", "horsebox"];
// Same items as backend services/pricing.py HEAVY_SPECIALIST_CATEGORIES (catalogue keys): over 1,840 kg = specialist.
const HEAVY_SPECIALIST_CATEGORIES = ["boats_marine", "machinery_plant", "agricultural", "shipping_containers", "static_caravans", "cars_vehicles", "vans", "caravans"];
const HEAVY_SPECIALIST_MIN_KG = 1840;
const LIMITS = { weight: 44000, lengthCm: 2500, widthCm: 500, heightCm: 500 };

export default function CustomerPostJob({ guest = false }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isGuest = guest && user?.role !== "customer";
  const canPrice = !isGuest;
  const [showAccount, setShowAccount] = useState(false);
  const { data: categories, loading: catLoading } = useCategories();
  const { data: vehicles, loading: vehLoading } = useVehicles();

  const [step, setStep] = useState(1);
  const [categoryKey, setCategoryKey] = useState(params.get("category") || "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState([]);
  const [photoIds, setPhotoIds] = useState([]);
  const [driverNotes, setDriverNotes] = useState("");
  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);
  const [quote, setQuote] = useState(null);
  const [quoteError, setQuoteError] = useState(null);

  const [weightKg, setWeightKg] = useState("");
  const [lengthCm, setLengthCm] = useState("");
  const [widthCm, setWidthCm] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const lengthM = cmToM(lengthCm);
  const widthM = cmToM(widthCm);
  const limitError =
    Number(weightKg) > LIMITS.weight ? "Weight must be 44,000 kg or less."
      : Number(lengthCm) > LIMITS.lengthCm ? "Length must be 25 m (2,500 cm) or less."
      : Number(widthCm) > LIMITS.widthCm ? "Width must be 5 m (500 cm) or less."
      : Number(heightCm) > LIMITS.heightCm ? "Height must be 5 m (500 cm) or less." : null;
  const heightM = cmToM(heightCm);
  const [itemCount, setItemCount] = useState("");
  const [needsForklift, setNeedsForklift] = useState(false);
  const [needsLoadingHelp, setNeedsLoadingHelp] = useState(false);
  const [collectionDate, setCollectionDate] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");

  const [vehicleKey, setVehicleKey] = useState("");
  const isSpecialist = SPECIALIST_VEHICLES.includes(vehicleKey) || Number(weightKg) > 3500 || Number(widthM) > 2.55 ||
    (HEAVY_SPECIALIST_CATEGORIES.includes(categoryKey) && Number(weightKg) > HEAVY_SPECIALIST_MIN_KG);
  const [recs, setRecs] = useState(null);
  const [recLoading, setRecLoading] = useState(false);
  const [recError, setRecError] = useState(null);

  const [pricingType, setPricingType] = useState("bidding");
  const [fixedPrice, setFixedPrice] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [feePreview, setFeePreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const selectedCategory = useMemo(
    () => categories.find((c) => c.key === categoryKey) || null,
    [categories, categoryKey],
  );
  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.key === vehicleKey) || null,
    [vehicles, vehicleKey],
  );

  useEffect(() => {
    if (!categoryKey && categories.length > 0) setCategoryKey(categories[0].key);
  }, [categories, categoryKey]);

  // R49 — Rebook prefill. When the customer taps "Rebook this job" on a
  // cancelled scheduled booking, the referrer stashed the cancelled job's
  // parameters in sessionStorage and navigated here with `?rebook=1`.
  // Hydrate the wizard state once, then clear the payload so a manual
  // refresh doesn't re-apply it.
  useEffect(() => {
    try {
      if (params.get("rebook") !== "1") return;
      const raw = sessionStorage.getItem("cargoone.rebook.payload");
      if (!raw) return;
      const payload = JSON.parse(raw);
      const job = payload?.job || {};
      if (job.title) setTitle(job.title);
      if (job.description) setDescription(job.description);
      if (job.category) setCategoryKey(job.category);
      if (job.pickup_lat != null && job.pickup_lng != null) {
        setPickup({
          lat: job.pickup_lat,
          lng: job.pickup_lng,
          address: job.pickup_address || job.pickup_town || "",
          town: job.pickup_town || "",
        });
      }
      if (job.dropoff_lat != null && job.dropoff_lng != null) {
        setDropoff({
          lat: job.dropoff_lat,
          lng: job.dropoff_lng,
          address: job.dropoff_address || job.dropoff_town || "",
          town: job.dropoff_town || "",
        });
      }
      if (job.weight_kg != null) setWeightKg(String(job.weight_kg));
      if ((job.dimensions_l_m ?? job.length_m) != null) setLengthCm(mToCm(job.dimensions_l_m ?? job.length_m));
      if ((job.dimensions_w_m ?? job.width_m) != null) setWidthCm(mToCm(job.dimensions_w_m ?? job.width_m));
      if ((job.dimensions_h_m ?? job.height_m) != null) setHeightCm(mToCm(job.dimensions_h_m ?? job.height_m));
      if (job.item_count != null) setItemCount(String(job.item_count));
      if (job.needs_forklift) setNeedsForklift(true);
      if (job.needs_loading_help) setNeedsLoadingHelp(true);
      if (job.collection_date) setCollectionDate(job.collection_date);
      if (job.delivery_date) setDeliveryDate(job.delivery_date);
      if (job.recommended_vehicle_key) setVehicleKey(job.recommended_vehicle_key);
      if (job.pricing_type) setPricingType(job.pricing_type);
      if (job.fixed_price != null) setFixedPrice(String(job.fixed_price));
      if (job.max_budget != null) setMaxBudget(String(job.max_budget));
    } catch (_e) {
      // ignore malformed payloads
    } finally {
      try {
        sessionStorage.removeItem("cargoone.rebook.payload");
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Homepage quick-start prefill: addresses come from sessionStorage, never the URL.
  useEffect(() => {
    if (params.get("quickstart") !== "1") return;
    try {
      const qs = JSON.parse(sessionStorage.getItem("cargoone_quickstart") || "null") || {};
      const ok = (o) => o && typeof o.lat === "number" && typeof o.lng === "number";
      if (ok(qs.pickup)) setPickup(qs.pickup);
      if (ok(qs.dropoff)) setDropoff(qs.dropoff);
    } catch (_e) {
      // ignore
    }
    try {
      sessionStorage.removeItem("cargoone_quickstart");
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live quote — matches the Expo dependency shape exactly.
  // R47 — Guard against unresolved addresses. If the user has typed an
  // address string but the geocoder hasn't returned a lat/lng yet, DO NOT
  // fire the request (the backend rejects `undefined` coord params and
  // the entire Quote Summary silently blanks to `—`).
  useEffect(() => {
    const pickupOk =
      pickup &&
      Number.isFinite(Number(pickup.lat)) &&
      Number.isFinite(Number(pickup.lng));
    const dropoffOk =
      dropoff &&
      Number.isFinite(Number(dropoff.lat)) &&
      Number.isFinite(Number(dropoff.lng));
    setQuoteError(null);
    if (!pickupOk || !dropoffOk || !categoryKey || !canPrice || isSpecialist) {
      setQuote(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const parts = [
          `pickup_lat=${pickup.lat}`,
          `pickup_lng=${pickup.lng}`,
          `dropoff_lat=${dropoff.lat}`,
          `dropoff_lng=${dropoff.lng}`,
          `category=${encodeURIComponent(categoryKey)}`,
        ];
        if (pickup.country_code) parts.push(`pickup_country_code=${pickup.country_code}`);
        if (dropoff.country_code) parts.push(`dropoff_country_code=${dropoff.country_code}`);
        if (weightKg) parts.push(`weight_kg=${weightKg}`);
        const vol = volumeFromDims(lengthM, widthM, heightM);
        if (vol) parts.push(`volume_m3=${vol}`);
        if (Number(itemCount) >= 1) parts.push(`item_count=${Math.round(Number(itemCount))}`);
        if (needsForklift) parts.push("needs_forklift=true");
        if (needsLoadingHelp) parts.push("needs_loading_help=true");
        const q = await api(`/quote/estimate?${parts.join("&")}`);
        if (!cancelled) setQuote(q);
      } catch (e) {
        if (!cancelled) {
          setQuote(null);
          const d = e?.payload?.detail;
          setQuoteError((d && typeof d === "object" ? d.message : typeof d === "string" ? d : null)
            || "We couldn't price this job automatically. Please check the weight and sizes, or email admin@cargoone.co.uk and we'll help.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pickup, dropoff, categoryKey, weightKg, lengthM, widthM, heightM, itemCount, needsForklift, needsLoadingHelp, canPrice, isSpecialist]);
  useEffect(() => {
    if (isSpecialist && pricingType !== "bidding") setPricingType("bidding");
  }, [isSpecialist, pricingType]);

  const previewCharge = useMemo(() => {
    if (pricingType === "fixed" && fixedPrice) return Number(fixedPrice);
    if (pricingType === "bidding" && maxBudget) return Number(maxBudget);
    if (quote?.suggested_price) return quote.suggested_price;
    return 0;
  }, [pricingType, fixedPrice, maxBudget, quote]);

  useEffect(() => {
    if (step !== 5 || previewCharge <= 0 || !canPrice) {
      setFeePreview(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const r = await api(
          `/booking-fees/preview?driver_charge=${encodeURIComponent(previewCharge)}`,
        );
        if (!cancelled) setFeePreview(r);
      } catch {
        if (!cancelled) setFeePreview(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [step, previewCharge, canPrice]);

  const requestRec = useCallback(async () => {
    if (!selectedCategory) return;
    setRecLoading(true);
    setRecError(null);
    try {
      const res = await requestRecommendation({
        category_key: selectedCategory.key,
        weight_kg: weightKg ? Number(weightKg) : null,
        volume_m3: volumeFromDims(lengthM, widthM, heightM),
        dimensions_l_m: lengthM ? Number(lengthM) : null,
        dimensions_w_m: widthM ? Number(widthM) : null,
        dimensions_h_m: heightM ? Number(heightM) : null,
        item_count: itemCount ? Number(itemCount) : null,
        needs_forklift: needsForklift,
        needs_loading_help: needsLoadingHelp,
      });
      setRecs(res.recommendations || []);
    } catch (e) {
      setRecError(e?.message || "Could not fetch recommendations");
    } finally {
      setRecLoading(false);
    }
  }, [selectedCategory, weightKg, lengthM, widthM, heightM, itemCount, needsForklift, needsLoadingHelp]);

  useEffect(() => {
    // R47 — Refetch recommendations whenever the category (or its cargo
    // fingerprint) changes. Previously this only fired on `step === 4`
    // transitions, so a customer who went back from step 5 and switched
    // category kept seeing recs cached from the FIRST category (e.g.
    // "Recovery Truck (recommended)" for a Parcels job). Clearing recs on
    // categoryKey change also prevents the summary from showing stale text.
    setRecs(null);
    if (vehicleKey === NOT_SURE_KEY && selectedCategory) {
      requestRec();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryKey, weightKg, lengthM, widthM, heightM, itemCount,
       needsForklift, needsLoadingHelp, vehicleKey]);

  const canNext1 = !!categoryKey && title.trim().length > 0;
  const canNext2 = !!pickup && !!dropoff;
  const canNext3 = !!collectionDate && !!deliveryDate && !limitError;
  const canNext4 = !!vehicleKey && (vehicleKey !== NOT_SURE_KEY || !!recs);
  const canSubmit = pricingType === "fixed" ? !!fixedPrice && Number(fixedPrice) > 0 : true;

  const effectiveVehicleKey =
    vehicleKey === NOT_SURE_KEY
      ? recs?.[0]?.key || selectedCategory?.default_vehicles?.[0] || ""
      : vehicleKey;

  async function submit() {
    setErr(null);
    if (!pickup || !dropoff) return setErr("Please choose pickup and delivery addresses");
    if (!selectedCategory) return setErr("Please choose a service category");
    setLoading(true);
    try {
      const body = {
        title: title.trim(),
        category: selectedCategory.key,
        description: description.trim(),
        photos,
        photo_ids: photoIds,
        driver_notes: driverNotes.trim() || null,
        pickup_address: pickup.formatted_address,
        pickup_town: pickup.town || pickup.formatted_address.split(",").pop()?.trim() || "",
        pickup_lat: pickup.lat,
        pickup_lng: pickup.lng,
        pickup_postcode: pickup.postcode || null,
        pickup_region: pickup.region || null,
        pickup_country: pickup.country || null,
        pickup_country_code: pickup.country_code || null,
        pickup_place_id: pickup.place_id || null,
        dropoff_address: dropoff.formatted_address,
        dropoff_town: dropoff.town || dropoff.formatted_address.split(",").pop()?.trim() || "",
        dropoff_lat: dropoff.lat,
        dropoff_lng: dropoff.lng,
        dropoff_postcode: dropoff.postcode || null,
        dropoff_region: dropoff.region || null,
        dropoff_country: dropoff.country || null,
        dropoff_country_code: dropoff.country_code || null,
        dropoff_place_id: dropoff.place_id || null,
        weight_kg: weightKg ? Number(weightKg) : null,
        dimensions: [lengthM, widthM, heightM].filter(Boolean).join("×") || null,
        // Round 15 — persist the individual dimension components + item
        // count + loading-aid flags so JobExtras can render the full
        // "Booking details" chip row on the customer job detail and the
        // driver's offer card. Previously these were captured in state but
        // never posted, so forklift / loading-help / L·W·H chips silently
        // never appeared on scheduled (bid + fixed) jobs.
        dimensions_l_m: lengthM ? Number(lengthM) : null,
        dimensions_w_m: widthM ? Number(widthM) : null,
        dimensions_h_m: heightM ? Number(heightM) : null,
        volume_m3: volumeFromDims(lengthM, widthM, heightM),
        item_count: itemCount ? Number(itemCount) : null,
        needs_forklift: needsForklift,
        needs_loading_help: needsLoadingHelp,
        collection_date: collectionDate,
        delivery_date: deliveryDate,
        pricing_type: pricingType,
        fixed_price: pricingType === "fixed" ? Number(fixedPrice) : null,
        max_budget: maxBudget ? Number(maxBudget) : null,
        vehicle_required: effectiveVehicleKey || null,
      };
      const job = await api("/jobs", { method: "POST", body });
      trackConversion("job_posted", { booking_type: pricingType === "fixed" ? "fixed" : "bid" });
      navigate(`/customer/job/${job.id}`, { replace: true });
    } catch (e) {
      setErr(e?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  }

  function continueAsGuest() {
    setErr(null);
    if (!pickup || !dropoff) return setErr("Please choose pickup and delivery addresses");
    if (!selectedCategory) return setErr("Please choose a service category");
    setShowAccount(true);
  }

  if (guest && showAccount) {
    const summary = [
      selectedCategory?.name || title,
      `${pickup?.town || pickup?.formatted_address || ""} → ${dropoff?.town || dropoff?.formatted_address || ""}`,
      collectionDate,
    ].filter(Boolean).join(" · ");
    return <QuoteAccountStep summary={summary} onCustomer={() => setShowAccount(false)} onBack={() => setShowAccount(false)} />;
  }

  return (
    <div className="min-h-screen bg-white" data-testid="customer-post-job">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 pt-6 md:px-8">
        <button
          type="button"
          onClick={() => (step > 1 ? setStep((s) => s - 1) : guest && !(window.history.state?.idx > 0) ? navigate("/") : navigate(-1))}
          data-testid="post-job-back"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F4] hover:bg-[#E5E7EB]"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5 text-[#111111]" />
        </button>
        <h1 className="flex-1 text-[22px] font-bold tracking-tight text-[#111111]">
          Post a Job
        </h1>
        <span className="rounded-full bg-[#F4F4F4] px-3 py-1 text-[12px] font-semibold text-[#6B7280]">
          Step {step}/{STEP_COUNT}
        </span>
      </header>

      {/* Progress bar */}
      <div className="mx-4 mt-3 h-1 rounded-full bg-[#F4F4F4] md:mx-8">
        <div
          className="h-1 rounded-full bg-[#D62828] transition-all"
          style={{ width: `${(step / STEP_COUNT) * 100}%` }}
        />
      </div>

      {/* Body */}
      <div className="mx-auto max-w-[720px] px-4 pt-4 pb-32 md:px-8">
        {step === 1 && (
          <section data-testid="postjob-step-1">
            <h2 className="text-[24px] font-bold text-[#111111]">
              What are you shipping?
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Pick a service category and give it a title.
            </p>
            {catLoading ? (
              <p className="mt-4 text-[13px] text-[#6B7280]">Loading categories…</p>
            ) : (
              <div
                className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3"
                role="radiogroup"
                aria-label="Service category"
                data-testid="postjob-category-grid"
              >
                {categories.map((c) => {
                  const active = c.key === categoryKey;
                  const meta = CATEGORY_META[c.key] || {};
                  const Icon = meta.icon || Package;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setCategoryKey(c.key)}
                      data-testid={`postjob-cat-${c.key}`}
                      className={[
                        "relative flex flex-col items-start gap-2 rounded-2xl border p-3 text-left transition",
                        active
                          ? "border-neutral-900 bg-neutral-50 ring-2 ring-neutral-900"
                          : "border-[#E5E7EB] bg-white hover:border-neutral-300",
                      ].join(" ")}
                    >
                      {active ? (
                        <span
                          className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-white"
                          aria-hidden="true"
                        >
                          <Check className="h-3 w-3" />
                        </span>
                      ) : null}
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[13px] font-semibold leading-tight text-neutral-900">
                        {c.name}
                      </span>
                      {meta.hint ? (
                        <span className="text-[11px] leading-tight text-neutral-500">
                          {meta.hint}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="mt-6 space-y-3">
              <Input
                label="Job title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 3-seater sofa delivery"
                testID="postjob-title-input"
              />
              <label className="block">
                <span className="mb-1 block text-[13px] font-semibold text-[#111111]">
                  Description
                </span>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add details, notes, or special requirements"
                  data-testid="postjob-desc-input"
                  className="w-full resize-none rounded-[12px] border border-[#E5E7EB] bg-white px-3 py-2 text-[14px] text-[#111111] outline-none focus:border-[#111111]"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[13px] font-semibold text-[#111111]">
                  Photos <span className="font-normal text-[#6B7280]">(recommended)</span>
                </span>
                <span className="mb-2 block text-[12px] text-[#6B7280]" data-testid="postjob-photos-helper">Photos help drivers check the job and give you accurate offers.</span>
                <JobPhotoUploader ids={photoIds} onIds={setPhotoIds} testId="postjob-photos" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[13px] font-semibold text-[#111111]">
                  Notes for drivers <span className="font-normal text-[#6B7280]">(optional, {driverNotes.length}/1000)</span>
                </span>
                <textarea rows={3} maxLength={1000} value={driverNotes} onChange={(e) => setDriverNotes(e.target.value)}
                  placeholder="Access, parking, anything the driver should know. Contact details can't be shared before booking."
                  data-testid="postjob-driver-notes" className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-[14px]" />
              </label>
            </div>
          </section>
        )}

        {step === 2 && (
          <section data-testid="postjob-step-2">
            <h2 className="text-[24px] font-bold text-[#111111]">Route</h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Search pickup and delivery addresses.
            </p>
            <div className="mt-4">
              <AddressAutocomplete
                label="Pickup address"
                value={pickup}
                placeholder="Search for pickup address"
                onSelect={setPickup}
                testID="pickup-address-picker"
              />
              <AddressAutocomplete
                label="Delivery address"
                value={dropoff}
                placeholder="Search for delivery address"
                onSelect={setDropoff}
                testID="dropoff-address-picker"
              />
            </div>
            {pickup && dropoff && (
              <div className="mt-4 space-y-3" data-testid="route-preview">
                <RouteMap
                  pickup={{ lat: pickup.lat, lng: pickup.lng, label: "Pickup" }}
                  dropoff={{ lat: dropoff.lat, lng: dropoff.lng, label: "Dropoff" }}
                  height={180}
                  summary={
                    quote && !quote.requires_manual_review
                      ? {
                          pickupTown: pickup?.town || pickup?.name,
                          dropoffTown: dropoff?.town || dropoff?.name,
                          distanceMiles: quote.distance_miles,
                          durationMinutes: quote.duration_minutes,
                        }
                      : {
                          pickupTown: pickup?.town || pickup?.name,
                          dropoffTown: dropoff?.town || dropoff?.name,
                        }
                  }
                />
                {quote?.requires_manual_review ? (
                  <div
                    className="flex items-start gap-3 rounded-[12px] border border-[#F59E0B] bg-[#FFFBEB] p-3"
                    data-testid="intl-route-banner"
                  >
                    <Plane className="mt-0.5 h-5 w-5 text-[#B45309]" />
                    <div className="flex-1">
                      <p className="text-[14px] font-semibold text-[#78350F]">
                        International route: {quote.origin_country} →{" "}
                        {quote.destination_country}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#78350F]">
                        {quote.manual_review_message ||
                          "Our team will provide a bespoke quote within one business day."}
                      </p>
                    </div>
                  </div>
                ) : null}
                {isGuest ? <GuestPriceNote /> : null}
                {quote && !quote.requires_manual_review ? (
                  <div className="grid grid-cols-3 gap-2">
                    <QuoteStat
                      Icon={Navigation}
                      label="Distance"
                      value={`${quote.distance_miles} mi`}
                    />
                    <QuoteStat
                      Icon={Clock}
                      label="Est. time"
                      value={fmtDur(quote.duration_minutes)}
                    />
                    <QuoteStat
                      Icon={PoundSterling}
                      label="Guide price"
                      value={`£${quote.suggested_price}`}
                    />
                  </div>
                ) : null}
                {quote && !quote.requires_manual_review ? (
                  <p className="text-[13px] text-[#6B7280]" data-testid="postjob-guide-price-note">
                    A rough guide from distance and vehicle size. Drivers set their own prices, which can be higher or lower.
                  </p>
                ) : null}
                {quoteError ? (
                  <p className="text-[13px] text-[#DC2626]" data-testid="postjob-quote-error">{quoteError}</p>
                ) : null}
              </div>
            )}
          </section>
        )}

        {step === 3 && (
          <section data-testid="postjob-step-3">
            <h2 className="text-[24px] font-bold text-[#111111]">Details</h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              These help us match you to the right vehicle & price.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Input
                label="Weight (kg)"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="e.g. 250"
                inputMode="numeric"
                testID="postjob-weight-input"
              />
              <Input
                label="Item count"
                value={itemCount}
                onChange={(e) => setItemCount(e.target.value)}
                placeholder="e.g. 3"
                inputMode="numeric"
                testID="postjob-item-count"
              />
            </div>
            <p className="mt-2 mb-1 text-[13px] font-semibold text-[#111111]">
              Approximate dimensions (cm)
            </p>
            <div className="grid grid-cols-3 gap-3">
              <Input label="Length" value={lengthCm} onChange={(e) => setLengthCm(e.target.value)} placeholder="120" inputMode="decimal" testID="postjob-length" />
              <Input label="Width" value={widthCm} onChange={(e) => setWidthCm(e.target.value)} placeholder="80" inputMode="decimal" testID="postjob-width" />
              <Input label="Height" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} placeholder="90" inputMode="decimal" testID="postjob-height" />
            </div>
            <p className="mt-1 text-[12px] text-[#6B7280]">Up to 44,000 kg and 2,500 × 500 × 500 cm (25 × 5 × 5 m).</p>
            {limitError ? <p className="mt-1 text-[13px] font-semibold text-[#DC2626]" data-testid="postjob-limit-error">{limitError}</p> : null}
            {isSpecialist ? (
              <div className="mt-2 rounded-[12px] bg-[#FEF3C7] p-3 text-[13px] text-[#92400E]" data-testid="postjob-specialist-note">
                <p className="font-semibold">
                  Specialist vehicle needed{Number(widthM) > 2.55 ? " · Wide load" : ""}
                </p>
                <p>Specialist hauliers will send you their own prices.</p>
              </div>
            ) : null}
            <div className="mt-3 space-y-2">
              <Toggle
                label="Forklift or loading equipment available at pickup / drop-off?"
                value={needsForklift}
                onChange={setNeedsForklift}
                testID="postjob-forklift"
              />
              <Toggle
                label="Loading assistance required (e.g. tail lift, extra hands)?"
                value={needsLoadingHelp}
                onChange={setNeedsLoadingHelp}
                testID="postjob-loading-help"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Input
                label="Collection date"
                type="date"
                value={collectionDate}
                onChange={(e) => setCollectionDate(e.target.value)}
                testID="postjob-collection-date"
              />
              <Input
                label="Delivery date"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                testID="postjob-delivery-date"
              />
            </div>
          </section>
        )}

        {step === 4 && (
          <section data-testid="postjob-step-4">
            <h2 className="text-[24px] font-bold text-[#111111]">
              Which vehicle do you need?
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Choose one, or let our engine recommend the right vehicle.
            </p>
            {vehLoading ? (
              <p className="mt-4 text-[13px] text-[#6B7280]">Loading vehicles…</p>
            ) : (
              <div className="mt-4 space-y-2">
                <VehicleCard
                  active={vehicleKey === NOT_SURE_KEY}
                  onPress={() => setVehicleKey(NOT_SURE_KEY)}
                  name="Not Sure — Recommend for me"
                  description="We'll suggest 2–4 suitable vehicles based on your load."
                  Icon={Sparkles}
                  highlight
                  testID="veh-not-sure"
                />
                {vehicles.map((v) => (
                  <VehicleCard
                    key={v.key}
                    active={vehicleKey === v.key}
                    onPress={() => setVehicleKey(v.key)}
                    name={v.name}
                    description={v.description}
                    Icon={Truck}
                    testID={`veh-${v.key}`}
                  />
                ))}
              </div>
            )}
            {vehicleKey === NOT_SURE_KEY && (
              <div className="mt-4 rounded-[12px] border border-[#E5E7EB] bg-[#FFF7ED] p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#D62828]" />
                  <p className="text-[15px] font-semibold text-[#111111]">
                    Recommended for your load
                  </p>
                </div>
                {recLoading ? (
                  <p className="text-[13px] text-[#6B7280]">Analysing your load…</p>
                ) : recError ? (
                  <p className="text-[13px] text-[#DC2626]">{recError}</p>
                ) : recs && recs.length > 0 ? (
                  <ul className="space-y-2">
                    {recs.map((r) => (
                      <li
                        key={r.key}
                        className={`flex items-start gap-3 rounded-[10px] border p-3 ${
                          r.is_best_match
                            ? "border-[#D62828] bg-white"
                            : "border-[#E5E7EB] bg-white"
                        }`}
                      >
                        <Truck className="mt-0.5 h-5 w-5 text-[#D62828]" />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[14px] font-semibold text-[#111111]">
                              {r.name}
                            </p>
                            <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.6px] text-[#B01F1F]">
                              {r.recommendation_label}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[12px] text-[#6B7280]">
                            {r.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[13px] text-[#6B7280]">
                    No suggestions available.
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        {step === 5 && (
          <section data-testid="postjob-step-5">
            <h2 className="text-[24px] font-bold text-[#111111]">
              Pricing &amp; Review
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Choose how you want to price, then review your job.
            </p>
            <div className="mt-4 flex rounded-full bg-[#F4F4F4] p-1">
              <PriceTab
                active={pricingType === "bidding"}
                onClick={() => setPricingType("bidding")}
                Icon={Megaphone}
                label="Open to Bids"
                testID="pricing-bidding-tab"
              />
              {!isSpecialist ? (
                <PriceTab
                  active={pricingType === "fixed"}
                  onClick={() => setPricingType("fixed")}
                  Icon={Tag}
                  label="Fixed Price"
                  testID="pricing-fixed-tab"
                />
              ) : null}
            </div>
            <div className="mt-3">
              {pricingType === "fixed" ? (
                <Input
                  label="Driver charge (£)"
                  value={fixedPrice}
                  onChange={(e) => setFixedPrice(e.target.value)}
                  placeholder={quote?.suggested_price ? String(quote.suggested_price) : "e.g. 150"}
                  inputMode="decimal"
                  testID="postjob-fixed-price"
                />
              ) : (
                <Input
                  label="Max driver charge (£, optional)"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  placeholder={quote?.suggested_price ? String(quote.suggested_price) : "e.g. 250"}
                  inputMode="decimal"
                  testID="postjob-max-budget"
                />
              )}
              <FixedPriceNudge
                pricingType={pricingType}
                value={pricingType === "fixed" ? fixedPrice : maxBudget}
                suggested={quote?.suggested_price}
              />
            </div>

            {isGuest ? <div className="mt-4"><GuestPriceNote /></div> : null}
            {quoteError ? (
              <p className="mt-2 text-[13px] text-[#DC2626]" data-testid="postjob-summary-quote-error">{quoteError}</p>
            ) : null}
            <div
              className="mt-4 rounded-[16px] border border-[#E5E7EB] bg-white p-4"
              data-testid="postjob-summary"
            >
              <p className="mb-3 text-[13px] font-bold uppercase tracking-[1.2px] text-[#6B7280]">
                Quote Summary
              </p>
              <SummaryRow label="Service" value={selectedCategory?.name || "—"} />
              <SummaryRow
                label="Vehicle"
                value={
                  vehicleKey === NOT_SURE_KEY
                    ? quote?.vehicle && !quote.requires_manual_review
                      ? `${quote.vehicle} (recommended)`
                      : recs && recs[0]
                      ? `${recs[0].name} (recommended)`
                      : "Recommend for me"
                    : selectedVehicle?.name || "—"
                }
              />
              <SummaryRow
                label="Distance"
                value={quote ? `${quote.distance_miles} miles` : "—"}
              />
              <SummaryRow
                label="Journey time"
                value={quote ? fmtDur(quote.duration_minutes) : "—"}
              />
              <div className="my-2 border-t border-[#F3F4F6]" />
              <SummaryRow
                label="Driver charge"
                value={previewCharge ? `£${previewCharge.toFixed(2)}` : "—"}
                emphasise
              />
              <SummaryRow
                label="CargoOne booking fee"
                value={feePreview ? `£${feePreview.booking_fee.toFixed(2)}` : "£—"}
                testID="postjob-summary-booking-fee"
              />
              <div className="my-2 border-t border-[#F3F4F6]" />
              <SummaryRow
                label="Total booking price"
                value={feePreview ? `£${feePreview.customer_total.toFixed(2)}` : "£—"}
                emphasise
                big
                testID="postjob-summary-total"
              />
              <p className="mt-3 text-[12px] leading-relaxed text-[#6B7280]">
                Nothing is charged now. You pay the booking fee by card once a driver
                is agreed, and the driver's price on delivery.
              </p>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-[10px] bg-[#FFF7ED] p-3">
              {pricingType === "bidding" ? (
                <Megaphone className="h-5 w-5 text-[#D62828]" />
              ) : (
                <Tag className="h-5 w-5 text-[#D62828]" />
              )}
              <p className="flex-1 text-[13px] text-[#111111]">
                {pricingType === "bidding"
                  ? "Drivers will now submit bids for this delivery."
                  : "The first suitable driver can accept this delivery."}
              </p>
            </div>
            {err ? (
              <p className="mt-2 text-[13px] text-[#DC2626]" data-testid="postjob-error">
                {err}
              </p>
            ) : null}
          </section>
        )}
      </div>

      {/* Footer CTA */}
      <div className={guest ? "fixed inset-x-0 bottom-0 border-t border-[#E5E7EB] bg-white/95 backdrop-blur" : "fixed inset-x-0 bottom-16 border-t border-[#E5E7EB] bg-white/95 backdrop-blur lg:bottom-0 lg:left-64"}>
        <div className="mx-auto max-w-[720px] px-4 py-3 md:px-8">
          {step < STEP_COUNT ? (
            <Button
              title="Continue"
              onClick={() => setStep((s) => s + 1)}
              disabled={
                step === 1 ? !canNext1
                  : step === 2 ? !canNext2
                  : step === 3 ? !canNext3
                  : !canNext4
              }
              testID="postjob-next-button"
            />
          ) : isGuest ? (
            <Button
              title="Continue"
              onClick={continueAsGuest}
              disabled={!canSubmit}
              testID="postjob-guest-continue-button"
            />
          ) : (
            <Button
              title="Post Job"
              onClick={submit}
              loading={loading}
              disabled={!canSubmit}
              testID="postjob-submit-button"
            />
          )}
        </div>
      </div>
    </div>
  );
}

function GuestPriceNote() {
  return (
    <p className="rounded-[12px] bg-[#FFF7ED] p-3 text-[13px] text-[#111111]" data-testid="guest-price-note">
      Create a free account (or log in) to see your price estimate and booking fee.
    </p>
  );
}
