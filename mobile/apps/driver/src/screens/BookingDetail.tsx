/**
 * BookingDetailScreen — Driver mobile port of
 * frontend/src/pages/portal/driver/BookingDetail.jsx, following the
 * visual language of Customer BookingDetail.tsx.
 *
 * Three tabs: Overview / Messages / POD. Status progression actions
 * (travelling → arrived → collected → on_route → delivered) and the
 * driver-side cancellation flow (reasons dropdown + explanation) use
 * the EXISTING DriverAPI endpoints:
 *   • GET  /bookings/{id}
 *   • POST /bookings/{id}/status            (progressStatus)
 *   • GET  /bookings/{id}/messages          (bookingMessages)
 *   • POST /bookings/{id}/messages          (postMessage)
 *   • POST /bookings/{id}/messages/mark-read
 *   • GET  /driver/cancel-reasons           (cancelReasons)
 *   • POST /driver/bookings/{id}/cancel     (cancelBooking)
 *   • GET  /bookings/{id}/pod               (fetchPOD)
 *   • POST /bookings/{id}/pod               (uploadPOD, Phase 11)
 *
 * Phase 11: POD capture is now implemented in Driver mobile — photos
 * (expo-image-picker, camera + library), customer signature
 * (react-native-signature-canvas via react-native-webview), optional
 * delivery notes, and best-effort GPS at submit. The backend
 * `POD`/`PODUpload` contract and the resulting `status: "pod_uploaded"`
 * transition are unchanged. See `../components/SignaturePad.tsx`.
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator, Alert, Image, KeyboardAvoidingView, Linking,
  Platform, Pressable, RefreshControl, ScrollView, Text, TextInput, View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  DriverAPI, SharedAPI, type Booking, type DriverMessage, type POD,
} from "@cargoone/core";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import type { RootStackParamList } from "../App";
import {
  Card, Icon, Input, Page, PageHeader, PrimaryButton, SecondaryButton,
  SegmentedTabs, StatusPill,
  colors, radius, space, typography,
} from "../ui";
import { RouteMap, MapFallback } from "../components/RouteMap";
import { SignaturePad } from "../components/SignaturePad";
import { ReasonSheet } from "../components/ReasonSheet";
import { JobFacts } from "../components/JobExtras";
import { hasNavTarget, openNavigation, type NavTarget } from "../lib/navigate";

type P = NativeStackScreenProps<RootStackParamList, "BookingDetail">;
type Tab = "overview" | "messages" | "pod";

// Progression lifecycle used by Driver web BookingDetail.
//
// Backend contract (server.py `update_booking_status`): the only statuses
// accepted by POST /bookings/{id}/status are:
//   travelling, arrived, collected, on_route, delivered, cancelled.
// Driver Web therefore sends `travelling` as the first driver action for a
// `deposit_paid` (or legacy `confirmed`) booking — labelled "Start Trip to
// Pickup". The driver-mobile UI keeps its "Confirm booking" affordance but
// MUST send `travelling` for the same transition, otherwise the backend
// rejects it with 400 "Invalid status" (the ASAP confirm-status bug).
const PROGRESSION: Array<{ from: string; to: string; label: string; icon: React.ComponentProps<typeof Icon>["name"] }> = [
  { from: "deposit_paid",  to: "travelling",  label: "Confirm booking",  icon: "check-circle" },
  { from: "confirmed",     to: "travelling",  label: "Start travelling", icon: "truck" },
  { from: "accepted",      to: "travelling",  label: "Start travelling", icon: "truck" },
  { from: "travelling",    to: "arrived",     label: "Mark arrived",     icon: "map-pin" },
  { from: "arrived",       to: "collected",   label: "Mark collected",   icon: "package" },
  { from: "collected",     to: "on_route",    label: "Start delivery",   icon: "navigation" },
  { from: "on_route",      to: "delivered",   label: "Mark delivered",   icon: "flag" },
];

const TERMINAL_STATUSES = new Set(["cancelled", "cancelled_by_driver", "completed", "pod_uploaded", "delivered"]);

const CANCELLABLE = new Set(["accepted", "deposit_paid", "confirmed", "travelling", "arrived"]);
const ON_BOARD = new Set(["collected", "on_route"]);


export default function BookingDetailScreen({ route, navigation }: P) {
  const { bookingId, initialTab } = route.params;
  const [b, setB] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [tab, setTab] = useState<Tab>(initialTab ?? "overview");
  const [messages, setMessages] = useState<DriverMessage[]>([]);
  const [pod, setPod] = useState<POD | null>(null);
  const [savingStatus, setSavingStatus] = useState(false);
  const [sheet, setSheet] = useState<"cancel" | "problem" | null>(null);
  const [releasing, setReleasing] = useState(false);
  const [vehicleNames, setVehicleNames] = useState<Record<string, string>>({});

  useEffect(() => {
    SharedAPI.vehicles().then((rows) => {
      const m: Record<string, string> = {};
      (rows || []).forEach((v: any) => { if (v?.key) m[v.key] = v.name || v.key; });
      setVehicleNames(m);
    });
  }, []);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      const [bk, msgs, p] = await Promise.all([
        DriverAPI.bookingDetail(bookingId).catch(() => null as Booking | null),
        DriverAPI.bookingMessages(bookingId).catch(() => [] as DriverMessage[]),
        DriverAPI.fetchPOD(bookingId).catch(() => null),
      ]);
      setB(bk && bk.cancelled_at && bk.status !== "cancelled" ? { ...bk, status: "cancelled" } : bk);
      setMessages(Array.isArray(msgs) ? msgs : []);
      setPod(p);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  }, [bookingId]);

  useEffect(() => { load(); }, [load]);

  // Poll while the booking is still live so a customer cancel is picked up.
  const isLive = !!b && !TERMINAL_STATUSES.has(b.status);
  useEffect(() => {
    if (!isLive) return;
    const t = setInterval(() => { DriverAPI.bookingDetail(bookingId).then((bk) => {
      if (bk?.cancelled_at) load();
    }).catch(() => {}); }, 15_000);
    return () => clearInterval(t);
  }, [isLive, bookingId, load]);

  // Mark messages read whenever user switches to the Messages tab.
  useEffect(() => {
    if (tab !== "messages" || !b) return;
    DriverAPI.markMessagesRead(bookingId).catch(() => {});
  }, [tab, b, bookingId]);

  // ASAP live tracking runs app-wide in AsapTrackingBridge.

  const goBack = () => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate("MyJobs"));

  if (loading && !b) {
    return (
      <Page testID="booking-detail-loading" scroll={false}>
        <PageHeader title="Booking" onBack={goBack} />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator color={colors.brand} />
        </View>
      </Page>
    );
  }
  if (!b) {
    return (
      <Page testID="booking-detail-error" scroll={false}>
        <PageHeader title="Booking" onBack={goBack} />
        <View style={{ padding: space[4] }}>
          <Text style={typography.body}>Could not load this booking. Pull to refresh.</Text>
        </View>
      </Page>
    );
  }

  const job = b.job;
  const jx = (job || {}) as any;
  const paid = (b as any).payment_status === "paid";
  const showNav = paid && !TERMINAL_STATUSES.has(b.status) && !b.cancelled_at;
  const pickupNav: NavTarget = { lat: jx.pickup_lat, lng: jx.pickup_lng, address: jx.pickup_address || jx.pickup_postcode };
  const dropoffNav: NavTarget = { lat: jx.dropoff_lat, lng: jx.dropoff_lng, address: jx.dropoff_address || jx.dropoff_postcode };
  const nextStep = paid ? PROGRESSION.find((p) => p.from === b.status) : undefined;
  const awaitingPayment = !paid && !TERMINAL_STATUSES.has(b.status) && !b.cancelled_at;
  const canCancel = paid && CANCELLABLE.has(b.status) && !b.cancelled_at;
  const canRelease = !paid && b.status === "accepted" && !b.cancelled_at && !!b.job_id;
  const canReport = ON_BOARD.has(b.status) && !b.cancelled_at;
  const supportIssue = (b as any).support_issue as { reason_label?: string; created_at?: string } | undefined;
  const vehicleKey = job?.vehicle_required || (job as any)?.recommended_vehicle;
  const vehicleLabel = job?.requested_vehicle_name || (vehicleKey ? vehicleNames[vehicleKey] || humanizeKey(vehicleKey) : null);
  const driverCharge = Number(b.driver_charge ?? job?.accepted_price ?? job?.fixed_price ?? 0);
  const bookingFee = Number(b.booking_fee ?? b.deposit_amount ?? 0);
  const total = Number(b.total_price ?? b.customer_total ?? driverCharge + bookingFee);

  const customer = b.other_party;
  const customerName = customer?.name || "Customer";
  const customerPhone = customer?.phone;

  const advanceStatus = async () => {
    if (!nextStep) return;
    setSavingStatus(true);
    try {
      await DriverAPI.progressStatus(bookingId, nextStep.to);
      await load();
    } catch (e: any) {
      Alert.alert("Could not update", e?.message || "Please try again.");
      load();
    } finally {
      setSavingStatus(false);
    }
  };

  const submitCancel = async (reason: string, note: string) => {
    await DriverAPI.cancelBooking(bookingId, reason, note);
    setSheet(null);
    Alert.alert("Booking cancelled", "The booking has been cancelled.", [
      { text: "OK", onPress: () => navigation.navigate("MyJobs") },
    ]);
  };

  const submitProblem = async (reason: string, note: string) => {
    await DriverAPI.reportProblem(bookingId, reason, note);
    setSheet(null);
    await load();
    Alert.alert("Reported", "Our support team has been alerted and will contact you shortly.");
  };

  const releaseJob = () =>
    Alert.alert(
      "Release this job?",
      "The customer hasn't paid yet. The job goes back on the marketplace and you won't be able to take it again.",
      [
        { text: "Keep job", style: "cancel" },
        {
          text: "Release job", style: "destructive", onPress: async () => {
            setReleasing(true);
            try {
              await DriverAPI.releaseJob(b.job_id!);
              Alert.alert("Job released", "The job is back on the marketplace.", [
                { text: "OK", onPress: () => navigation.navigate("MyJobs") },
              ]);
            } catch (e: any) {
              Alert.alert("Could not release", e?.message || "Please try again.");
            } finally {
              setReleasing(false);
            }
          },
        },
      ],
    );

  return (
    <Page testID="booking-detail-screen" scroll={false}>
      <PageHeader title="Booking" onBack={goBack} right={<StatusPill status={b.status} />} />

      {tab === "messages" ? (
        <MessagesPane
          bookingId={bookingId}
          customerName={customerName}
          messages={messages}
          onSent={(msg) => setMessages((ms) => [...ms, msg])}
          onBackToOverview={() => setTab("overview")}
          tabs={
            <SegmentedTabs
              value={tab}
              onChange={setTab}
              options={[
                { value: "overview", label: "Overview" },
                { value: "messages", label: "Messages" },
                { value: "pod", label: "POD" },
              ]}
              testIDPrefix="booking-tab"
            />
          }
        />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: space[4], paddingBottom: space[8], gap: space[4] }}
          keyboardShouldPersistTaps="handled"
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor={colors.brand} />}
        >
          <SegmentedTabs
            value={tab}
            onChange={setTab}
            options={[
              { value: "overview", label: "Overview" },
              { value: "messages", label: "Messages" },
              { value: "pod", label: "POD" },
            ]}
            testIDPrefix="booking-tab"
          />

          {tab === "overview" ? (
            <>
              <Text style={[typography.pageTitle, { marginTop: 4 }]} numberOfLines={2}>
                {job?.title || "Booking"}
              </Text>

              {/* Map preview — pickup → dropoff. Serves as the Phase-5
                  non-live Active Job Map foundation. Falls back cleanly
                  when the booking's job coords are incomplete. */}
              {job
                && Number.isFinite((job as any).pickup_lat)
                && Number.isFinite((job as any).pickup_lng)
                && Number.isFinite((job as any).dropoff_lat)
                && Number.isFinite((job as any).dropoff_lng) ? (
                <RouteMap
                  testID="booking-detail-map"
                  pickup={{ lat: (job as any).pickup_lat, lng: (job as any).pickup_lng }}
                  dropoff={{ lat: (job as any).dropoff_lat, lng: (job as any).dropoff_lng }}
                  height={220}
                  summary={{
                    pickupTown: job.pickup_town,
                    dropoffTown: job.dropoff_town,
                    distanceMiles: job.distance_miles,
                    durationMinutes: (job as any).duration_minutes,
                  }}
                />
              ) : (
                <MapFallback
                  testID="booking-detail-map-fallback"
                  pickupTown={job?.pickup_town}
                  dropoffTown={job?.dropoff_town}
                />
              )}

              {/* Pickup / Dropoff */}
              <View style={styles.routeCard} testID="booking-route-card">
                <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                  <View style={[styles.dot, { backgroundColor: colors.success }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={typography.micro}>PICKUP</Text>
                    <Text style={typography.strong}>{job?.pickup_town || job?.pickup_address || "—"}</Text>
                    {job?.pickup_address && job?.pickup_town && job.pickup_address !== job.pickup_town ? (
                      <Text style={[typography.caption, { marginTop: 2 }]} numberOfLines={2}>{job.pickup_address}</Text>
                    ) : null}
                    {showNav && hasNavTarget(pickupNav) ? (
                      <NavButton label="Navigate to pickup" onPress={() => openNavigation(pickupNav, "Pickup")} testID="booking-navigate-pickup" />
                    ) : null}
                  </View>
                </View>
                <View style={{ height: 12 }} />
                <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                  <View style={[styles.dot, { backgroundColor: colors.brand }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={typography.micro}>DROPOFF</Text>
                    <Text style={typography.strong}>{job?.dropoff_town || job?.dropoff_address || "—"}</Text>
                    {job?.dropoff_address && job?.dropoff_town && job.dropoff_address !== job.dropoff_town ? (
                      <Text style={[typography.caption, { marginTop: 2 }]} numberOfLines={2}>{job.dropoff_address}</Text>
                    ) : null}
                    {showNav && hasNavTarget(dropoffNav) ? (
                      <NavButton label="Navigate to drop-off" onPress={() => openNavigation(dropoffNav, "Drop-off")} testID="booking-navigate-dropoff" />
                    ) : null}
                  </View>
                </View>
              </View>

              <JobFacts job={job} paid={paid} showLoad={false} />

              {b.cancelled_at ? (
                <View style={styles.cancelledBanner} testID="booking-cancelled-banner">
                  <Icon name="x-circle" size={18} color="#B91C1C" />
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: "#991B1B", fontWeight: "700", fontSize: 14 }}>{cancelledTitle(b)}</Text>
                    <Text style={{ color: "#7F1D1D", fontSize: 13, marginTop: 2 }}>
                      This booking is no longer active. Please don't travel to the pickup.
                    </Text>
                  </View>
                </View>
              ) : null}

              {awaitingPayment ? (
                <Card testID="booking-awaiting-payment" style={{ backgroundColor: "#FEF3C7", borderColor: "#FDE68A" }}>
                  <Text style={{ fontSize: 13, lineHeight: 18, fontWeight: "600", color: "#92400E" }}>
                    Waiting for the customer to pay the booking fee. Once it's paid, you can navigate and start this job.
                  </Text>
                </Card>
              ) : null}

              {/* Status progression CTA */}
              {nextStep ? (
                <PrimaryButton
                  title={nextStep.label}
                  onPress={advanceStatus}
                  loading={savingStatus}
                  testID="booking-advance-status"
                />
              ) : null}

              {/* Handover card */}
              {(b as any).handover ? (
                <Card testID="booking-handover-card" style={{ backgroundColor: "#FFFBEB", borderColor: "#FDE68A" }}>
                  <Text style={typography.micro}>HANDOVER COLLECTION</Text>
                  <Text style={[typography.small, { marginTop: 4 }]}>
                    Collect the items from the previous driver at:
                  </Text>
                  <Text style={[typography.strong, { marginTop: 2 }]}>{(b as any).handover.location?.address || "—"}</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 10 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={typography.caption}>Previous driver</Text>
                      <Text style={typography.strong}>{(b as any).handover.from_driver_name || "Driver"}</Text>
                    </View>
                    {(b as any).handover.from_driver_phone ? (
                      <Pressable
                        onPress={() => Linking.openURL(`tel:${(b as any).handover.from_driver_phone}`)}
                        style={styles.callBtn}
                        testID="booking-handover-call"
                        hitSlop={8}
                      >
                        <Icon name="phone" size={18} color="#FFFFFF" />
                      </Pressable>
                    ) : null}
                  </View>
                  {(b as any).handover.note ? (
                    <Text style={[typography.small, { marginTop: 8 }]} testID="booking-handover-note">
                      Note from CargoOne: {(b as any).handover.note}
                    </Text>
                  ) : null}
                </Card>
              ) : null}

              {/* Customer card */}
              {customer ? (
                <Card testID="booking-customer-card">
                  <Text style={typography.micro}>CUSTOMER</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 8 }}>
                    {customer.profile_photo ? (
                      <Image source={{ uri: customer.profile_photo }} style={styles.customerAvatar} testID="booking-customer-photo" />
                    ) : (
                      <View style={styles.customerAvatar}>
                        <Text style={{ color: "#FFFFFF", fontWeight: "700" }}>
                          {customerName.slice(0, 1).toUpperCase()}
                        </Text>
                      </View>
                    )}
                    <View style={{ flex: 1 }}>
                      <Text style={typography.cardTitle}>{customerName}</Text>
                      {customer.rating != null ? (
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 }}>
                          <Icon name="star" size={12} color={colors.accentDark} />
                          <Text style={typography.small}>{Number(customer.rating).toFixed(1)}</Text>
                        </View>
                      ) : null}
                    </View>
                    {customerPhone ? (
                      <Pressable
                        onPress={() => Linking.openURL(`tel:${customerPhone}`)}
                        testID="booking-call-customer"
                        style={styles.callBtn}
                      >
                        <Icon name="phone" size={20} color="#FFFFFF" />
                      </Pressable>
                    ) : null}
                  </View>
                </Card>
              ) : null}

              {/* Cargo chips */}
              {hasCargoDetails(job) ? (
                <Card testID="booking-cargo-card">
                  <Text style={typography.cardTitle}>Cargo details</Text>
                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
                    {job!.weight_kg ? <Chip icon="package" label={`${job!.weight_kg} kg`} /> : null}
                    {job!.item_count ? <Chip icon="box" label={`${job!.item_count} item${Number(job!.item_count) === 1 ? "" : "s"}`} /> : null}
                    {(job!.dimensions_l_m || job!.dimensions || job!.dimensions_w_m || job!.dimensions_h_m) ? (
                      <Chip icon="maximize" label={`${[job!.dimensions_l_m, job!.dimensions_w_m, job!.dimensions_h_m].some(Boolean) ? `${[job!.dimensions_l_m, job!.dimensions_w_m, job!.dimensions_h_m].filter(Boolean).map((x) => Math.round(Number(x) * 1000) / 10).join(" × ")} cm` : job!.dimensions} L·W·H`} />
                    ) : null}
                    {vehicleLabel ? <Chip icon="truck" label={vehicleLabel} /> : null}
                    {job!.needs_forklift ? <Chip icon="tool" label="Forklift required" warn /> : null}
                    {job!.needs_loading_help ? <Chip icon="users" label="Loading help" warn /> : null}
                  </View>
                </Card>
              ) : null}

              {/* Pricing */}
              <Card testID="booking-pricing-card">
                <Text style={typography.micro}>PAYMENT</Text>
                <View style={{ marginTop: space[2] }}>
                  <PriceRow label="Your earning" value={`£${driverCharge.toFixed(2)}`} strong />
                  <PriceRow label="Cargo One booking fee" value={`£${bookingFee.toFixed(2)}`} muted />
                  <View style={styles.divider} />
                  <PriceRow label="Total booking price" value={`£${total.toFixed(2)}`} />
                </View>
              </Card>

              {/* Cancel / release / report actions */}
              {canCancel ? (
                <SecondaryButton title="Cancel booking" onPress={() => setSheet("cancel")} testID="booking-cancel" />
              ) : null}
              {canRelease ? (
                <SecondaryButton title="Release job" onPress={releaseJob} loading={releasing} testID="booking-release" />
              ) : null}
              {canReport ? (
                supportIssue ? (
                  <Card testID="booking-problem-reported">
                    <Text style={typography.strong}>Problem reported</Text>
                    <Text style={[typography.small, { marginTop: 4 }]}>
                      {supportIssue.reason_label || "Issue"} – our support team will contact you.
                    </Text>
                  </Card>
                ) : (
                  <SecondaryButton title="Report a problem" onPress={() => setSheet("problem")} testID="booking-report-problem" />
                )
              ) : null}
            </>
          ) : (
            // POD tab
            <PODPane
              pod={pod}
              status={b.status}
              paymentStatus={(b as any).payment_status}
              bookingId={bookingId}
              onUploaded={load}
            />
          )}
        </ScrollView>
      )}
      <ReasonSheet
        visible={sheet === "cancel"}
        title="Cancel this job"
        subtitle="Choose a reason. Cancelling may affect your driver account."
        confirmLabel="Cancel job"
        loadReasons={DriverAPI.cancelReasons}
        noteMode="other"
        notePlaceholder="Tell us briefly what happened (required for Other)"
        onSubmit={submitCancel}
        onClose={() => setSheet(null)}
        testID="driver-cancel-sheet"
      />
      <ReasonSheet
        visible={sheet === "problem"}
        title="Report a problem"
        subtitle="Items are on board. Tell support what's wrong and they'll arrange the next steps."
        confirmLabel="Send to support"
        loadReasons={DriverAPI.problemReasons}
        noteMode="always"
        notePlaceholder="Short note for support (required)"
        onSubmit={submitProblem}
        onClose={() => setSheet(null)}
        testID="driver-problem-sheet"
      />
    </Page>
  );
}

