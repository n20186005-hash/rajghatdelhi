// Design: 德里晨光 / Indian Modernism editorial field guide. Use warm paper, Raj Ghat ochre, deep indigo, archive labels, and asymmetric reading rhythm.
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BedDouble, Car, ChevronDown, Clock3, Footprints, MapPin, Menu, Navigation, TrainFront, Utensils, Volume2, X } from "lucide-react";

const photos = {
  garden: "/assets/raj-ghat-garden.svg",
  path: "/assets/raj-ghat-path.svg",
  flame: "/assets/raj-ghat-flame.svg",
  mark: "/assets/raj-ghat-mark.svg",
  texture: "/assets/raj-ghat-paper-texture.svg",
  pattern: "/assets/raj-ghat-ochre-pattern.svg",
};

// ── Single-attraction SEO entity binding (rajghatdelhi.com) ──────────────────
export const site = {
  domain: "rajghatdelhi.com",
  url: "https://rajghatdelhi.com/",
  name: "Raj Ghat Memorial New Delhi",
  shortName: "Raj Ghat",
  city: "New Delhi",
  region: "Delhi",
  country: "India",
  postalCode: "110002",
  lat: 28.6406214,
  lng: 77.2495002,
  mapsUrl: "https://maps.app.goo.gl/b5CCohyNbxtyL6DH8",
  mapsEmbedSrc: "https://www.google.com/maps?q=28.6406214,77.2495002&hl=en&output=embed",
  govtUrl: "https://www.incredibleindia.gov.in/en/delhi/delhi/raj-ghat",
  rating: "4.5",
  reviews: "34,310",
};

const breadcrumb = {
  hi: ["राजघाट स्मारक नई दिल्ली", "नई दिल्ली", "दिल्ली", "भारत"],
  en: ["Raj Ghat Memorial New Delhi", "New Delhi", "Delhi", "India"],
};

const hindiSources=["अतुल्य भारत · राजघाट, पर्यटन मंत्रालय","राजघाट समाधि समिति · संपर्क और आगंतुक जानकारी","गांधी स्मृति · 5 तीस जनवरी मार्ग","राष्ट्रीय गांधी संग्रहालय · यात्रा की तैयारी","गूगल मैप्स · स्थान की दिनांकित जानकारी"];
const sources = [["Incredible India · Raj Ghat, Ministry of Tourism", "https://www.incredibleindia.gov.in/en/delhi/delhi/raj-ghat"], ["Rajghat Samadhi Committee · contact and visitor information", "https://rajghat.gov.in/contact-us"], ["Gandhi Smriti · 5 Tees January Marg", "https://www.gandhismriti.gov.in/gandhi-smriti"], ["National Gandhi Museum · plan your visit", "https://www.gandhimuseum.org/museum/index.php/visit/plan-your-visit"], ["Google Maps · dated place listing", "https://maps.app.goo.gl/b5CCohyNbxtyL6DH8"]];

