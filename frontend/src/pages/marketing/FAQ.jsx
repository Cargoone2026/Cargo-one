import { Link } from "react-router-dom";
import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Hero } from "@/components/marketing/Hero";
import { IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";

const GROUPS = [
  {
    heading: "Getting Started",
    items: [
      { q: "Is posting a job free?", a: "Yes. Posting jobs on CargoOne is completely free — you only pay when you accept a driver's quote. There's no membership fee for customers." },
      { q: "How quickly will I get quotes?", a: "For most standard categories, the first driver quotes arrive within minutes. Fixed Price Jobs can be accepted straight away." },
      { q: "Do I need to create an account?", a: "Yes — accounts help us verify identities, secure payments, and enable in-app messaging with your driver. Sign-up takes 30 seconds." },
    ],
  },
  {
    heading: "Payments & Fees",
    items: [
      { q: "What's the CargoOne Booking Fee?", a: "When you accept a driver's quote, you pay a small booking fee to CargoOne via Stripe. This fee is based on job value bands, starting from £10. This is the ONLY money CargoOne charges you." },
      { q: "How does the driver get paid?", a: "The driver's quoted amount is paid directly to them on delivery — cash or bank transfer. CargoOne does not take any commission from the driver's quote." },
      { q: "What payment methods do you accept?", a: "For the booking fee, we accept all major cards (Visa, Mastercard, Amex) plus Apple Pay and Google Pay via Stripe. Driver payments on delivery are agreed between you and the driver." },
      { q: "Is my payment secure?", a: "Yes. All card payments are processed by Stripe (PCI-DSS Level 1). CargoOne never sees, stores or handles your card details." },
    ],
  },
  {
    heading: "Drivers & Verification",
    items: [
      { q: "Are drivers checked?", a: "Yes. Every CargoOne driver must upload their licence, insurance, vehicle V5, photo ID and proof of address. Documents are manually reviewed before their first job." },
      { q: "What does 'document-checked' mean?", a: "Document-checked drivers have had their licence, insurance, vehicle registration, photo ID and proof of address reviewed by our team before they can take jobs." },
      { q: "What if a driver cancels?", a: "Your job is offered to other drivers and your booking fee carries over to the new driver. We'll tell you when a new driver is assigned. You can also cancel the booking yourself, as set out in our Terms." },
    ],
  },
  {
    heading: "Deliveries & Tracking",
    items: [
      { q: "Can I track my delivery live?", a: "Yes — once the booking fee is paid, live GPS tracking unlocks. You'll see your driver's location, route and live ETA in the app." },
      { q: "What is Proof of Delivery?", a: "On completion, the driver uploads time-stamped, GPS-tagged photos of the delivery and (optionally) captures a signature. You'll get it in the app immediately." },
      { q: "What happens if something is damaged?", a: "Take photos and tell us as soon as you can at trust@cargoone.co.uk. The driver carries out the transport, so loss or damage is a matter for the driver and their insurance. We'll help you both resolve it where we can. Cover varies by driver, so for high-value items post a Bid Job and ask about cover before you accept an offer. This doesn't affect your statutory rights." },
    ],
  },
];

function Accordion({ item, index, groupIndex }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      data-testid={`faq-item-${groupIndex}-${index}`}
      className="block w-full rounded-[20px] border border-[#E5E7EB] bg-white p-5 text-left"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex-1 text-[16px] font-semibold text-[#111111]">{item.q}</span>
        {open ? (
          <Minus className="h-[22px] w-[22px] flex-shrink-0 text-[#D62828]" />
        ) : (
          <Plus className="h-[22px] w-[22px] flex-shrink-0 text-[#D62828]" />
        )}
      </div>
      {open ? (
        <p className="mt-2 text-[14px] leading-relaxed text-[#6B7280]">{item.a}</p>
      ) : null}
    </button>
  );
}

export default function FAQ() {
  return (
    <>
      <SEO
        title="FAQ – Booking Couriers, Man & Van and Recovery | CargoOne"
        description="Answers about CargoOne: posting jobs free, Bid Jobs, Fixed Price Jobs, ASAP Transport, ASAP Recovery, payments and document-checked drivers."
        path="/faq"
        image={IMG.heroFaq}
      />
      <Hero
        bgImage={IMG.heroFaq}
        eyebrow="FAQ"
        title="Answers to common questions"
        subtitle="Everything you need to know about CargoOne — for customers and drivers alike."
        compact
      />

      <Section bg="#fff">
        {GROUPS.map((g, gi) => (
          <div key={g.heading} className="mb-14">
            <SectionHeading title={g.heading} />
            <div className="space-y-3">
              {g.items.map((it, i) => (
                <Accordion key={it.q} item={it} index={i} groupIndex={gi} />
              ))}
            </div>
          </div>
        ))}
        <p className="text-[15px] text-[#374151]" data-testid="faq-more-links">
          New here? Read <Link to="/what-is-cargoone" className="font-semibold text-[#D62828] hover:underline">What is CargoOne</Link> or see how we{" "}
          <Link to="/compare-transport-marketplaces" className="font-semibold text-[#D62828] hover:underline">compare with other transport marketplaces</Link>.
        </p>
      </Section>
    </>
  );
}
