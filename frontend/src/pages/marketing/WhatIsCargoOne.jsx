import React from "react";
import { Link } from "react-router-dom";
import { IMG } from "@/components/marketing/images";
import { SAME_AS_CARGO_ONE_FAQ } from "@/data/seo";
import { InfoBlock, InfoCtas, InfoFaqs, InfoShell, NOT_CARGO_ONE, PAYMENT_LINE, faqLd } from "@/components/marketing/InfoPage";

const TYPES = [
  ["Bid Jobs", "Post your job free and receive offers from drivers. Compare them and choose."],
  ["Fixed Price Jobs", "Post your job free and set your price. A driver who is happy with it accepts."],
  ["ASAP Transport", "Urgent same-day jobs, sent to drivers nearby who are online now."],
  ["ASAP Recovery", "Broken down or have a non-runner? Request a recovery truck."],
];
const BOOKABLE = ["Courier and parcels", "Man and van", "House and office removals", "Furniture and large items", "Pallets", "Car and vehicle transport", "Vehicle recovery"];
const FAQS = [
  { q: "Is CargoOne a courier company?", a: "No. CargoOne is a UK marketplace. Customers post jobs and document-checked drivers send offers or accept them, and you choose who does the job." },
  { q: "Is posting a job free?", a: "Yes. Creating an account and posting your job are free." },
  { q: "How do I pay?", a: PAYMENT_LINE },
  { q: "Who are the drivers?", a: "Independent drivers and transport businesses. Every driver is document-checked before they're approved to take jobs." },
  { q: "Can I book at night or at weekends?", a: "Yes. Book 24/7, with drivers available around the clock." },
  { q: "Which areas do you cover?", a: "England, Scotland, Wales and Northern Ireland." },
  SAME_AS_CARGO_ONE_FAQ,
];

export default function WhatIsCargoOne() {
  return (
    <InfoShell
      seo={{ title: "What is CargoOne? UK Transport & Recovery Marketplace | CargoOne", description: "CargoOne is a UK marketplace for courier, man and van, removals, vehicle transport and recovery. Post your job free and choose your driver.", path: "/what-is-cargoone", image: IMG.heroAbout, jsonLd: faqLd(FAQS) }}
      hero={{ bgImage: IMG.heroAbout, eyebrow: "ABOUT CARGOONE", title: "What is CargoOne?", subtitle: "A UK marketplace for courier, man and van, removals, vehicle transport and recovery." }}
    >
      <InfoBlock testId="what-intro">
        <p>CargoOne is a UK marketplace, not a courier company. Customers post jobs and document-checked drivers send offers or accept them. You choose who does the job.</p>
        <InfoCtas />
      </InfoBlock>
      <InfoBlock title="Your transport. Your choice. Your price." testId="what-booking-types" bg="#F4F4F4">
        <ul className="grid gap-3 sm:grid-cols-2">
          {TYPES.map(([t, d]) => (
            <li key={t} className="rounded-[16px] border border-[#E5E7EB] bg-white p-4">
              <p className="font-bold text-[#111111]">{t}</p>
              <p className="mt-1 text-[15px]">{d}</p>
            </li>
          ))}
        </ul>
      </InfoBlock>
      <InfoBlock title="What you can book" testId="what-bookable">
        <ul className="list-disc space-y-1 pl-5">{BOOKABLE.map((b) => <li key={b}>{b}</li>)}</ul>
        <p>Book 24/7 across England, Scotland, Wales and Northern Ireland.</p>
      </InfoBlock>
      <InfoBlock title="How payment works" testId="what-payment" bg="#F4F4F4">
        <p>{PAYMENT_LINE}</p>
      </InfoBlock>
      <InfoBlock title="Not to be confused with cargo.one" testId="what-not-cargo-one">
        <p>{NOT_CARGO_ONE}</p>
      </InfoBlock>
      <InfoFaqs faqs={FAQS} />
      <InfoBlock testId="what-cta">
        <p className="text-[15px] text-[#374151]" data-testid="what-compare-link">
          Wondering how CargoOne differs from other platforms?{" "}
          <Link to="/compare-transport-marketplaces" className="font-semibold text-[#D62828] hover:underline">Compare UK transport marketplaces</Link>.
        </p>
        <InfoCtas />
      </InfoBlock>
    </InfoShell>
  );
}
