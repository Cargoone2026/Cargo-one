/**
 * PostJobScreen — full 5-step native customer wizard.
 * 1:1 port of frontend/src/pages/portal/customer/PostJob.jsx. Preserves
 * every field, every state, every backend contract:
 *   1. What are you shipping? (category + title + description)
 *   2. Route (pickup + dropoff via native AddressAutocomplete + Mapbox)
 *   3. Details (weight / dims / items / dates / loading aids)
 *   4. Vehicle (auto-recommend or explicit pick)
 *   5. Pricing & Review (bidding vs fixed, live fee preview, submit)
 *
 * Photos: web supports up to 4 pickup photos via `<PhotoUpload>`; the
 * native photo picker requires `expo-image-picker` and is out of scope
 * for this parity pass. The step-1 photo section is intentionally
 * absent in native and will land in a follow-up commit that pulls in
 * the picker. Every OTHER field is fully implemented.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  ChevronLeft,
  Truck,
  Package as PackageIcon,
  Sparkles,
  Megaphone,
  Tag,
  Check,
  Navigation as NavIcon,
  Clock,
  PoundSterling,
  Plane,
} from "lucide-react-native";
import { SharedAPI, CustomerAPI, QuoteEstimate, FeePreview } from "@cargoone/core";
import type { RootStackParamList } from "../App";
import { DatePickerField } from "../components/DatePickerField";
import { colors, radius, typography } from "../theme";
import {
  Caption,
  IconButton,
  Input,
  Label,
  Page,
  PrimaryButton,
  ProgressBar,
  SummaryRow,
} from "../ui";
import { useShellMenu } from "../components/AppShell";
import { AddressAutocomplete, PlaceResult } from "../components/AddressAutocomplete";
import { RouteMap } from "../components/RouteMap";
import { JobPhotoUploader } from "../components/JobPhotos";

const STEP_COUNT = 5;
const NOT_SURE_KEY = "__not_sure__";
// 2a — large loads + specialist-only vehicles (Bid Jobs only, no suggested price).
const SPECIALIST_VEHICLES = ["low_loader", "boat_transporter", "horsebox"];
const HEAVY_SPECIALIST_CATEGORIES = ["boats_marine", "machinery_plant", "agricultural", "shipping_containers", "static_caravans", "cars_vehicles", "vans", "caravans"];
const HEAVY_SPECIALIST_MIN_KG = 1840;
const LIMITS = { weight: 44000, lengthCm: 2500, widthCm: 500, heightCm: 500 };

// Customers type sizes in cm; the API and pricing keep metres.
const cmToM = (v: string) => (!v || !(Number(v) > 0) ? "" : String(Number(v) / 100));
const mToCm = (v: number) => String(Math.round(Number(v) * 10000) / 100);

function volumeFromDims(l: string, w: string, h: string): number | null {
  const ln = Number(l), wn = Number(w), hn = Number(h);
  if (ln > 0 && wn > 0 && hn > 0) return Number((ln * wn * hn).toFixed(2));
  return null;
}
function fmtDur(mins: number | null | undefined) {
  if (mins == null) return "—";
  if (mins < 60) return `${Math.round(mins)}m`;
  const h = Math.floor(mins / 60), m = Math.round(mins % 60);
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function PostJobScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "PostJob">>();
  const rebook = route?.params?.rebookFromJob as any | undefined;
  const { openDrawer, showMenu } = useShellMenu();

  const [step, setStep] = useState(1);
  const [categories, setCategories] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);

  const [categoryKey, setCategoryKey] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pickup, setPickup] = useState<PlaceResult | null>(null);
  const [dropoff, setDropoff] = useState<PlaceResult | null>(null);
  const [quote, setQuote] = useState<QuoteEstimate | null>(null);
  // Last successful distance/time, kept across failed quotes until an address changes.
  const [routeInfo, setRouteInfo] = useState<{ distance_miles: number; duration_minutes: number } | null>(null);
  const routeRef = useRef(routeInfo);
  routeRef.current = routeInfo;
  const [routeFailed, setRouteFailed] = useState(false);
  const [loadTooLarge, setLoadTooLarge] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [routeRetryTick, setRouteRetryTick] = useState(0);

  const [weightKg, setWeightKg] = useState("");
  const [lengthCm, setLengthCm] = useState("");
  const [widthCm, setWidthCm] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const lengthM = cmToM(lengthCm);
  const widthM = cmToM(widthCm);
  const heightM = cmToM(heightCm);
  const [itemCount, setItemCount] = useState("");
  const [needsForklift, setNeedsForklift] = useState(false);
  const [needsLoadingHelp, setNeedsLoadingHelp] = useState(false);
  const [collectionDate, setCollectionDate] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [photos] = useState<string[]>([]);
  const [photoIds, setPhotoIds] = useState<string[]>([]);
  const [driverNotes, setDriverNotes] = useState("");

  const [vehicleKey, setVehicleKey] = useState("");
  const [pricingType, setPricingType] = useState<"bidding" | "fixed">("bidding");
  const [fixedPrice, setFixedPrice] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [feePreview, setFeePreview] = useState<FeePreview | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    SharedAPI.categories().then((c) => {
      setCategories(Array.isArray(c) ? c : []);
      if (Array.isArray(c) && c.length > 0 && !categoryKey) setCategoryKey(c[0].key);
    });
    SharedAPI.vehicles().then((v) => setVehicles(Array.isArray(v) ? v : []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Rebook prefill — mirrors web BookingDetail goRebook + PostJob rebook read.
  // Runs once on mount when the caller passes a source job. Creates a new
  // booking on submit; never mutates the source (cancelled) booking.
  const [rebookApplied, setRebookApplied] = useState(false);
  useEffect(() => {
    if (rebookApplied || !rebook) return;
    if (rebook.title) setTitle(String(rebook.title));
    if (rebook.description) setDescription(String(rebook.description));
    if (rebook.category_key) setCategoryKey(String(rebook.category_key));
    if (rebook.pickup_lat != null && rebook.pickup_lng != null) {
      setPickup({
        lat: rebook.pickup_lat, lng: rebook.pickup_lng,
        address: rebook.pickup_address || "", town: rebook.pickup_town || "",
        postcode: rebook.pickup_postcode || "", country: rebook.pickup_country || "",
      } as any);
    }
    if (rebook.dropoff_lat != null && rebook.dropoff_lng != null) {
      setDropoff({
        lat: rebook.dropoff_lat, lng: rebook.dropoff_lng,
        address: rebook.dropoff_address || "", town: rebook.dropoff_town || "",
        postcode: rebook.dropoff_postcode || "", country: rebook.dropoff_country || "",
      } as any);
    }
    if (rebook.weight_kg != null) setWeightKg(String(rebook.weight_kg));
    if (rebook.dimensions_l_m != null) setLengthCm(mToCm(rebook.dimensions_l_m));
    if (rebook.dimensions_w_m != null) setWidthCm(mToCm(rebook.dimensions_w_m));
    if (rebook.dimensions_h_m != null) setHeightCm(mToCm(rebook.dimensions_h_m));
    if (rebook.item_count != null) setItemCount(String(rebook.item_count));
    if (rebook.needs_forklift) setNeedsForklift(true);
    if (rebook.needs_loading_help) setNeedsLoadingHelp(true);
    if (rebook.vehicle_required || rebook.recommended_vehicle) {
      setVehicleKey(String(rebook.vehicle_required || NOT_SURE_KEY));
    }
    if (rebook.pricing_type === "fixed" && rebook.fixed_price != null) {
      setPricingType("fixed");
      setFixedPrice(String(rebook.fixed_price));
    }
    setRebookApplied(true);
  }, [rebook, rebookApplied]);

  const isSpecialist = SPECIALIST_VEHICLES.includes(vehicleKey) || Number(weightKg) > 3500 || Number(widthM) > 2.55
    || (HEAVY_SPECIALIST_CATEGORIES.includes(categoryKey) && Number(weightKg) > HEAVY_SPECIALIST_MIN_KG);
  const wideLoad = Number(widthM) > 2.55;
  const limitError =
    Number(weightKg) > LIMITS.weight ? "Weight must be 44,000 kg or less."
      : Number(lengthCm) > LIMITS.lengthCm ? "Length must be 25 m (2,500 cm) or less."
      : Number(widthCm) > LIMITS.widthCm ? "Width must be 5 m (500 cm) or less."
      : Number(heightCm) > LIMITS.heightCm ? "Height must be 5 m (500 cm) or less." : null;
  useEffect(() => {
    if (isSpecialist && pricingType !== "bidding") setPricingType("bidding");
  }, [isSpecialist, pricingType]);

  const selectedCategory = useMemo(
    () => categories.find((c) => c.key === categoryKey) || null,
    [categories, categoryKey],
  );
  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.key === vehicleKey) || null,
    [vehicles, vehicleKey],
  );

  useEffect(() => {
    setRouteInfo(null);
    setRouteFailed(false);
  }, [pickup?.lat, pickup?.lng, dropoff?.lat, dropoff?.lng]);

  // Live quote — same guard as web: only fire when both lat/lng are valid.
  useEffect(() => {
    const pickupOk =
      pickup && Number.isFinite(Number(pickup.lat)) && Number.isFinite(Number(pickup.lng));
    const dropoffOk =
      dropoff && Number.isFinite(Number(dropoff.lat)) && Number.isFinite(Number(dropoff.lng));
    setQuoteError(null);
    if (!pickupOk || !dropoffOk || !categoryKey || isSpecialist) {
      setQuote(null);
      if (isSpecialist) setLoadTooLarge(false);
      return;
    }
    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    const vol = volumeFromDims(lengthM, widthM, heightM);
    const params = {
      pickup_lat: pickup!.lat,
      pickup_lng: pickup!.lng,
      dropoff_lat: dropoff!.lat,
      dropoff_lng: dropoff!.lng,
      category: categoryKey,
      pickup_country_code: pickup!.country_code,
      dropoff_country_code: dropoff!.country_code,
      weight_kg: weightKg || null,
      volume_m3: vol,
      item_count: Number(itemCount) >= 1 ? Math.round(Number(itemCount)) : null,
      needs_forklift: needsForklift ? "true" : null,
      needs_loading_help: needsLoadingHelp ? "true" : null,
    };
    const onOk = (q: QuoteEstimate) => {
      setQuote(q);
      setLoadTooLarge(false);
      setQuoteError(null);
      if (q?.distance_miles != null && q?.duration_minutes != null) {
        setRouteInfo({ distance_miles: q.distance_miles, duration_minutes: q.duration_minutes });
        setRouteFailed(false);
      }
    };
    (async () => {
      try {
        const q = await SharedAPI.quoteEstimate(params);
        if (!cancelled) onOk(q);
      } catch (e: any) {
        if (cancelled) return;
        setQuote(null);
        setLoadTooLarge(OVER_LIMIT_CODES.has(e?.code));
        setQuoteError(quoteErrorText(e));
        if (routeRef.current) return;
        // No previous distance/time: one retry of the same request after ~2 s.
        retryTimer = setTimeout(async () => {
          try {
            const q = await SharedAPI.quoteEstimate(params);
            if (!cancelled) onOk(q);
          } catch (e: any) {
            if (cancelled) return;
            setLoadTooLarge(OVER_LIMIT_CODES.has(e?.code));
            setQuoteError(quoteErrorText(e));
            if (!routeRef.current) setRouteFailed(true);
          }
        }, 2000);
      }
    })();
    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [pickup, dropoff, categoryKey, weightKg, lengthM, widthM, heightM, itemCount, needsForklift, needsLoadingHelp, routeRetryTick, isSpecialist]);

  const retryRoute = () => {
    setRouteFailed(false);
    setRouteRetryTick((t) => t + 1);
  };

  const previewCharge = useMemo(() => {
    if (pricingType === "fixed" && fixedPrice) return Number(fixedPrice);
    if (pricingType === "bidding" && maxBudget) return Number(maxBudget);
    if (quote?.suggested_price) return quote.suggested_price;
    return 0;
  }, [pricingType, fixedPrice, maxBudget, quote]);

  useEffect(() => {
    if (step !== 5 || previewCharge <= 0) {
      setFeePreview(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const r = await SharedAPI.feePreview(previewCharge);
        if (!cancelled) setFeePreview(r);
      } catch {
        if (!cancelled) setFeePreview(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [step, previewCharge]);

  const canNext1 = !!categoryKey && title.trim().length > 0;
  const canNext2 = !!pickup && !!dropoff;
  const canNext3 = !!collectionDate && !!deliveryDate && !limitError;
  const canNext4 = !!vehicleKey;
  const canSubmit = pricingType === "fixed" ? !!fixedPrice && Number(fixedPrice) > 0 : true;

  async function submit() {
    setErr(null);
    if (!pickup || !dropoff) return setErr("Please choose pickup and delivery addresses");
    if (!selectedCategory) return setErr("Please choose a service category");
    setLoading(true);
    try {
      const effectiveVehicleKey =
        vehicleKey !== NOT_SURE_KEY
          ? vehicleKey
          : // Not sure: leave it empty so the server uses the vehicle its price is based on. Specialist and vehicle loads keep the category's default.
            isSpecialist || HEAVY_SPECIALIST_CATEGORIES.includes(categoryKey)
            ? selectedCategory?.default_vehicles?.[0] || ""
            : "";
      const body: any = {
        title: title.trim(),
        category: selectedCategory.key,
        description: description.trim(),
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
        photos: photos,
        photo_ids: photoIds,
        driver_notes: driverNotes.trim() || null,
      };
      const job: any = await CustomerAPI.createJob(body);
      if (pricingType === "bidding") {
        nav.replace("Bids", { jobId: job.id });
      } else {
        nav.replace("JobDetail", { jobId: job.id });
      }
    } catch (e: any) {
      setErr(e?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  }

  const backOrPrev = () => (step > 1 ? setStep((s) => s - 1) : nav.goBack());

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Page testID="customer-post-job">
        {/* Header */}
        <View style={styles.header}>
          <IconButton onPress={backOrPrev} testID="post-job-back" accessibilityLabel="Back">
            <ChevronLeft size={20} color={colors.ink} />
          </IconButton>
          <Text style={[typography.h1, { flex: 1 }]}>Post a Job</Text>
          <View style={styles.stepPill}>
            <Text style={{ fontSize: 12, fontWeight: "700", color: colors.inkMuted }}>
              Step {step}/{STEP_COUNT}
            </Text>
          </View>
          {showMenu ? (
            <Pressable onPress={openDrawer} style={{ marginLeft: 4 }}>
              <View style={styles.menuLines}>
                <View style={styles.menuLine} />
                <View style={styles.menuLine} />
                <View style={styles.menuLine} />
              </View>
            </Pressable>
          ) : null}
        </View>
        <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
          <ProgressBar progress={step / STEP_COUNT} />
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}>
          {step === 1 && (
            <View testID="postjob-step-1">
              <Text style={typography.h1}>What are you shipping?</Text>
              <Text style={[typography.bodyMuted, { marginTop: 4 }]}>Pick a service category and give it a title.</Text>
              <View style={styles.catGrid}>
                {categories.map((c) => {
                  const active = c.key === categoryKey;
                  return (
                    <Pressable
                      key={c.key}
                      onPress={() => setCategoryKey(c.key)}
                      testID={`postjob-cat-${c.key}`}
                      style={[styles.catTile, active && styles.catTileActive]}
                    >
                      {active ? (
                        <View style={styles.catCheck}>
                          <Check size={12} color="#FFFFFF" />
                        </View>
                      ) : null}
                      <View style={styles.catIcon}>
                        <PackageIcon size={16} color={colors.ink} />
                      </View>
                      <Text style={styles.catLabel} numberOfLines={2}>
                        {c.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Label>Job title</Label>
              <Input value={title} onChangeText={setTitle} placeholder="e.g. 3-seater sofa delivery" testID="postjob-title-input" />
              <Label>Description</Label>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Add details, notes, or special requirements"
                placeholderTextColor={colors.inkMuted}
                multiline
                testID="postjob-desc-input"
                style={styles.textarea}
              />
              <View style={{ marginTop: 12 }}>
                <Text style={[typography.micro, { marginBottom: 6 }]}>Photos (recommended)</Text>
                <Text style={[typography.small, { marginBottom: 6 }]} testID="postjob-photos-helper">Photos help drivers check the job and give you accurate offers.</Text>
                <JobPhotoUploader ids={photoIds} onIds={setPhotoIds} testID="postjob-photos" />
              </View>
              <Label>{`Notes for drivers (optional, ${driverNotes.length}/1000)`}</Label>
              <TextInput
                value={driverNotes}
                onChangeText={setDriverNotes}
                maxLength={1000}
                placeholder="Access, parking, anything the driver should know. Contact details can't be shared before booking."
                placeholderTextColor={colors.inkMuted}
                multiline
                testID="postjob-driver-notes"
                style={styles.textarea}
              />
            </View>
          )}

          {step === 2 && (
            <View testID="postjob-step-2">
              <Text style={typography.h1}>Route</Text>
              <Text style={[typography.bodyMuted, { marginTop: 4, marginBottom: 12 }]}>
                Search pickup and delivery addresses.
              </Text>
              <AddressAutocomplete label="Pickup address" value={pickup} onSelect={setPickup} testID="pickup-address-picker" />
              <AddressAutocomplete label="Delivery address" value={dropoff} onSelect={setDropoff} testID="dropoff-address-picker" />
              {pickup && dropoff ? (
                <View style={{ marginTop: 8, gap: 12 }} testID="route-preview">
                  <RouteMap
                    pickup={{ lat: pickup.lat, lng: pickup.lng, label: "Pickup" }}
                    dropoff={{ lat: dropoff.lat, lng: dropoff.lng, label: "Dropoff" }}
                    summary={
                      routeInfo && !quote?.requires_manual_review
                        ? {
                            pickupTown: pickup.town,
                            dropoffTown: dropoff.town,
                            distanceMiles: routeInfo.distance_miles,
                            durationMinutes: routeInfo.duration_minutes,
                          }
                        : { pickupTown: pickup.town, dropoffTown: dropoff.town }
                    }
                  />
                  {quote?.requires_manual_review ? (
                    <View style={styles.warnBanner} testID="intl-route-banner">
                      <Plane size={18} color="#B45309" />
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 14, fontWeight: "600", color: "#78350F" }}>
                          International route: {quote.origin_country} → {quote.destination_country}
                        </Text>
                        <Text style={{ fontSize: 13, color: "#78350F", marginTop: 2 }}>
                          {quote.manual_review_message || "Our team will provide a bespoke quote within one business day."}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                  {(quote || routeInfo) && !quote?.requires_manual_review ? (
                    <View style={{ flexDirection: "row", gap: 8 }}>
                      {routeInfo ? (
                        <>
                          <QuoteStat Icon={NavIcon} label="Distance" value={`${routeInfo.distance_miles} mi`} />
                          <QuoteStat Icon={Clock} label="Est. time" value={fmtDur(routeInfo.duration_minutes)} />
                        </>
                      ) : null}
                      {quote ? (
                        <QuoteStat Icon={PoundSterling} label="Guide price" value={`£${quote.suggested_price}`} />
                      ) : null}
                    </View>
                  ) : null}
                  {quote && !quote.requires_manual_review ? (
                    <Caption>A rough guide from distance and vehicle size. Drivers set their own prices, which can be higher or lower.</Caption>
                  ) : null}
                  {routeFailed && !routeInfo ? <RouteRetry onPress={retryRoute} /> : null}
                  {quoteError ? <Text style={styles.quoteError} testID="postjob-quote-error">{quoteError}</Text> : null}
                </View>
              ) : null}
            </View>
          )}

          {step === 3 && (
            <View testID="postjob-step-3">
              <Text style={typography.h1}>Details</Text>
              <Text style={[typography.bodyMuted, { marginTop: 4, marginBottom: 12 }]}>
                These help us match you to the right vehicle & price.
              </Text>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <Label>Weight (kg)</Label>
                  <Input value={weightKg} onChangeText={setWeightKg} placeholder="e.g. 250" keyboardType="numeric" testID="postjob-weight-input" />
                </View>
                <View style={{ flex: 1 }}>
                  <Label>Item count</Label>
                  <Input value={itemCount} onChangeText={setItemCount} placeholder="e.g. 3" keyboardType="numeric" testID="postjob-item-count" />
                </View>
              </View>
              <Text style={[typography.strong, { marginTop: 12, marginBottom: 6, fontSize: 13 }]}>
                Approximate dimensions (cm)
              </Text>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <Label>Length</Label>
                  <Input value={lengthCm} onChangeText={setLengthCm} placeholder="120" keyboardType="decimal-pad" testID="postjob-length" />
                </View>
                <View style={{ flex: 1 }}>
                  <Label>Width</Label>
                  <Input value={widthCm} onChangeText={setWidthCm} placeholder="80" keyboardType="decimal-pad" testID="postjob-width" />
                </View>
                <View style={{ flex: 1 }}>
                  <Label>Height</Label>
                  <Input value={heightCm} onChangeText={setHeightCm} placeholder="90" keyboardType="decimal-pad" testID="postjob-height" />
                </View>
              </View>
              <Text style={[typography.small, { marginTop: 6 }]}>Up to 44,000 kg and 2,500 × 500 × 500 cm (25 × 5 × 5 m).</Text>
              {limitError ? (
                <Text style={{ marginTop: 6, color: colors.errorInk, fontSize: 13, fontWeight: "600" }} testID="postjob-limit-error">{limitError}</Text>
              ) : null}
              {isSpecialist ? <SpecialistNote wide={wideLoad} testID="postjob-specialist-note" /> : null}
              <View style={{ marginTop: 12, gap: 8 }}>
                <Toggle
                  label="Forklift / loading equipment available?"
                  value={needsForklift}
                  onChange={setNeedsForklift}
                  testID="postjob-forklift"
                />
                <Toggle
                  label="Loading assistance required (tail lift, extra hands)?"
                  value={needsLoadingHelp}
                  onChange={setNeedsLoadingHelp}
                  testID="postjob-loading-help"
                />
              </View>
              <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
                <View style={{ flex: 1 }}>
                  <DatePickerField
                    label="Collection date"
                    value={collectionDate}
                    onChange={setCollectionDate}
                    testID="postjob-collection-date"
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <DatePickerField
                    label="Delivery date"
                    value={deliveryDate}
                    onChange={setDeliveryDate}
                    minDate={collectionDate || undefined}
                    testID="postjob-delivery-date"
                  />
                </View>
              </View>
              {loadTooLarge ? <LoadTooLargeNote testID="postjob-load-too-large-step3" /> : null}
            </View>
          )}

          {step === 4 && (
            <View testID="postjob-step-4">
              <Text style={typography.h1}>Which vehicle do you need?</Text>
              <Text style={[typography.bodyMuted, { marginTop: 4, marginBottom: 12 }]}>
                Choose one, or let our engine recommend the right vehicle.
              </Text>
              <VehicleTile
                active={vehicleKey === NOT_SURE_KEY}
                onPress={() => setVehicleKey(NOT_SURE_KEY)}
                name="Not sure — recommend for me"
                description="We'll suggest suitable vehicles based on your load."
                highlight
                Icon={Sparkles}
                testID="veh-not-sure"
              />
              {vehicles.map((v) => (
                <VehicleTile
                  key={v.key}
                  active={vehicleKey === v.key}
                  onPress={() => setVehicleKey(v.key)}
                  name={v.name}
                  description={v.description}
                  Icon={Truck}
                  testID={`veh-${v.key}`}
                />
              ))}
            </View>
          )}

          {step === 5 && (
            <View testID="postjob-step-5">
              <Text style={typography.h1}>Pricing &amp; Review</Text>
              <Text style={[typography.bodyMuted, { marginTop: 4, marginBottom: 12 }]}>
                Choose how you want to price, then review your job.
              </Text>
              <View style={styles.pricingTabs}>
                <PriceTab active={pricingType === "bidding"} onPress={() => setPricingType("bidding")} Icon={Megaphone} label="Open to Bids" testID="pricing-bidding-tab" />
                {!isSpecialist ? (
                  <PriceTab active={pricingType === "fixed"} onPress={() => setPricingType("fixed")} Icon={Tag} label="Fixed Price" testID="pricing-fixed-tab" />
                ) : null}
              </View>
              {pricingType === "fixed" ? (
                <>
                  <Label>Driver charge (£)</Label>
                  <Input
                    value={fixedPrice}
                    onChangeText={setFixedPrice}
                    placeholder={quote?.suggested_price ? String(quote.suggested_price) : "e.g. 150"}
                    keyboardType="decimal-pad"
                    testID="postjob-fixed-price"
                  />
                </>
              ) : (
                <>
                  <Label>Max driver charge (£, optional)</Label>
                  <Input
                    value={maxBudget}
                    onChangeText={setMaxBudget}
                    placeholder={quote?.suggested_price ? String(quote.suggested_price) : "e.g. 250"}
                    keyboardType="decimal-pad"
                    testID="postjob-max-budget"
                  />
                </>
              )}

              {isSpecialist ? <SpecialistNote wide={wideLoad} testID="postjob-specialist-note-review" /> : null}
              <View style={[styles.summaryCard, { marginTop: 16 }]} testID="postjob-summary">
                <Text style={typography.micro}>Quote Summary</Text>
                <View style={{ marginTop: 8 }}>
                  <SummaryRow label="Service" value={selectedCategory?.name || "—"} />
                  <SummaryRow label="Vehicle" value={selectedVehicle?.name || "—"} />
                  <SummaryRow label="Distance" value={routeInfo ? `${routeInfo.distance_miles} miles` : "—"} />
                  <SummaryRow label="Journey time" value={routeInfo ? fmtDur(routeInfo.duration_minutes) : "—"} />
                  {routeFailed && !routeInfo ? <RouteRetry onPress={retryRoute} /> : null}
                  {loadTooLarge ? <LoadTooLargeNote testID="postjob-load-too-large" /> : null}
                  {quoteError ? <Text style={styles.quoteError} testID="postjob-summary-quote-error">{quoteError}</Text> : null}
                  <View style={styles.divider} />
                  <SummaryRow label="Driver charge" value={previewCharge ? `£${previewCharge.toFixed(2)}` : "—"} emphasise />
                  <SummaryRow
                    label="CargoOne booking fee"
                    value={feePreview ? `£${feePreview.booking_fee.toFixed(2)}` : "£—"}
                    testID="postjob-summary-booking-fee"
                  />
                  <View style={styles.divider} />
                  <SummaryRow
                    label="Total booking price"
                    value={feePreview ? `£${feePreview.customer_total.toFixed(2)}` : "£—"}
                    big
                    testID="postjob-summary-total"
                  />
                </View>
                <Text style={[typography.small, { marginTop: 12, lineHeight: 18 }]}>
                  Nothing is charged now. You pay the booking fee by card once a driver is agreed, and the driver's price on delivery.
                </Text>
              </View>
              {err ? (
                <Text style={{ marginTop: 8, color: colors.errorInk, fontSize: 13 }} testID="postjob-error">
                  {err}
                </Text>
              ) : null}
            </View>
          )}
        </ScrollView>

        {/* Sticky footer */}
        <View style={styles.footer}>
          {step < STEP_COUNT ? (
            <PrimaryButton
              title="Continue"
              onPress={() => setStep((s) => s + 1)}
              disabled={
                step === 1 ? !canNext1 : step === 2 ? !canNext2 : step === 3 ? !canNext3 : !canNext4
              }
              testID="postjob-next-button"
            />
          ) : (
            <PrimaryButton title="Post Job" onPress={submit} loading={loading} disabled={!canSubmit} testID="postjob-submit-button" />
          )}
        </View>
      </Page>
    </KeyboardAvoidingView>
  );
}

/* ---------------- leaf components ---------------- */

// Over-limit PricingError codes from /quote/estimate (display only).
const OVER_LIMIT_CODES = new Set(["vehicle_capacity_exceeded", "weight_too_large", "volume_too_large", "too_many_items"]);

// Real pricing errors show the server's message; over-limit and network keep their own notes.
function quoteErrorText(e: any): string | null {
  if (OVER_LIMIT_CODES.has(e?.code) || e?.code === "network") return null;
  return e?.message || "We couldn't price this job automatically. Please check the weight and sizes, or email admin@cargoone.co.uk and we'll help.";
}

function LoadTooLargeNote({ testID }: { testID: string }) {
  return (
    <View
      testID={testID}
      style={{ marginTop: 8, padding: 10, borderRadius: radius.base, borderWidth: 1, borderColor: "#FCA5A5", backgroundColor: "#FEF2F2" }}
    >
      <Text style={{ color: "#B91C1C", fontSize: 13, lineHeight: 18 }}>
        This load is too large for our vehicles. Check your dimensions are in centimetres (e.g. 120 × 100 × 100).
      </Text>
    </View>
  );
}

function SpecialistNote({ wide, testID }: { wide: boolean; testID: string }) {
  return (
    <View testID={testID} style={{ marginTop: 8, padding: 12, borderRadius: radius.base, backgroundColor: "#FEF3C7" }}>
      <Text style={{ color: "#92400E", fontSize: 13, fontWeight: "700" }}>Specialist vehicle needed{wide ? " · Wide load" : ""}</Text>
      <Text style={{ color: "#92400E", fontSize: 13, marginTop: 2 }}>Specialist hauliers will send you their own prices.</Text>
    </View>
  );
}

function RouteRetry({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} testID="postjob-route-retry" accessibilityRole="button">
      <Text style={{ color: colors.brand, fontSize: 13, fontWeight: "600", marginTop: 6 }}>
        Couldn't calculate distance, tap to retry
      </Text>
    </Pressable>
  );
}

function QuoteStat({ Icon, label, value }: { Icon: any; label: string; value: string }) {
  return (
    <View style={{ flex: 1, borderRadius: radius.base, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, padding: 10, alignItems: "center", gap: 6 }}>
      <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.bgSecondary, alignItems: "center", justifyContent: "center" }}>
        <Icon size={14} color={colors.ink} />
      </View>
      <Text style={{ fontSize: 14, fontWeight: "700", color: colors.ink }}>{value}</Text>
      <Text style={{ fontSize: 11, color: colors.inkMuted }}>{label}</Text>
    </View>
  );
}