function cancelledTitle(b: any): string {
  if (b.cancel_reason === "driver_released") return "You released this job";
  if (b.cancelled_by === "customer") return "Cancelled by customer";
  if (b.cancelled_by === "admin") return "Cancelled by CargoOne";
  return "Booking cancelled";
}

function humanizeKey(k: string): string {
  return k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function hasCargoDetails(job: any): job is NonNullable<Booking["job"]> {
  if (!job) return false;
  return !!(
    job.weight_kg || job.item_count || job.dimensions ||
    job.dimensions_l_m || job.dimensions_w_m || job.dimensions_h_m ||
    job.requested_vehicle_name || job.vehicle_required ||
    job.needs_forklift || job.needs_loading_help
  );
}

function Chip({ icon, label, warn }: { icon: React.ComponentProps<typeof Icon>["name"]; label: string; warn?: boolean }) {
  return (
    <View style={[styles.chip, warn && styles.chipWarn]}>
      <Icon name={icon} size={13} color={warn ? colors.warningInk : colors.ink} />
      <Text style={[styles.chipText, warn && { color: colors.warningInk }]}>{label}</Text>
    </View>
  );
}

function PriceRow({ label, value, strong, muted }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 }}>
      <Text style={{ fontSize: 14, color: muted ? colors.inkMuted : colors.ink, flex: 1 }}>{label}</Text>
      <Text style={{
        fontSize: strong ? 17 : 14,
        fontWeight: strong ? "700" : "500",
        color: muted ? colors.inkMuted : colors.ink,
      }}>{value}</Text>
    </View>
  );
}

