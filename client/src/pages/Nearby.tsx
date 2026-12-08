import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { copy, Logo } from "./Home";
import dataset from "./nearby-attractions.json";

type Language = "hi" | "en";
type LocalText = { en: string; hi: string };

export const attractions = dataset;
export const nearbyPath = (lang: Language, slug?: string) =>
  `${lang === "en" ? "/en" : ""}/nearby/${slug ? slug + "/" : ""}`;

const labels = {
  en: {
    directory: "Places to visit around Raj Ghat", directoryIntro: "Pair the memorial with Gandhi’s museums, the lanes of Old Delhi or a separate outing to New Delhi’s gardens and monuments.",
    home: "Raj Ghat", nearby: "Nearby attractions", map: "Open Google Maps", details: "Visitor information", manager: "Site management", aboutTitle: (name: string) => `About ${name}`, highlights: "What to look for", managementSource: "Management source", location: "Location and map",
    address: "Address", type: "Type of attraction", duration: "Suggested time", minutes: "minutes", explore: "Explore the site", visitTips: "Plan your visit", culture: "History, architecture and things to do", etiquette: "On-site advice", timingQuestion: "How much time should I set aside?", entryQuestion: "How does entry work?", hours: "Opening hours", tickets: "Tickets and entry", travel: "Getting there",
    route: "Suggested route", photo: "Photography", photoSource: "Photo source", sources: "Visitor information source",
    reviews: "Visitor reviews", reviewLink: "Read recent Google Maps reviews", stay: "Where to stay",
    faq: "Frequently asked questions", related: "Continue exploring", field: "Delhi field guide",
    travelIntro: "Use the destination on the map for the final approach from your station or drop-off point.",
    officialHours: "See current opening arrangements", officialTickets: "See current entry arrangements",
    reviewTip: "Use recent reviews to check visitor reports on queues, the entrance and access.",
    mapQuestion: "Which destination should I enter in Maps?", accessQuestion: "What should I check before leaving?",
    routeQuestion: "Where should I start my visit?", photoQuestion: "Where can I take a photograph?",
    nextQuestion: "What else can I visit in the area?", transitGuide: "Delhi Tourism metro guide",
  },
  hi: {
    directory: "राजघाट के आसपास घूमने की जगहें", directoryIntro: "राजघाट के साथ गांधी के संग्रहालय और पुरानी दिल्ली की गलियाँ देखें या नई दिल्ली के उद्यानों और स्मारकों के लिए अलग समय रखें।",
    home: "राजघाट", nearby: "आसपास के दर्शनीय स्थल", map: "गूगल मैप्स खोलें", details: "आगंतुक जानकारी", manager: "स्थल प्रबंधन", aboutTitle: (name: string) => `${name} के बारे में`, highlights: "क्या देखें", managementSource: "प्रबंधन का स्रोत", location: "स्थान और मानचित्र",
    address: "पता", type: "स्थल का प्रकार", duration: "सुझाई गई अवधि", minutes: "मिनट", explore: "स्थल का परिचय", visitTips: "यात्रा की तैयारी", culture: "इतिहास, स्थापत्य और अनुभव", etiquette: "स्थल पर ध्यान रखने की बातें", timingQuestion: "यात्रा के लिए कितना समय रखें?", entryQuestion: "प्रवेश की व्यवस्था क्या है?", hours: "खुलने का समय", tickets: "टिकट और प्रवेश", travel: "कैसे पहुँचें",
    route: "सुझाया गया मार्ग", photo: "फ़ोटोग्राफ़ी", photoSource: "तस्वीर का स्रोत", sources: "आगंतुक जानकारी का स्रोत",
    reviews: "आगंतुक समीक्षाएँ", reviewLink: "गूगल मैप्स पर हाल की समीक्षाएँ पढ़ें", stay: "कहाँ ठहरें",
    faq: "अक्सर पूछे जाने वाले सवाल", related: "आसपास और देखें", field: "दिल्ली यात्रा गाइड",
    travelIntro: "स्टेशन या वाहन से उतरने की जगह से अंतिम पैदल रास्ते के लिए मानचित्र में दिए गए स्थल का उपयोग करें।",
    officialHours: "वर्तमान खुलने की व्यवस्था देखें", officialTickets: "वर्तमान प्रवेश व्यवस्था देखें",
    reviewTip: "कतार, प्रवेश द्वार और पहुँच की जानकारी के लिए आगंतुकों की हाल की समीक्षाएँ पढ़ें।",
    mapQuestion: "मानचित्र में कौन-सा स्थल चुनें?", accessQuestion: "निकलने से पहले क्या देखें?",
    routeQuestion: "यात्रा कहाँ से शुरू करें?", photoQuestion: "तस्वीर कहाँ से लें?",
    nextQuestion: "इसी इलाके में और क्या देखें?", transitGuide: "दिल्ली पर्यटन मेट्रो गाइड",
  },
};

