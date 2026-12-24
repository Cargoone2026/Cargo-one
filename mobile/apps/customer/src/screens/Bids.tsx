/**
 * BidsScreen — mirrors web bid selection UI. Customer inspects
 * driver reviews (R69) before accepting.
 */
import React, { useCallback, useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Bid, BidChatAPI, CustomerAPI, DriverProfile, Review } from "@cargoone/core";
import { Star, X } from "lucide-react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import type { RootStackParamList } from "../App";
import { DriverAvatar } from "../components/DriverCard";
import { colors, radius, typography } from "../theme";
import { Caption, EmptyState, Page, PageHeader, PrimaryButton, SecondaryButton } from "../ui";

type P = NativeStackScreenProps<RootStackParamList, "Bids">;

// Pounds and pence. The shared money() helper rounds to whole pounds, which would hide pence in the fee.
const gbp = (v: number | null | undefined) => `£${Number(v || 0).toFixed(2)}`;

function acceptText(bid: Bid, otherBids: boolean) {
  const pay = bid.booking_fee != null
    ? `Next, you pay the ${gbp(bid.booking_fee)} booking fee by card. You then pay ${gbp(bid.amount)} to the driver on delivery. Total: ${gbp(bid.customer_total)}.`
    : `The driver's price is ${gbp(bid.amount)}, paid to the driver on delivery. You'll see the booking fee on the next page before you pay.`;
  return otherBids ? `${pay}\n\nAccepting this bid closes your other bids.` : pay;
}