function PODPane({
  pod, status, paymentStatus, bookingId, onUploaded,
}: {
  pod: POD | null;
  status: string;
  paymentStatus?: string;
  bookingId: string;
  onUploaded: () => Promise<void> | void;
}) {
  // Phase 11: Driver mobile POD capture — mirrors the Driver Web flow
  // (3 steps + checklist) and submits via DriverAPI.uploadPOD. Backend
  // owns the status transition to "pod_uploaded"; we only POST the
  // POD payload.
  const [photos, setPhotos] = useState<string[]>([]);
  const [signature, setSignature] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // --- Uploaded view (parity with Driver Web uploaded card) --------------
  if (pod) {
    const photos = Array.isArray(pod.photos) ? pod.photos : [];
    return (
      <Card testID="booking-pod-view">
        <View style={styles.podBanner}>
          <Icon name="check-circle" size={20} color={colors.success} />
          <View style={{ flex: 1 }}>
            <Text style={typography.strong}>POD uploaded</Text>
            {pod.created_at ? (
              <Text style={[typography.caption, { marginTop: 2 }]}>
                {new Date(pod.created_at).toLocaleString()}
              </Text>
            ) : null}
          </View>
        </View>

        {pod.notes ? (
          <>
            <Text style={[typography.micro, { marginTop: space[3] }]}>NOTES</Text>
            <Text style={[typography.body, { marginTop: 4, lineHeight: 20 }]}>{pod.notes}</Text>
          </>
        ) : null}

        {pod.lat != null && pod.lng != null ? (
          <>
            <Text style={[typography.micro, { marginTop: space[3] }]}>GPS</Text>
            <Text style={[typography.body, { marginTop: 4 }]}>
              {Number(pod.lat).toFixed(5)}, {Number(pod.lng).toFixed(5)}
            </Text>
          </>
        ) : null}

        {photos.length > 0 ? (
          <>
            <Text style={[typography.micro, { marginTop: space[3] }]}>PHOTOS</Text>
            <View style={styles.podPhotoGrid}>
              {photos.map((p, i) => (
                <Image
                  key={i}
                  source={{ uri: p }}
                  style={styles.podPhoto}
                  testID={`pod-photo-${i}`}
                />
              ))}
            </View>
          </>
        ) : null}

        {pod.signature ? (
          <>
            <Text style={[typography.micro, { marginTop: space[3] }]}>CUSTOMER SIGNATURE</Text>
            <Image
              source={{ uri: pod.signature }}
              style={styles.sigImage}
              testID="pod-signature"
            />
          </>
        ) : null}
      </Card>
    );
  }

  // --- Pre-delivery / unpaid / terminal states ---------------------------
  const paid = paymentStatus === "paid";
  const terminal = ["completed", "cancelled", "cancelled_by_driver"].includes(status);
  const canCapture = paid && !terminal;

  if (!canCapture) {
    return (
      <Card testID="booking-pod-empty">
        <Text style={typography.cardTitle}>Proof of Delivery</Text>
        <Text style={[typography.caption, { marginTop: space[2], lineHeight: 19 }]}>
          {!paid
            ? "The customer hasn't paid yet. POD capture becomes available once the booking is paid."
            : "This booking is no longer active, so POD can't be captured."}
        </Text>
      </Card>
    );
  }

  // --- Capture flow ------------------------------------------------------
  const addFromCamera = async () => {
    setErr(null);
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) {
        setErr("Camera permission is required to add delivery photos.");
        return;
      }
      const res = await ImagePicker.launchCameraAsync({
        base64: true,
        quality: 0.6,
        allowsEditing: false,
      });
      if (res.canceled) return;
      const asset = res.assets?.[0];
      if (asset?.base64) {
        setPhotos((prev) => [...prev, `data:image/jpeg;base64,${asset.base64}`]);
      }
    } catch (e: any) {
      setErr(e?.message || "Couldn't open camera.");
    }
  };

  const addFromLibrary = async () => {
    setErr(null);
    try {
      const perm = Platform.OS === "android" ? { granted: true } : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        setErr("Photo library permission is required to attach photos.");
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        base64: true,
        quality: 0.6,
        allowsMultipleSelection: true,
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
      });
      if (res.canceled) return;
      const next: string[] = [];
      for (const a of res.assets || []) {
        if (a.base64) next.push(`data:image/jpeg;base64,${a.base64}`);
      }
      if (next.length) setPhotos((prev) => [...prev, ...next]);
    } catch (e: any) {
      setErr(e?.message || "Couldn't open photo library.");
    }
  };

  const removePhoto = (i: number) =>
    setPhotos((prev) => prev.filter((_, j) => j !== i));

  const submit = async () => {
    if (photos.length === 0 || !signature) return;
    setSubmitting(true);
    setErr(null);
    try {
      // Best-effort GPS snapshot — Driver Web does the same and swallows
      // failures (POD is still valid without GPS).
      let lat: number | undefined;
      let lng: number | undefined;
      try {
        const perm = await Location.getForegroundPermissionsAsync();
        if (perm.granted) {
          const loc = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
          lat = loc.coords.latitude;
          lng = loc.coords.longitude;
        }
      } catch {
        // ignore — POD is still valid without GPS
      }

      await DriverAPI.uploadPOD(bookingId, {
        photos,
        signature,
        notes: notes.trim() || "Delivered as agreed.",
        lat,
        lng,
      });

      // Clear local state and refresh the booking + POD so the uploaded
      // view takes over this pane.
      setPhotos([]);
      setSignature(null);
      setNotes("");
      await onUploaded();
    } catch (e: any) {
      setErr(e?.message || "Couldn't upload POD. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const disabled = photos.length === 0 || !signature;

  return (
    <>
      <Card>
        <Text style={typography.cardTitle}>Proof of Delivery</Text>
        <Text style={[typography.caption, { marginTop: space[2], lineHeight: 19 }]}>
          Capture delivery photos and the customer signature to finalise this
          booking. GPS and timestamp are attached automatically.
        </Text>
      </Card>

      <PodStep index={1} title="Take delivery photos">
        <View style={styles.photoGrid}>
          {photos.map((uri, i) => (
            <View key={i} style={styles.photoTile}>
              <Image source={{ uri }} style={styles.photoTileImage} />
              <Pressable
                onPress={() => removePhoto(i)}
                hitSlop={8}
                style={styles.photoRemove}
                testID={`pod-remove-photo-${i}`}
                accessibilityLabel="Remove photo"
              >
                <Icon name="x" size={12} color="#FFFFFF" />
              </Pressable>
            </View>
          ))}
          <Pressable
            onPress={addFromCamera}
            style={styles.photoAddTile}
            testID="pod-add-photo-camera"
          >
            <Icon name="camera" size={18} color={colors.ink} />
            <Text style={styles.photoAddText}>Camera</Text>
          </Pressable>
          <Pressable
            onPress={addFromLibrary}
            style={styles.photoAddTile}
            testID="pod-add-photo-library"
          >
            <Icon name="image" size={18} color={colors.ink} />
            <Text style={styles.photoAddText}>Library</Text>
          </Pressable>
        </View>
      </PodStep>

      <PodStep index={2} title="Customer signature">
        <SignaturePad onChange={setSignature} testID="pod-signature-pad" />
      </PodStep>

      <PodStep index={3} title="Delivery notes">
        <Input
          value={notes}
          onChangeText={setNotes}
          placeholder="e.g. Left with reception"
          testID="pod-notes-input"
        />
      </PodStep>

      <Card testID="pod-checklist">
        <ChecklistRow ok={photos.length > 0} label={`Photos (${photos.length})`} />
        <ChecklistRow ok={!!signature} label="Signature captured" />
        <ChecklistRow ok={true} label="GPS attempted at submit" />
        <ChecklistRow ok={true} label="Timestamped" />
      </Card>

      {err ? (
        <Text
          style={{ color: colors.error, fontSize: 13, paddingHorizontal: space[4] }}
          testID="pod-error"
        >
          {err}
        </Text>
      ) : null}

      <View style={{ paddingHorizontal: space[4] }}>
        <PrimaryButton
          title="Submit POD"
          onPress={submit}
          loading={submitting}
          disabled={disabled}
          testID="submit-pod"
        />
      </View>
    </>
  );
}

function PodStep({
  index, title, children,
}: {
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <View style={styles.stepHeader}>
        <View style={styles.stepIndex}>
          <Text style={styles.stepIndexText}>{index}</Text>
        </View>
        <Text style={typography.cardTitle}>{title}</Text>
      </View>
      <View style={{ marginTop: space[2] }}>{children}</View>
    </Card>
  );
}

function ChecklistRow({ ok, label }: { ok: boolean; label: string }) {
  return (
    <View style={styles.checklistRow}>
      <Icon
        name={ok ? "check-circle" : "circle"}
        size={16}
        color={ok ? colors.success : colors.inkMuted}
      />
      <Text style={[typography.body, { color: ok ? colors.ink : colors.inkMuted }]}>
        {label}
      </Text>
    </View>
  );
}

function MessagesPane({
  bookingId, customerName, messages, onSent, onBackToOverview, tabs,
}: {
  bookingId: string;
  customerName: string;
  messages: DriverMessage[];
  onSent: (m: DriverMessage) => void;
  onBackToOverview: () => void;
  tabs: React.ReactNode;
}) {
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef<ScrollView>(null);

  useEffect(() => {
    const t = setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
    return () => clearTimeout(t);
  }, [messages.length]);

  const send = async () => {
    const text = draft.trim();
    if (!text) return;
    setSending(true);
    try {
      const m = await DriverAPI.postMessage(bookingId, text);
      onSent(m);
      setDraft("");
    } catch (e: any) {
      Alert.alert("Could not send", e?.message || "Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 72 : 0}
    >
      <View style={{ paddingHorizontal: space[4], paddingTop: space[2] }}>{tabs}</View>
      <ScrollView
        ref={listRef}
        contentContainerStyle={{ padding: space[4], gap: space[2] }}
      >
        {messages.length === 0 ? (
          <Text style={[typography.caption, { textAlign: "center", paddingVertical: space[6] }]}>
            No messages yet. Start the conversation with {customerName}.
          </Text>
        ) : (
          messages.map((m) => (
            <View
              key={m.id}
              style={[styles.bubble, m.mine ? styles.bubbleMine : styles.bubbleTheirs]}
              testID={`msg-${m.id}`}
            >
              <Text style={{ color: m.mine ? "#FFFFFF" : colors.ink, fontSize: 14, lineHeight: 20 }}>
                {m.text}
              </Text>
              <Text style={[styles.bubbleTs, m.mine && { color: "rgba(255,255,255,0.72)" }]}>
                {formatMessageTime(m.created_at)}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
      <View style={styles.composer}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={`Message ${customerName}…`}
          placeholderTextColor={colors.inkMuted}
          style={styles.composerInput}
          multiline
          maxLength={1000}
          testID="booking-message-input"
        />
        <Pressable
          onPress={send}
          disabled={sending || !draft.trim()}
          testID="booking-message-send"
          style={({ pressed }) => [
            styles.sendBtn,
            (!draft.trim() || sending) && { opacity: 0.5 },
            pressed && { opacity: 0.8 },
          ]}
        >
          {sending ? <ActivityIndicator color="#FFFFFF" /> : <Icon name="send" size={18} color="#FFFFFF" />}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function formatMessageTime(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

function NavButton({ label, onPress, testID }: { label: string; onPress: () => void; testID: string }) {
  return (
    <Pressable onPress={onPress} testID={testID} accessibilityRole="button" style={styles.navBtn}>
      <Icon name="navigation" size={14} color={colors.ink} />
      <Text style={styles.navBtnText}>{label}</Text>
    </Pressable>
  );
}

const styles = {
  navBtn: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    alignSelf: "flex-start" as const,
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
  },
  navBtnText: { fontSize: 13, fontWeight: "600" as const, color: colors.ink },
  cancelledBanner: {
    flexDirection: "row" as const,
    alignItems: "flex-start" as const,
    gap: 10,
    padding: space[3],
    borderRadius: radius.base,
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  routeCard: {
    padding: space[4],
    borderRadius: radius.base,
    backgroundColor: colors.bgSecondary,
  },
  dot: { width: 12, height: 12, borderRadius: 6, marginTop: 4 },
  customerAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.ink,
    alignItems: "center" as const, justifyContent: "center" as const,
  },
  callBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.success,
    alignItems: "center" as const, justifyContent: "center" as const,
  },
  chip: {
    flexDirection: "row" as const, alignItems: "center" as const, gap: 6,
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999,
    backgroundColor: colors.bgSecondary,
  },
  chipWarn: { backgroundColor: colors.warningBg },
  chipText: { fontSize: 13, fontWeight: "500" as const, color: colors.ink },
  divider: { height: 1, backgroundColor: colors.hairline, marginVertical: 6 },
  podPhoto: {
    width: 100, height: 100, borderRadius: radius.base,
    backgroundColor: colors.bgSecondary,
  },
  podPhotoGrid: {
    flexDirection: "row" as const, flexWrap: "wrap" as const,
    gap: 8, marginTop: space[2],
  },
  podBanner: {
    flexDirection: "row" as const, alignItems: "center" as const, gap: space[3],
    paddingVertical: space[2],
  },
  photoGrid: {
    flexDirection: "row" as const, flexWrap: "wrap" as const, gap: 8,
  },
  photoTile: {
    width: 92, height: 92, borderRadius: radius.base,
    overflow: "hidden" as const, backgroundColor: colors.bgSecondary,
    borderWidth: 1, borderColor: colors.border,
    position: "relative" as const,
  },
  photoTileImage: { width: "100%" as const, height: "100%" as const },
  photoRemove: {
    position: "absolute" as const, top: 4, right: 4,
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center" as const, justifyContent: "center" as const,
  },
  photoAddTile: {
    width: 92, height: 92, borderRadius: radius.base,
    borderWidth: 1, borderStyle: "dashed" as const, borderColor: colors.border,
    backgroundColor: colors.bgSecondary,
    alignItems: "center" as const, justifyContent: "center" as const,
    gap: 4,
  },
  photoAddText: { fontSize: 11, fontWeight: "600" as const, color: colors.ink },
  stepHeader: {
    flexDirection: "row" as const, alignItems: "center" as const, gap: space[2],
  },
  stepIndex: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: colors.ink,
    alignItems: "center" as const, justifyContent: "center" as const,
  },
  stepIndexText: { fontSize: 12, fontWeight: "700" as const, color: colors.bg },
  checklistRow: {
    flexDirection: "row" as const, alignItems: "center" as const, gap: space[2],
    paddingVertical: 4,
  },
  sigImage: {
    marginTop: 6, height: 100, borderRadius: radius.base,
    backgroundColor: colors.bgSecondary, resizeMode: "contain" as const,
  },
  bubble: {
    maxWidth: "82%",
    paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 14,
  },
  bubbleMine: {
    alignSelf: "flex-end" as const,
    backgroundColor: colors.ink,
    borderBottomRightRadius: 4,
  },
  bubbleTheirs: {
    alignSelf: "flex-start" as const,
    backgroundColor: colors.bgSecondary,
    borderBottomLeftRadius: 4,
  },
  bubbleTs: {
    marginTop: 4, fontSize: 10, color: colors.inkMuted,
    alignSelf: "flex-end" as const,
  },
  composer: {
    flexDirection: "row" as const,
    alignItems: "flex-end" as const,
    gap: space[2],
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    borderTopWidth: 1,
    borderTopColor: colors.hairline,
    backgroundColor: colors.bg,
  },
  composerInput: {
    flex: 1,
    minHeight: 40, maxHeight: 120,
    paddingHorizontal: 14, paddingTop: 10, paddingBottom: 10,
    borderRadius: 20,
    borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.bgSecondary,
    fontSize: 14, color: colors.ink,
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.brand,
    alignItems: "center" as const, justifyContent: "center" as const,
  },
} as const;
