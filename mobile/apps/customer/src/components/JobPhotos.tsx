/** 2a — private job photos: authorised <Image>, gallery and uploader (EXIF/GPS stripped server-side). */
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Image, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Camera, X } from "lucide-react-native";
import { authHeaders, JobExtrasAPI, type UploadFile } from "@cargoone/core";
import { colors, radius, typography } from "../theme";

export const MAX_JOB_PHOTOS = 8;
const MAX_BYTES = 10 * 1024 * 1024;

export function PrivatePhoto({ id, style }: { id: string; style?: any }) {
  const [headers, setHeaders] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    authHeaders().then(setHeaders);
  }, []);
  if (!headers) return <View style={[style, { backgroundColor: colors.bgSecondary }]} />;
  return <Image source={{ uri: JobExtrasAPI.photoUrl(id), headers }} style={style} testID={`job-photo-${id}`} />;
}

function Thumbs({ ids, onDelete, testID }: { ids: string[]; onDelete?: (id: string) => void; testID: string }) {
  return (
    <View style={styles.grid} testID={testID}>
      {ids.map((id) => (
        <View key={id} style={styles.tile}>
          <PrivatePhoto id={id} style={styles.thumb} />
          {onDelete ? (
            <Pressable onPress={() => onDelete(id)} style={styles.removeBtn} hitSlop={6} testID={`job-photo-delete-${id}`}>
              <X size={12} color="#FFFFFF" />
            </Pressable>
          ) : null}
        </View>
      ))}
    </View>
  );
}

export function JobPhotoGallery({ jobId, canDelete, reloadKey, testID = "job-photo-gallery", onCount }: {
  jobId: string; canDelete?: boolean; reloadKey?: unknown; testID?: string; onCount?: (n: number) => void;
}) {
  const [ids, setIds] = useState<string[]>([]);
  const load = () =>
    JobExtrasAPI.photos(jobId)
      .then((p) => { const next = (p || []).map((x) => x.id); setIds(next); onCount?.(next.length); })
      .catch(() => setIds([]));
  useEffect(() => { load(); }, [jobId, reloadKey]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!ids.length) return null;
  const del = (id: string) =>
    Alert.alert("Delete this photo?", undefined, [
      { text: "Keep", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => JobExtrasAPI.deletePhoto(id).catch(() => null).then(load) },
    ]);
  return <Thumbs ids={ids} onDelete={canDelete ? del : undefined} testID={testID} />;
}

function toFile(a: ImagePicker.ImagePickerAsset, i: number): UploadFile {
  const type = a.mimeType || "image/jpeg";
  const ext = type.includes("png") ? "png" : type.includes("hei") ? "heic" : "jpg";
  return { uri: a.uri, name: a.fileName || `photo-${Date.now()}-${i}.${ext}`, type };
}

/** With jobId → uploads straight to the job; without → pending ids returned via onIds (sent as photo_ids). */
export function JobPhotoUploader({ jobId, ids = [], onIds, existing = 0, onUploaded, testID = "job-photo-uploader" }: {
  jobId?: string; ids?: string[]; onIds?: (ids: string[]) => void; existing?: number; onUploaded?: () => void; testID?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const room = MAX_JOB_PHOTOS - existing - (jobId ? 0 : ids.length);

  async function pick(kind: "camera" | "library") {
    const perm = kind === "camera"
      ? await ImagePicker.requestCameraPermissionsAsync()
      : Platform.OS === "android" ? { granted: true } : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission required", kind === "camera" ? "Please allow camera access to take photos." : "Please allow photo library access.");
      return;
    }
    const opts: ImagePicker.ImagePickerOptions = {
      mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8, exif: false,
      allowsMultipleSelection: kind === "library", selectionLimit: Math.max(1, room),
    };
    const res = kind === "camera" ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    if (res.canceled || !res.assets?.length) return;
    setBusy(true);
    setErr(null);
    const added: string[] = [];
    for (const [i, a] of res.assets.slice(0, Math.max(0, room)).entries()) {
      if (a.fileSize && a.fileSize > MAX_BYTES) { setErr("Each photo must be 10 MB or smaller."); continue; }
      try {
        const rec = jobId ? await JobExtrasAPI.uploadToJob(jobId, toFile(a, i)) : await JobExtrasAPI.uploadPending(toFile(a, i));
        added.push(rec.id);
      } catch (e: any) {
        setErr(e?.message || "Upload failed");
      }
    }
    setBusy(false);
    if (!jobId) onIds?.([...ids, ...added]);
    else onUploaded?.();
  }

  const ask = () =>
    Alert.alert("Add photo", "Where should we get it from?", [
      { text: "Take photo", onPress: () => pick("camera") },
      { text: "Choose from library", onPress: () => pick("library") },
      { text: "Cancel", style: "cancel" },
    ]);
  const removePending = (id: string) => {
    JobExtrasAPI.deletePhoto(id).catch(() => null);
    onIds?.(ids.filter((x) => x !== id));
  };

  return (
    <View style={{ gap: 8 }} testID={testID}>
      {!jobId && ids.length ? <Thumbs ids={ids} onDelete={removePending} testID={`${testID}-pending`} /> : null}
      {room > 0 ? (
        <Pressable onPress={ask} disabled={busy} style={styles.addBtn} testID={`${testID}-add`}>
          {busy ? <ActivityIndicator size="small" color={colors.ink} /> : <Camera size={16} color={colors.ink} />}
          <Text style={{ fontSize: 13, fontWeight: "600", color: colors.ink }}>{busy ? "Uploading…" : "Add photos"}</Text>
        </Pressable>
      ) : null}
      <Text style={typography.small}>Up to {MAX_JOB_PHOTOS} photos, JPG, PNG or HEIC, 10 MB each. Location data is removed.</Text>
      {err ? <Text style={{ fontSize: 12, color: colors.errorInk }} testID={`${testID}-error`}>{err}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tile: { width: 76, height: 76, borderRadius: radius.base, overflow: "hidden", backgroundColor: colors.bgSecondary },
  thumb: { width: "100%", height: "100%" },
  removeBtn: {
    position: "absolute", top: 4, right: 4, width: 20, height: 20, borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center",
  },
  addBtn: {
    flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "flex-start",
    borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8,
  },
});