type Lang = "hi" | "en";
export const copy = {
  hi: {
    entityName: "राजघाट स्मारक नई दिल्ली",
    label: "राजघाट / फील्ड गाइड",
    nav: ["स्मारक", "इतिहास", "कथाएं", "विरासत", "यात्रा", "आस-पास"],
    title: "एक लौ,\nएक सार्वजनिक स्मृति।",
    intro: "राजघाट उस स्थान की स्मृति है जहां 31 जनवरी 1948 को महात्मा गांधी का अंतिम संस्कार हुआ था। यह स्वतंत्र गाइड स्मारक को समझने, अलग-अलग प्रकाशित समय की तुलना करने और सम्मानपूर्वक यात्रा की तैयारी में मदद करता है। 5 तीस जनवरी मार्ग पर गांधी स्मृति अलग स्थल है।",
    explore: "गाइड पढ़ें",
    map: "मानचित्र खोलें",
    facts: [["स्थान", "राजघाट · नई दिल्ली"], ["प्रवेश", "समिति के अनुसार निःशुल्क · 23 अक्टू. 2026"], ["सुझाया समय", "45–90 मिनट"], ["गूगल मैप्स", "4.5 · 34,310 समीक्षाएं · 23 अक्टू. 2026"], ["स्थान-बिंदु", "28.6406214, 77.2495002"], ["गाइड", "स्वतंत्र आगंतुक जानकारी"]],
    aboutKicker: "01 / स्मारक",
    aboutTitle: "पत्थर से अधिक,\nएक ठहराव।",
    aboutText: "राजघाट का केंद्र काले संगमरमर का स्मारक है। आसपास के उद्यान में धीरे चलें, आवाज धीमी रखें और स्थल के निर्देशों का सम्मान करें।",
    historyKicker: "02 / इतिहास",
    historyTitle: "एक स्थान, कई परतें",
    historyText: "यह स्थल 31 जनवरी 1948 को महात्मा गांधी के अंतिम संस्कार से जुड़ा है। आज यह स्मारक राष्ट्रपिता की विरासत और अहिंसा की सार्वजनिक भाषा को याद करने का स्थान है। आसपास के स्मारक आधुनिक भारत के अन्य नेताओं और राष्ट्रीय स्मृति के अध्यायों को भी जोड़ते हैं।",
    historyTimeline: [["30 जन. 1948", "नई दिल्ली में गांधी की हत्या"], ["31 जन. 1948", "आज के राजघाट स्थल पर अंतिम संस्कार"], ["आज", "शांति और अहिंसा की विरासत से जुड़ा स्मारक"]],
    visitKicker: "03 / आगमन नोट्स",
    visitTitle: "जाने से पहले जानें",
    visit: [["समय","23 अक्टूबर 2026 (UTC) को देखी राजघाट समाधि समिति की जानकारी: अक्टूबर–मार्च 05:30–18:00 और अप्रैल–सितंबर 05:00–19:00। अतुल्य भारत पर 07:00–18:00 और गूगल मैप्स पर रोज 05:00–19:30 है। स्रोत अलग हैं; समारोह या प्रतिबंध सहित पहुंच की पुष्टि समिति से करके निकलें।",Clock3],["शिष्टाचार","सादे, सम्मानजनक कपड़े पहनें और जूते उतारने या जांच के स्थानीय निर्देश मानें।",Footprints],["शांति","आवाज धीमी रखें, रास्ता न रोकें और स्मारक के तत्वों को न छुएं।",Volume2]],
    travelKicker: "04 / कैसे पहुंचें",
    travelTitle: "पुरानी दिल्ली के\nदक्षिणी किनारे तक",
    transit: [["योजना","गूगल मैप्स का स्थान-बिंदु 28.6406214, 77.2495002 है। अपने आरंभ-बिंदु से मार्ग, निकास और पैदल पहुंच अलग जांचें।",Navigation],["सार्वजनिक परिवहन","वर्तमान मेट्रो या बस मार्ग संबंधित परिवहन संचालक से जांचें; कोई निकटतम स्टेशन, किराया या समय यहां सत्यापित नहीं है।",TrainFront],["टैक्सी या ऑटो","चालक को राजघाट समाधि बताएं, तीस जनवरी मार्ग की गांधी स्मृति नहीं। उतरने की जगह और किराया पहले तय करें।",Car]],
    practicalKicker: "05 / उपयोगी जानकारी",
    practicalTitle: "एक नज़र में",
    practical: [["शौचालय और पहुंच","जरूरत के शौचालय, बैठने की जगह और उपयुक्त रास्ते की पुष्टि पहले करें; सभी सुविधाओं की उपलब्धता सत्यापित नहीं है।",MapPin],["पार्किंग","स्थान, शुल्क और प्रतिबंध संबंधित संचालक से जांचें। पैदल प्रवेश और सुरक्षा क्षेत्र खाली रखें।",Car],["पानी और भोजन","पानी की योजना बनाएं। भोजन या दुकान के समय की पुष्टि अलग करें; स्मारक में सेवा होने का अनुमान न लगाएं।",Utensils],["यात्रा की जरूरतें","ठहरने, ईंधन और चार्जिंग की जरूरतें अपनी यात्रा के अनुसार पहले तय करें।",BedDouble]],
    nearbyKicker: "06 / आसपास",
    nearbyTitle: "आसपास के दर्शनीय स्थल",
    nearbyIntro: "राष्ट्रीय गांधी संग्रहालय समाधि के सामने अलग संग्रहालय है। दूसरे दिल्ली स्थलों के लिए मार्ग और समय अलग जांचें; गांधी स्मृति यहां नहीं, 5 तीस जनवरी मार्ग पर है।",
    nearby: [["राष्ट्रीय गांधी संग्रहालय", "समाधि के सामने अलग संग्रहालय; उसके प्रवेश और खुलने के दिन अलग जांचें।", "gandhimuseum.org"], ["गांधी स्मृति", "5 तीस जनवरी मार्ग का पूर्व बिड़ला हाउस, जहां गांधी का जीवन समाप्त हुआ। इसकी अलग यात्रा की योजना बनाएं।", "gandhismriti.gov.in"], ["लाल किला", "पुरानी दिल्ली का एक अतिरिक्त विरासत स्थल; टिकट और समय अलग हैं।", "संबंधित संस्था से जांचें"]],
    storyKicker: "07 / कथाएं",
    storyTitle: "एक लौ,\nकथाओं में",
    stories: [["अंतिम संस्कार का स्मारक", "राजघाट 31 जनवरी 1948 को यहां हुए गांधी के अंतिम संस्कार की स्मृति है। यह उनके शरीर वाली दफन-कब्र नहीं है।", "अतुल्य भारत"], ["स्मारक और संग्रहालय", "राष्ट्रीय गांधी संग्रहालय अपनी स्थिति समाधि के सामने बताता है। उसके आगंतुक नियम अलग हैं।", "राष्ट्रीय गांधी संग्रहालय"], ["दो स्थल, दो इतिहास", "गांधी स्मृति वह स्थान है जहां 30 जनवरी 1948 को गांधी का जीवन समाप्त हुआ; राजघाट अंतिम संस्कार का स्थल है।", "गांधी स्मृति एवं दर्शन समिति"]],
    legacyKicker: "08 / विरासत",
    legacyTitle: "अहिंसा से\nआगे",
    legacyText: "यह स्मारक गांधी की शांति और अहिंसा की विरासत पर विचार करने का अवसर देता है। इसका महत्व अंतिम संस्कार के स्थल से जुड़ा है; यह सामान्य दफन-कब्र नहीं है। स्थल पर दी गई जानकारी पढ़ें और वातावरण का सम्मान करें।",
    quotes: ["दैनिक जीवन में अहिंसा पर विचार करें।", "सम्मानजनक संवाद के लिए स्थान बनाएं।", "शांत रहें और साझा स्थान का ध्यान रखें।"],
    quoteNote: "ये गाइड के लिखे चिंतन-विषय हैं, गांधी के सीधे उद्धरण नहीं।",
    faqKicker: "09 / सामान्य प्रश्न",
    faqTitle: "जिज्ञासा से पहले\nजिम्मेदारी",
    faqs: [["राजघाट कहां है?", "राजघाट नई दिल्ली 110002 में महात्मा गांधी मार्ग / रिंग रोड पर अंतिम संस्कार का स्मारक है। गूगल मैप्स बिंदु28.6406214,77.2495002 से प्रवेश की पुष्टि करें। 5 तीस जनवरी मार्ग पर गांधी स्मृति अलग स्थल है।"], ["क्या राजघाट गांधी की दफन-कब्र है?", "यह31 जनवरी 1948 को हुए गांधी के अंतिम संस्कार का स्मारक है, उनके शरीर वाली सामान्य दफन-कब्र नहीं।"], ["खुलने का समय क्या है?", "23 अक्टूबर 2026 (UTC) को देखी राजघाट समाधि समिति की जानकारी: अक्टूबर–मार्च 05:30–18:00 और अप्रैल–सितंबर 05:00–19:00। अतुल्य भारत पर 07:00–18:00 और गूगल मैप्स पर रोज 05:00–19:30 है। स्रोत अलग हैं; समारोह या प्रतिबंध सहित पहुंच की पुष्टि समिति से करके निकलें।"], ["क्या प्रवेश निःशुल्क है?", "राजघाट समाधि समिति प्रवेश शुल्क नहीं बताती। 23 अक्टूबर 2026 (UTC) को जांचा गया। संग्रहालय, टूर और अन्य सेवाओं की व्यवस्था अलग है; विशेष शर्तें संबंधित संस्था से जांचें।"], ["कितना समय रखें?", "इस गाइड का सुझाव 45–90 मिनट है। अपनी गति, पहुंच, गर्मी और अतिरिक्त स्थल के अनुसार समय बदलें।"], ["क्या गांधी स्मृति राजघाट पर है?", "गांधी स्मृति पूर्व बिड़ला हाउस, 5 तीस जनवरी मार्ग पर है, जहां गांधी का जीवन समाप्त हुआ। उसके समय या सुविधाओं को राजघाट का न समझें।"], ["क्या पार्किंग, शौचालय या बिना सीढ़ी का रास्ता सुनिश्चित है?", "इस गाइड ने वर्तमान व्यवस्था की गारंटी नहीं दी है। अपनी जरूरत के अनुसार संबंधित संचालक से पहले जांचें।"], ["क्या यह राजघाट समाधि समिति की आधिकारिक वेबसाइट है?", "नहीं। यह स्वतंत्र आगंतुक गाइड है। गूगल मैप्स में डोमेन लिंक आधिकारिक संबंध का प्रमाण नहीं है। समिति के लिए rajghat.gov.in देखें।"]],
    source: "स्रोत और सत्यापन",
    sourceText: "यह स्वतंत्र आगंतुक गाइड है। स्रोत और गूगल मैप्स सूची 23 अक्टूबर 2026 (UTC) को देखी गईं। प्रकाशित समय अलग हैं; संबंधित संस्था से व्यवस्था की पुष्टि करें। गूगल मैप्स पर इस डोमेन का होना आधिकारिक संबद्धता का प्रमाण नहीं है।",
    sourcesLabel: "आधिकारिक स्रोत",
    govtText: "आधिकारिक अपडेट और क्षेत्रीय पर्यटन जानकारी के लिए भारत / दिल्ली के आधिकारिक पर्यटन पोर्टल पर जाएं।",
    updated: "सत्यापन: 23 अक्टूबर 2026 (UTC)।",
    imageCopyright: "गाइड के मौलिक कल्पनात्मक चित्र हैं। ये राजघाट की वास्तविक तस्वीरें या नक्शे नहीं हैं।",
    footer: "स्वतंत्र आगंतुक जानकारी। यह राजघाट समाधि समिति या सरकार की वेबसाइट नहीं है।",
  },
  en: {
    entityName: "Raj Ghat Memorial New Delhi",
    label: "RAJ GHAT / FIELD GUIDE",
    nav: ["Memorial", "History", "Stories", "Legacy", "Visit", "Nearby"],
    title: "One flame,\na shared memory.",
    intro: "Raj Ghat marks the place where Mahatma Gandhi was cremated on 31 January 1948. Use this independent guide to understand the memorial, compare published visiting hours and plan a respectful visit. Gandhi Smriti at 5 Tees January Marg is a separate destination.",
    explore: "Read the guide",
    map: "Open in Maps",
    facts: [["Place", "Raj Ghat · New Delhi"], ["Entry", "Committee lists free admission · checked 23 Oct 2026"], ["Suggested visit", "45–90 minutes"], ["Google Maps", "4.5 · 34,310 reviews · 23 Oct 2026"], ["Location", "28.6406214, 77.2495002"], ["Guide", "Independent visitor information"]],
    aboutKicker: "01 / THE MEMORIAL",
    aboutTitle: "More than stone,\na pause.",
    aboutText: "Raj Ghat centres on a black marble memorial set among gardens. Walk slowly, keep voices low and follow the site’s own instructions.",
    historyKicker: "02 / HISTORY",
    historyTitle: "One site, many layers",
    historyText: "The site is associated with Mahatma Gandhi’s cremation on 31 January 1948. Today, it holds public memory of Gandhi’s legacy and the language of non-violence. Nearby memorials extend the story into other chapters of modern India.",
    historyTimeline: [["30 Jan 1948", "Gandhi is assassinated in New Delhi"], ["31 Jan 1948", "Cremation at the site now marked by Raj Ghat"], ["Today", "A memorial associated with Gandhi’s legacy of peace and non-violence"]],
    visitKicker: "03 / VISITOR NOTES",
    visitTitle: "Know before\nyou go",
    visit: [["Hours","Checked 23 October 2026 (UTC): the Rajghat Samadhi Committee lists 05:30–18:00 in October–March and 05:00–19:00 in April–September. Incredible India says 07:00–18:00, while Maps says 05:00–19:30 daily. These sources differ; confirm access with the committee before travelling, especially for ceremonies or restrictions.",Clock3],["Etiquette","Wear respectful clothing and follow local instructions for footwear and screening.",Footprints],["Quiet","Keep voices low, leave paths clear and avoid touching memorial elements.",Volume2]],
    travelKicker: "04 / ARRIVAL",
    travelTitle: "To the southern edge\nof Old Delhi",
    transit: [["Plan the journey","The Maps point is 28.6406214, 77.2495002. Check the route, exit and walking access from your own starting point.",Navigation],["Public transport","Check current metro or bus routes with the transport operator; this guide does not verify a nearest station, fare or journey time.",TrainFront],["Taxi or auto","Specify Raj Ghat memorial, rather than Gandhi Smriti at Tees January Marg. Confirm the drop-off point and fare before travelling.",Car]],
    practicalKicker: "05 / PRACTICAL",
    practicalTitle: "At a glance",
    practical: [["Toilets and access","Check any required toilet, seating and access arrangements before travelling; continuous facilities have not been verified.",MapPin],["Parking","Confirm availability, charges and restrictions with the responsible operator. Keep pedestrian access and security areas clear.",Car],["Water and food","Plan water and breaks. Verify food or shop opening separately; do not assume services inside the memorial.",Utensils],["Journey needs","Arrange accommodation, fuel and charging for your itinerary before setting out.",BedDouble]],
    nearbyKicker: "06 / NEARBY",
    nearbyTitle: "Explore nearby attractions",
    nearbyIntro: "The National Gandhi Museum is opposite the samadhi. Other Delhi destinations require their own route and opening checks; Gandhi Smriti is at 5 Tees January Marg, away from this memorial.",
    nearby: [["National Gandhi Museum", "A separate museum opposite the samadhi; check its own visiting days and entry arrangements.", "gandhimuseum.org"], ["Gandhi Smriti", "The former Birla House at 5 Tees January Marg, where Gandhi died. Plan this as a separate destination.", "gandhismriti.gov.in"], ["Red Fort", "An additional Old Delhi heritage visit, with separate tickets and opening arrangements.", "Check the responsible authority"]],
    storyKicker: "07 / STORIES",
    storyTitle: "A flame,\nretold",
    stories: [["A cremation memorial", "Raj Ghat commemorates Gandhi’s cremation here on 31 January 1948. It is not a burial tomb containing his body.", "Incredible India"], ["Memorial and museum", "The National Gandhi Museum describes its location opposite the samadhi. It has its own visitor arrangements.", "National Gandhi Museum"], ["Two places, two histories", "Gandhi Smriti preserves the place where Gandhi’s life ended on 30 January 1948; Raj Ghat marks the cremation site.", "Gandhi Smriti and Darshan Samiti"]],
    legacyKicker: "08 / LEGACY",
    legacyTitle: "Beyond\nnon-violence",
    legacyText: "The memorial invites reflection on Gandhi’s legacy of peace and non-violence. Its commemorative role is tied to the cremation site; it is not a conventional grave. Take time to read the site’s own interpretation and keep the atmosphere respectful.",
    quotes: ["Reflect on non-violence in everyday life.", "Make room for respectful dialogue.", "Visit quietly and care for a shared place."],
    quoteNote: "Reading themes written by this guide, rather than quotations attributed to Gandhi.",
    faqKicker: "09 / FAQ",
    faqTitle: "Curiosity with\ncare",
    faqs: [["Where is Raj Ghat?", "Raj Ghat is a cremation memorial on Mahatma Gandhi Road / Ring Road in New Delhi 110002. Use the Maps point 28.6406214,77.2495002 and verify the entrance. Gandhi Smriti at 5 Tees January Marg is a separate place."], ["Is Raj Ghat a tomb or a grave?", "It commemorates Gandhi’s cremation on 31 January 1948; it is not a conventional burial tomb containing his body."], ["What are the visiting hours?", "Checked 23 October 2026 (UTC): the Rajghat Samadhi Committee lists 05:30–18:00 in October–March and 05:00–19:00 in April–September. Incredible India says 07:00–18:00, while Maps says 05:00–19:30 daily. These sources differ; confirm access with the committee before travelling, especially for ceremonies or restrictions."], ["Is admission free?", "The Rajghat Samadhi Committee lists no entry fee. Checked 23 October 2026(UTC). Museums, tours and other services have separate arrangements; confirm any special conditions."], ["How much time should I allow?", "This guide suggests 45–90 minutes for the memorial and grounds. Adjust for your pace, access conditions, heat and any additional destination."], ["Is Gandhi Smriti at Raj Ghat?", "Gandhi Smriti is at 5 Tees January Marg, the former Birla House where Gandhi died. Do not use its hours or facilities as Raj Ghat’s."], ["Are parking, toilets or step-free access guaranteed?", "No current arrangement is guaranteed by this guide. Confirm your specific needs with the responsible operator before travelling."], ["Is this the official Rajghat Samadhi Committee website?", "No. This is an independent visitor guide. A domain link in Maps does not establish official affiliation. Use rajghat.gov.in for the committee."]],
    source: "Sources & verification",
    sourceText: "An independent visitor guide. Sources and the Maps snapshot were checked on 23 October 2026 (UTC). Published opening hours differ; confirm arrangements with the responsible institution. This domain appearing on Maps does not establish official affiliation.",
    sourcesLabel: "Official sources",
    govtText: "For official updates and regional tourism information, visit the India / Delhi Official Tourism Portal.",
    updated: "Checked: 23 October 2026 (UTC).",
    imageCopyright: "Original conceptual illustrations accompany this guide. They are not documentary photographs or plans of Raj Ghat.",
    footer: "Independent visitor information. This is not the Rajghat Samadhi Committee or a government website.",
  },
} as const;

