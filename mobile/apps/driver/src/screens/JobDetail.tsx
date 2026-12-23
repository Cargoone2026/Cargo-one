/**
 * CargoOne Driver — Job Detail.
 *
 * Faithful mobile adaptation of /driver/job/:id
 * (frontend/src/pages/portal/driver/JobDetail.jsx). Shows the
 * full posted-job context so a driver can decide to Accept or Bid.
 *
 * API usage (from mobile/packages/core):
 *   DriverAPI.jobDetail(id)        → GET /jobs/:id        (full job)
 *   DriverAPI.acceptFixedPrice(id) → POST /jobs/:id/accept (fixed price)
 *   DriverAPI.submitBid(id, amt)   → POST /jobs/:id/bids   (bidding)
 *
 * After Accept: navigate home — the booking appears in the dashboard's
 * Upcoming Jobs card and in My Jobs (both of which are already live).
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet,
  Text, TextInput, View,
} from "react-native";
import { useNavigation, useRoute, type RouteProp } from "@react-navigation/native";
import { api, BidChatAPI, DriverAPI, JobExtrasAPI, jobPrice, type BidChatThread, type Job, type VehicleMatch } from "@cargoone/core";
import {
  Page, PageHeader, Section, Card, Icon, IconButton, PrimaryButton,
  SecondaryButton, Caption, colors, radius, space, typography,
} from "../ui";
import { RouteMap, MapFallback } from "../components/RouteMap";
import type { RootStackParamList } from "../App";
import { useAuth } from "../AuthContext";
import { JobFacts, JobInfoChips, JobPhotoStrip } from "../components/JobExtras";

type Route = RouteProp<RootStackParamList, "JobDetail">;

export default function JobDetailScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<Route>();
  const { jobId } = route.params || ({} as any);

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [bidOpen, setBidOpen] = useState(false);
  const [bidAmount, setBidAmount] = useState("");
  const [bidMessage, setBidMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [myBid, setMyBid] = useState<any>(null);
  const [match, setMatch] = useState<VehicleMatch | null>(null);
  const [vehicleOk, setVehicleOk] = useState(false);
  const needsVehicleTick = Boolean(match?.allowed && match?.warning);
  const [chatThread, setChatThread] = useState<BidChatThread | null>(null);
  const [jobBids, setJobBids] = useState<any[] | null>(null);
  const { user } = useAuth();

  const load = useCallback(async () => {
    setError(null);
    try {
      const j = await DriverAPI.jobDetail(jobId);
      setJob(j || null);
      setMyBid(await DriverAPI.myLiveBid(jobId));
      setMatch(await JobExtrasAPI.vehicleMatch(jobId).catch(() => null));
      setChatThread(((await BidChatAPI.list(jobId).catch(() => [])) || [])[0] || null);
      setJobBids(j?.pricing_type === "bidding" && j?.status === "posted" ? await api<any[]>(`/jobs/${jobId}/bids`).catch(() => null) : null);
    } catch (e: any) {
      setError(e?.message || "Couldn't load this job.");
    }
  }, [jobId]);

  useEffect(() => {
    (async () => { await load(); setLoading(false); })();
  }, [load]);

  const onAccept = useCallback(async () => {
    if (!job) return;
    setSubmitting(true);
    try {
      await DriverAPI.acceptFixedPrice(job.id!);
      Alert.alert(
        "Job accepted",
        "The customer has been notified. Open My Jobs to see this booking.",
        [{ text: "OK", onPress: () => nav.navigate("MyJobs") }],
      );
    } catch (e: any) {
      Alert.alert("Couldn't accept", e?.message || "Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  }, [job, nav]);

  const onRelease = useCallback(() => {
    if (!job) return;
    Alert.alert(
      "Release this job?",
      "The customer hasn't paid yet. The job goes back on the marketplace and you won't be able to take it again.",
      [
        { text: "Keep job", style: "cancel" },
        {
          text: "Release job", style: "destructive", onPress: async () => {
            setSubmitting(true);
            try {
              await DriverAPI.releaseJob(job.id!);
              Alert.alert("Job released", "The job is back on the marketplace.", [
                { text: "OK", onPress: () => nav.navigate("MyJobs") },
              ]);
            } catch (e: any) {
              Alert.alert("Could not release", e?.message || "Please try again.");
            } finally {
              setSubmitting(false);
            }
          },
        },
      ],
    );
  }, [job, nav]);

  const onWithdrawBid = useCallback(() => {
    if (!myBid) return;
    Alert.alert("Withdraw this bid?", "The customer will no longer see it.", [
      { text: "Keep bid", style: "cancel" },
      {
        text: "Withdraw",
        style: "destructive",
        onPress: async () => {
          setSubmitting(true);
          try {
            await DriverAPI.withdrawBid(myBid.id);
            await load();
          } catch (e: any) {
            Alert.alert("Couldn't withdraw", e?.message || "Please try again shortly.");
          } finally {
            setSubmitting(false);
          }
        },
      },
    ]);
  }, [myBid, load]);

  const onSubmitBid = useCallback(async (confirmed?: boolean) => {
    if (!job) return;
    const amount = Number(bidAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      Alert.alert("Enter a valid bid", "Your bid must be a positive amount in £.");
      return;
    }
    if (myBid && !confirmed) {
      Alert.alert("Update your bid", `This replaces your current bid of £${Number(myBid.amount).toFixed(2)}.`, [
        { text: "Cancel", style: "cancel" },
        { text: "Replace bid", onPress: () => onSubmitBid(true) },
      ]);
      return;
    }
    setSubmitting(true);
    try {
      if (needsVehicleTick) {
        await api(`/jobs/${job.id}/bids`, {
          method: "POST",
          body: { amount, message: bidMessage.trim() || undefined, vehicle_warning_confirmed: vehicleOk },
        });
      } else {
        await DriverAPI.submitBid(job.id!, amount, bidMessage.trim() || undefined);
      }
      Alert.alert(
        "Bid placed",
        "The customer will review bids and respond shortly.",
        [{ text: "OK", onPress: () => { setBidOpen(false); nav.goBack(); } }],
      );
      load();
    } catch (e: any) {
      Alert.alert("Couldn't place bid", e?.message || "Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  }, [job, bidAmount, bidMessage, nav, myBid, load]);

  // Phase 9: scroll bid section into view when the amount input focuses
  // so the iOS numeric keyboard never covers it. These hooks must run on
  // every render (including loading/error) — never place them after an
  // early return, or React will throw "Rendered more hooks than…".
  const scrollRef = useRef<ScrollView>(null);
  const bidY = useRef(0);
  const onBidFocus = useCallback(() => {
    requestAnimationFrame(() =>
      scrollRef.current?.scrollTo({ y: Math.max(0, bidY.current - 24), animated: true }),
    );
  }, []);

  if (loading) {
    return (
      <Page testID="driver-job-detail-loading">
        <PageHeader title="Job" onBack={() => nav.goBack()} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      </Page>
    );
  }

  if (error || !job) {
    return (
      <Page testID="driver-job-detail-error">
        <PageHeader title="Job" onBack={() => nav.goBack()} />
        <Section>
          <Card style={styles.errorCard}>
            <Icon name="alert-triangle" size={20} color={colors.error} />
            <Text style={{ fontSize: 14, color: colors.error }}>
              {error || "This job is no longer available."}
            </Text>
            <PrimaryButton title="Try again" onPress={load} testID="driver-job-detail-retry" />
          </Card>
        </Section>
      </Page>
    );
  }

  const isFixed = job.pricing_type === "fixed";
  const price = jobPrice(job);
  const photos = Array.isArray((job as any).photos) ? ((job as any).photos as string[]) : [];

  return (
    <Page testID="driver-job-detail" scroll={false}>
      <PageHeader
        title="Job"
        onBack={() => nav.goBack()}
        right={
          <IconButton onPress={load} accessibilityLabel="Refresh" testID="driver-job-detail-refresh">
            <Icon name="refresh-cw" size={20} />
          </IconButton>
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{ paddingBottom: space[8] }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          automaticallyAdjustKeyboardInsets={Platform.OS === "ios"}
          showsVerticalScrollIndicator={false}
        >

      <Section>
        {/* Header — title, category, price */}
        <Card>
          <View style={{ flexDirection: "row", alignItems: "flex-start", gap: space[3] }}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={typography.h1} numberOfLines={2}>{job.title}</Text>
              <Text style={[typography.caption, { marginTop: 4, textTransform: "capitalize" }]}>
                {(job.category || "").replace(/_/g, " ")}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={typography.priceBig}>{price.text}</Text>
              <Text style={typography.micro}>{price.label.toUpperCase()}</Text>
            </View>
          </View>
        </Card>

        {/* Map preview — pickup → dropoff. Falls back cleanly when the
            backend hasn't geocoded one or both ends. */}
        {Number.isFinite((job as any).pickup_lat)
          && Number.isFinite((job as any).pickup_lng)
          && Number.isFinite((job as any).dropoff_lat)
          && Number.isFinite((job as any).dropoff_lng) ? (
          <RouteMap
            testID="driver-jobdetail-map"
            pickup={{ lat: (job as any).pickup_lat, lng: (job as any).pickup_lng }}
            dropoff={{ lat: (job as any).dropoff_lat, lng: (job as any).dropoff_lng }}
            height={200}
            summary={{
              pickupTown: job.pickup_town,
              dropoffTown: job.dropoff_town,
              distanceMiles: job.distance_miles,
              durationMinutes: (job as any).duration_minutes,
            }}
          />
        ) : (
          <MapFallback
            testID="driver-jobdetail-map-fallback"
            pickupTown={job.pickup_town}
            dropoffTown={job.dropoff_town}
          />
        )}

        {(job as any).handover ? (
          <Card testID="driver-job-handover-banner" style={{ backgroundColor: "#FFFBEB", borderColor: "#FDE68A" }}>
            <Text style={[typography.strong, { color: "#92400E" }]}>Handover collection – collect items from the previous driver at this location</Text>
            {(job as any).handover.location?.address ? (
              <Caption style={{ marginTop: 4 }}>{(job as any).handover.location.address}</Caption>
            ) : null}
          </Card>
        ) : null}

        {/* Route */}
        <Card>
          <View style={styles.routeRow}>
            <View style={styles.greenDot} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={typography.micro}>PICKUP</Text>
              <Text style={typography.strong} numberOfLines={1}>{job.pickup_town || "—"}</Text>
              {(job as any).pickup_postcode ? (
                <Caption numberOfLines={1}>{(job as any).pickup_postcode}</Caption>
              ) : null}
            </View>
          </View>
          <View style={styles.routeDivider} />
          <View style={styles.routeRow}>
            <Icon name="map-pin" size={14} color={colors.brand} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={typography.micro}>DROP-OFF</Text>
              <Text style={typography.strong} numberOfLines={1}>{job.dropoff_town || "—"}</Text>
              {(job as any).dropoff_postcode ? (
                <Caption numberOfLines={1}>{(job as any).dropoff_postcode}</Caption>
              ) : null}
            </View>
          </View>
          <View style={styles.metaRow}>
            {typeof job.distance_miles === "number" ? (
              <MetaChip>{job.distance_miles} mi job</MetaChip>
            ) : null}
            {typeof (job as any).distance_from_driver === "number" ? (
              <MetaChip>{(job as any).distance_from_driver} mi away</MetaChip>
            ) : null}
            <MetaChip>{((job as any).service_timing || "scheduled").toUpperCase()}</MetaChip>
          </View>
        </Card>

        <JobFacts job={job} />

        {/* Description */}
        {job.description ? (
          <Card>
            <Text style={typography.cardTitle}>Description</Text>
            <Text style={[typography.body, { marginTop: space[2], lineHeight: 20 }]}>
              {job.description}
            </Text>
          </Card>
        ) : null}

        <JobInfoChips job={job} />
        <JobPhotoStrip jobId={job.id!} />
        {!isFixed && (myBid || chatThread) ? (
          <Card testID="driver-bid-chat-entry">
            <SecondaryButton
              title={chatThread?.unread ? `View replies (${chatThread.unread})` : "View replies"}
              onPress={() => nav.navigate("BidChat", { threadId: chatThread?.id, jobId: job.id!, title: job.title })}
              testID="driver-view-replies"
            />
          </Card>
        ) : null}

        {/* Photos */}
        {photos.length > 0 ? (
          <Card>
            <Text style={typography.cardTitle}>Customer photos</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: space[2], marginTop: space[2] }}
              testID="driver-job-detail-photos"
            >
              {photos.map((uri, i) => (
                <Image key={i} source={{ uri }} style={styles.photo} />
              ))}
            </ScrollView>
          </Card>
        ) : null}

        {/* Vehicle / requirements */}
        <Card>
          <Text style={typography.cardTitle}>Requirements</Text>
          <View style={{ marginTop: space[2], gap: space[2] }}>
            {(job as any).recommended_vehicle ? (
              <RequirementRow
                icon="truck"
                label="Suitable vehicle"
                value={String((job as any).recommended_vehicle)}
              />
            ) : null}
            {Array.isArray((job as any).required_capabilities) && (job as any).required_capabilities.length > 0 ? (
              <RequirementRow
                icon="award"
                label="Required capabilities"
                value={(job as any).required_capabilities.map((c: string) => c.replace(/_/g, " ")).join(", ")}
              />
            ) : null}
            {(job as any).needs_forklift ? (
              <RequirementRow icon="package" label="Cargo aid" value="Forklift required" />
            ) : null}
            {(job as any).needs_loading_help ? (
              <RequirementRow icon="users" label="Cargo aid" value="Loading help required" />
            ) : null}
            {(job as any).service_type ? (
              <RequirementRow
                icon="briefcase"
                label="Service"
                value={String((job as any).service_type).replace(/_/g, " ")}
              />
            ) : null}
          </View>
        </Card>

        {/* Actions */}
        {job.status === "accepted" && !!user?.id && (job as any).assigned_driver_id === user.id ? (
          <View style={{ paddingHorizontal: space[4], gap: space[3] }}>
            <Card testID="driver-job-awaiting-deposit">
              <Text style={typography.strong}>Waiting for the customer's deposit</Text>
              <Caption style={{ marginTop: 4 }}>
                You'll get contact details once they pay. If you can't do this job, release it now.
              </Caption>
            </Card>
            <SecondaryButton title="Release job" onPress={onRelease} loading={submitting} testID="driver-job-release" />
          </View>
        ) : !bidOpen ? (
          <View style={{ paddingHorizontal: space[4], gap: space[3] }}>
            {isFixed ? (
              <PrimaryButton
                title="Accept this job"
                onPress={onAccept}
                loading={submitting}
                testID="driver-job-detail-accept"
              />
            ) : (
              <>
              {job.status === "posted" && jobBids ? <JobBidsList bids={jobBids} /> : null}
              {myBid ? (
                <Card testID="driver-current-bid">
                  <Text style={typography.strong}>Your bid: £{Number(myBid.amount).toFixed(2)}</Text>
                  {myBid.job_changed_after_bid ? (
                    <Text style={{ marginTop: 4, fontSize: 12, fontWeight: "600", color: "#92400E" }} testID="driver-bid-job-changed">
                      Job details changed after this bid
                    </Text>
                  ) : null}
                  {job.status === "posted" ? (
                    <SecondaryButton title="Withdraw bid" onPress={onWithdrawBid} loading={submitting} testID="driver-withdraw-bid" style={{ marginTop: space[2] }} />
                  ) : null}
                </Card>
              ) : null}
              {job.status === "posted" && match?.warning && match.allowed ? (
                <Card testID="driver-vehicle-warning" style={{ backgroundColor: "#FEF3C7", borderColor: "#FDE68A" }}>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: "#92400E" }}>{match.warning}</Text>
                  <Pressable
                    onPress={() => setVehicleOk((v) => !v)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: vehicleOk }}
                    testID="driver-vehicle-confirm-tick"
                    style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: space[3] }}
                  >
                    <View style={{
                      width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: colors.ink,
                      backgroundColor: vehicleOk ? colors.ink : "#FFFFFF", alignItems: "center", justifyContent: "center",
                    }}>
                      {vehicleOk ? <Icon name="check" size={14} color="#FFFFFF" /> : null}
                    </View>
                    <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: colors.ink }}>
                      My vehicle can safely and legally carry this job
                    </Text>
                  </Pressable>
                </Card>
              ) : null}
              {job.status === "posted" && match && !match.allowed ? (
                <Card testID="driver-vehicle-mismatch" style={{ backgroundColor: "#FEF2F2", borderColor: "#FECACA" }}>
                  <Text style={{ fontSize: 14, fontWeight: "600", color: "#991B1B" }}>{match.message}</Text>
                </Card>
              ) : (
              <PrimaryButton
                title={myBid ? "Update your bid" : "Place a bid"}
                onPress={() => {
                  setBidAmount(myBid ? String(myBid.amount) : "");
                  setBidOpen(true);
                }}
                disabled={needsVehicleTick && !vehicleOk}
                testID="driver-job-detail-bid"
              />
              )}
              {needsVehicleTick && !vehicleOk ? (
                <Text style={{ fontSize: 12, color: colors.inkMuted }} testID="driver-vehicle-confirm-note">Tick the box above to place your bid.</Text>
              ) : null}
              </>
            )}
            <SecondaryButton
              title="Not now"
              onPress={() => nav.goBack()}
              testID="driver-job-detail-cancel"
            />
          </View>
        ) : (
          <View onLayout={(e: any) => { bidY.current = e.nativeEvent.layout.y; }}>
          <Card>
            <Text style={typography.cardTitle}>Your bid</Text>
            <Caption style={{ marginTop: 4 }}>
              {price.label === "Max" ? `Up to ${price.text} max.` : price.label === "Estimate" ? `Estimate: ${price.text}.` : "No estimate for this job."}{" "}
              Customers accept the best mix of price, timing and driver rating.
            </Caption>
            <View style={styles.bidAmountRow}>
              <Text style={styles.bidCurrency}>£</Text>
              <TextInput
                value={bidAmount}
                onChangeText={setBidAmount}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={colors.inkFaint}
                style={styles.bidAmountInput}
                onFocus={onBidFocus}
                testID="driver-bid-amount"
              />
            </View>
            <TextInput
              value={bidMessage}
              onChangeText={setBidMessage}
              placeholder="Optional note to the customer…"
              placeholderTextColor={colors.inkFaint}
              style={styles.bidMessage}
              multiline
              onFocus={onBidFocus}
              testID="driver-bid-message"
            />
            <View style={{ flexDirection: "row", gap: space[2], marginTop: space[3] }}>
              <SecondaryButton
                title="Cancel"
                onPress={() => setBidOpen(false)}
                testID="driver-bid-cancel"
                style={{ flex: 1 }}
              />
              <PrimaryButton
                title="Submit bid"
                onPress={() => onSubmitBid()}
                loading={submitting}
                disabled={needsVehicleTick && !vehicleOk}
                testID="driver-bid-submit"
                style={{ flex: 1 }}
              />
            </View>
          </Card>
          </View>
        )}
      </Section>
      </ScrollView>
      </KeyboardAvoidingView>
    </Page>
  );
}

