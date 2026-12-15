/** 2b — private bid chat (customer). Same warnings, states and limits as the website. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useIsFocused } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Send } from "lucide-react-native";
import { BidChatAPI, type BidChatItem, type BidChatView } from "@cargoone/core";
import type { RootStackParamList } from "../App";
import { colors, radius, typography } from "../theme";
import { Page, PageHeader } from "../ui";

type P = NativeStackScreenProps<RootStackParamList, "BidChat">;
const POLL_MS = 6000;
const MAX = 1000;
const time = (iso: string) =>
  iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

function Bubble({ it }: { it: BidChatItem }) {
  return (
    <View style={{ alignItems: it.mine ? "flex-end" : "flex-start" }} testID={`bid-chat-item-${it.id}`}>
      <View style={{ maxWidth: "85%", borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: it.mine ? colors.ink : colors.bgSecondary }}>
        {it.kind === "bid" ? (
          <Text style={{ fontSize: 11, fontWeight: "700", color: it.mine ? "rgba(255,255,255,0.7)" : colors.brand }}>{it.label}</Text>
        ) : null}
        {it.text ? <Text style={{ fontSize: 14, lineHeight: 20, color: it.mine ? "#FFFFFF" : colors.ink }}>{it.text}</Text> : null}
        <Text style={{ fontSize: 10, marginTop: 2, color: it.mine ? "rgba(255,255,255,0.6)" : colors.inkMuted }}>{time(it.created_at)}</Text>
      </View>
    </View>
  );
}

export function BidChatScreen({ route, navigation }: P) {
  const { jobId, driverId, title } = route.params;
  const [threadId, setThreadId] = useState(route.params.threadId || null);
  const [data, setData] = useState<BidChatView | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const focused = useIsFocused();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (threadId || !jobId) return;
    BidChatAPI.start(jobId, driverId).then((t) => setThreadId(t.id)).catch((e) => setLoadErr(e?.message || "Chat unavailable"));
  }, [threadId, jobId, driverId]);

  const load = useCallback(async () => {
    if (!threadId) return;
    try {
      setData(await BidChatAPI.messages(threadId));
    } catch (e: any) {
      setLoadErr(e?.message || "Chat unavailable");
    }
  }, [threadId]);

  useEffect(() => {
    if (!focused) return;
    load();
    const t = setInterval(load, POLL_MS);
    return () => clearInterval(t);
  }, [load, focused]);

  async function send() {
    if (!threadId || !text.trim() || busy) return;
    setBusy(true);
    setErr(null);
    try {
      await BidChatAPI.send(threadId, text.trim());
      setText("");
      await load();
    } catch (e: any) {
      setErr(e?.message || "Message not sent");
    } finally {
      setBusy(false);
    }
  }

  const closed = data?.state === "closed";
  return (
    <Page testID="bid-chat-screen" scroll={false}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={Platform.OS === "ios" ? insets.top : 0}>
        <PageHeader title={data?.thread?.driver_name || title || "Messages"} subtitle={data?.thread?.job_title}
          onBack={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Bookings"))} />
        {data ? (
          <View testID="bid-chat-warning" style={{ marginHorizontal: 16, padding: 12, borderRadius: radius.base, backgroundColor: closed ? colors.bgSecondary : "#FFFBEB" }}>
            <Text style={{ fontSize: 12, lineHeight: 18, color: closed ? colors.ink : "#78350F" }}>{data.warning}</Text>
          </View>
        ) : null}
        <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 8 }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })} testID="bid-chat-items">
          {loadErr ? <Text style={{ color: colors.errorInk, fontSize: 13 }} testID="bid-chat-load-error">{loadErr}</Text> : null}
          {!data && !loadErr ? <ActivityIndicator color={colors.ink} /> : null}
          {(data?.items || []).map((it) => <Bubble key={`${it.kind}-${it.id}`} it={it} />)}
        </ScrollView>
        {data?.paused ? (
          <Text style={{ padding: 16, fontSize: 13, fontWeight: "600", color: "#991B1B" }} testID="bid-chat-paused">{data.paused_message}</Text>
        ) : null}
        {data && !closed && !data.paused ? (
          <View style={{ borderTopWidth: 1, borderTopColor: colors.border, padding: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
              <TextInput value={text} onChangeText={setText} maxLength={MAX} multiline placeholder="Write a message"
                placeholderTextColor={colors.inkMuted} testID="bid-chat-input"
                style={{ flex: 1, minHeight: 44, maxHeight: 120, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: colors.ink }} />
              <Pressable onPress={send} disabled={busy || !text.trim()} testID="bid-chat-send" accessibilityLabel="Send"
                style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.brand, alignItems: "center", justifyContent: "center", opacity: busy || !text.trim() ? 0.5 : 1 }}>
                {busy ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Send size={18} color="#FFFFFF" />}
              </Pressable>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 4, gap: 8 }}>
              <Text style={{ flex: 1, fontSize: 12, fontWeight: "600", color: colors.errorInk }} testID="bid-chat-error">{err || ""}</Text>
              <Text style={typography.small}>{text.length}/{MAX}</Text>
            </View>
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </Page>
  );
}
