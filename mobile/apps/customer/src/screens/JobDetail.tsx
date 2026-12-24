/**
 * JobDetailScreen — mirrors web /customer/job/:id.
 * Read-only overview + list of bids received. Shows the standard
 * reference RouteMap whenever the job has pickup + dropoff coords
 * so the screen never collapses to text-only (R71 map-consistency).
 */
import React, { useCallback, useEffect, useState } from "react";
import { Alert, Image, RefreshControl, ScrollView, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { CheckCircle2, RotateCcw, Trash2 } from "lucide-react-native";
import type { RootStackParamList } from "../App";
import { CustomerAPI, Job, Bid, SharedAPI, jobDates, jobLoad, jobVehicleName } from "@cargoone/core";
import { colors, radius, typography } from "../theme";
import { Page, PageHeader, PrimaryButton, SecondaryButton, StatusPill, SummaryRow } from "../ui";
import { RouteMap } from "../components/RouteMap";
import { JobInfoChips, canEditJob } from "../components/JobInfo";
import { JobPhotoGallery } from "../components/JobPhotos";
import { EditJobSheet } from "../components/EditJobSheet";

type P = NativeStackScreenProps<RootStackParamList, "JobDetail">;

export function JobDetailScreen({ route, navigation }: P) {
  const { jobId } = route.params;
  const [job, setJob] = useState<Job | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [vehicleNames, setVehicleNames] = useState<Record<string, string>>({});

  useEffect(() => {
    SharedAPI.categories().then((c) => setCategories(Array.isArray(c) ? c : []));
    SharedAPI.vehicles().then((rows) => {
      const m: Record<string, string> = {};
      (Array.isArray(rows) ? rows : []).forEach((v: any) => { if (v?.key) m[v.key] = v.name || v.key; });
      setVehicleNames(m);
    });
  }, []);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      const [j, b] = await Promise.all([CustomerAPI.jobDetail(jobId), CustomerAPI.listBids(jobId)]);
      setJob(j);
      setBids(Array.isArray(b) ? b : []);
    } catch {
      /* ignore */
    } finally {
      setRefreshing(false);
    }
  }, [jobId]);

  useEffect(() => {
    load();
  }, [load]);

  const goBack = () =>
    navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Bookings");

  const hasRouteCoords =
    job?.pickup_lat != null && job?.pickup_lng != null &&
    job?.dropoff_lat != null && job?.dropoff_lng != null;

  // Scheduled (fixed-price or bid) job a driver has accepted but deposit not yet paid. ASAP excluded.
  const j = job as any;
  const categoryKey = String(j?.category || "");
  const categoryName =
    categories.find((c) => c.key === categoryKey)?.name ||
    categoryKey.replace(/_/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());
  const dates = jobDates(j);
  const cargo = jobLoad(j);
  const vehicleName = jobVehicleName(j, vehicleNames);
  const awaitingDeposit =
    !!j && j.service_timing !== "asap" && j.status === "accepted" && !!j.assigned_driver_id && !j.cancelled_at;
  const showBidsButton = !!j && j.pricing_type !== "fixed" && !awaitingDeposit;
  const [paying, setPaying] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  async function continueToPayment() {
    if (paying) return;
    setPaying(true);
    try {
      const booking = await CustomerAPI.createBooking(jobId);
      navigation.replace("Payment", { bookingId: booking.id });
    } catch (e: any) {
      Alert.alert("Could not continue", e?.message || "Please try again in a moment.");
    } finally {
      setPaying(false);
    }
  }

  return (
    <Page testID="job-detail-screen" scroll={false}>
      <PageHeader title={job?.title || "Job"} onBack={goBack} />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 32 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor={colors.brand} />}
      >
        <View style={{ paddingHorizontal: 16, gap: 16 }}>
          {job?.status ? <StatusPill status={job.status} /> : null}
          {job?.description ? (
            <Text style={[typography.body, { lineHeight: 20, color: colors.inkMuted }]}>{job.description}</Text>
          ) : null}
          {hasRouteCoords ? (
            <RouteMap
              pickup={{ lat: job!.pickup_lat!, lng: job!.pickup_lng! }}
              dropoff={{ lat: job!.dropoff_lat!, lng: job!.dropoff_lng! }}
              summary={{
                pickupTown: job!.pickup_town,
                dropoffTown: job!.dropoff_town,
                distanceMiles: job!.distance_miles,
                durationMinutes: job!.duration_minutes,
              }}
            />
          ) : null}
          <JobInfoChips job={job} />
          {j?.specialist ? (
            <Text style={typography.small} testID="job-specialist-note">Specialist hauliers will send you their own prices.</Text>
          ) : null}
          {canEditJob(j) ? (
            <SecondaryButton title="Edit job" onPress={() => setEditOpen(true)} testID="edit-job-button" />
          ) : null}
          {job ? (
            <JobPhotoGallery jobId={jobId} canDelete={canEditJob(j)} reloadKey={j?.edited_at} testID="customer-job-stored-photos" />
          ) : null}
          {Array.isArray(j?.photos) && j.photos.length ? (
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }} testID="customer-job-legacy-photos">
              {j.photos.map((uri: string, i: number) => (
                <Image key={i} source={{ uri }} style={{ width: 76, height: 76, borderRadius: radius.base, backgroundColor: colors.bgSecondary }} />
              ))}
            </View>
          ) : null}
          <View style={styles.card}>
            <Text style={typography.micro}>Details</Text>
            <View style={{ marginTop: 8 }}>
              <SummaryRow label="From" value={(job as any)?.pickup?.address || (job as any)?.pickup_address || "—"} />
              <SummaryRow label="To" value={(job as any)?.dropoff?.address || (job as any)?.dropoff_address || "—"} />
              <SummaryRow label="Category" value={categoryName || "—"} />
              {dates.collection ? <SummaryRow label="Collection date" value={dates.collection} testID="job-collection-date" /> : null}
              {dates.delivery ? <SummaryRow label="Delivery date" value={dates.delivery} testID="job-delivery-date" /> : null}
              {cargo.weight ? <SummaryRow label="Weight" value={cargo.weight} /> : null}
              {cargo.items ? <SummaryRow label="Items" value={cargo.items} /> : null}
              {cargo.size ? <SummaryRow label="Size (L × W × H)" value={cargo.size} /> : null}
              {vehicleName ? <SummaryRow label="Vehicle" value={vehicleName} /> : null}
              <SummaryRow label="Bids received" value={String(bids.length)} emphasise />
            </View>
          </View>
          {awaitingDeposit ? (
            <View style={styles.acceptedBox} testID="job-detail-accepted-box">
              <CheckCircle2 size={20} color={colors.success} />
              <View style={{ flex: 1 }}>
                <Text style={[typography.body, { color: colors.ink }]}>
                  {j.assigned_driver_name ? `${j.assigned_driver_name} accepted your job!` : "Driver accepted your job!"}
                  {" "}Pay the booking fee to unlock contact details and chat.
                </Text>
                {Number(bids.find((x) => x.driver_id === j.assigned_driver_id)?.driver_review_count) > 0 ? (
                  <Text style={[typography.small, { marginTop: 4 }]} testID="job-detail-accepted-rating">
                    Rating {Number(j.assigned_driver_rating).toFixed(1)} / 5
                  </Text>
                ) : null}
              </View>
            </View>
          ) : null}
          {awaitingDeposit ? (
            <PrimaryButton
              title={paying ? "Opening payment…" : "Continue to payment"}
              onPress={continueToPayment}
              disabled={paying}
              testID="job-detail-continue-payment-btn"
            />
          ) : null}
          {showBidsButton ? (
            <PrimaryButton
              title={bids.length ? `Review ${bids.length} bid${bids.length === 1 ? "" : "s"}` : "No bids yet"}
              onPress={() => navigation.navigate("Bids", { jobId })}
              disabled={!bids.length}
              testID="job-detail-bids-btn"
            />
          ) : null}
          {/* R71.14 — Delete job for eligible normal posted/accepted jobs
              with no driver assigned. Backend enforces the same guards
              (409 if driver accepted or a paid booking exists), so this
              button is purely a UX affordance. */}
          {job && !job.cancelled_at && job.status !== "cancelled" && job.status !== "completed" && !(job as any).assigned_driver_id ? (
            <SecondaryButton
              title="Delete job"
              onPress={() => {
                Alert.alert(
                  "Delete this job?",
                  "This will remove the job from your active list. No cancellation fee applies because no driver has accepted.",
                  [
                    { text: "Keep", style: "cancel" },
                    {
                      text: "Delete",
                      style: "destructive",
                      onPress: async () => {
                        try {
                          await CustomerAPI.cancelJob(jobId);
                          navigation.navigate("Bookings");
                        } catch (e: any) {
                          Alert.alert("Could not delete", e?.message || "Please try again in a moment.");
                        }
                      },
                    },
                  ],
                );
              }}
              testID="job-detail-delete-btn"
            />
          ) : null}
          {/* R71.14 — Rebook a cancelled job: navigates to PostJob with
              the full job payload as a route param; the wizard pre-fills
              and submits a NEW job on completion. Never mutates the
              cancelled source record. */}
          {job && (job.cancelled_at || job.status === "cancelled") ? (
            <PrimaryButton
              title="Rebook this job"
              onPress={() => navigation.navigate("PostJob", { rebookFromJob: job as any })}
              testID="job-detail-rebook-btn"
            />
          ) : null}
        </View>
      </ScrollView>
      {job && editOpen ? (
        <EditJobSheet job={job} visible={editOpen} onClose={() => { setEditOpen(false); load(); }} onSaved={() => { setEditOpen(false); load(); }} />
      ) : null}
    </Page>
  );
}

const styles = {
  acceptedBox: {
    flexDirection: "row" as const,
    alignItems: "flex-start" as const,
    gap: 12,
    padding: 16,
    borderRadius: radius.base,
    backgroundColor: colors.successBg,
  },
  card: {
    padding: 16,
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
  },
};
