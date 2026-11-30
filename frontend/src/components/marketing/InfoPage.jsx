import React from "react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/marketing/Hero";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";

export const PAYMENT_LINE = "You pay CargoOne's booking fee by card to confirm the booking. The driver's price is paid directly to the driver on delivery.";
export const NOT_CARGO_ONE = "CargoOne (cargoone.co.uk) is a UK transport and recovery marketplace. We are not connected to cargo.one, the air-cargo booking platform.";

export const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function InfoShell({ seo, hero, children }) {
  return (
    <>
      <SEO {...seo} />
      <Hero {...hero} compact />
      {children}
    </>
  );
}

export function InfoBlock({ title, children, testId, bg = "#fff" }) {
  return (
    <Section bg={bg}>
      <div className="mx-auto max-w-[860px]" data-testid={testId}>
        {title ? <SectionHeading title={title} /> : null}
        <div className="space-y-4 text-[16px] leading-relaxed text-[#374151]">{children}</div>
      </div>
    </Section>
  );
}

export function InfoFaqs({ faqs }) {
  return (
    <InfoBlock title="Frequently asked questions" testId="info-faqs" bg="#F4F4F4">
      {faqs.map((f) => (
        <div key={f.q}>
          <h3 className="text-[17px] font-bold text-[#111111]">{f.q}</h3>
          <p className="mt-1">{f.a}</p>
        </div>
      ))}
    </InfoBlock>
  );
}

export function InfoCtas({ asap = true }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <Link to="/get-quote" data-testid="info-cta-quote" className="rounded-full bg-[#D62828] px-6 py-3 font-bold text-white hover:opacity-90">
        Post your job free
      </Link>
      {asap ? (
        <Link to="/get-quote/asap" data-testid="info-cta-asap" className="rounded-full border border-[#111111] px-6 py-3 font-bold text-[#111111] hover:bg-[#F4F4F4]">
          Book ASAP
        </Link>
      ) : null}
    </div>
  );
}
