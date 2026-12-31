import React from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, BadgeCheck, ChevronRight, Clock, ExternalLink, MapPin, Route, Truck } from "lucide-react";
import { AppStoreButtons } from "@/components/marketing/AppStoreButtons";
import { Hero } from "@/components/marketing/Hero";
import { CATEGORY_IMAGES, IMG } from "@/components/marketing/images";
import { Section, SectionHeading } from "@/components/marketing/Section";
import { SEO } from "@/components/marketing/SEO";
import { RecentJobs } from "@/components/marketing/RecentJobs";
import { PLACE_HUB_LOCAL, SERVICE_CITY_LOCAL, SERVICE_JOB_CATEGORY, asapTownLink } from "@/data/seo";
import {
  ALL_SERVICE_BY_SLUG, DRIVER_CITY_BY_SLUG, LOCAL_CITY_BY_SLUG, placeNearbyTowns, LOCAL_PLACE_BY_SLUG, PLACE_DRIVER_CITY_BY_SLUG, cityHubJsonLd, placeHubSeo,
  placeHubFaqs, placeNearby, placeService, placeServiceSeo, placeServices, serviceCityJsonLd,
  serviceGuideLinks,
} from "@/data/seo";

// Same layout as LocalLanding.jsx (Wave 1), driven by the Phase 3 LOCAL_PLACES data.
const QUOTE_HREF = "/get-quote";
const STEPS = [
  { title: "Get a price or post free", body: "Enter pickup, drop-off and what you're moving. Book ASAP and see your price straight away, or post your job free and receive offers." },
  { title: "A document-checked driver accepts", body: "Drivers are checked before they can take jobs, and you can see who's coming." },
  { title: "Track it live", body: "Follow your driver on the map and get photo proof of delivery." },
];

export const pathParts = (pathname) => pathname.replace(/\/+$/, "").split("/").filter(Boolean);

