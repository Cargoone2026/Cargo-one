/** 2a — read-only private job photos + specialist / notes chips for drivers. */
import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { authHeaders, JobExtrasAPI } from "@cargoone/core";
import { colors, radius, space, typography } from "../theme";
import { Card } from "../ui";

function PrivatePhoto({ id }: { id: string }) {
  const [headers, setHeaders] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    authHeaders().then(setHeaders);
  }, []);
  if (!headers) return <View style={styles.photo} />;
  return <Image source={{ uri: JobExtrasAPI.photoUrl(id), headers }} style={styles.photo} testID={`job-photo-${id}`} />;
}

export function JobPhotoStrip({ jobId, testID = "driver-job-stored-photos" }: { jobId: string; testID?: string }) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    JobExtrasAPI.photos(jobId).then((p) => setIds((p || []).map((x) => x.id))).catch(() => setIds([]));
  }, [jobId]);
  if (!ids.length) return null;
  return (
    <Card>
      <Text style={typography.cardTitle}>Job photos</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space[2], marginTop: space[2] }} testID={testID}>
        {ids.map((id) => <PrivatePhoto key={id} id={id} />)}
      </ScrollView>
    </Card>
  );
}

function Chip({ text, bg, ink, testID }: { text: string; bg: string; ink: string; testID: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 }} testID={testID}>
      <Text style={{ fontSize: 12, fontWeight: "600", color: ink }}>{text}</Text>
    </View>
  );
}

const fmt = (iso?: string) =>
  iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

export function JobInfoChips({ job }: { job: any }) {
  const sp = job?.specialist;
  if (!sp && !job?.driver_notes && !job?.edited_at) return null;
  return (
    <Card style={{ gap: space[2] }} testID="job-info-chips">
      {sp ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space[2] }}>
          <Chip text={`Specialist vehicle needed: ${sp.vehicle_label}`} bg="#FEF3C7" ink="#92400E" testID="job-specialist-chip" />
          {sp.wide_load ? <Chip text="Wide load" bg="#FEE2E2" ink="#991B1B" testID="job-wide-load-chip" /> : null}
        </View>
      ) : null}
      {job.driver_notes ? (
        <View testID="job-driver-notes">
          <Text style={typography.cardTitle}>Notes for drivers</Text>
          <Text style={[typography.body, { marginTop: space[2], lineHeight: 20 }]}>{job.driver_notes}</Text>
        </View>
      ) : null}
      {job.edited_at ? <Text style={typography.small} testID="job-edited-stamp">Edited {fmt(job.edited_at)}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  photo: { width: 128, height: 96, borderRadius: 10, backgroundColor: colors.bgSecondary, borderWidth: 1, borderColor: colors.border },
});
