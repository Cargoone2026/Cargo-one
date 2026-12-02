import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MailCheck, MailX, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

export default function NewsletterUnsubscribe() {
  const [params] = useSearchParams();
  const [state, setState] = useState({ status: "loading", message: "" });
  const ran = useRef(false);

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    document.title = "Unsubscribe | CargoOne";
    if (!ran.current) {
      ran.current = true;
      api(`/newsletter/unsubscribe?token=${encodeURIComponent(params.get("token") || "")}`, { method: "POST" })
        .then((r) => setState({ status: r?.ok ? "ok" : "bad", message: r?.message || "" }))
        .catch(() => setState({ status: "bad", message: "" }));
    }
    return () => robots.remove();
  }, [params]);

  const ok = state.status === "ok";
  return (
    <section className="bg-white px-4 py-24" data-testid="newsletter-unsubscribe-page">
      <div className="mx-auto max-w-[560px] text-center">
        {state.status === "loading" ? (
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#D62828]" data-testid="unsubscribe-loading" />
        ) : ok ? (
          <MailCheck className="mx-auto h-12 w-12 text-[#16A34A]" />
        ) : (
          <MailX className="mx-auto h-12 w-12 text-[#9CA3AF]" />
        )}
        {state.status !== "loading" && (
          <>
            <h1 className="mt-6 text-[28px] font-bold tracking-tight text-[#111111]" data-testid="unsubscribe-title">
              {ok ? "You've been unsubscribed" : "We couldn't find that link"}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#6B7280]" data-testid="unsubscribe-message">
              {ok
                ? "You've been unsubscribed. You won't receive CargoOne newsletters any more."
                : state.message || "This unsubscribe link isn't valid. If you still get emails, reply to one and we'll remove you."}
            </p>
            <Link
              to="/"
              data-testid="unsubscribe-resubscribe-link"
              className="mt-8 inline-block text-[14px] font-semibold text-[#D62828] underline"
            >
              Changed your mind? Subscribe again
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
