// Design: 德里晨光 / Indian Modernism editorial field guide. Use warm paper, Raj Ghat ochre, deep indigo, archive labels, and asymmetric reading rhythm.
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Car, ChevronDown, Clock3, Footprints, MapPin, Menu, Navigation, Phone, TrainFront, Utensils, Volume2, X } from "lucide-react";

const photos = {
  garden: "/assets/raj-ghat-garden.jpg",
  path: "/assets/raj-ghat-path.jpg",
  flame: "/assets/raj-ghat-flame.webp",
  mark: "/assets/raj-ghat-mark.png",
  texture: "/assets/raj-ghat-paper-texture.png",
  pattern: "/assets/raj-ghat-ochre-pattern.png",
};

type Lang = "hi" | "en";
const copy = {
  hi: {
    label: "राजघाट / फील्ड गाइड",
    nav: ["स्मारक", "इतिहास", "यात्रा", "आस-पास"],
    title: "एक लौ,\nएक सार्वजनिक स्मृति।",
    intro: "राजघाट महात्मा गांधी के अंतिम संस्कार स्थल पर बना एक शांत स्मारक है। यह गाइड आपको यहां के इतिहास, शिष्टाचार और पहुंचने के व्यावहारिक तरीकों से परिचित कराता है।",
    explore: "गाइड पढ़ें",
    map: "मानचित्र खोलें",
    facts: [["स्थान", "नई दिल्ली, दिल्ली"], ["प्रवेश", "निःशुल्क होने की पुष्टि करें"], ["रुकने का समय", "लगभग 45–90 मिनट"], ["भाव", "शांत, खुला, स्मरणशील"]],
    aboutKicker: "01 / स्मारक",
    aboutTitle: "पत्थर से अधिक,\nएक ठहराव।",
    aboutText: "राजघाट एक काले संगमरमर के चबूतरे को केंद्र में रखता है। उस पर अंकित ‘हे राम’ प्रार्थना और स्मरण का संकेत है। चारों ओर का हरित परिसर आगंतुक को शोर से दूर, धीमे चलने और मौन में उपस्थित रहने का अवसर देता है।",
    historyKicker: "02 / इतिहास",
    historyTitle: "एक स्थान, कई परतें",
    historyText: "यह स्थल 31 जनवरी 1948 को महात्मा गांधी के अंतिम संस्कार से जुड़ा है। आज यह स्मारक राष्ट्रपिता की विरासत और अहिंसा की सार्वजनिक भाषा को याद करने का स्थान है। आसपास के स्मारक आधुनिक भारत के अन्य नेताओं और राष्ट्रीय स्मृति के अध्यायों को भी जोड़ते हैं।",
    visitKicker: "03 / आगमन नोट्स",
    visitTitle: "जाने से पहले जानें",
    visit: [["समय", "दैनिक समय मौसम और परिसर संचालन के अनुसार बदल सकता है। यात्रा से पहले आधिकारिक स्रोत से जांचें।", Clock3], ["वस्त्र", "कंधे और घुटने ढके हुए सादे, सम्मानजनक कपड़े चुनें। प्रवेश से पहले जूते उतारने की व्यवस्था हो सकती है।", Footprints], ["शांति", "यह स्मरण का स्थान है—धीमी आवाज़ रखें, फूल/दीपक या परिसर के तत्वों को न छुएं।", Volume2]],
    travelKicker: "04 / कैसे पहुंचें",
    travelTitle: "पुरानी दिल्ली के\nदक्षिणी किनारे तक",
    transit: [["मेट्रो", "निकटतम सुविधाजनक स्टेशन और अंतिम पैदल दूरी यात्रा के दिन जांचें। Delhi Gate क्षेत्र से ऑटो/टैक्सी कनेक्शन उपयोगी हो सकता है।", TrainFront], ["बस", "DTC बसें Ring Road और आसपास के प्रमुख मार्गों से आती-जाती हैं। रूट और सेवा समय लाइव ट्रांजिट ऐप में देखें।", Navigation], ["टैक्सी / ऑटो", "ड्राइवर को ‘Raj Ghat, near National Gandhi Museum’ बताएं। गेट पर उतरने के बाद पैदल संकेतों का पालन करें।", Car]],
    practicalKicker: "05 / उपयोगी जानकारी",
    practicalTitle: "एक नज़र में",
    practical: [["पार्किंग", "परिसर के आसपास निर्धारित पार्किंग उपलब्धता संकेतों और सुरक्षा निर्देशों पर निर्भर है। सड़क किनारे अनधिकृत पार्किंग से बचें।", Car], ["भोजन व पानी", "पानी साथ रखें। आसपास सामान्य भोजनालय, कैफे और सड़क-खाद्य क्षेत्र मिल सकते हैं; किसी विशिष्ट व्यवसाय की अनुशंसा नहीं की जाती।", Utensils], ["शौचालय", "सार्वजनिक सुविधाओं के संकेत परिसर या निकटवर्ती सार्वजनिक संस्थानों में देखें।", MapPin]],
    nearbyKicker: "06 / आसपास",
    nearbyTitle: "एक दिन को लंबा करें",
    nearby: [["Red Fort", "पुरानी दिल्ली का मुगलकालीन किला और UNESCO विश्व धरोहर स्थल।", "asi.nic.in"], ["National Gandhi Museum", "गांधी के जीवन, लेखन और आंदोलन पर केंद्रित संग्रहालय।", "gandhimuseum.org"], ["Veer Bhumi", "पूर्व प्रधानमंत्री राजीव गांधी का स्मारक परिसर, यमुना के किनारे।", "देखने से पहले समय जांचें"]],
    faqKicker: "07 / सामान्य प्रश्न",
    faqTitle: "जिज्ञासा से पहले\nजिम्मेदारी",
    faqs: [["क्या प्रवेश शुल्क है?", "कई सार्वजनिक स्रोत प्रवेश को निःशुल्क बताते हैं, लेकिन सेवाएं या विशेष अवसर बदल सकते हैं। प्रस्थान से पहले नवीनतम आधिकारिक सूचना जांचें।"], ["क्या फोटोग्राफी की अनुमति है?", "खुले परिसर में सामान्यतः लोग तस्वीरें लेते हैं, फिर भी स्मारक के निकट संयम रखें और स्थानीय संकेतों/कर्मचारियों के निर्देश मानें।"], ["कितना समय रखना चाहिए?", "स्मारक, उद्यान और आसपास के संग्रहालय को ध्यान से देखने के लिए 45–90 मिनट रखें; संग्रहालय जोड़ने पर अधिक समय दें।"]],
    source: "स्रोत और सत्यापन",
    sourceText: "यह स्वतंत्र, गैर-लाभकारी आगंतुक सूचना परियोजना है। यात्रा-समय, परिवहन और परिसर सेवाएं बदल सकती हैं। महत्वपूर्ण जानकारी के लिए आधिकारिक स्रोत से पुष्टि करें।",
    footer: "एक स्वतंत्र गैर-लाभकारी आगंतुक सूचना गाइड परियोजना। किसी सरकारी या आधिकारिक संस्था से संबद्ध नहीं।",
  },
  en: {
    label: "RAJ GHAT / FIELD GUIDE",
    nav: ["Memorial", "History", "Visit", "Nearby"],
    title: "One flame,\na shared memory.",
    intro: "Raj Ghat is a quiet memorial at the site of Mahatma Gandhi’s cremation. This guide brings together its history, visitor etiquette, and the practical details of arriving with care.",
    explore: "Read the guide",
    map: "Open in Maps",
    facts: [["Place", "New Delhi, Delhi"], ["Entry", "Confirm before visiting"], ["Allow", "About 45–90 minutes"], ["Atmosphere", "Quiet, open, reflective"]],
    aboutKicker: "01 / THE MEMORIAL",
    aboutTitle: "More than stone,\na pause.",
    aboutText: "Raj Ghat centres on a black marble platform. The words ‘Hey Ram’ mark it as a place of prayer and remembrance. The surrounding garden offers a deliberate distance from the city: walk slowly, lower your voice, and let the site remain present.",
    historyKicker: "02 / HISTORY",
    historyTitle: "One site, many layers",
    historyText: "The site is associated with Mahatma Gandhi’s cremation on 31 January 1948. Today, it holds public memory of Gandhi’s legacy and the language of non-violence. Nearby memorials extend the story into other chapters of modern India.",
    visitKicker: "03 / VISITOR NOTES",
    visitTitle: "Know before\nyou go",
    visit: [["Hours", "Daily hours can vary with weather and site operations. Check an official source shortly before your visit.", Clock3], ["Dress", "Choose simple, respectful clothing covering shoulders and knees. Shoes may need to be removed before entering the memorial area.", Footprints], ["Quiet", "This is a place of remembrance. Keep voices low, and do not touch flowers, lamps, or memorial elements.", Volume2]],
    travelKicker: "04 / ARRIVAL",
    travelTitle: "To the southern edge\nof Old Delhi",
    transit: [["Metro", "Check the most convenient station and final walking distance on the day. Delhi Gate area can be useful for an auto-rickshaw or taxi connection.", TrainFront], ["Bus", "DTC services run along Ring Road and nearby corridors. Check live transit apps for routes and service hours.", Navigation], ["Taxi / auto", "Tell your driver ‘Raj Ghat, near National Gandhi Museum’. Follow pedestrian signs after leaving at the gate.", Car]],
    practicalKicker: "05 / PRACTICAL",
    practicalTitle: "At a glance",
    practical: [["Parking", "Availability around the complex depends on signs and security directions. Avoid unauthorised roadside parking.", Car], ["Food & water", "Carry water. General eateries, cafés and street-food areas may be found nearby; no specific business is recommended.", Utensils], ["Toilets", "Look for public facility signs within the complex or at nearby public institutions.", MapPin]],
    nearbyKicker: "06 / NEARBY",
    nearbyTitle: "Make a day of it",
    nearby: [["Red Fort", "The Mughal-era fort of Old Delhi and a UNESCO World Heritage Site.", "asi.nic.in"], ["National Gandhi Museum", "A museum focused on Gandhi’s life, writing, and movement.", "gandhimuseum.org"], ["Veer Bhumi", "A memorial complex for former prime minister Rajiv Gandhi beside the Yamuna.", "Check before visiting"]],
    faqKicker: "07 / FAQ",
    faqTitle: "Curiosity with\ncare",
    faqs: [["Is there an entry fee?", "Many public sources describe entry as free, but services and special arrangements can change. Check the latest official information before leaving."], ["Can I take photographs?", "Visitors commonly photograph the open grounds, but please be restrained near the memorial and follow local signs or staff instructions."], ["How long should I stay?", "Allow 45–90 minutes for the memorial and garden; add more time if you include the museum or nearby sites."]],
    source: "Sources & verification",
    sourceText: "This is an independent, nonprofit visitor-information project. Hours, transport, and site services can change. Verify important details with official sources before travelling.",
    footer: "An independent nonprofit visitor-information guide. Not affiliated with any government or official organisation.",
  },
} as const;

