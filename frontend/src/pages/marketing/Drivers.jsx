import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Banknote, CheckCircle2, CreditCard, Headphones, Map,
  ShieldCheck, Star,
} from "lucide-react";
import { FeatureCard } from "@/components/marketing/FeatureCard";
import { Hero } from "@/components/marketing/Hero";
import { IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";
import { AppStoreButtons } from "@/components/marketing/AppStoreButtons";
import { useResponsive } from "@/hooks/useResponsive";
import { DRIVER_CITIES, DRIVER_TYPES } from "@/data/seo";

const REQUIREMENTS = [
  "Valid UK driving licence (car, van, LGV or HGV)",
  "Vehicle insurance with hire-and-reward cover",
  "V5C vehicle registration document",
  "Vehicle photos and a profile photo",
  "Proof of address (utility bill or bank statement)",
  "18+ years of age",
];

const STEPS = [
  { n: "01", title: "Sign up in the app", body: "Download the driver app, create your account and choose CargoOne driver." },
  { n: "02", title: "Upload your documents", body: "We check your licence, insurance, vehicle registration (V5C), proof of address and photos before you can take jobs." },
  { n: "03", title: "Start accepting jobs", body: "Set your radius, browse nearby jobs, submit bids or accept fixed-price runs." },
  { n: "04", title: "Get paid on delivery", body: "Customers pay you your bid amount directly on delivery — no platform commission." },
];

export default function Drivers() {
  const { isMobile } = useResponsive();
  return (
    <>
      <SEO
        title="Become a Driver | CargoOne"
        description="Drive with CargoOne. Choose your jobs, set your own price on Bid Jobs and go online for ASAP Transport and ASAP Recovery. No commission on your price."
        path="/drivers"
        image={IMG.heroDrivers}
      />
      <Hero
        bgImage={IMG.heroDrivers}
        eyebrow="BECOME A CARGOONE DRIVER"
        title="Drive when you want. Earn what you're worth."
        subtitle="Join CargoOne, the UK transport marketplace. Set your own prices on Bid Jobs, keep 100% of your quoted amount, and get paid directly on delivery."
        compact
        primaryCta={{ label: "Sign up as a Driver", href: "/auth/register?role=driver" }}
      />

      <Section bg="#fff" id="why-drive">
        <SectionHeading eyebrow="WHY DRIVE WITH US" title="A fairer deal for drivers" />
        <div className="flex flex-wrap gap-4">
          <FeatureCard icon={Banknote} title="0% commission on your bid" body="You quote, you keep every pound. Customers pay a separate booking fee to CargoOne." />
          <FeatureCard icon={CreditCard} title="Paid on delivery" body="Get paid directly by the customer the moment the job is complete — no weekly wait." />
          <FeatureCard icon={Map} title="Jobs near you" body="Filter jobs by distance, category and vehicle type. Get notifications for high-value bookings in your area." />
          <FeatureCard icon={ShieldCheck} title="Confirmed bookings" body="The customer pays CargoOne's booking fee to confirm the booking before you set off." />
          <FeatureCard icon={Star} title="Build your reputation" body="Ratings and reviews from customers help you win more jobs." />
          <FeatureCard icon={Headphones} title="Driver support" body="Email us or message us on WhatsApp if you need help with a job or a payment." />
        </div>
      </Section>

      <Section bg="#F4F4F4" id="getting-started">
        <SectionHeading eyebrow="GETTING STARTED" title="Four steps to your first delivery" />
        <div className={`flex flex-wrap gap-4 ${isMobile ? "flex-col" : "flex-row"}`}>
          {STEPS.map((s) => (
            <div key={s.n} className="min-w-[220px] flex-1 space-y-2 rounded-[20px] border border-[#E5E7EB] bg-white p-6">
              <p className="text-[48px] font-bold leading-none tracking-[-1px] text-[#FEE2E2]">{s.n}</p>
              <h3 className="text-[16px] font-bold text-[#111111]">{s.title}</h3>
              <p className="text-[14px] leading-relaxed text-[#6B7280]">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#fff" id="requirements">
        <div className={`flex items-center gap-12 ${isMobile ? "flex-col" : "flex-row"}`}>
          <div className="flex-1 space-y-3">
            <p className="text-[12px] font-bold tracking-[2px] text-[#D62828]">REQUIREMENTS</p>
            <h2 className="text-[28px] font-bold tracking-[-0.5px] text-[#111111] md:text-[32px]">
              What you'll need to get approved
            </h2>
            <ul className="mt-3 space-y-2">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex items-center gap-3">
                  <CheckCircle2 className="h-[22px] w-[22px] flex-shrink-0 text-[#D62828]" />
                  <span className="text-[16px] text-[#111111]">{r}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/auth/register?role=driver"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D62828] px-6 py-3 text-[16px] font-bold text-white"
            >
              Start Application
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </div>
          <div className="min-h-[320px] flex-1 overflow-hidden rounded-[20px]">
            <img src={IMG.cardApp} alt="CargoOne driver app" className="h-full min-h-[320px] w-full object-cover" />
          </div>
        </div>
      </Section>

      <Section bg="#0B0B0F" id="earnings">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-[28px] font-bold text-white md:text-[32px]">Ready to hit the road?</h2>
          <p className="text-[16px] text-white/75 md:text-[18px]">
            Sign up in minutes. We approve drivers area by area as jobs come in.
          </p>
          <Link
            to="/auth/register?role=driver"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#D62828] px-6 py-3 text-[16px] font-bold text-white"
          >
            Become a Driver
            <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
          <div className="mt-5" data-testid="driver-app-links"><AppStoreButtons app="driver" /></div>
        </div>
      </Section>
      <Section bg="#fff">
        <SectionHeading eyebrow="FIND YOUR WORK" title="Driver work by type and city" />
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]" data-testid="drivers-browse-links">
          <ul className="space-y-2" data-testid="drivers-browse-types">
            {DRIVER_TYPES.map((t) => (
              <li key={t.slug}>
                <Link to={`/drivers/${t.slug}`} data-testid={`drivers-browse-type-${t.slug}`} className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#D62828] hover:underline">
                  {t.h1} <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3" data-testid="drivers-browse-cities">
            {DRIVER_CITIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/drivers/jobs/${c.slug}`} data-testid={`drivers-browse-city-${c.slug}`} className="text-[14px] font-semibold text-[#111111] hover:text-[#D62828] hover:underline">
                  Courier jobs in {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
