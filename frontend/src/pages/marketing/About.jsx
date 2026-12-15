import React from "react";
import { Link } from "react-router-dom";
import { Heart, Leaf, Rocket, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/marketing/Hero";
import { IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";
import { useResponsive } from "@/hooks/useResponsive";

const VALUES = [
  { icon: Heart, title: "Fairness first", body: "0% commission on driver bids. Transparent booking fees. Never a hidden charge." },
  { icon: ShieldCheck, title: "Trust by design", body: "Document-checked drivers, live tracking and photo proof of delivery are part of how CargoOne works." },
  { icon: Leaf, title: "Efficient by default", body: "Matching jobs with drivers already heading that way can mean fewer empty miles." },
  { icon: Rocket, title: "Speed matters", body: "Quotes from drivers, plus ASAP Transport and ASAP Recovery when it's urgent." },
];


export default function About() {
  const { isMobile } = useResponsive();
  return (
    <>
      <SEO
        title="About CargoOne – UK Courier, Removals & Recovery Marketplace"
        description="About CargoOne, the UK marketplace for courier, man and van, removals, vehicle transport and recovery. Post jobs free and choose document-checked drivers."
        path="/about"
        image={IMG.heroAbout}
      />
      <Hero
        bgImage={IMG.heroAbout}
        eyebrow="OUR STORY"
        title="Logistics done fair."
        subtitle="CargoOne is a UK transport marketplace built around clear booking fees, driver choice and live tracking."
        compact
      />

      <Section bg="#fff">
        <div className={`flex items-center gap-12 ${isMobile ? "flex-col" : "flex-row"}`}>
          <div className="flex-1 space-y-3">
            <p className="text-[12px] font-bold tracking-[2px] text-[#D62828]">OUR MISSION</p>
            <h2 className="text-[28px] font-bold leading-tight tracking-[-0.5px] text-[#111111] md:text-[34px]">
              Make sending anything, anywhere, effortless.
            </h2>
            <p className="text-[16px] leading-relaxed text-[#6B7280] md:text-[18px]">
              We believe delivery should be as simple as tapping a button, as trustworthy as a hand-off, and as fair as a market where both sides win. CargoOne is a two-sided marketplace where customers get quotes from document-checked drivers, and drivers keep 100% of what they quote.
            </p>
            <p className="text-[16px] leading-relaxed text-[#6B7280] md:text-[18px]">
              We're based in London and cover England, Scotland, Wales and Northern Ireland.
            </p>
          </div>
          <div className="min-h-[300px] flex-1 overflow-hidden rounded-[20px]">
            <img src={IMG.cardTeam} alt="Transport team at work" className="h-full min-h-[300px] w-full object-cover" />
          </div>
        </div>
      </Section>

      <Section bg="#F4F4F4">
        <SectionHeading eyebrow="OUR VALUES" title="What we believe" />
        <div className="flex flex-wrap gap-4">
          {VALUES.map((v) => (
            <div key={v.title} className="min-w-[240px] flex-1 basis-[260px] space-y-2 rounded-[20px] border border-[#E5E7EB] bg-white p-6">
              <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#FEE2E2]">
                <v.icon className="h-[22px] w-[22px] text-[#D62828]" />
              </div>
              <h3 className="text-[20px] font-bold text-[#111111]">{v.title}</h3>
              <p className="text-[14px] leading-relaxed text-[#6B7280]">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <p className="px-6 py-10 text-center text-[15px] text-[#374151]" data-testid="about-what-is-link">
        New to CargoOne? Read <Link to="/what-is-cargoone" className="font-semibold text-[#D62828] hover:underline">What is CargoOne</Link>.
      </p>
    </>
  );
}