function Toggle({ label, value, onChange, testID }: { label: string; value: boolean; onChange: (v: boolean) => void; testID?: string }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      testID={testID}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: 12,
          borderRadius: radius.base,
          borderWidth: 1,
          borderColor: value ? colors.ink : colors.border,
          backgroundColor: value ? colors.ink : colors.bg,
        },
      ]}
    >
      <Text style={{ fontSize: 13, fontWeight: "500", color: value ? "#FFFFFF" : colors.ink, flex: 1 }}>{label}</Text>
      <View style={{ width: 40, height: 24, borderRadius: 12, padding: 2, backgroundColor: value ? colors.brand : colors.border, alignItems: value ? "flex-end" : "flex-start" }}>
        <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: "#FFFFFF" }} />
      </View>
    </Pressable>
  );
}

function VehicleTile({
  active,
  onPress,
  name,
  description,
  Icon,
  highlight,
  testID,
}: {
  active: boolean;
  onPress: () => void;
  name: string;
  description?: string;
  Icon: any;
  highlight?: boolean;
  testID?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={[
        styles.vehTile,
        active && { borderColor: colors.brand },
        highlight && !active && { borderColor: colors.brand, borderStyle: "dashed", backgroundColor: "#FFF7ED" },
      ]}
    >
      <View style={[styles.vehIcon, active && { backgroundColor: colors.brand }]}>
        <Icon size={20} color={active ? "#FFFFFF" : colors.brand} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: "600", color: active ? colors.brand : colors.ink }}>{name}</Text>
        {description ? <Text style={[typography.small, { marginTop: 2 }]} numberOfLines={2}>{description}</Text> : null}
      </View>
    </Pressable>
  );
}

