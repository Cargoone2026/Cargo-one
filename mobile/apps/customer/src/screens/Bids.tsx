/**
 * BidsScreen — mirrors web bid selection UI. Customer inspects
 * driver reviews (R69) before accepting.
 */
import React, { useCallback, useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Bid, BidChatAPI, CustomerAPI, DriverProfile, money, Review } from "@cargoone/core";
import { Star, X } from "lucide-react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import type { RootStackParamList } from "../App";
import { DriverAvatar } from "../components/DriverCard";
import { colors, radius, typography } from "../theme";
import { EmptyState, Page, PageHeader, PrimaryButton, SecondaryButton } from "../ui";

type P = NativeStackScreenProps<RootStackParamList, "Bids">;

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
                      <Star size={14} color={colors.accent} fill={colors.accent} />
                      <Text style={typography.caption}>
                        {Number(item.driver_rating || 0).toFixed(1)} · {item.driver_review_count ?? 0} review
                        {(item.driver_review_count ?? 0) === 1 ? "" : "s"}
                        {item.eta_hours ? ` · ~${item.eta_hours}h ETA` : ""}
                      </Text>
                    </View>
                  </View>
                  <Text style={typography.priceBig}>{money(item.amount)}</Text>
                </View>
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
                      onPress={() => accept(item)}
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
                    ★ {Number((profile as any).rating || 0).toFixed(1)} · {(profile as any).review_count ?? 0} reviews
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
  card: {
    padding: 16,
    borderRadius: radius.base,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
  },
};
