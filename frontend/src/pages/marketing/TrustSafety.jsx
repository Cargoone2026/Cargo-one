import React from "react";
import {
  AlertCircle, Camera, CreditCard, FileText, Headphones, HeartPulse,
  Lock, MessageSquare, Navigation, ShieldCheck, TriangleAlert,
} from "lucide-react";
import { FeatureCard } from "@/components/marketing/FeatureCard";
import { Hero } from "@/components/marketing/Hero";
import { IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";

const PILLARS = [
  { icon: ShieldCheck, title: "Document-checked drivers", body: "Our team checks each driver's licence, insurance documents, vehicle registration (V5C), proof of address and photos before they're approved." },
  { icon: Lock, title: "Secure payments", body: "All card payments are processed by Stripe (PCI-DSS Level 1). We never see or store card data." },
  { icon: CreditCard, title: "Booking-fee model", body: "You pay CargoOne's booking fee by card. The driver's price is paid directly to the driver on delivery." },
  { icon: Navigation, title: "Live tracking", body: "Follow your driver on the map and see the estimated arrival time." },
  { icon: Camera, title: "Photo proof of delivery", body: "The driver uploads photos at delivery, with an optional signature." },
  { icon: MessageSquare, title: "In-app messaging", body: "Contact details stay private until you book. Messages before booking are checked automatically, including by AI." },
];

const POLICIES = [
  { icon: FileText, title: "Your data", body: "We handle personal data under UK GDPR. You can ask to see, correct or delete your data. See our Privacy Policy." },
  { icon: HeartPulse, title: "Driver insurance", body: "Drivers upload insurance documents for our team to check before approval. Cover varies by driver. For high-value items, post a Bid Job and ask about cover before you accept an offer." },
  { icon: TriangleAlert, title: "Clear rules", body: "Drivers who cancel repeatedly, give false information or put others at risk may be restricted or suspended." },
  { icon: Headphones, title: "Support", body: "Email us or message us on WhatsApp. You can book 24/7." },
];

export default function TrustSafety() {
  return (
    <>
      <SEO
        title="Trust & Safety | CargoOne"
        description="How CargoOne keeps jobs safe: document-checked drivers, secure card payments by Stripe, live tracking, photo proof of delivery and careful data handling."
        path="/trust-safety"
        image={IMG.heroTrust}
      />
      <Hero
        bgImage={IMG.heroTrust}
        eyebrow="TRUST & SAFETY"
        title="Peace of mind, built in."
        subtitle="How CargoOne helps keep bookings safe, from driver document checks to card payments by Stripe and live tracking."
        compact
      />

      <Section bg="#fff">
        <SectionHeading eyebrow="HOW IT WORKS" title="Safeguards built into CargoOne" />
        <div className="flex flex-wrap gap-4">
          {PILLARS.map((p) => (
            <FeatureCard key={p.title} icon={p.icon} title={p.title} body={p.body} />
          ))}
        </div>
      </Section>

      <Section bg="#F4F4F4">
        <SectionHeading eyebrow="POLICIES & COMPLIANCE" title="What you can expect from us" />
        <div className="flex flex-wrap gap-4">
          {POLICIES.map((p) => (
            <div key={p.title} className="flex min-w-[260px] flex-1 basis-[300px] gap-3 rounded-[20px] border border-[#E5E7EB] bg-white p-5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[12px] bg-[#FEE2E2]">
                <p.icon className="h-[22px] w-[22px] text-[#D62828]" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-[16px] font-bold text-[#111111]">{p.title}</p>
                <p className="text-[14px] leading-snug text-[#6B7280]">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#fff">
        <SectionHeading eyebrow="REPORT AN ISSUE" title="Something went wrong? We're here." />
        <div className="flex gap-3 rounded-[20px] bg-[#FEE2E2] p-6">
          <AlertCircle className="h-[26px] w-[26px] flex-shrink-0 text-[#D62828]" />
          <div className="flex-1 space-y-1">
            <p className="text-[20px] font-bold text-[#111111]">Safety incidents &amp; disputes</p>
            <p className="text-[14px] leading-relaxed text-[#111111]">
              If anyone is in danger, call 999 first. For safety concerns, payment disputes or complaints, email{" "}
              <span className="font-bold">admin@cargoone.co.uk</span> or message us on WhatsApp on{" "}
              <span className="font-bold">07983 299049</span> (messages only, no calls). We aim to reply within 24 hours on weekdays.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
