import {mapPaths, mapHeading} from "../client/src/pages/RouteMap";
import fs from "node:fs/promises";
import path from "node:path";
import { renderToString } from "react-dom/server";
import Home, { site } from "../client/src/pages/Home";
import Nearby, { attractions, mapsLink, nearbyPath } from "../client/src/pages/Nearby";
import Policy, { policyData } from "../client/src/pages/Policy";
import NotFound from "../client/src/pages/NotFound";

const out = path.resolve("dist/public");
const base = "https://rajghatdelhi.com";
const template = await fs.readFile(out + "/index.html", "utf8");
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const homeUrls = { hi: "/", en: "/en/" };
const directoryUrls = { hi: nearbyPath("hi"), en: nearbyPath("en") };
const languages = ["hi", "en"] as const;
const policyTypes = ["privacy", "terms", "cookies"] as const;

const pages = [
  ...languages.map(lang => ({
    lang, route: homeUrls[lang], urls: homeUrls,
    component: <Home initialLang={lang} />,
    title: lang === "hi" ? "राजघाट दिल्ली: समय, प्रवेश और यात्रा गाइड" : "Raj Ghat Delhi: visiting hours, entry and memorial guide",
    description: lang === "hi" ? "राजघाट के आधिकारिक और Maps समय में अंतर, प्रवेश, स्थान और गांधी स्मृति से भेद जानें। स्वतंत्र हिंदी आगंतुक गाइड।" : "Compare official and Maps visiting hours for Raj Ghat, Gandhi’s cremation memorial. Plan entry and location, and distinguish Gandhi Smriti. Independent visitor guide.",
    image: "/assets/raj-ghat-garden.svg", imageAlt: "Raj Ghat Memorial New Delhi",
    schema: { "@type": "TouristAttraction", "@id": base + "/#memorial", name: "Raj Ghat Memorial New Delhi", alternateName: "राजघाट स्मारक नई दिल्ली",
      address: { "@type": "PostalAddress", streetAddress: "Mahatma Gandhi Road / Ring Road", addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "110002", addressCountry: "IN" },
      geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng }, hasMap: site.mapsUrl, sameAs: [site.mapsUrl] },
  })),
  ...languages.map(lang => ({
    lang, route: directoryUrls[lang], urls: directoryUrls, component: <Nearby lang={lang} />,
    title: lang === "hi" ? "राजघाट से दिल्ली की सैर | दिल्ली गाइड" : "Things to do in Delhi from Raj Ghat | Delhi Field Guide",
    description: lang === "hi" ? "राजघाट के आसपास पुरानी दिल्ली, निज़ामुद्दीन और नई दिल्ली के दर्शनीय स्थलों के लिए यात्रा मार्ग, तस्वीरें और मानचित्र।" : "Plan visits to museums, markets, monuments and gardens around Raj Ghat with photos, maps and travel tips for each stop.",
    image: attractions[0].image, imageAlt: attractions[0].name[lang],
    schema: { "@type": "Article", inLanguage: lang, headline: lang === "hi" ? "राजघाट से दिल्ली की सैर" : "Things to do in Delhi from Raj Ghat",
      mainEntity: { "@type": "ItemList", itemListElement: attractions.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name[lang], url: base + nearbyPath(lang, item.slug),
    })) } },
  })),
  ...languages.map(lang => ({
    lang, route: mapPaths[lang], urls: mapPaths, component: <Nearby lang={lang} routeMap />,
    title: lang === "hi" ? "राजघाट से दिल्ली का नक्शा और पाँच यात्रा मार्ग" : "Raj Ghat Delhi route map | Five day trips and entry tips",
    description: lang === "hi" ? "राजघाट से संग्रहालय, बाग़, झील, बच्चों की सैर या ग्रामीण शिल्प चुनें। पाँच मार्गों का समय, किराए की गाड़ी और प्रवेश की जानकारी देखें।" : "Choose one of five Delhi routes from Raj Ghat. Compare travel times, free entry, garden walks, water views, family stops and village crafts.",
    image: "/assets/raj-ghat-garden.svg", imageAlt: lang === "hi" ? "राजघाट का सांकेतिक चित्र" : "Concept illustration of Raj Ghat",
    schema: { "@type": "Article", inLanguage: lang, headline: mapHeading[lang] },
  })),
  ...attractions.flatMap(place => languages.map(lang => ({
    lang, route: nearbyPath(lang, place.slug), urls: { hi: nearbyPath("hi", place.slug), en: nearbyPath("en", place.slug) },
    component: <Nearby lang={lang} slug={place.slug} />,
    title: lang === "hi" ? `${place.name.hi}, दिल्ली | क्या देखें, टिकट और रास्ता` : `${place.name.en}, Delhi | What to See, Tickets and Directions`,
    description: place.about[lang], image: place.image, imageAlt: place.name[lang],
    schema: { "@type": "TouristAttraction", name: place.name[lang], alternateName: place.name[lang === "hi" ? "en" : "hi"],
      address: { "@type": "PostalAddress", streetAddress: place.address, addressLocality: "Delhi", addressCountry: "IN" }, hasMap: mapsLink(place),
    },
  }))),
  ...policyTypes.map(kind => ({
    lang: "en", route: `/${kind}/`, component: <Policy type={kind} />, title: policyData[kind].title + " | Raj Ghat Field Guide",
    description: policyData[kind].description, image: "/assets/raj-ghat-garden.svg", imageAlt: "Raj Ghat Memorial New Delhi",
  })),
  { lang: "en", route: "/404.html", component: <NotFound />, title: "Page not found | Raj Ghat Field Guide",
    description: "This address does not exist in the Raj Ghat visitor guide.", image: "/assets/raj-ghat-garden.svg", imageAlt: "Raj Ghat Memorial New Delhi" },
];

