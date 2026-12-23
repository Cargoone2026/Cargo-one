// Postbuild: writes static HTML (head tags + basic content) for public marketing routes and sitemap.xml.
// Fail-safe: any error only logs a warning; the normal SPA build is left untouched.
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUILD = path.join(ROOT, "build");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ldSafe = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

async function loadModule(rel) {
  const tmp = path.join(os.tmpdir(), `cargoone-${path.basename(rel, ".js")}-${process.pid}.mjs`);
  fs.copyFileSync(path.join(ROOT, rel), tmp);
  try {
    return await import(pathToFileURL(tmp).href);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

async function loadData() {
  const [seo, images] = await Promise.all([loadModule("src/data/seo.js"), loadModule("src/components/marketing/images.js")]);
  return { ...seo, IMG: images.IMG, CAT: images.CATEGORY_IMAGES };
}

function headTags({ url, title, description, jsonLd, image }) {
  const p = 'data-prerender=""';
  const img = image ? [`<meta ${p} property="og:image" content="${esc(image)}" />`, `<meta ${p} name="twitter:image" content="${esc(image)}" />`] : [];
  return [
    `<meta ${p} name="description" content="${esc(description)}" />`,
    `<link ${p} rel="canonical" href="${esc(url)}" />`,
    `<meta ${p} property="og:type" content="website" />`,
    `<meta ${p} property="og:site_name" content="CargoOne" />`,
    `<meta ${p} property="og:title" content="${esc(title)}" />`,
    `<meta ${p} property="og:description" content="${esc(description)}" />`,
    `<meta ${p} property="og:url" content="${esc(url)}" />`,
    ...img,
    `<meta ${p} name="twitter:card" content="summary_large_image" />`,
    `<meta ${p} name="twitter:title" content="${esc(title)}" />`,
    `<meta ${p} name="twitter:description" content="${esc(description)}" />`,
    `<script ${p} type="application/ld+json">${ldSafe(jsonLd)}</script>`,
  ].join("\n        ");
}

function bodyContent({ h1, description, intro, lists = [], faqs, cta = ["Get a quote", "/auth/register?role=customer"] }) {
  let html = `<main><h1>${esc(h1)}</h1><p>${esc(intro || description)}</p>`;
  const li = (i) => (Array.isArray(i) ? `<li><a href="${esc(i[1])}">${esc(i[0])}</a></li>` : `<li>${esc(i)}</li>`);
  for (const [title, items] of lists) html += `<h2>${esc(title)}</h2><ul>${items.map(li).join("")}</ul>`;
  if (faqs) {
    html += `<h2>FAQs</h2>${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;
    html += `<p><a href="${esc(cta[1])}">${esc(cta[0])}</a> · <a href="/services">All services</a> · <a href="/drivers">Drive with CargoOne</a></p>`;
  }
  return `${html}</main>`;
}

function renderPage(template, page, data) {
  const url = `${data.SITE_URL}${page.path}`;
  const jsonLd = [data.ORGANIZATION_JSONLD, ...(page.jsonLd || [])];
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, "");
  if (!html.includes('<div id="root"></div>') || !html.includes("</head>")) throw new Error("index.html shape not recognised");
  const image = page.image && page.image.startsWith("/") ? `${data.SITE_URL}${page.image}` : page.image;
  html = html.replace("</head>", `        ${headTags({ url, title: page.title, description: page.description, jsonLd, image })}\n    </head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${bodyContent(page)}</div>`);
}

function sitemap(data, pages) {
  const urls = [{ path: "/", priority: "1.0", changefreq: "weekly" }, ...pages.map((p) => ({ path: p.path, priority: p.detail ? "0.8" : "0.7", changefreq: "monthly" }))];
  const body = urls.map((u) => `  <url>\n    <loc>${data.SITE_URL}${u.path}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

async function main() {
  const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
  const data = await loadData();
  const { IMG, CAT } = data;
  const svcImg = (s) => s.heroImage || CAT[s.image] || IMG.heroServices;
  const pages = [
    ...data.MARKETING_ROUTES.map((r) => ({
      ...r, image: IMG[r.img],
      ...(r.path === "/services" ? { lists: [["All services", data.ALL_SERVICE_PAGES.map((s) => [s.name, `/services/${s.slug}`])]] } : {}),
    })),
    ...data.SERVICE_PAGES.map((s) => ({
      ...data.serviceSeo(s), image: svcImg(s), intro: s.intro, faqs: s.faqs, jsonLd: data.serviceJsonLd(s), detail: true,
      lists: [["What we move", s.moves], ["Vehicles used", s.vehicles]],
    })),
    ...data.BOOKING_TYPES.map((b) => ({
      ...data.bookingTypeSeo(b), image: b.heroImage || IMG[b.image] || CAT[b.image] || IMG.heroSeoBoxes, intro: b.intro, faqs: b.faqs, jsonLd: data.bookingTypeJsonLd(b), detail: true,
      lists: [["Step by step", b.steps.map((st) => `${st.title}: ${st.body}`)], ["Who it's best for", b.bestFor],
        ...(b.vehiclesFrom ? [["Recovery vehicles", data.SERVICE_BY_SLUG[b.vehiclesFrom].vehicles]] : [])],
    })),
    ...data.DRIVER_TYPES.map((d) => {
      const seo = data.driverTypeSeo(d);
      return {
        ...seo, image: d.heroImage || IMG[d.image] || CAT[d.image] || IMG.heroDrivers, intro: d.intro, faqs: d.faqs, jsonLd: data.driverJsonLd(seo, d.faqs, []), detail: true, cta: ["Sign up to drive", data.DRIVER_SIGNUP_HREF],
        lists: [["Vehicles", d.vehicles], ["Who it suits", d.suits], ["How the work flows", data.DRIVER_WORK_FLOW.map((w) => `${w.title}: ${w.body}`)], ["What you need", data.DRIVER_DOCUMENTS], ["How payment works", data.DRIVER_PAY_STEPS]],
      };
    }),
    ...data.DRIVER_CITIES.map((c) => {
      const seo = data.driverCitySeo(c);
      const faqs = data.cityFaqs(c);
      return {
        ...seo, image: IMG.heroDrivers, faqs, jsonLd: data.driverJsonLd(seo, faqs, []), detail: true, cta: ["Sign up to drive", data.DRIVER_SIGNUP_HREF],
        lists: [["Busy areas", c.areas], ["Routes", c.routes], ["How the work flows", data.DRIVER_WORK_FLOW.map((w) => `${w.title}: ${w.body}`)], ["What you need", data.DRIVER_DOCUMENTS], ["How payment works", data.DRIVER_PAY_STEPS]],
      };
    }),
    { ...data.COURIERS_INDEX_SEO, image: IMG.heroSeoBoxes, lists: [["Cities", data.LOCAL_CITIES.map((c) => [`Couriers in ${c.name}`, `/couriers/${c.slug}`])]] },
    ...data.LOCAL_CITIES.map((c) => {
      const seo = data.cityHubSeo(c);
      const faqs = data.cityHubFaqs(c);
      return {
        ...seo, image: IMG.heroSeoBoxes, faqs, jsonLd: data.cityHubJsonLd(c, faqs), detail: true,
        lists: [["Services", data.SERVICE_PAGES.map((s) => [`${s.name} in ${c.name}`, `/services/${s.slug}/${c.slug}`])], ["Areas we cover", [...c.residential, ...c.business, ...c.industrial]], ["Getting around", [c.parking, ...(c.cleanAir ? [[c.cleanAir.text, c.cleanAir.url]] : [])]], ["Nearby big cities", data.cityRoutes(c).map((r) => [`Couriers in ${r.to.name} (via ${r.roads})`, `/couriers/${r.to.slug}`])]],
      };
    }),
    ...data.SERVICE_PAGES.flatMap((s) => data.LOCAL_CITIES.map((c) => {
      const seo = data.serviceCitySeo(s, c);
      const l = data.localService(s, c);
      const ln = data.SERVICE_CITY_LOCAL[`${s.slug}/${c.slug}`];
      const faqs = [...l.faqs, ...(ln ? ln.faqs : [])];
      return {
        ...seo, image: svcImg(s), intro: l.lead, faqs, jsonLd: data.serviceCityJsonLd(s, c, faqs), detail: true,
        lists: [...(ln ? [[ln.heading, ln.points]] : []), ["What we move", s.moves], ["Vehicles", s.vehicles], ["Areas covered", l.areas], ["Popular routes", l.routes.map((r) => [`${c.name} to ${r.to.name} via the ${r.roads}`, `/services/${s.slug}/${r.to.slug}`])], ["Getting around", [...l.access, ...(c.cleanAir ? [[c.cleanAir.text, c.cleanAir.url]] : [])]], [`More in ${c.name}`, [[`All services in ${c.name}`, `/couriers/${c.slug}`], [`${s.name} across the UK`, `/services/${s.slug}`], ...data.SERVICE_PAGES.filter((o) => o.slug !== s.slug).map((o) => [`${o.name} in ${c.name}`, `/services/${o.slug}/${c.slug}`])]], ...(data.serviceGuideLinks(s.slug).length ? [["Related guides", data.serviceGuideLinks(s.slug)]] : []), ...(data.asapTownLink(s.slug, c.slug) ? [["Book now", [data.asapTownLink(s.slug, c.slug)]]] : [])],
      };
    })),
    // SEO Phase 3 additions
    ...(data.GUIDES_INDEX_SEO ? [{
      ...data.GUIDES_INDEX_SEO, image: IMG.heroSeoBoxes, faqs: data.GUIDES_INDEX_FAQS, jsonLd: data.guidesIndexJsonLd(), detail: true,
      lists: [["All guides", data.GUIDES.map((g) => [g.h1, `/guides/${g.slug}`])]],
    }] : []),
    ...(data.GUIDES || []).map((g) => {
      const image = data.CAT[g.image] || IMG[g.image] || g.image;
      return {
        ...data.guideSeo(g), image, faqs: g.faqs, jsonLd: data.guideJsonLd(g, image), detail: true,
        lists: [...g.sections.map((s) => [s.h, [...s.p, ...(s.list || [])]]), ["Related services and booking types", g.links], ["More guides", [["All guides", "/guides"]]]],
      };
    }),
    ...(data.LONDON_AREAS_SEO ? [{
      ...data.LONDON_AREAS_SEO, image: IMG.heroSeoBoxes, faqs: data.LONDON_AREAS_FAQS, jsonLd: data.londonAreasJsonLd(), detail: true,
      lists: [["London boroughs", data.LONDON_BOROUGHS.map((b) => [`Couriers in ${b.name}`, `/couriers/london/${b.slug}`])], ["More in London", [["Couriers in London", "/couriers/london"]]]],
    }] : []),
    ...(data.LONDON_BOROUGHS || []).map((b) => {
      const seo = data.boroughSeo(b);
      const faqs = data.boroughFaqs(b);
      const london = data.LOCAL_CITY_BY_SLUG.london;
      return {
        ...seo, image: IMG.heroSeoBoxes, faqs, jsonLd: data.boroughJsonLd(b, faqs), detail: true,
        lists: [["Popular services", data.LONDON_BOROUGH_SERVICES.map((s) => [`${s.name} in London`, `/services/${s.slug}/london`])], [`Areas in ${b.name}`, b.districts], ["Main roads", b.roads], ["Getting around", [b.parking, [london.cleanAir.text, london.cleanAir.url], ...(b.tfl ? [[b.tfl.label, b.tfl.url]] : [])]], ["More in London", [["Couriers in London", "/couriers/london"], ["All London areas", data.LONDON_AREAS_PATH]]], ["Other London areas", data.LONDON_BOROUGHS.filter((o) => o.slug !== b.slug).map((o) => [`Couriers in ${o.name}`, `/couriers/london/${o.slug}`])]],
      };
    }),
    ...(data.EXTRA_SERVICE_PAGES || []).map((s) => ({
      ...data.extraServiceSeo(s), image: svcImg(s), intro: s.intro, faqs: s.faqs, jsonLd: data.serviceJsonLd(s), detail: true,
      lists: [["What we move", s.moves], ["Vehicles used", s.vehicles], ["Related services", s.related.map((r) => [data.ALL_SERVICE_BY_SLUG[r].name, `/services/${r}`])],
        ...(s.guide ? [["How to prepare", s.guide.prepare], ["What to add to your job", s.guide.details], ["Which booking type suits it?", [s.guide.booking, ["How Bid Jobs work", "/how-it-works/bid-jobs"], ["How Fixed Price Jobs work", "/how-it-works/fixed-price-jobs"]]]] : []),
        ...(data.PLACE_SERVICE_PAIRS.some(([x]) => x.slug === s.slug) ? [["In your city", data.PLACE_SERVICE_PAIRS.filter(([x]) => x.slug === s.slug).map(([, c]) => [`${s.name} in ${c.name}`, `/services/${s.slug}/${c.slug}`])]] : [])],
    })),
    ...(data.LOCAL_PLACES || []).map((c) => {
      const seo = data.placeHubSeo(c);
      const faqs = [...data.placeHubFaqs(c), ...(data.PLACE_HUB_LOCAL?.[c.slug]?.faqs || [])];
      return {
        ...seo, image: IMG.heroSeoBoxes, faqs, jsonLd: data.cityHubJsonLd(c, faqs), detail: true,
        lists: [["Services", data.placeServices(c).map((s) => [`${s.name} in ${c.name}`, `/services/${s.slug}/${c.slug}`])], ["Areas we cover", [...new Set([...c.residential, ...c.business, ...c.industrial])]], ["Getting around", [c.parking, ...(c.cleanAir ? [[c.cleanAir.text, c.cleanAir.url]] : [])]], ["Nearby towns and cities", data.placeNearby(c).map((r) => [`Couriers in ${r.to.name} (via the ${r.roads})`, `/couriers/${r.to.slug}`])], ...(c.nearbyTowns ? [["Towns we cover nearby", [c.nearbyTowns.text, ...data.placeNearbyTowns(c).map((t) => (t.slug ? [t.name, `/couriers/${t.slug}`] : t.name))]]] : [])],
      };
    }),
    ...(data.PLACE_SERVICE_PAIRS || []).map(([s, c]) => {
      const seo = data.placeServiceSeo(s, c);
      const l = data.placeService(s, c);
      const ln = data.SERVICE_CITY_LOCAL[`${s.slug}/${c.slug}`];
      const faqs = [...l.faqs, ...(ln ? ln.faqs : [])];
      return {
        ...seo, image: svcImg(s), intro: l.lead, faqs, jsonLd: data.serviceCityJsonLd(s, c, faqs), detail: true,
        lists: [...(ln ? [[ln.heading, ln.points]] : []), ["What we move", s.moves], ["Vehicles", s.vehicles], ["Areas covered", l.areas], ["Popular routes", l.routes.map((r) => [`${c.name} to ${r.to.name} via the ${r.roads}`, `/services/${s.slug}/${r.to.slug}`])], ["Getting around", [...l.access, ...(c.cleanAir ? [[c.cleanAir.text, c.cleanAir.url]] : [])]], [`More in ${c.name}`, [[`All services in ${c.name}`, `/couriers/${c.slug}`], [`${s.name} across the UK`, `/services/${s.slug}`], ...data.placeServices(c).filter((o) => o.slug !== s.slug).map((o) => [`${o.name} in ${c.name}`, `/services/${o.slug}/${c.slug}`])]], ...(data.serviceGuideLinks(s.slug).length ? [["Related guides", data.serviceGuideLinks(s.slug)]] : []), ...(data.asapTownLink(s.slug, c.slug) ? [["Book now", [data.asapTownLink(s.slug, c.slug)]]] : [])],
      };
    }),
    ...(data.PLACE_DRIVER_CITIES || []).map((c) => {
      const seo = data.driverCitySeo(c);
      const faqs = data.cityFaqs(c);
      return {
        ...seo, image: IMG.heroDrivers, faqs, jsonLd: data.driverJsonLd(seo, faqs, []), detail: true, cta: ["Sign up to drive", data.DRIVER_SIGNUP_HREF],
        lists: [["Busy areas", c.areas], ["Routes", c.routes], ["Driver jobs nearby", data.placeDriverRelated(c).map((r) => [`Courier jobs in ${r.name}`, `/drivers/jobs/${r.slug}`])], ["How the work flows", data.DRIVER_WORK_FLOW.map((w) => `${w.title}: ${w.body}`)], ["What you need", data.DRIVER_DOCUMENTS], ["How payment works", data.DRIVER_PAY_STEPS]],
      };
    }),
    // ASAP live dispatch hub
    ...(data.ASAP_PAGES || []).map((p) => ({
      path: p.path, title: p.title, h1: p.h1, description: p.description, intro: p.intro, image: p.image, faqs: p.faqs, jsonLd: data.asapJsonLd(p), detail: true,
      lists: data.asapLists(p),
    })),
  ];
  // Transport directory: add the A-Z index (src/data/directory.js) to the static HTML.
  const dirPage = pages.find((p) => p.path === data.DIRECTORY_PATH);
  if (dirPage) {
    const dir = await loadModule("src/data/directory.js");
    dirPage.lists = [...dirPage.lists, ...dir.directoryByLetter().map(([l, items]) => [`A-Z: ${l}`, items.map((e) => [`${e.label} – ${e.line}`, e.path])])];
  }
  // Render everything in memory first so a failure never leaves a half-written build.
  const files = [];
  for (const page of pages) {
    const html = renderPage(template, page, data);
    const rel = page.path.replace(/^\//, "");
    files.push([`${rel}.html`, html], [path.join(rel, "index.html"), html]);
  }
  files.push(["sitemap.xml", sitemap(data, pages)]);
  for (const [rel, content] of files) {
    const out = path.join(BUILD, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, content);
  }
  console.log(`[prerender] wrote ${pages.length} marketing pages (+ sitemap.xml)`);
}

main().catch((err) => {
  console.warn(`[prerender] WARNING: skipped, normal SPA build kept. ${err && err.stack ? err.stack : err}`);
  process.exit(0);
});
