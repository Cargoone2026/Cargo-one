import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Camera,
  ClipboardEdit,
  Coins,
  CreditCard,
  Lock,
  MessageSquare,
  Navigation,
  ShieldCheck,
  User,
  CheckCheck,
} from "lucide-react";
import { FeatureCard } from "@/components/marketing/FeatureCard";
import { Hero } from "@/components/marketing/Hero";
import { IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";
import { useResponsive } from "@/hooks/useResponsive";
import { BOOKING_TYPES } from "@/data/seo";

const STEPS = [
  { icon: ClipboardEdit, title: "Post your delivery", body: "Choose your category, add pickup & drop-off, dates, dimensions and any photos. Set a fixed price or accept bids." },
  { icon: Coins, title: "Get quotes", body: "See a suggested price for most jobs, or let drivers send you bids and compare them side by side." },
  { icon: User, title: "Pick your driver", body: "Drivers are document-checked: licence, insurance documents, vehicle registration and proof of address. See ratings and reviews." },
  { icon: CreditCard, title: "Pay a small booking fee", body: "Only the booking fee is charged now via Stripe. The driver's bid is paid directly on delivery." },
  { icon: Navigation, title: "Track live in-app", body: "Watch your driver in real time. Chat in the app. See ETA and status updates end-to-end." },
  { icon: CheckCheck, title: "Confirm & review", body: "Photo POD + signature captured on delivery. Confirm receipt and leave a review." },
];

export default function HowItWorks() {
  const { isMobile } = useResponsive();
  return (
    <>
      <SEO
        title="How It Works | CargoOne"
        description="How CargoOne works: post your job free, get quotes from document-checked drivers, pay the booking fee by card and track your driver live. Book 24/7."
        path="/how-it-works"
        image={IMG.heroHow}
      />
      <Hero
        bgImage={IMG.heroHow}
        eyebrow="HOW IT WORKS"
        title="Six steps. Zero surprises."
        subtitle="From posting to proof-of-delivery, here's exactly how a CargoOne booking works."
        compact
        primaryCta={{ label: "Post a Job — Free", href: "/get-quote" }}
      />

      <Section bg="#fff">
        <div className="space-y-4">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className={`flex gap-6 rounded-[20px] border border-[#E5E7EB] bg-white p-6 ${isMobile ? "flex-col items-start" : "items-center"}`}
            >
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-[20px] bg-[#D62828]">
                <span className="text-[24px] font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <s.icon className="h-[22px] w-[22px] text-[#D62828]" />
                  <h3 className="text-[20px] font-bold text-[#111111]">{s.title}</h3>
                </div>
                <p className="text-[14px] leading-relaxed text-[#6B7280]">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#F4F4F4">
        <SectionHeading
          eyebrow="PRICING"
          title="Transparent, upfront pricing"
          subtitle="You pay a small CargoOne booking fee via Stripe. The driver's exact bid is paid directly to them on delivery — no hidden commissions."
        />
        <div className={`flex gap-4 ${isMobile ? "flex-col" : "flex-row"}`}>
          <div className="min-w-[260px] flex-1 space-y-1 rounded-[20px] border border-[#E5E7EB] bg-white p-6">
            <div className="self-start rounded-full bg-[#D62828] px-3 py-1 text-[12px] font-bold tracking-[1px] text-white" style={{ width: "fit-content" }}>
              YOU PAY NOW
            </div>
            <p className="mt-2 text-[16px] font-medium text-[#6B7280]">CargoOne Booking Fee</p>
            <p className="text-[36px] font-bold tracking-[-1px] text-[#111111]">Shown before you pay</p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#6B7280]">
              Paid by card through Stripe. It's a percentage of the driver's price, based on job value.
            </p>
          </div>
          <div className="min-w-[260px] flex-1 space-y-1 rounded-[20px] border border-[#111] bg-[#0B0B0F] p-6">
            <div className="self-start rounded-full bg-[#FF6A00] px-3 py-1 text-[12px] font-bold tracking-[1px] text-white" style={{ width: "fit-content" }}>
              ON DELIVERY
            </div>
            <p className="mt-2 text-[16px] font-medium text-white">Driver Bid</p>
            <p className="text-[36px] font-bold tracking-[-1px] text-white">Direct to Driver</p>
            <p className="mt-2 text-[14px] leading-relaxed text-white/70">
              The exact amount the driver quoted. Agree how you'll pay with your driver.
            </p>
          </div>
        </div>
      </Section>

      <Section bg="#fff">
        <SectionHeading eyebrow="BUILT-IN SAFEGUARDS" title="How we help keep bookings safe" />
        <div className="flex flex-wrap gap-4">
          <FeatureCard icon={Lock} title="Encrypted payments" body="Stripe handles all card processing. We never see or store your card details." />
          <FeatureCard icon={ShieldCheck} title="Document-checked drivers" body="Our team checks each driver's licence, insurance documents, vehicle registration and proof of address." />
          <FeatureCard icon={Camera} title="Photo POD" body="The driver uploads photos at delivery, with an optional signature." />
          <FeatureCard icon={MessageSquare} title="In-app chat" body="Message your driver in the app. Contact details stay private until you book." />
        </div>
      </Section>

      <Section bg="#fff">
        <p className="text-[15px] text-[#374151]" data-testid="how-compare-link">
          Wondering how CargoOne differs from other platforms?{" "}
          <Link to="/compare-transport-marketplaces" className="font-semibold text-[#D62828] hover:underline">Compare UK transport marketplaces</Link>.
        </p>
      </Section>

      <Section bg="#D62828">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-[28px] font-bold text-white md:text-[32px]">Ready to try it?</h2>
          <p className="text-[16px] text-white/90 md:text-[18px]">
            Post your first job free. Book 24/7.
          </p>
          <Link
            to="/get-quote"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[16px] font-bold text-[#D62828]"
          >
            Get Started
            <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </Section>
      <Section bg="#fff">
        <SectionHeading eyebrow="WAYS TO BOOK" title="Ways to book" />
        <ul className="grid gap-4 md:grid-cols-2" data-testid="how-ways-to-book">
          {BOOKING_TYPES.map((b) => (
            <li key={b.slug}>
              <Link
                to={`/how-it-works/${b.slug}`}
                data-testid={`how-ways-to-book-${b.slug}`}
                className="flex h-full flex-col gap-1 rounded-[20px] border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-[#D62828]"
              >
                <span className="inline-flex items-center gap-1 text-[18px] font-bold text-[#111111]">
                  {b.name} <ArrowRight className="h-4 w-4 text-[#D62828]" />
                </span>
                <span className="text-[14px] leading-relaxed text-[#6B7280]">{b.intro}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