function RequirementRow({
  icon, label, value,
}: {
  icon: React.ComponentProps<typeof Icon>["name"];
  label: string;
  value: string;
}) {
  return (
    <View style={styles.reqRow}>
      <View style={styles.reqIcon}>
        <Icon name={icon} size={16} color={colors.inkMuted} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 11, fontWeight: "700", color: colors.inkMuted, letterSpacing: 0.6, textTransform: "uppercase" }}>
          {label}
        </Text>
        <Text style={[typography.body, { marginTop: 2, textTransform: "capitalize" }]}>{value}</Text>
      </View>
    </View>
  );
}

function MetaChip({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.metaChip}>
      <Text style={styles.metaChipText}>{children}</Text>
    </View>
  );
}

function JobBidsList({ bids }: { bids: any[] }) {
  return (
    <Card testID="driver-job-bids">
      <Text style={typography.cardTitle}>Bids on this job ({bids.length})</Text>
      {bids.length === 0 ? (
        <View testID="driver-job-bids-empty"><Caption style={{ marginTop: 4 }}>No bids yet – be the first.</Caption></View>
      ) : bids.map((b, i) => (
        <View key={`${b.first_name}-${b.created_at}-${i}`} style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: space[3] }} testID={`driver-job-bid-row-${i}`}>
          {b.driver_photo ? (
            <Image source={{ uri: b.driver_photo }} style={{ width: 36, height: 36, borderRadius: 18 }} />
          ) : (
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.bgTertiary, alignItems: "center", justifyContent: "center" }}>
              <Text style={typography.strong}>{(b.first_name || "D")[0].toUpperCase()}</Text>
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text style={typography.strong}>
              {b.first_name}{b.is_mine ? "  · Your bid" : ""}
            </Text>
            <Caption>★ {Number(b.driver_rating || 0).toFixed(1)} ({b.driver_review_count || 0}) · {b.total_jobs || 0} jobs completed</Caption>
          </View>
          <Text style={typography.strong}>£{Number(b.amount).toFixed(2)}</Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 48 },
  errorCard: { gap: space[3], alignItems: "flex-start" },

  routeRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: space[3],
  },
  routeDivider: {
    height: 20, width: 1,
    backgroundColor: colors.border,
    marginLeft: 4, marginVertical: 6,
  },
  greenDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success, marginTop: 4 },

  metaRow: {
    flexDirection: "row", flexWrap: "wrap", gap: space[2],
    marginTop: space[3], paddingTop: space[2],
    borderTopWidth: 1, borderTopColor: colors.hairline,
  },
  metaChip: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: radius.pill, backgroundColor: colors.bgSecondary,
  },
  metaChipText: { fontSize: 12, color: colors.inkMuted, fontWeight: "500" },

  photo: {
    width: 128, height: 96, borderRadius: 10,
    backgroundColor: colors.bgSecondary,
    borderWidth: 1, borderColor: colors.border,
  },

  reqRow: { flexDirection: "row", alignItems: "center", gap: space[3] },
  reqIcon: {
    width: 36, height: 36, borderRadius: radius.md,
    backgroundColor: colors.bgSecondary,
    alignItems: "center", justifyContent: "center",
  },

  bidAmountRow: {
    marginTop: space[3],
    flexDirection: "row", alignItems: "center", gap: space[2],
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.base,
    backgroundColor: colors.bg, paddingHorizontal: 14, paddingVertical: 10,
  },
  bidCurrency: { fontSize: 28, fontWeight: "700", color: colors.inkMuted },
  bidAmountInput: {
    flex: 1, fontSize: 28, fontWeight: "700",
    color: colors.ink, padding: 0, margin: 0,
  },
  bidMessage: {
    marginTop: space[3],
    minHeight: 72,
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.base,
    backgroundColor: colors.bg,
    paddingHorizontal: 14, paddingVertical: 10,
    textAlignVertical: "top",
    fontSize: 14, color: colors.ink,
  },
});
