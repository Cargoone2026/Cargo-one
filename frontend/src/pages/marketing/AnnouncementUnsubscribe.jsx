import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MailCheck, MailX, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

export default function AnnouncementUnsubscribe() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState("loading");
  const ran = useRef(false);

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    document.title = "Unsubscribe | CargoOne";
    if (!ran.current) {
      ran.current = true;
      api(`/announcements/unsubscribe?token=${encodeURIComponent(params.get("token") || "")}`, { method: "POST" })
        .then((r) => setStatus(r?.ok ? "ok" : "bad"))
        .catch(() => setStatus("bad"));
    }
    return () => robots.remove();
  }, [params]);

  const ok = status === "ok";
  return (
    <section className="bg-white px-4 py-24" data-testid="announcement-unsubscribe-page">
      <div className="mx-auto max-w-[560px] text-center">
        {status === "loading" ? (
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#D62828]" data-testid="announcement-unsubscribe-loading" />
        ) : ok ? (
          <MailCheck className="mx-auto h-12 w-12 text-[#16A34A]" />
        ) : (
          <MailX className="mx-auto h-12 w-12 text-[#9CA3AF]" />
        )}
        {status !== "loading" && (
          <>
            <h1 className="mt-6 text-[28px] font-bold tracking-tight text-[#111111]" data-testid="announcement-unsubscribe-title">
              {ok ? "You've been unsubscribed" : "We couldn't find that link"}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#6B7280]" data-testid="announcement-unsubscribe-message">
              {ok
                ? "You've been unsubscribed from CargoOne updates. You'll still get emails about your own jobs and account."
                : "This unsubscribe link isn't valid. If you still get update emails, reply to one and we'll remove you."}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