export function BidsScreen({ route, navigation }: P) {
  const { jobId } = route.params;
  const [bids, setBids] = useState<Bid[]>([]);
  const [profile, setProfile] = useState<DriverProfile | null>(null);
  const [inspecting, setInspecting] = useState<string | null>(null);
  const [accepting, setAccepting] = useState<string | null>(null);
  const [unread, setUnread] = useState<Record<string, number>>({});

  const load = useCallback(async () => {
    const rows = await CustomerAPI.listBids(jobId).catch(() => [] as Bid[]);
    setBids(Array.isArray(rows) ? rows : []);
    const threads = await BidChatAPI.list(jobId).catch(() => []);
    setUnread(Object.fromEntries((threads || []).map((t) => [t.driver_id, t.unread])));
  }, [jobId]);

  useEffect(() => {
    load();
    return navigation.addListener("focus", load);
  }, [load, navigation]);

  useEffect(() => {
    if (!inspecting) return;
    setProfile(null);
    CustomerAPI.driverProfile(inspecting).then(setProfile).catch(() => setProfile(null));
  }, [inspecting]);

  async function accept(b: Bid) {
    if (accepting) return;
    setAccepting(b.id);
    try {
      await CustomerAPI.acceptBid(jobId, b.id);
      const booking = await CustomerAPI.createBooking(jobId);
      navigation.replace("Payment", { bookingId: booking.id });
    } catch (e: any) {
      Alert.alert("Could not accept bid", e?.message || "Please try again.");
    } finally {
      setAccepting(null);
    }
  }

  function confirmAccept(b: Bid) {
    if (accepting) return;
    Alert.alert(
      `Accept ${b.driver_name || "this driver"}'s bid?`,
      acceptText(b, bids.length > 1),
      [
        { text: "Go back", style: "cancel" },
        { text: "Accept and continue", onPress: () => accept(b) },
      ],
    );
  }

  return (
    <Page testID="bids-screen" scroll={false}>
      <ScrollView>
        <PageHeader
          title="Bids"
          onBack={() =>
            navigation.canGoBack()
              ? navigation.goBack()
              : navigation.navigate("Bookings")
          }
          subtitle="Tap “See reviews” to inspect a driver's rating and comments before accepting."
        />
        <View style={{ paddingHorizontal: 16, paddingBottom: 32, gap: 12 }}>
          {bids.some((b) => b.status === "pending") ? (
            <Caption>Prices are set by each driver, so they can differ. Not sure? Message a driver to ask about their price before you accept.</Caption>
          ) : null}
          {bids.length === 0 ? (
            <EmptyState Icon={Star} title="No bids yet" body="Check back in a few minutes." />
          ) : (
            bids.map((item) => (
              <View key={item.id} style={styles.card} testID={`bid-card-${item.id}`}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <DriverAvatar name={item.driver_name || "Driver"} photo={item.driver_photo} />
                  <View style={{ flex: 1 }}>
                    <Text style={typography.cardTitle}>{item.driver_name || "Driver"}</Text>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 }}>
                      {Number(item.driver_review_count) > 0 ? (
                        <Star size={14} color={colors.accent} fill={colors.accent} />
                      ) : null}
                      <Text style={typography.caption}>
                        {Number(item.driver_review_count) > 0
                          ? `${Number(item.driver_rating || 0).toFixed(1)} · ${item.driver_review_count} review${item.driver_review_count === 1 ? "" : "s"}`
                          : "New driver"}
                        {item.eta_hours ? ` · ~${item.eta_hours}h ETA` : ""}
                      </Text>
                    </View>
                  </View>
                  <Text style={typography.priceBig}>{gbp(item.customer_total ?? item.amount)}</Text>
                </View>
                {item.booking_fee != null ? (
                  <View style={styles.breakdown} testID={`bid-breakdown-${item.id}`}>
                    <View style={styles.breakdownRow}>
                      <Text style={styles.breakdownLabel}>Booking fee, paid by card when you accept</Text>
                      <Text style={styles.breakdownValue}>{gbp(item.booking_fee)}</Text>
                    </View>
                    <View style={styles.breakdownRow}>
                      <Text style={styles.breakdownLabel}>Driver's price, paid to the driver on delivery</Text>
                      <Text style={styles.breakdownValue}>{gbp(item.amount)}</Text>
                    </View>
                    <View style={styles.breakdownRow}>
                      <Text style={[styles.breakdownLabel, styles.breakdownTotal]}>Total</Text>
                      <Text style={[styles.breakdownValue, styles.breakdownTotal]}>{gbp(item.customer_total)}</Text>
                    </View>
                  </View>
                ) : null}
                {item.message ? (
                  <Text style={[typography.caption, { marginTop: 8, lineHeight: 18 }]}>{item.message}</Text>
                ) : null}
                <Pressable
                  onPress={() => navigation.navigate("BidChat", { jobId, driverId: item.driver_id, title: item.driver_name || "Driver" })}
                  testID={`bid-reply-${item.id}`}
                  style={{ alignSelf: "flex-start", marginTop: 8, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}
                >
                  <Text style={{ fontSize: 13, fontWeight: "700", color: colors.ink }}>
                    {unread[item.driver_id] ? `Reply (${unread[item.driver_id]})` : "Reply"}
                  </Text>
                </Pressable>
                {item.job_changed_after_bid ? (
                  <Text style={{ marginTop: 8, fontSize: 12, fontWeight: "600", color: "#92400E" }} testID={`bid-job-changed-${item.id}`}>
                    Job details changed after this bid
                  </Text>
                ) : null}
                <View style={{ flexDirection: "row", gap: 12, marginTop: 12, alignItems: "center" }}>
                  <View style={{ flex: 1 }}>
                    <PrimaryButton
                      title={accepting === item.id ? "Accepting…" : "Accept bid"}
                      onPress={() => confirmAccept(item)}
                      disabled={accepting !== null}
                      testID={`bid-accept-${item.id}`}
                    />
                  </View>
                  <Pressable onPress={() => setInspecting(item.driver_id)} testID={`bid-see-reviews-${item.id}`}>
                    <Text style={{ color: colors.brand, fontWeight: "700", fontSize: 14 }}>See reviews</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <Modal visible={!!inspecting} animationType="slide" onRequestClose={() => setInspecting(null)}>
        <SafeAreaProvider>
        <Page testID="reviews-modal" scroll={false}>
          <ScrollView>
            <PageHeader
              title={`Reviews for ${profile?.name || "driver"}`}
              right={
                <Pressable onPress={() => setInspecting(null)} testID="reviews-close" hitSlop={8}>
                  <X size={20} color={colors.ink} />
                </Pressable>
              }
            />
            <View style={{ paddingHorizontal: 16, paddingBottom: 32, gap: 12 }}>
              {!profile && <Text style={typography.caption}>Loading…</Text>}
              {profile && (
                <>
                  <Text style={typography.caption}>
                    {Number((profile as any).review_count) > 0
                      ? `★ ${Number((profile as any).rating || 0).toFixed(1)} · ${(profile as any).review_count} review${(profile as any).review_count === 1 ? "" : "s"}`
                      : "New driver, no reviews yet"}
                  </Text>
                  {((profile as any).reviews || []).length === 0 && (
                    <Text style={typography.caption}>No written reviews yet.</Text>
                  )}
                  {((profile as any).reviews || []).map((r: Review) => (
                    <View key={r.id} style={styles.card} testID={`review-${r.id}`}>
                      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                        <Star size={14} color={colors.accent} fill={colors.accent} />
                        <Text style={{ fontSize: 13, fontWeight: "700" }}>{r.rating}</Text>
                      </View>
                      {r.comment ? (
                        <Text style={[typography.body, { marginTop: 6 }]}>{r.comment}</Text>
                      ) : null}
                      <Text style={[typography.small, { marginTop: 6 }]}>— {r.from_name || "Customer"}</Text>
                    </View>
                  ))}
                </>
              )}
              <SecondaryButton title="Close" onPress={() => setInspecting(null)} testID="reviews-close-btn" />
            </View>
          </ScrollView>
        </Page>
        </SafeAreaProvider>
      </Modal>
    </Page>
  );
}

const styles = {
  breakdown: {
    marginTop: 12,
    padding: 12,
    gap: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.bgSecondary,
  },
  breakdownRow: { flexDirection: "row" as const, justifyContent: "space-between" as const, gap: 12 },
  breakdownLabel: { flex: 1, fontSize: 13, color: colors.ink },
  breakdownValue: { fontSize: 13, color: colors.ink },
  breakdownTotal: { fontWeight: "700" as const },
  card: {
    padding: 16,
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
  },
};