function PriceTab({ active, onPress, Icon, label, testID }: { active: boolean; onPress: () => void; Icon: any; label: string; testID?: string }) {
  return (
    <Pressable onPress={onPress} testID={testID} style={[styles.priceTab, active && styles.priceTabActive]}>
      <Icon size={16} color={active ? "#FFFFFF" : colors.inkMuted} />
      <Text style={{ fontSize: 14, fontWeight: "600", color: active ? "#FFFFFF" : colors.inkMuted }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  quoteError: { color: colors.errorInk, fontSize: 13, marginTop: 8 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 8,
  },
  stepPill: {
    backgroundColor: colors.bgSecondary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  menuLines: { gap: 4, width: 20, height: 20, justifyContent: "center" },
  menuLine: { width: 18, height: 2, backgroundColor: colors.ink, borderRadius: 2 },
  catGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  catTile: {
    width: "31%",
    padding: 10,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    gap: 6,
    minHeight: 92,
  },
  catTileActive: { borderColor: colors.ink, backgroundColor: "#FAFAFA" },
  catCheck: {
    position: "absolute",
    right: 8,
    top: 8,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  catIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: colors.bgSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  catLabel: { fontSize: 12, fontWeight: "600", color: colors.ink, lineHeight: 15 },
  textarea: {
    minHeight: 88,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.base,
    padding: 12,
    fontSize: 14,
    color: colors.ink,
    backgroundColor: colors.bg,
    textAlignVertical: "top",
  },
  warnBanner: {
    flexDirection: "row",
    gap: 8,
    padding: 12,
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: "#F59E0B",
    backgroundColor: "#FFFBEB",
  },
  vehTile: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    marginBottom: 8,
    alignItems: "flex-start",
  },
  vehIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.bgSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  pricingTabs: {
    flexDirection: "row",
    backgroundColor: colors.bgSecondary,
    borderRadius: 999,
    padding: 4,
    gap: 4,
    marginBottom: 12,
  },
  priceTab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 999,
    paddingVertical: 8,
  },
  priceTabActive: { backgroundColor: colors.ink },
  summaryCard: {
    padding: 16,
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
  },
  divider: { height: 1, backgroundColor: colors.hairline, marginVertical: 8 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === "ios" ? 24 : 12,
  },
});
