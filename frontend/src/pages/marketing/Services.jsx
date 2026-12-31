import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Bed, Bike, Sailboat, Box, Briefcase, Car, ClipboardList,
  Diamond, FileText, Flower2, Hammer, Home, Layers, Leaf, Map,
  Megaphone, Package, ShoppingBag, Store, Tag, Truck, Wrench, Zap,
} from "lucide-react";
import { CardImage } from "@/components/marketing/CardImage";
import { AppStoreButtons } from "@/components/marketing/AppStoreButtons";
import { Hero } from "@/components/marketing/Hero";
import { CATEGORY_IMAGES, IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";
import { useResponsive } from "@/hooks/useResponsive";

const SPECIALIST = [...EXTRA_SERVICE_PAGES].sort((a, b) => a.name.localeCompare(b.name));
import { SERVICE_PAGES, EXTRA_SERVICE_PAGES } from "@/data/seo";

const SERVICES = [
  { icon: Home, title: "House Removals", body: "Full or part-house moves, studio to 5-bed. Choose the van size and how many helpers you need.", tag: "Studio to 5-bed", image: CATEGORY_IMAGES.house_moves },
  { icon: Bed, title: "Furniture Delivery", body: "Single sofas, wardrobes, beds and dining sets — kerbside or in-room placement.", tag: "Any item", image: CATEGORY_IMAGES.furniture },
  { icon: Box, title: "Single Items", body: "One-off items that are too big for a parcel courier but too small for a van hire.", tag: "Awkward items", image: CATEGORY_IMAGES.single_items },
  { icon: Package, title: "Parcels & Packages", body: "Small parcels, next-day priorities, fragile items — same-day and scheduled options.", tag: "Small items", image: CATEGORY_IMAGES.parcels },
  { icon: FileText, title: "Documents", body: "Urgent document runs across town or across the UK.", tag: "Urgent", image: CATEGORY_IMAGES.documents },
  { icon: Layers, title: "Pallets", body: "UK, Euro or oversized pallets, single or multiple.", tag: "Single or multiple", image: CATEGORY_IMAGES.pallets },
  { icon: Layers, title: "Freight", body: "Full and part-load freight across the UK — 7.5T, 18T and 44T HGV options.", tag: "HGV options", image: "/images/driver-haulage-hero.webp" },
  { icon: Bike, title: "Motorcycles & Scooters", body: "Trailer or van transport for bikes, mopeds and scooters.", tag: "Any bike", image: CATEGORY_IMAGES.motorcycles },
  { icon: Car, title: "Cars & Vehicles", body: "Recovery, dealer transfers, private sales — covered transporters, flatbeds and driven collections.", tag: "UK-wide", image: "/images/car-transporter-hero.webp" },
  { icon: Truck, title: "Vans", body: "Van transport up to 3.5T — dealer-to-dealer, breakdown recovery, private sale collection.", tag: "Up to 3.5T", image: "/images/van-road-hero.webp" },
  { icon: Wrench, title: "Machinery & Plant", body: "Construction and industrial machinery on flatbeds and hiab-crane vehicles.", tag: "Heavy plant", image: CATEGORY_IMAGES.machinery },
  { icon: Leaf, title: "Agricultural Equipment", body: "Tractors, implements and farm machinery on low loaders and flatbeds.", tag: "Farm & rural", image: CATEGORY_IMAGES.agricultural },
  { icon: Hammer, title: "Building Materials", body: "Bricks, timber, plasterboard and aggregates — flatbed and curtain-side options.", tag: "Trade & DIY", image: CATEGORY_IMAGES.building_materials },
  { icon: Sailboat, title: "Boats & Marine Transport", body: "Boats, jet-skis and marine trailers moved across the UK.", tag: "Marine", image: CATEGORY_IMAGES.boats },
  { icon: Box, title: "Shipping Containers", body: "20ft and 40ft shipping containers — hiab-crane loading and unloading available.", tag: "20 / 40 ft", image: CATEGORY_IMAGES.shipping_containers },
  { icon: Truck, title: "Caravans", body: "Touring caravans — collection, delivery and storage relocation across the UK.", tag: "Touring caravans", image: CATEGORY_IMAGES.caravans },
  { icon: Home, title: "Static Caravans", body: "Static caravan and park-home relocation by suitably equipped drivers.", tag: "Park homes", image: CATEGORY_IMAGES.static_caravans },
  { icon: Flower2, title: "Garden & Outdoor Items", body: "Hot tubs, sheds, playhouses, garden furniture and outdoor equipment.", tag: "Outdoor & garden", image: CATEGORY_IMAGES.garden_outdoor },
  { icon: Briefcase, title: "Office & Commercial Moves", body: "Office relocations, retail store fit-outs and exhibition moves, including evenings and weekends.", tag: "Commercial", image: CATEGORY_IMAGES.office_moves },
  { icon: Store, title: "Retail & Business Deliveries", body: "Retail replenishment, wholesale drops and B2B deliveries, one-off or regular.", tag: "B2B", image: CATEGORY_IMAGES.retail_business },
  { icon: Megaphone, title: "Event Equipment", body: "AV kit, staging and exhibition equipment, including evenings and weekends.", tag: "Events", image: CATEGORY_IMAGES.event_equipment },
  { icon: Tag, title: "Auction & Marketplace", body: "eBay, Facebook Marketplace and auction house collections — add your lot details to the job.", tag: "Auctions", image: CATEGORY_IMAGES.auction_marketplace },
  { icon: Zap, title: "Same Day / Express", body: "Urgent same-day dedicated runs with ASAP Transport.", tag: "Same-day", image: CATEGORY_IMAGES.same_day },
  { icon: Map, title: "Long Distance UK", body: "300+ mile UK routes, overnight and next-day scheduled deliveries.", tag: "Nationwide", image: CATEGORY_IMAGES.long_distance_uk },
  { icon: Diamond, title: "Fragile & High Value", body: "Art, antiques, glass and high-value goods — describe the item so drivers can quote for careful handling.", tag: "Careful handling", image: CATEGORY_IMAGES.fragile_high_value },
];

export default function Services() {
  const { isMobile } = useResponsive();
  return (
    <>
      <SEO
        title="Delivery Services | CargoOne"
        description="Courier, man and van, removals, pallets, vehicle transport and recovery with CargoOne. Post your job free and choose a document-checked driver. Book 24/7."
        path="/services"
        image={IMG.heroServices}
      />
      <Hero
        bgImage={IMG.heroServices}
        eyebrow="OUR SERVICES"
        title="One platform. Every load size."
        subtitle="From urgent same-day parcels to full house removals and heavy freight — all with document-checked UK drivers, live tracking and photo proof of delivery."
        compact
        primaryCta={{ label: "Post your job free", href: "/get-quote" }}
      />

      <Section bg="#fff">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white">
              <div className="relative h-[180px] w-full">
                <CardImage uri={s.image} alt={s.title} className="h-full w-full object-cover" testId={`svc-${s.title}`} />
                <div className="absolute left-3 top-3 rounded-full bg-white/95 px-2 py-1">
                  <span className="text-[12px] font-bold text-[#D62828]">{s.tag}</span>
                </div>
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#FEE2E2]">
                    <s.icon className="h-5 w-5 text-[#D62828]" />
                  </div>
                  <h3 className="flex-1 text-[16px] font-bold text-[#111111]">{s.title}</h3>
                </div>
                <p className="text-[14px] leading-snug text-[#6B7280]">{s.body}</p>
                <Link
                  to="/get-quote"
                  className="mt-1 inline-flex items-center gap-1 text-[14px] font-bold text-[#D62828]"
                >
                  Post your job free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#F4F4F4">
        <SectionHeading
          eyebrow="COVERAGE"
          title="UK-wide network. Same-day possible."
          subtitle="CargoOne drivers work across the UK with same-day, next-day and scheduled options."
        />
        <div className={`flex flex-wrap gap-4 ${isMobile ? "flex-col" : "flex-row"}`}>
          {[
            { label: "Book any time", value: "24/7" },
            { label: "Service coverage", value: "UK-Wide" },
            { label: "Ways to book", value: "4", sub: "Bid, Fixed Price, ASAP Transport, ASAP Recovery" },
            { label: "Vehicle classes", value: "12 types" },
          ].map((s) => (
            <div key={s.label} className="flex min-w-[200px] flex-1 flex-col items-center rounded-[20px] border border-[#E5E7EB] bg-white p-6">
              <p className="text-[40px] font-bold tracking-[-1px] text-[#D62828]">{s.value}</p>
              <p className="mt-1 text-[14px] text-[#6B7280]">{s.label}</p>
              {s.sub ? <p className="mt-0.5 text-center text-[12px] text-[#9CA3AF]" data-testid="services-ways-to-book-sub">{s.sub}</p> : null}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="BROWSE" title="Browse all services" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4" data-testid="services-browse-all">
          {SERVICE_PAGES.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="text-[14px] font-semibold text-[#D62828] hover:underline">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="mt-8 mb-3 text-[16px] font-bold text-[#111111]" data-testid="services-specialist-heading">Specialist services</h3>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4" data-testid="services-browse-specialist">
          {SPECIALIST.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="text-[14px] font-semibold text-[#D62828] hover:underline">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px]">
          <Link to="/transport-directory" className="font-semibold text-[#111111] hover:text-[#D62828] hover:underline" data-testid="services-directory-link">
            Can't find your item? Browse the full transport directory →
          </Link>
        </p>
      </Section>

      <Section bg="#F4F4F4">
        <h2 className="mb-4 text-[20px] font-bold text-[#111111]">Get the CargoOne app</h2>
        <AppStoreButtons />
      </Section>
    </>
  );
}
