import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Camera, Car, FileText, MapPin, ShoppingCart,
  Utensils, Wrench, Home, Cross, Tag, Zap,
} from "lucide-react";
import { Hero } from "@/components/marketing/Hero";
import { IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";
import { useResponsive } from "@/hooks/useResponsive";

const BENEFITS = [
  { icon: Tag, title: "Bid Jobs", body: "Post a planned job free. Drivers send offers and you choose the one that suits you." },
  { icon: FileText, title: "Fixed Price Jobs", body: "Set your price up front. A driver who is happy with it accepts." },
  { icon: Zap, title: "ASAP Transport", body: "For urgent items and deliveries. See the price, then the job goes to available drivers nearby." },
  { icon: Car, title: "ASAP Recovery", body: "For urgent vehicle moves, runners and non-runners." },
  { icon: MapPin, title: "Live tracking", body: "Follow the driver on the map from acceptance to drop-off." },
  { icon: Camera, title: "Photo proof of delivery", body: "The driver uploads photos at delivery, with an optional signature." },
];

const INDUSTRIES = [
  { icon: ShoppingCart, label: "Retail & E-commerce" },
  { icon: Utensils, label: "Food & Perishables" },
  { icon: Wrench, label: "Manufacturing" },
  { icon: Home, label: "Removals" },
  { icon: Cross, label: "Healthcare" },
  { icon: Tag, label: "Auctions" },
];

export default function Business() {
  const { isMobile } = useResponsive();
  return (
    <>
      <SEO
        title="Business Accounts | CargoOne"
        description="CargoOne business accounts are coming soon. Post your jobs free today with Bid Jobs, Fixed Price Jobs, ASAP Transport or ASAP Recovery."
        path="/business"
        image={IMG.heroBusiness}
      />
      <Hero
        bgImage={IMG.heroBusiness}
        eyebrow="CARGOONE FOR BUSINESS"
        title="Transport for your business, job by job."
        subtitle="Post your jobs free and choose from document-checked drivers across the UK."
        compact
        primaryCta={{ label: "Contact Us", href: "/contact?topic=business" }}
      />
      <p data-testid="business-coming-soon-hero-note" className="bg-white px-4 pt-4 text-center text-[13px] text-[#6B7280]">
        Business accounts are coming soon. Post your jobs free today.
      </p>

      <Section bg="#fff">
        <SectionHeading eyebrow="AVAILABLE TODAY" title="What your business can use now" />
        <p data-testid="business-coming-soon-note" className="mx-auto mb-8 max-w-[720px] text-center text-[15px] leading-relaxed text-[#6B7280]">
          Business account features are coming soon. You can post jobs free today with Bid Jobs, Fixed Price Jobs, ASAP Transport and ASAP Recovery, and{" "}
          <Link to="/contact?topic=business" data-testid="business-register-interest-link" className="font-semibold text-[#D62828] underline">register your interest</Link>{" "}
          for early access.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title} className="min-w-[260px] space-y-2 rounded-[20px] border border-[#E5E7EB] bg-white p-6">
              <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FEE2E2]">
                <b.icon className="h-[22px] w-[22px] text-[#D62828]" />
              </div>
              <h3 className="text-[20px] font-bold text-[#111111]">{b.title}</h3>
              <p className="text-[14px] leading-relaxed text-[#6B7280]">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#0B0B0F">
        <div className={`flex items-center gap-12 ${isMobile ? "flex-col" : "flex-row"}`}>
          <div className="flex-1 space-y-3">
            <p className="text-[12px] font-bold tracking-[2px] text-[#FF6A00]">DRIVERS AND PAYMENTS</p>
            <h2 className="text-[28px] font-bold leading-tight tracking-[-0.5px] text-white md:text-[34px]">
              Document-checked drivers. Card payments by Stripe.
            </h2>
            <p className="text-[16px] leading-relaxed text-white/75 md:text-[18px]">
              Our team checks each driver's licence, insurance documents, vehicle registration and proof of address before they're approved. Cover varies by driver, so for high-value goods post a Bid Job and ask about cover before you accept an offer. You pay the booking fee by card through Stripe, and the driver's price directly to the driver on delivery.
            </p>
            <Link
              to="/contact?topic=business"
              className="mt-4 inline-flex items-center rounded-full bg-white px-6 py-3 text-[16px] font-bold text-[#111]"
            >
              Contact us
            </Link>
          </div>
          <div className="min-h-[260px] flex-1 overflow-hidden rounded-[20px]">
            <img src={IMG.cardTeam} alt="Transport team at work" className="h-full min-h-[260px] w-full object-cover" />
          </div>
        </div>
      </Section>

      <Section bg="#F4F4F4">
        <SectionHeading eyebrow="INDUSTRIES" title="Transport for all kinds of business" />
        <div className="flex flex-wrap justify-center gap-4">
          {INDUSTRIES.map((i) => (
            <div key={i.label} className="flex min-w-[160px] flex-1 basis-[200px] flex-col items-center gap-2 rounded-[20px] border border-[#E5E7EB] bg-white p-6">
              <i.icon className="h-6 w-6 text-[#D62828]" />
              <p className="text-center text-[14px] font-semibold text-[#111111]">{i.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#D62828">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-[28px] font-bold text-white md:text-[32px]">Ready to move faster?</h2>
          <p className="text-[16px] text-white/90 md:text-[18px]">
            Ask us a question or register your interest in business accounts.
          </p>
          <Link
            to="/contact?topic=business"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[16px] font-bold text-[#D62828]"
          >
            Contact us
            <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </Section>
    </>
  );
}