export function LocalNotes({ notes }) {
  if (!notes) return null;
  return (
    <Section>
      <div className="mx-auto max-w-[800px]" data-testid="service-city-local-notes">
        <h2 className="text-[22px] font-bold text-[#111111]">{notes.heading}</h2>
        <ul className="mt-3 space-y-2">
          {notes.points.map((t) => (
            <li key={t} className="flex items-start gap-2 text-[15px] text-[#374151]"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D62828]" /> {t}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export const withLocalFaqs = (service, c, faqs) => [...faqs, ...(SERVICE_CITY_LOCAL[`${service.slug}/${c.slug}`]?.faqs || [])];

export function QuoteButton({ testId }) {
  return (
    <Link to={QUOTE_HREF} data-testid={testId} className="inline-flex items-center gap-2 rounded-full bg-[#D62828] px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[#B01F1F]">
      Post your job free <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-[1200px] px-4 pt-4 md:px-10" data-testid="local-breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-[13px] text-[#6B7280]">
        {items.map(([name, to], i) => (
          <React.Fragment key={name}>
            {i > 0 ? <ChevronRight className="h-3.5 w-3.5" /> : null}
            <li>{to ? <Link to={to} className="hover:text-[#111111]">{name}</Link> : <span className="font-semibold text-[#111111]" aria-current="page">{name}</span>}</li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}

export function Chips({ items, icon: Icon, testId }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" data-testid={testId}>
      {items.map((v) => (
        <li key={v} className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#111111]">
          <Icon className="h-3.5 w-3.5 text-[#6B7280]" /> {v}
        </li>
      ))}
    </ul>
  );
}

export function LinkList({ title, items, testId, cols }) {
  return (
    <div data-testid={testId}>
      <h2 className="text-[20px] font-bold text-[#111111]">{title}</h2>
      <ul className={`mt-3 gap-2 ${cols ? "grid sm:grid-cols-2" : "space-y-2"}`}>
        {items.map(([name, to]) => (
          <li key={to}>
            <Link to={to} className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#D62828] hover:underline">{name} <ArrowRight className="h-4 w-4" /></Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Faqs({ faqs }) {
  return (
    <Section>
      <SectionHeading eyebrow="FAQS" title="Questions" />
      <div className="mx-auto max-w-[800px] space-y-3" data-testid="local-faqs">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-[16px] border border-[#E5E7EB] bg-white p-4">
            <summary className="cursor-pointer list-none text-[15px] font-bold text-[#111111]">{f.q}</summary>
            <p className="mt-2 text-[14px] leading-relaxed text-[#374151]">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Access({ city, notes }) {
  return (
    <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-6" data-testid="local-access">
      <h2 className="text-[20px] font-bold text-[#111111]">Getting around {city.name}</h2>
      <ul className="mt-3 space-y-2">
        {notes.map((n) => (
          <li key={n} className="flex items-start gap-2 text-[15px] text-[#374151]"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D62828]" /> {n}</li>
        ))}
      </ul>
      {city.cleanAir ? (
        <p className="mt-4 rounded-[12px] bg-[#F4F4F4] p-4 text-[14px] text-[#374151]" data-testid="local-clean-air">
          {city.cleanAir.text}{" "}
          <a href={city.cleanAir.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#D62828] underline">
            {city.cleanAir.label} <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </p>
      ) : null}
    </div>
  );
}

export function AsapTownBox({ service, c }) {
  const link = asapTownLink(service.slug, c.slug);
  if (!link) return null;
  return (
    <section className="mx-auto max-w-[1200px] px-4 md:px-10">
      <Link to={link[1]} data-testid="asap-town-box" className="flex items-center justify-between gap-3 rounded-[20px] border border-[#E5E7EB] bg-white p-6 text-[18px] font-bold text-[#111111] transition-colors hover:border-[#D62828]">
        {link[0]} <ArrowRight className="h-5 w-5 shrink-0 text-[#D62828]" />
      </Link>
    </section>
  );
}

export function Asap247({ city }) {
  return (
    <div className="rounded-[20px] bg-[#111111] p-6 text-white md:p-8" data-testid="local-asap-247">
      <div className="inline-flex items-center gap-2 rounded-full bg-[#D62828] px-3 py-1 text-[12px] font-bold tracking-[1px]"><Clock className="h-3.5 w-3.5" /> BOOK 24/7</div>
      <h2 className="mt-3 text-[24px] font-bold">ASAP Transport and ASAP Recovery in {city.name}</h2>
      <p className="mt-2 max-w-[720px] text-[15px] leading-relaxed text-white/80">
        Need it moved now, or broken down? Book 24/7 and your job goes to drivers available around the clock near the pickup, with live tracking once one accepts.
      </p>
      <div className="mt-4 flex flex-wrap gap-4 text-[14px] font-semibold">
        <Link to="/how-it-works/asap-transport" className="underline">ASAP Transport</Link>
        <Link to="/how-it-works/asap-recovery" className="underline">ASAP Recovery</Link>
      </div>
    </div>
  );
}

function BookPanel({ title, testId }) {
  return (
    <div className="rounded-[20px] bg-[#111111] p-6 text-white">
      <h2 className="text-[20px] font-bold">{title}</h2>
      <p className="mt-1 text-[14px] text-white/70">See your price in a few seconds, then book a document-checked driver.</p>
      <div className="mt-4"><QuoteButton testId={testId} /></div>
      <div className="mt-4"><AppStoreButtons /></div>
    </div>
  );
}

export function PlaceHub() {
  const [, slug] = pathParts(useLocation().pathname);
  const c = LOCAL_PLACE_BY_SLUG[slug];
  if (!c) return <Navigate to="/couriers" replace />;
  const seo = placeHubSeo(c);
  const faqs = [...placeHubFaqs(c), ...(PLACE_HUB_LOCAL[c.slug]?.faqs || [])];
  return (
    <div data-testid={`city-hub-${c.slug}-page`}>
      <SEO title={seo.title} description={seo.description} path={seo.path} image={IMG.heroSeoBoxes} jsonLd={cityHubJsonLd(c, faqs)} />
      <Hero bgImage={IMG.heroSeoBoxes} eyebrow={c.region.replace(/^the /, "").toUpperCase()} title={seo.h1} subtitle={seo.intro} compact primaryCta={{ label: "Post your job free", href: QUOTE_HREF }} />
      <Crumbs items={[["Home", "/"], ["Couriers", "/couriers"], [c.name]]} />
      <PlaceHubServices c={c} />
      <section className="mx-auto max-w-[1200px] px-4 md:px-10"><Asap247 city={c} /></section>
      <Section bg="#F4F4F4">
        <div className="grid gap-8 md:grid-cols-2">
          <div data-testid="city-hub-areas">
            <h2 className="text-[20px] font-bold text-[#111111]">Areas we cover</h2>
            <Chips items={[...new Set([...c.residential, ...c.business.slice(0, 2), ...c.industrial.slice(0, 2)])]} icon={MapPin} testId="city-hub-area-chips" />
          </div>
          <Access city={c} notes={[c.parking, `Main roads include the ${c.roads.join(", ")}.`]} />
        </div>
      </Section>
      {c.nearbyTowns ? <NearbyTowns c={c} /> : null}
      <LocalNotes notes={PLACE_HUB_LOCAL[c.slug]} />
      <RecentJobs town={c.name} />
      <Faqs faqs={faqs} />
      <Section bg="#F4F4F4">
        <div className="grid gap-8 md:grid-cols-2">
          <LinkList title="Nearby towns and cities" testId="city-hub-nearby" items={placeNearby(c).map((r) => [`Couriers in ${r.to.name} (via the ${r.roads})`, `/couriers/${r.to.slug}`])} />
          <BookPanel title={`Ready to book in ${c.name}?`} testId="city-hub-quote-btn-bottom" />
        </div>
      </Section>
    </div>
  );
}

function PlaceHubServices({ c }) {
  return (
    <Section>
      <SectionHeading eyebrow="SERVICES" title={`Services in ${c.name}`} />
      <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3" data-testid="city-hub-services">
        {placeServices(c).map((s) => (
          <li key={s.slug}>
            <Link to={`/services/${s.slug}/${c.slug}`} data-testid={`city-hub-service-${s.slug}`} className="flex items-center justify-between rounded-[16px] border border-[#E5E7EB] bg-white px-4 py-3 text-[15px] font-semibold text-[#111111] transition-colors hover:border-[#D62828]">
              {s.name} in {c.name} <ArrowRight className="h-4 w-4 text-[#D62828]" />
            </Link>
          </li>
        ))}
      </ul>
      {PLACE_DRIVER_CITY_BY_SLUG[c.slug] || DRIVER_CITY_BY_SLUG[c.slug] ? (
        <Link to={`/drivers/jobs/${c.slug}`} data-testid="city-hub-driver-jobs-link" className="mt-6 inline-flex items-center gap-1 text-[15px] font-semibold text-[#D62828] hover:underline">
          Drive in {c.name}? See courier jobs in {c.name} <ArrowRight className="h-4 w-4" />
        </Link>
      ) : null}
    </Section>
  );
}

export function PlaceService() {
  const [, slug, place] = pathParts(useLocation().pathname);
  const service = ALL_SERVICE_BY_SLUG[slug];
  const c = LOCAL_PLACE_BY_SLUG[place] || LOCAL_CITY_BY_SLUG[place];
  if (!service || !c) return <Navigate to="/services" replace />;
  const seo = placeServiceSeo(service, c);
  const local = placeService(service, c);
  const image = service.heroImage || CATEGORY_IMAGES[service.image] || IMG.heroSeoBoxes;
  const faqs = withLocalFaqs(service, c, local.faqs);
  return (
    <div data-testid={`service-city-${service.slug}-${c.slug}-page`}>
      <SEO title={seo.title} description={seo.description} path={seo.path} image={image} jsonLd={serviceCityJsonLd(service, c, faqs)} />
      <Hero bgImage={image} eyebrow={`${c.name.toUpperCase()} · ${service.name.toUpperCase()}`} title={seo.h1} subtitle={local.lead} compact primaryCta={{ label: "Post your job free", href: QUOTE_HREF }} />
      <Crumbs items={[["Home", "/"], ["Services", "/services"], [service.name, `/services/${service.slug}`], [c.name]]} />
      <LocalNotes notes={SERVICE_CITY_LOCAL[`${service.slug}/${c.slug}`]} />
      <StepsAndMoves service={service} />
      <PlaceServiceLocal service={service} c={c} local={local} />
      {service.slug === "vehicle-recovery" ? <section className="mx-auto max-w-[1200px] px-4 md:px-10"><Asap247 city={c} /></section> : null}
      <RecentJobs town={c.name} category={SERVICE_JOB_CATEGORY[service.slug]} />
      <AsapTownBox service={service} c={c} />
      <Faqs faqs={faqs} />
      <Section bg="#F4F4F4">
        <div className="grid gap-8 md:grid-cols-3">
          <LinkList title={`More in ${c.name}`} testId="service-city-hubs" items={[[`All services in ${c.name}`, `/couriers/${c.slug}`], [`${service.name} across the UK`, `/services/${service.slug}`]]} />
          <LinkList title={`Other services in ${c.name}`} testId="service-city-others" items={placeServices(c).filter((s) => s.slug !== service.slug).map((s) => [s.name, `/services/${s.slug}/${c.slug}`])} />
          <BookPanel title="Ready to book?" testId="service-city-quote-btn-bottom" />
        </div>
      </Section>
      {serviceGuideLinks(service.slug).length ? (
        <Section><LinkList title="Related guides" testId="service-city-related-guides" items={serviceGuideLinks(service.slug)} /></Section>
      ) : null}
    </div>
  );
}

export function StepsAndMoves({ service }) {
  return (
    <>
      <Section>
        <SectionHeading eyebrow="HOW IT WORKS" title="Three steps" />
        <ol className="grid gap-4 md:grid-cols-3" data-testid="service-city-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-[20px] border border-[#E5E7EB] bg-white p-5">
              <span className="text-[13px] font-bold text-[#D62828]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 text-[16px] font-bold text-[#111111]">{s.title}</h3>
              <p className="mt-1 text-[14px] text-[#6B7280]">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section bg="#F4F4F4">
        <div className="grid gap-8 md:grid-cols-2">
          <div data-testid="service-city-moves">
            <h2 className="text-[20px] font-bold text-[#111111]">What we move</h2>
            <ul className="mt-3 space-y-2">
              {service.moves.map((m) => (
                <li key={m} className="flex items-start gap-2 text-[15px] text-[#374151]"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D62828]" /> {m}</li>
              ))}
            </ul>
          </div>
          <div data-testid="service-city-vehicles">
            <h2 className="text-[20px] font-bold text-[#111111]">Vehicles</h2>
            <Chips items={service.vehicles} icon={Truck} testId="service-city-vehicle-chips" />
          </div>
        </div>
      </Section>
    </>
  );
}

function PlaceServiceLocal({ service, c, local }) {
  return (
    <Section>
      <SectionHeading eyebrow={c.region.replace(/^the /, "").toUpperCase()} title={`${service.name} around ${c.name}`} />
      <div className="grid gap-8 md:grid-cols-2" data-testid="service-city-local">
        <div>
          <h3 className="text-[18px] font-bold text-[#111111]">Areas covered</h3>
          <Chips items={local.areas} icon={MapPin} testId="service-city-areas" />
          <h3 className="mt-6 text-[18px] font-bold text-[#111111]">Popular routes</h3>
          <ul className="mt-3 space-y-2" data-testid="service-city-routes">
            {local.routes.map((r) => (
              <li key={r.to.slug} className="flex items-start gap-2 text-[15px] text-[#374151]">
                <Route className="mt-1 h-4 w-4 shrink-0 text-[#D62828]" />
                <span>
                  <Link to={`/services/${service.slug}/${r.to.slug}`} className="font-semibold text-[#111111] hover:text-[#D62828] hover:underline">{c.name} to {r.to.name}</Link>{" "}
                  <span className="text-[#6B7280]">via the {r.roads}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Access city={c} notes={local.access} />
      </div>
    </Section>
  );
}


// SEO Phase 4: shown only for entries with nearbyTowns.
function NearbyTowns({ c }) {
  return (
    <Section>
      <div data-testid="city-hub-nearby-towns">
        <h2 className="text-[20px] font-bold text-[#111111]">Towns we cover nearby</h2>
        <p className="mt-2 max-w-[760px] text-[15px] leading-relaxed text-[#374151]">{c.nearbyTowns.text}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {placeNearbyTowns(c).map((t) => (
            <li key={t.name} className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#111111]">
              <MapPin className="h-3.5 w-3.5 text-[#6B7280]" />
              {t.slug ? <Link to={`/couriers/${t.slug}`} className="text-[#D62828] hover:underline">{t.name}</Link> : t.name}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
