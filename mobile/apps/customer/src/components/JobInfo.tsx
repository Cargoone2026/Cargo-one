/** 2a — specialist / wide-load chips, notes for drivers and the "Edited" stamp. */
import React from "react";
import { Text, View } from "react-native";
import { colors, radius, typography } from "../theme";

const fmt = (iso?: string) =>
  iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

export const canEditJob = (job: any) => !!job && job.status === "posted" && !job.assigned_driver_id && !job.deleted_at;

export function Chip({ text, bg, ink, testID }: { text: string; bg: string; ink: string; testID: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }} testID={testID}>
      <Text style={{ fontSize: 12, fontWeight: "600", color: ink }}>{text}</Text>
    </View>
  );
}

export function JobInfoChips({ job }: { job: any }) {
  const sp = job?.specialist;
  if (!sp && !job?.driver_notes && !job?.edited_at) return null;
  return (
    <View style={{ gap: 8 }} testID="job-info-chips">
      {sp ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Chip text={`Specialist vehicle needed: ${sp.vehicle_label}`} bg="#FEF3C7" ink="#92400E" testID="job-specialist-chip" />
          {sp.wide_load ? <Chip text="Wide load" bg="#FEE2E2" ink="#991B1B" testID="job-wide-load-chip" /> : null}
        </View>
      ) : null}
      {job.driver_notes ? (
        <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.base, padding: 12 }} testID="job-driver-notes">
          <Text style={typography.micro}>Notes for drivers</Text>
          <Text style={[typography.body, { marginTop: 4, lineHeight: 20 }]}>{job.driver_notes}</Text>
        </View>
      ) : null}
      {job.edited_at ? <Text style={typography.small} testID="job-edited-stamp">Edited {fmt(job.edited_at)}</Text> : null}
    </View>
  );
}