const groups: Record<string, { name: LocalText; stay: LocalText; advice: LocalText }> = {
  memorial: {
    name: { en: "Gandhi and the Raj Ghat area", hi: "गांधी और राजघाट का इलाका" },
    stay: { en: "Choose central Delhi near Mandi House for a base between Raj Ghat and New Delhi’s museums.", hi: "राजघाट और नई दिल्ली के संग्रहालयों के बीच ठहरने के लिए मंडी हाउस के पास मध्य दिल्ली चुनें।" },
    advice: { en: "For museum and memorial days, plan each entry separately and use marked crossings on the main roads.", hi: "संग्रहालय और स्मारक की यात्रा में हर प्रवेश की अलग योजना बनाएँ और मुख्य सड़कों पर चिह्नित पारपथ लें।" },
  },
  old: {
    name: { en: "Old Delhi lanes and landmarks", hi: "पुरानी दिल्ली की गलियाँ और स्थल" },
    stay: { en: "Stay near Chandni Chowk to start on foot, or near a Yellow Line station if vehicle access matters.", hi: "पैदल शुरुआत के लिए चांदनी चौक के पास ठहरें। वाहन से आने-जाने के लिए येलो लाइन के किसी स्टेशन के पास ठहरें।" },
    advice: { en: "Keep the last leg on foot. Carry a small bag and leave room for residents, shoppers and handcarts.", hi: "आख़िरी हिस्सा पैदल तय करें। छोटा थैला रखें और निवासियों, खरीदारों तथा हाथगाड़ियों को रास्ता दें।" },
  },
  east: {
    name: { en: "Mathura Road, Nizamuddin and East Delhi", hi: "मथुरा रोड, निज़ामुद्दीन और पूर्वी दिल्ली" },
    stay: { en: "Nizamuddin and Jangpura suit a trip with several stops along Mathura Road. Use the Blue Line for the Akshardham leg.", hi: "मथुरा रोड के कई पड़ावों के लिए निज़ामुद्दीन और जंगपुरा में ठहरें। अक्षरधाम जाने के लिए ब्लू लाइन लें।" },
    advice: { en: "Allow time between entrances on this route. Carry water for outdoor sites and check each venue’s bag policy.", hi: "इस मार्ग पर अलग-अलग प्रवेश द्वारों के बीच आने-जाने का समय रखें। खुले स्थलों के लिए पानी लें और हर स्थल के थैले संबंधी नियम देखें।" },
  },
  central: {
    name: { en: "New Delhi civic and cultural landmarks", hi: "नई दिल्ली के नागरिक और सांस्कृतिक स्थल" },
    stay: { en: "Rajiv Chowk and Janpath make practical bases for the central circuit and onward metro trips.", hi: "मध्य दिल्ली के भ्रमण और आगे मेट्रो से जाने के लिए राजीव चौक या जनपथ के पास ठहरें।" },
    advice: { en: "Build time for the final walk. Wide avenues and traffic crossings can make short map distances feel longer.", hi: "आख़िरी पैदल हिस्से के लिए समय रखें। चौड़ी सड़कों और पारपथों से मानचित्र की छोटी दूरी भी लंबी लग सकती है।" },
  },
  south: {
    name: { en: "Lodhi Road gardens and tombs", hi: "लोदी रोड के उद्यान और मकबरे" },
    stay: { en: "Stay around Jor Bagh or Khan Market if the Lodhi Road circuit is the first stop in your day.", hi: "अगर लोदी रोड दिन का पहला पड़ाव है तो जोर बाग़ या ख़ान मार्केट के आसपास ठहरें।" },
    advice: { en: "Use shoes with grip around stone steps and keep to open paths in the gardens.", hi: "पत्थर की सीढ़ियों के लिए पकड़ वाले जूते पहनें और उद्यानों में खुले रास्तों पर रहें।" },
  },
};