for (const page of pages) {
  const { lang, route, title, description } = page;
  const canonical = base + route;
  const alternates = "urls" in page ? [...languages, "x-default" as const].map(code =>
    `<link rel="alternate" hreflang="${code}" href="${base + page.urls[code === "x-default" ? "hi" : code]}"/>`).join("") : "";
  const schema = "schema" in page ? `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", ...page.schema, description, url: canonical, image: base + page.image,
  }).replaceAll("<", "\\u003c")}</script>` : "";
  const breadcrumb = route.includes("/nearby/") ? `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      {name:lang==="hi"?"राजघाट":"Raj Ghat",item:base+homeUrls[lang]},
      {name:lang==="hi"?"आसपास के दर्शनीय स्थल":"Nearby attractions",item:base+directoryUrls[lang]},
      ...(route===directoryUrls[lang]?[]:[{name:page.imageAlt,item:canonical}])
    ].map((entry,index)=>({"@type":"ListItem",position:index+1,...entry}))
  })}</script>` : "";
  const metadata = [breadcrumb,
    `<meta name="description" content="${escape(description)}"/>`,
    `<link rel="canonical" href="${canonical}"/>`, alternates,
    '<meta property="og:type" content="website"/>',
    `<meta property="og:title" content="${escape(title)}"/>`,
    `<meta property="og:description" content="${escape(description)}"/>`,
    `<meta property="og:url" content="${canonical}"/>`,
    `<meta property="og:image" content="${base + page.image}"/>`,
    `<meta property="og:image:alt" content="${escape(page.imageAlt)}"/>`,
    `<meta property="og:locale" content="${lang === "hi" ? "hi_IN" : "en_US"}"/>`,
    '<meta name="twitter:card" content="summary_large_image"/>',
    `<meta name="twitter:title" content="${escape(title)}"/>`,
    route === "/404.html" ? '<meta name="robots" content="noindex"/>' : "", schema,
  ].join("");
  const html = template.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace("<!--ROUTE_META-->", () => metadata)
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(page.component)}</div>`);
  const filename = out + (route === "/404.html" ? route : route + "index.html");
  await fs.mkdir(path.dirname(filename), { recursive: true });
  await fs.writeFile(filename, html);
}

const entries = pages.filter(page => page.route !== "/404.html").map(page => {
  const alternates = "urls" in page ? languages.map(lang => `<xhtml:link rel="alternate" hreflang="${lang}" href="${base + page.urls[lang]}"/>`).join("") : "";
  return `<url><loc>${base + page.route}</loc>${alternates}</url>`;
});
await fs.writeFile(out + "/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + entries.join("") + "</urlset>");
await fs.writeFile(out + "/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml\n");