function Logo({ small = false }: { small?: boolean }) { return <div className="brand-mark"><img src={photos.mark} alt="" /><span className={small ? "text-xs" : ""}>RAJ GHAT <i>/</i> FIELD GUIDE</span></div>; }

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = copy[lang];
  const langLabel = useMemo(() => lang === "en" ? "हिन्दी" : "English", [lang]);
  const toggleLang = () => setLang(lang === "en" ? "hi" : "en");
  const structuredData = { "@context": "https://schema.org", "@graph": [{ "@type": "TouristAttraction", "name": "Raj Ghat Memorial New Delhi", "alternateName": "राजघाट स्मारक नई दिल्ली", "description": "An independent bilingual visitor guide to Raj Ghat Memorial in New Delhi.", "address": { "@type": "PostalAddress", "streetAddress": "Ring Road, behind Red Fort Shahjahanabad, Gandhi Smriti, Raj Ghat", "addressLocality": "New Delhi", "addressRegion": "Delhi", "postalCode": "110002", "addressCountry": "IN" }, "geo": { "@type": "GeoCoordinates", "latitude": 28.640621, "longitude": 77.246925 }, "telephone": "+91 11 2327 3546", "isAccessibleForFree": true, "sameAs": ["https://maps.app.goo.gl/b5CCohyNbxtyL6DH8"] }, { "@type": "FAQPage", "mainEntity": t.faqs.map(([question, answer]) => ({ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } })) }] };
  return <div className="site-shell" style={{ "--paperTexture": `url(${photos.texture})`, "--ochrePattern": `url(${photos.pattern})` } as React.CSSProperties}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <header className="topbar"><a href="#top" aria-label="Raj Ghat Field Guide home"><Logo /></a><nav className={menu ? "nav-links open" : "nav-links"}>{t.nav.map((n, i) => <a key={n} href={["#memorial", "#history", "#visit", "#nearby"][i]} onClick={() => setMenu(false)}>{n}</a>)}<button className="language" onClick={toggleLang}>{langLabel}<span>↗</span></button><Link href="/privacy" onClick={() => setMenu(false)}>Privacy</Link></nav><button className="menu-button" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X size={20}/> : <Menu size={20}/>}</button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><p className="eyebrow">{t.label}</p><h1>{t.title.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</h1><p className="hero-intro">{t.intro}</p><div className="hero-actions"><a className="button-primary" href="#memorial">{t.explore}<ArrowUpRight size={17}/></a><a className="button-quiet" href="https://maps.app.goo.gl/b5CCohyNbxtyL6DH8" target="_blank" rel="noreferrer"><MapPin size={16}/>{t.map}</a></div></div><div className="hero-visual"><img src={photos.garden} alt={lang === "en" ? "Raj Ghat garden and memorial approach" : "राजघाट का उद्यान और स्मारक मार्ग"}/><div className="image-caption"><span>28°38′26″N / 77°14′49″E</span><span>NEW DELHI · INDIA</span></div><div className="hero-stamp">03<br/><small>QUIET<br/>GROUND</small></div></div></section>
      <section className="facts-strip">{t.facts.map(([a,b]) => <div key={a}><span>{a}</span><strong>{b}</strong></div>)}</section>
      <section className="section split-section" id="memorial"><div className="section-intro"><p className="eyebrow">{t.aboutKicker}</p><h2>{t.aboutTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="section-body"><p className="lede">{t.aboutText}</p><img className="inline-photo" src={photos.flame} alt={lang === "en" ? "Black marble memorial platform at Raj Ghat" : "राजघाट का काला संगमरमर स्मारक"}/><small className="caption">Raj Ghat · a place for quiet attention</small></div></section>
      <section className="section history-section" id="history"><div className="history-image"><img src={photos.path} alt={lang === "en" ? "Path through Raj Ghat memorial garden" : "राजघाट के स्मारक उद्यान का मार्ग"}/><div className="vertical-note">ARCHIVE / 1948 → NOW</div></div><div className="history-copy"><p className="eyebrow">{t.historyKicker}</p><h2>{t.historyTitle}</h2><p>{t.historyText}</p><div className="timeline"><div><b>1948</b><span>{lang === "en" ? "Gandhi’s cremation site" : "गांधी का अंतिम संस्कार स्थल"}</span></div><div><b>NOW</b><span>{lang === "en" ? "A civic place of remembrance" : "सार्वजनिक स्मरण का स्थान"}</span></div></div></div></section>
      <section className="section visit-section" id="visit"><div className="section-intro"><p className="eyebrow">{t.visitKicker}</p><h2>{t.visitTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="note-list">{t.visit.map(([title,text,Icon])=><article className="note-card" key={title}><Icon size={21}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
      <section className="section transit-section"><div className="section-intro"><p className="eyebrow">{t.travelKicker}</p><h2>{t.travelTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2><a className="text-link" href="https://maps.app.goo.gl/b5CCohyNbxtyL6DH8" target="_blank" rel="noreferrer">{t.map} <ArrowUpRight size={15}/></a></div><div className="transit-list">{t.transit.map(([title,text,Icon])=><article key={title}><div className="icon-square"><Icon size={19}/></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="map-wrap"><iframe title="Raj Ghat location map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6376099174026!2d77.24692527723485!3d28.640621375660388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfcdafe80dca3%3A0x1a5978757d31b6ef!2sRaj%20Ghat%20Memorial%20New%20Delhi!5e0!3m2!1sen!2sin!4v1787818587841!5m2!1sen!2sin" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></section>
      <section className="section practical-section"><div className="section-intro"><p className="eyebrow">{t.practicalKicker}</p><h2>{t.practicalTitle}</h2></div><div className="practical-grid">{t.practical.map(([title,text,Icon])=><article key={title}><Icon size={19}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section nearby-section" id="nearby"><div className="section-intro"><p className="eyebrow">{t.nearbyKicker}</p><h2>{t.nearbyTitle}</h2></div><div className="nearby-list">{t.nearby.map(([title,text,meta],i)=><article key={title}><span className="nearby-number">0{i+1}</span><div><h3>{title}</h3><p>{text}</p><small>{meta}</small></div><ArrowUpRight size={16}/></article>)}</div></section>
      <section className="section faq-section"><div className="section-intro"><p className="eyebrow">{t.faqKicker}</p><h2>{t.faqTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="faq-list">{t.faqs.map(([q,a],i)=><div className={openFaq===i ? "faq open" : "faq"} key={q}><button onClick={() => setOpenFaq(openFaq===i ? null : i)}><span>{q}</span><ChevronDown size={18}/></button>{openFaq===i && <p>{a}</p>}</div>)}</div></section>
      <section className="source-band"><div><p className="eyebrow">{t.source}</p><p>{t.sourceText}</p></div><Phone size={26}/></section>
    </main>
    <footer><div className="footer-brand"><Logo small/><p>{t.footer}</p></div><div className="footer-links"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link><span>© 2026 Raj Ghat Field Guide</span></div></footer>
  </div>;
}