export const mapsLink = (place: (typeof attractions)[number]) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${place.mapQuery}, Delhi, India`);

function GuideSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section className="section nearby-section" aria-labelledby={id}>
    <div className="section-intro"><h2 id={id}>{title}</h2></div>
    <div>{children}</div>
  </section>;
}

export default function Nearby({ lang, slug }: { lang: Language; slug?: string }) {
  const [menu, setMenu] = useState(false);
  const t = labels[lang];
  const place = attractions.find((item) => item.slug === slug);
  const homePath = lang === "hi" ? "/" : "/en/";
  const other = lang === "hi" ? "en" : "hi";
  const related = place ? attractions.filter((item) => item.group === place.group && item.slug !== slug).slice(0, 3) : [];
  const source = place?.source;
  const map = place ? mapsLink(place) : "";
  const address = place ? `${place.displayAddress[lang]}, ${lang === "hi" ? "दिल्ली" : "Delhi"}` : "";
  const hours = place?.hours?.[lang];
  const tickets = place?.tickets?.[lang];
  const duration = place ? `${place.duration} ${t.minutes}` : "";

  return <div className="site-shell">
    <header className="topbar">
      <a href={homePath} aria-label={t.home}><Logo /></a>
      <nav id="nearby-nav" className={menu ? "nav-links open" : "nav-links"} aria-label={t.field}>
        <a href={homePath}>{t.home}</a>
        <a href={nearbyPath(lang)}>{t.nearby}</a>
        <a className="language" href={nearbyPath(other, slug)} lang={other}>{lang === "hi" ? "English" : "हिन्दी"} <span>↗</span></a>
      </nav>
      <button className="menu-button" type="button" aria-label={lang === "hi" ? "मेनू" : "Menu"} aria-expanded={menu} aria-controls="nearby-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
    </header>
    <main className="guide-page">
      <section className={place ? "hero" : "section nearby-section"}>
        <div className="section-intro">
          <nav className="breadcrumb" aria-label={t.field}>
            <a href={homePath}>{t.home}</a>
            {place && <a href={nearbyPath(lang)}>{t.nearby}</a>}
          </nav>
          <h1>{place ? place.name[lang] : t.directory}</h1>
          <p className="hero-intro">{place ? `${place.kind[lang]} · ${place.displayAddress[lang]}` : t.directoryIntro}</p>
          {place && <div className="hero-actions"><a className="button-primary" href={map} aria-label={`${place.name[lang]} · ${t.map}`}>{t.map}<ArrowUpRight size={16} /></a>
            {place.rating ? <a className="text-link" href={place.rating.source}>Google Maps · {place.rating.value} ({place.rating.count.toLocaleString(lang)}) · Wanderlog · {place.rating.date}</a> : <a className="text-link" href={map}>{t.reviewLink} ↗</a>}
            <a className="text-link" href="#opening-hours">{hours ?? t.officialHours}</a>
          </div>}
        </div>
        {place && <figure className="hero-visual">
          <img src={place.image} alt={place.name[lang]} fetchPriority="high" />
          <figcaption className="image-caption"><a href={place.photoSource}>{t.photoSource}</a></figcaption>
        </figure>}
      </section>
      {place ? <>
        <GuideSection id="explore" title={t.explore}><p>{place.about[lang]}</p></GuideSection>
        <GuideSection id="visit-tips" title={t.visitTips}><p>{place.visitTip[lang]}</p></GuideSection>
        <GuideSection id="highlights" title={t.highlights}><p>{place.lookFor[lang]}</p></GuideSection>
        <section className="section nearby-section guide-about" aria-labelledby="place-about">
          <div className="section-intro"><h2 id="place-about">{t.aboutTitle(place.name[lang])}</h2></div>
          <div>
            <h3>{t.manager}</h3>
            <p>{place.stewardship[lang]} <a className="text-link" href={place.stewardshipSource}>{t.managementSource} ↗</a></p>
          </div>
        </section>
        <section className="section nearby-section" id="details">
          <div className="section-intro"><h2 id="visitor-information">{t.details}</h2></div>
          <table className="guide-facts-table" aria-labelledby="visitor-information"><tbody>
            <tr><th scope="row">{t.type}</th><td>{place.kind[lang]}</td></tr>
            <tr><th scope="row">{t.address}</th><td><a className="text-link" href={map}>{address}</a></td></tr>
            <tr><th scope="row">{t.duration}</th><td>{duration}</td></tr>
            {place.manager && <><tr><th scope="row">{t.manager}</th><td>{place.manager[lang]}</td></tr></>}
            <tr><th scope="row">{t.hours}</th><td><a href="#opening-hours">{hours ?? t.officialHours}</a></td></tr>
            <tr><th scope="row">{t.tickets}</th><td><a href="#entry">{tickets ?? t.officialTickets}</a></td></tr>
          </tbody></table>
        </section>
        <GuideSection id="opening-hours" title={t.hours}>
          {hours && <p>{hours}</p>}
          <a className="text-link" href={place.hoursSource ?? source ?? place.reference}>{t.officialHours} ↗</a>
        </GuideSection>
        <GuideSection id="entry" title={t.tickets}>
          {tickets && <p>{tickets}</p>}
          <a className="text-link" href={place.entrySource ?? source ?? place.reference}>{t.officialTickets} ↗</a>
        </GuideSection>
        <GuideSection id="travel" title={t.travel}>
          <p>{place.transit?.[lang] ?? t.travelIntro}</p>
          <a className="text-link" href="https://www.delhitourism.gov.in/itinerary/metro_itinerary.html">{t.transitGuide} ↗</a>
        </GuideSection>
        <GuideSection id="discover" title={t.culture}><p>{place.history[lang]}</p></GuideSection>
        <GuideSection id="walking-route" title={t.route}>
          <ol><li>{place.transit?.[lang] ?? t.travelIntro}</li>{place.route[lang].map((step) => <li key={step}>{step}</li>)}</ol>
        </GuideSection>
        <GuideSection id="etiquette" title={t.etiquette}><p>{groups[place.group].advice[lang]}</p></GuideSection>
        <GuideSection id="photo-spots" title={t.photo}><p>{place.photoTip[lang]}</p><p>{place.photoExtra[lang]}</p></GuideSection>
        <GuideSection id="stay" title={t.stay}><p>{groups[place.group].stay[lang]}</p></GuideSection>
        <section className="section nearby-section">
          <div className="section-intro"><h2>{t.reviews}</h2></div>
          <div>
            {place.rating && <p><a href={place.rating.source}>Google Maps · {place.rating.value} ({place.rating.count.toLocaleString(lang)}) · Wanderlog · {place.rating.date}</a></p>}
            <p>{t.reviewTip}</p><a className="text-link" href={map}>{t.reviewLink} ↗</a>
          </div>
        </section>
        <section className="section faq-section">
          <div className="section-intro"><h2>{t.faq}</h2></div>
          <div className="faq-list">
            <details><summary>{place.visitorQuestion.question[lang]}</summary><p>{place.visitorQuestion.answer[lang]}</p></details>
            <details><summary>{t.mapQuestion}</summary><p><a href={map}>{place.name[lang]} · {address} ↗</a></p></details>
            <details><summary>{t.accessQuestion}</summary><p>{place.visitTip[lang]} <a href="#opening-hours">{t.hours} ↗</a></p></details>
            <details><summary>{t.routeQuestion}</summary><p>{place.route[lang][0]}</p></details>
            <details><summary>{t.photoQuestion}</summary><p>{place.photoTip[lang]} {place.photoExtra[lang]}</p></details>
            <details><summary>{t.timingQuestion}</summary><p>{duration}. {place.route[lang][place.route[lang].length - 1]}</p></details>
            <details><summary>{t.entryQuestion}</summary><p>{tickets} <a href="#entry">{t.officialTickets} ↗</a></p></details>
            <details><summary>{t.nextQuestion}</summary><p>{related.map(item => <a key={item.slug} className="text-link" href={nearbyPath(lang, item.slug)}>{item.name[lang]} ↗</a>)}</p></details>
          </div>
        </section>
        <section className="section nearby-section">
          <div className="section-intro"><h2>{t.location}</h2><p>{address}</p><a className="text-link" href={map}>{t.map} ↗</a></div>
          <div className="nearby-list"><h3>{t.related}</h3>
            {related.map(item => <article key={item.slug}><a className="text-link" href={nearbyPath(lang, item.slug)}>{item.name[lang]} <ArrowUpRight size={16} /></a></article>)}
            <article><a className="text-link" href={source ?? place.reference}>{t.sources} ↗</a></article>
          </div>
        </section>
      </> : Object.entries(groups).map(([key, group]) => <section className="section nearby-section" key={key}>
        <div className="section-intro"><h2>{group.name[lang]}</h2></div>
        <div className="nearby-list">{attractions.filter(item => item.group === key).map(item => <article key={item.slug}>
          <div><h3><a href={nearbyPath(lang, item.slug)}>{item.name[lang]} ↗</a></h3><p>{item.about[lang]}</p></div>
        </article>)}</div>
      </section>)}
    </main>
    <footer><div className="footer-brand"><Logo small /><p>{copy[lang].footer}</p></div>
      <div className="footer-links"><a href="/privacy/">{lang === "hi" ? "गोपनीयता" : "Privacy"}</a><a href="/terms/">{lang === "hi" ? "शर्तें" : "Terms"}</a><a href="/cookies/">{lang === "hi" ? "कुकीज़" : "Cookies"}</a><span>© 2026 Raj Ghat Field Guide</span></div>
    </footer>
  </div>;
}
