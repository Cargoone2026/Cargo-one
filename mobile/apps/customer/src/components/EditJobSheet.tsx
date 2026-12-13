/** 2a — Edit job sheet. Mirrors web EditJobModal: Bid = most fields, Fixed = notes/description/dates/access, ASAP = notes. */
import React, { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { X } from "lucide-react-native";
import { JobExtrasAPI } from "@cargoone/core";
import { colors, radius, typography } from "../theme";
import { Input, Label, PrimaryButton, SecondaryButton } from "../ui";
import { AddressAutocomplete, PlaceResult } from "./AddressAutocomplete";
import { DatePickerField } from "./DatePickerField";
import { JobPhotoGallery, JobPhotoUploader } from "./JobPhotos";

const LOCKED_MSG = "To change the route, size or vehicle, please post a new job.";
const NOTES_MAX = 1000;
const kindOf = (job: any) => (job.service_timing === "asap" ? "asap" : job.pricing_type === "fixed" ? "fixed" : "bid");
const num = (v: any) => (v === "" || v == null ? null : Number(v));
const str = (v: any) => (v == null ? "" : String(v));

function addrChanges(side: "pickup" | "dropoff", a: PlaceResult) {
  return {
    [`${side}_address`]: a.formatted_address,
    [`${side}_town`]: a.town || a.formatted_address.split(",").pop()?.trim() || "",
    [`${side}_lat`]: a.lat, [`${side}_lng`]: a.lng, [`${side}_postcode`]: a.postcode || null,
    [`${side}_region`]: a.region || null, [`${side}_country`]: a.country || null,
    [`${side}_country_code`]: a.country_code || null, [`${side}_place_id`]: a.place_id || null,
  };
}

function Toggle({ label, value, onChange, testID }: { label: string; value: boolean; onChange: (v: boolean) => void; testID: string }) {
  return (
    <Pressable onPress={() => onChange(!value)} style={[styles.toggle, value && { borderColor: colors.ink }]} testID={testID}>
      <View style={[styles.box, value && { backgroundColor: colors.ink }]} />
      <Text style={typography.body}>{label}</Text>
    </Pressable>
  );
}

export function EditJobSheet({ job, visible, onClose, onSaved }: { job: any; visible: boolean; onClose: () => void; onSaved: () => void }) {
  const kind = kindOf(job);
  const a = job.access || {};
  const [f, setF] = useState({
    title: str(job.title), description: str(job.description), driver_notes: str(job.driver_notes),
    weight_kg: str(job.weight_kg), item_count: str(job.item_count),
    l: str(job.dimensions_l_m), w: str(job.dimensions_w_m), h: str(job.dimensions_h_m),
    collection_date: str(job.collection_date).slice(0, 10), delivery_date: str(job.delivery_date).slice(0, 10),
    pickup_floor: str(a.pickup_floor), dropoff_floor: str(a.dropoff_floor),
    pickup_lift: !!a.pickup_lift, dropoff_lift: !!a.dropoff_lift, parking: str(a.parking),
  });
  const [pickup, setPickup] = useState<PlaceResult | null>(null);
  const [dropoff, setDropoff] = useState<PlaceResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [photoKey, setPhotoKey] = useState(0);
  const [photoCount, setPhotoCount] = useState(0);
  const set = (k: keyof typeof f) => (v: any) => setF((x) => ({ ...x, [k]: v }));

  async function save() {
    const c: Record<string, any> = { driver_notes: f.driver_notes.trim() || null };
    if (kind !== "asap") {
      Object.assign(c, { description: f.description, collection_date: f.collection_date, delivery_date: f.delivery_date });
      const acc = { pickup_floor: num(f.pickup_floor), dropoff_floor: num(f.dropoff_floor), pickup_lift: f.pickup_lift, dropoff_lift: f.dropoff_lift, parking: f.parking || null };
      if (job.access || Object.values(acc).some(Boolean)) c.access = acc;
    }
    if (kind === "bid") {
      Object.assign(c, { title: f.title, weight_kg: num(f.weight_kg), item_count: num(f.item_count), dimensions_l_m: num(f.l), dimensions_w_m: num(f.w), dimensions_h_m: num(f.h) });
      if (pickup) Object.assign(c, addrChanges("pickup", pickup));
      if (dropoff) Object.assign(c, addrChanges("dropoff", dropoff));
    }
    const changes = Object.fromEntries(Object.entries(c).filter(([k, v]) => JSON.stringify(job[k] ?? null) !== JSON.stringify(v ?? null)));
    if ([c.weight_kg, c.item_count, c.dimensions_l_m, c.dimensions_w_m, c.dimensions_h_m].some((v) => v != null && !Number.isFinite(v))) {
      setErr("Please enter numbers only for weight, quantity and size.");
      return;
    }
    setBusy(true);
    setErr(null);
    try {
      if (Object.keys(changes).length) await JobExtrasAPI.editJob(job.id, changes);
      onSaved();
    } catch (e: any) {
      setErr(e?.message || "Could not save changes");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined} testID="edit-job-sheet">
        <View style={styles.header}>
          <Text style={[typography.h1, { flex: 1 }]}>Edit job</Text>
          <Pressable onPress={onClose} hitSlop={10} testID="edit-job-close"><X size={22} color={colors.ink} /></Pressable>
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 4, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          {kind === "fixed" ? <Text style={styles.note} testID="edit-job-locked-msg">{LOCKED_MSG}</Text> : null}
          {kind === "asap" ? <Text style={styles.note} testID="edit-job-asap-msg">ASAP jobs: you can change the notes for drivers and photos.</Text> : null}
          {kind === "bid" ? (<><Label>Title</Label><Input value={f.title} onChangeText={set("title")} testID="edit-job-title" /></>) : null}
          {kind !== "asap" ? (
            <><Label>Description</Label>
              <TextInput value={f.description} onChangeText={set("description")} multiline style={styles.textarea} testID="edit-job-description" /></>
          ) : null}
          <Label>{`Notes for drivers (optional, ${f.driver_notes.length}/${NOTES_MAX})`}</Label>
          <TextInput value={f.driver_notes} onChangeText={set("driver_notes")} maxLength={NOTES_MAX} multiline style={styles.textarea}
            placeholder="Access, parking, anything the driver should know." placeholderTextColor={colors.inkMuted} testID="edit-job-driver-notes" />
          {kind === "bid" ? (
            <>
              <AddressAutocomplete label={`Pickup address (now: ${job.pickup_address || job.pickup_town})`} value={pickup} placeholder="Search to change" onSelect={setPickup} testID="edit-job-pickup" />
              <AddressAutocomplete label={`Delivery address (now: ${job.dropoff_address || job.dropoff_town})`} value={dropoff} placeholder="Search to change" onSelect={setDropoff} testID="edit-job-dropoff" />
              <View style={styles.row}>
                <View style={{ flex: 1 }}><Label>Weight (kg, up to 44,000)</Label><Input value={f.weight_kg} onChangeText={set("weight_kg")} keyboardType="decimal-pad" testID="edit-job-weight" /></View>
                <View style={{ flex: 1 }}><Label>Quantity</Label><Input value={f.item_count} onChangeText={set("item_count")} keyboardType="number-pad" testID="edit-job-quantity" /></View>
              </View>
              <View style={styles.row}>
                <View style={{ flex: 1 }}><Label>Length (m, ≤25)</Label><Input value={f.l} onChangeText={set("l")} keyboardType="decimal-pad" testID="edit-job-length" /></View>
                <View style={{ flex: 1 }}><Label>Width (m, ≤5)</Label><Input value={f.w} onChangeText={set("w")} keyboardType="decimal-pad" testID="edit-job-width" /></View>
                <View style={{ flex: 1 }}><Label>Height (m, ≤5)</Label><Input value={f.h} onChangeText={set("h")} keyboardType="decimal-pad" testID="edit-job-height" /></View>
              </View>
            </>
          ) : null}
          {kind !== "asap" ? (
            <>
              <View style={[styles.row, { marginTop: 8 }]}>
                <View style={{ flex: 1 }}><DatePickerField label="Collection date" value={f.collection_date} onChange={set("collection_date")} testID="edit-job-collection-date" /></View>
                <View style={{ flex: 1 }}><DatePickerField label="Delivery date" value={f.delivery_date} onChange={set("delivery_date")} minDate={f.collection_date || undefined} testID="edit-job-delivery-date" /></View>
              </View>
              <View style={styles.row}>
                <View style={{ flex: 1 }}><Label>Pickup floor</Label><Input value={f.pickup_floor} onChangeText={set("pickup_floor")} keyboardType="number-pad" testID="edit-job-pickup-floor" /></View>
                <View style={{ flex: 1 }}><Label>Delivery floor</Label><Input value={f.dropoff_floor} onChangeText={set("dropoff_floor")} keyboardType="number-pad" testID="edit-job-dropoff-floor" /></View>
              </View>
              <View style={[styles.row, { marginTop: 8 }]}>
                <Toggle label="Lift at pickup" value={f.pickup_lift} onChange={set("pickup_lift")} testID="edit-job-pickup-lift" />
                <Toggle label="Lift at delivery" value={f.dropoff_lift} onChange={set("dropoff_lift")} testID="edit-job-dropoff-lift" />
              </View>
              <Label>Parking</Label>
              <Input value={f.parking} onChangeText={set("parking")} testID="edit-job-parking" />
            </>
          ) : null}
          <Label>Photos</Label>
          <JobPhotoGallery jobId={job.id} canDelete reloadKey={photoKey} onCount={setPhotoCount} testID="edit-job-photos" />
          <View style={{ marginTop: 8 }}>
            <JobPhotoUploader jobId={job.id} existing={photoCount} onUploaded={() => setPhotoKey((k) => k + 1)} testID="edit-job-photo-uploader" />
          </View>
          {err ? <Text style={{ color: colors.errorInk, fontSize: 13, fontWeight: "600", marginTop: 8 }} testID="edit-job-error">{err}</Text> : null}
        </ScrollView>
        <View style={styles.footer}>
          <SecondaryButton title="Cancel" onPress={onClose} testID="edit-job-cancel" style={{ flex: 1 }} />
          <PrimaryButton title="Save changes" onPress={save} loading={busy} testID="edit-job-save" style={{ flex: 1 }} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  note: { backgroundColor: colors.bgSecondary, borderRadius: radius.base, padding: 12, fontSize: 13, color: colors.ink, marginBottom: 8 },
  textarea: {
    minHeight: 80, borderWidth: 1, borderColor: colors.border, borderRadius: radius.base, padding: 12,
    fontSize: 14, color: colors.ink, backgroundColor: colors.bg, textAlignVertical: "top",
  },
  row: { flexDirection: "row", gap: 8 },
  toggle: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1, borderColor: colors.border, borderRadius: radius.base, padding: 10 },
  box: { width: 16, height: 16, borderRadius: 4, borderWidth: 1, borderColor: colors.ink },
  footer: { flexDirection: "row", gap: 8, padding: 12, paddingBottom: Platform.OS === "ios" ? 28 : 12, borderTopWidth: 1, borderTopColor: colors.border },
});