export function Logo({ small = false }: { small?: boolean }) { return <div className="brand-mark"><img src={photos.mark} alt="" /><span className={small ? "text-xs" : ""}>RAJ GHAT <i>/</i> FIELD GUIDE</span></div>; }

const nearbyHighlights = ["national-gandhi-museum", "gandhi-smriti", "red-fort"];

export default function Home({ initialLang = "hi" }: { initialLang?: Lang }) {
  const lang = initialLang;
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = copy[lang];
  const langLabel = useMemo(() => lang === "en" ? "हिन्दी" : "English", [lang]);

  useEffect(() => { document.documentElement.lang = lang === "hi" ? "hi" : "en"; }, [lang]);
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": t.faqs.map(([question, answer]) => ({ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } })) };
  return <div className="site-shell" style={{ "--paperTexture": `url(${photos.texture})`, "--ochrePattern": `url(${photos.pattern})` } as React.CSSProperties}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <header className="topbar"><a href="#top" aria-label={lang==="hi"?"राजघाट गाइड का मुख्य पृष्ठ":"Raj Ghat Field Guide home"}><Logo /></a><nav id="primary-nav" className={menu ? "nav-links open" : "nav-links"}>{t.nav.map((n, i) => <a key={n} href={["#memorial", "#history", "#story", "#legacy", "#visit", "#nearby"][i]} onClick={() => setMenu(false)}>{n}</a>)}<a className="language" href={lang === "en" ? "/" : "/en/"} lang={lang === "en" ? "hi" : "en"}>{langLabel}<span>↗</span></a><a href="/privacy/" onClick={() => setMenu(false)}>{lang==="hi"?"गोपनीयता":"Privacy"}</a></nav><button className="menu-button" aria-label={lang === "en" ? "Toggle menu" : "मेनू खोलें या बंद करें"} aria-expanded={menu} aria-controls="primary-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={20}/> : <Menu size={20}/>}</button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><nav className="breadcrumb" aria-label={lang==="hi"?"मार्ग":"Breadcrumb"}>{breadcrumb[lang].map((b, i) => <span key={b}>{b}{i < breadcrumb[lang].length - 1 ? <i aria-hidden="true">/</i> : null}</span>)}</nav><p className="eyebrow">{t.label}</p><h1><span className="hero-name">{t.entityName}</span><span className="hero-poem">{t.title.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</span></h1><p className="hero-intro">{t.intro}</p><div className="hero-actions"><a className="button-primary" href="#memorial">{t.explore}<ArrowUpRight size={17}/></a><a className="button-quiet" href={site.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16}/>{t.map}</a></div></div><div className="hero-visual"><img src={photos.garden} alt={lang === "en" ? "Concept illustration of a memorial garden; not the real site" : "स्मारक उद्यान का कल्पनात्मक चित्र; वास्तविक स्थल नहीं"} loading="eager" /><div className="image-caption"><span>{lang==="hi"?"कल्पनात्मक चित्र":"CONCEPT ILLUSTRATION"}</span><span>{lang==="hi"?"नई दिल्ली · भारत":"NEW DELHI · INDIA"}</span></div><div className="hero-stamp">03<br/><small>{lang==="hi"?<>शांत<br/>स्थल</>:<>QUIET<br/>GROUND</>}</small></div></div></section>
      <section className="facts-strip">{t.facts.map(([a,b]) => <div key={a}><span>{a}</span><strong>{b}</strong></div>)}</section>
      <section className="section split-section" id="memorial"><div className="section-intro"><p className="eyebrow">{t.aboutKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट स्मारक का परिचय":"About Raj Ghat Memorial New Delhi"}</span>{t.aboutTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="section-body"><p className="lede">{t.aboutText}</p><img className="inline-photo" src={photos.flame} alt={lang === "en" ? "Concept illustration of a flame and memorial; not a photograph" : "लौ और स्मारक का कल्पनात्मक चित्र; तस्वीर नहीं"} loading="lazy"/><small className="caption">{lang === "en" ? "Original concept illustration · not a photograph" : "मौलिक कल्पनात्मक चित्र · तस्वीर नहीं"}</small></div></section>
      <section className="section history-section" id="history"><div className="history-image"><img src={photos.path} alt={lang === "en" ? "Concept illustration of a garden path; not the actual layout" : "उद्यान पथ का कल्पनात्मक चित्र; वास्तविक नक्शा नहीं"} loading="lazy"/><div className="vertical-note">{lang==="hi"?"कल्पनात्मक चित्र":"ILLUSTRATION"}</div></div><div className="history-copy"><p className="eyebrow">{t.historyKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट का इतिहास और महत्व":"History & Significance of Raj Ghat Memorial New Delhi"}</span>{t.historyTitle}</h2><p>{t.historyText}</p><div className="timeline">{t.historyTimeline.map(([y,s])=><div key={y}><b>{y}</b><span>{s}</span></div>)}</div></div></section>
      <section className="section visit-section" id="visit"><div className="section-intro"><p className="eyebrow">{t.visitKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट के आगंतुकों के लिए जानकारी":"Visitor Information for Raj Ghat in New Delhi"}</span>{t.visitTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="note-list">{t.visit.map(([title,text,Icon])=><article className="note-card" key={title}><Icon size={21}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
      <section className="section transit-section" id="location"><div className="section-intro"><p className="eyebrow">{t.travelKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट का स्थान और पहुँच":"Location & How to Visit Raj Ghat in New Delhi"}</span>{t.travelTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2><a className="text-link" href={site.mapsUrl} target="_blank" rel="noreferrer">{t.map} <ArrowUpRight size={15}/></a></div><div className="transit-list">{t.transit.map(([title,text,Icon])=><article key={title}><div className="icon-square"><Icon size={19}/></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="map-wrap"><iframe title={lang==="hi"?"राजघाट स्मारक का स्थान":"Raj Ghat Memorial New Delhi location map"} src={site.mapsEmbedSrc} width="100%" height="450" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div></section>
      <section className="section practical-section"><div className="section-intro"><p className="eyebrow">{t.practicalKicker}</p><h2>{t.practicalTitle}</h2></div><div className="practical-grid">{t.practical.map(([title,text,Icon])=><article key={title}><Icon size={19}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section nearby-section" id="nearby"><div className="section-intro"><p className="eyebrow">{t.nearbyKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट के आसपास के आकर्षण":"Landmarks & Attractions Around Raj Ghat"}</span>{t.nearbyTitle}</h2></div><div className="nearby-body"><p className="nearby-intro">{t.nearbyIntro}</p><div className="nearby-list">{t.nearby.map(([title,text,meta],i)=><article key={title}><span className="nearby-number">0{i+1}</span><div><h3><a href={`${lang === "en" ? "/en" : ""}/nearby/${nearbyHighlights[i]}/`}>{title}</a></h3><p>{text}</p><small>{meta}</small></div><ArrowUpRight size={16}/></article>)}</div><a className="text-link" href={lang === "hi" ? "/nearby/" : "/en/nearby/"}>{lang === "hi" ? "आसपास के सभी दर्शनीय स्थल" : "Explore all nearby attractions"} <ArrowUpRight size={16}/></a></div></section>
      <section className="section story-section" id="story"><div className="section-intro"><p className="eyebrow">{t.storyKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट से जुड़ी कहानियाँ":"Stories and Legends of Raj Ghat Memorial New Delhi"}</span>{t.storyTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="story-list">{t.stories.map(([title,text,kind])=><article className="story-card" key={title}><span className="story-kind">{kind}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section legacy-section" id="legacy"><div className="section-intro"><p className="eyebrow">{t.legacyKicker}</p><h2><span className="sr-only">{lang==="hi"?"राजघाट और गांधी की सांस्कृतिक विरासत":"Legacy and Cultural Significance of Mahatma Gandhi at Raj Ghat"}</span>{t.legacyTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="legacy-body"><p className="legacy-text">{t.legacyText}</p><div className="quote-list">{t.quotes.map((q,i)=><figure className="quote-card" key={i}><p>{q}</p></figure>)}</div><small className="caption">{t.quoteNote}</small></div></section>
      <section className="section faq-section"><div className="section-intro"><p className="eyebrow">{t.faqKicker}</p><h2>{t.faqTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="faq-list">{t.faqs.map(([q,a],i)=><div className={openFaq===i ? "faq open" : "faq"} key={q}><button aria-expanded={openFaq===i} aria-controls={`faq-answer-${i}`} onClick={() => setOpenFaq(openFaq===i ? null : i)}><span>{q}</span><ChevronDown size={18}/></button><p id={`faq-answer-${i}`} hidden={openFaq!==i}>{a}</p></div>)}</div></section>
      <section className="source-band"><div><p className="eyebrow">{t.source}</p><p>{t.sourceText}</p><p className="source-label">{t.sourcesLabel}</p><div className="source-links">{sources.map(([name,url],i)=><a key={url} href={url} target="_blank" rel="noopener noreferrer">{lang==="hi"?hindiSources[i]:name}<ArrowUpRight size={13}/></a>)}</div><p className="govt-link">{t.govtText} <a href={site.govtUrl} target="_blank" rel="noopener noreferrer">{lang==="hi"?"भारत / दिल्ली का आधिकारिक पर्यटन पोर्टल":site.country+" / "+site.region+" Official Tourism Portal"} <ArrowUpRight size={13}/></a></p><p className="source-updated">{t.updated}</p></div><div className="source-contact"><p>{lang === "en" ? "Committee contact (operator)" : "समिति का संपर्क (संचालक)"}</p><a className="phone-chip" href="tel:+911123273546">+91 11 2327 3546</a><a className="text-link" href="https://rajghat.gov.in/contact-us">{lang==="hi"?"राजघाट समाधि समिति":"Rajghat Samadhi Committee"}</a></div></section>
    </main>
    <footer><div className="footer-brand"><Logo small/><p>{t.footer}</p><p className="footer-copyright">{t.imageCopyright}</p></div><div className="footer-links"><a href="/privacy/">{lang==="hi"?"गोपनीयता":"Privacy"}</a><a href="/terms/">{lang==="hi"?"शर्तें":"Terms"}</a><a href="/cookies/">{lang==="hi"?"कुकीज़":"Cookies"}</a><span>© 2026 Raj Ghat Field Guide</span></div></footer>
  </div>;
}
