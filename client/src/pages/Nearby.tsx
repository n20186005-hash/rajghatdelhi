import RouteMap, {mapPaths} from "./RouteMap";
import delhiDays from "./delhiDays.json";
import additionalStops from "./additionalStops.json";
import planningQuestions from "./planningQuestions.json";
import features from "./features.json";
import walks from "./walks.json";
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
    directory: "Things to do in Delhi from Raj Ghat",
    directoryIntro:
      "Pair the memorial with Gandhi’s museums, the lanes of Old Delhi or a separate outing to New Delhi’s gardens and monuments.",
    home: "Raj Ghat",
    nearby: "Nearby attractions",
    map: "Open Google Maps",
    details: "Visitor information",
    manager: "Site management",
    aboutTitle: (name: string) => `About ${name}`,
    highlights: "What to look for",
    managementSource: "Management source",
    location: "Location and map",
    address: "Address",
    type: "Type of attraction",
    duration: "Suggested time",
    minutes: "minutes",
    explore: "Explore the site",
    visitTips: "Plan your visit",
    culture: "History, architecture and things to do",
    etiquette: "On-site advice",
    timingQuestion: "How much time should I set aside?",
    entryQuestion: "How does entry work?",
    hours: "Opening hours",
    tickets: "Tickets and entry",
    travel: "Getting there",
    route: "Suggested route",
    photo: "Photography",
    photoSource: "Photo source",
    sources: "Visitor information source",
    reviews: "Visitor reviews",
    reviewLink: "Read recent Google Maps reviews",
    stay: "Where to stay",
    faq: "Frequently asked questions",
    related: "Continue exploring",
    field: "Delhi field guide",
    travelIntro:
      "Use the destination on the map for the final approach from your station or drop-off point.",
    officialHours: "See current opening arrangements",
    officialTickets: "See current entry arrangements",
    reviewTip:
      "Use recent reviews to check visitor reports on queues, the entrance and access.",
    mapQuestion: "Which destination should I enter in Maps?",
    accessQuestion: "What should I check before leaving?",
    routeQuestion: "Where should I start my visit?",
    photoQuestion: "Where can I take a photograph?",
    nextQuestion: "What else can I visit in the area?",
    transitGuide: "Delhi Tourism metro guide",
  },
  hi: {
    directory: "राजघाट से दिल्ली की सैर",
    directoryIntro:
      "राजघाट के साथ गांधी के संग्रहालय और पुरानी दिल्ली की गलियाँ देखें या नई दिल्ली के उद्यानों और स्मारकों के लिए अलग समय रखें।",
    home: "राजघाट",
    nearby: "आसपास के दर्शनीय स्थल",
    map: "गूगल मैप्स खोलें",
    details: "आगंतुक जानकारी",
    manager: "स्थल प्रबंधन",
    aboutTitle: (name: string) => `${name} के बारे में`,
    highlights: "क्या देखें",
    managementSource: "प्रबंधन का स्रोत",
    location: "स्थान और मानचित्र",
    address: "पता",
    type: "स्थल का प्रकार",
    duration: "सुझाई गई अवधि",
    minutes: "मिनट",
    explore: "स्थल का परिचय",
    visitTips: "यात्रा की तैयारी",
    culture: "इतिहास, स्थापत्य और अनुभव",
    etiquette: "स्थल पर ध्यान रखने की बातें",
    timingQuestion: "यात्रा के लिए कितना समय रखें?",
    entryQuestion: "प्रवेश की व्यवस्था क्या है?",
    hours: "खुलने का समय",
    tickets: "टिकट और प्रवेश",
    travel: "कैसे पहुँचें",
    route: "सुझाया गया मार्ग",
    photo: "फ़ोटोग्राफ़ी",
    photoSource: "तस्वीर का स्रोत",
    sources: "आगंतुक जानकारी का स्रोत",
    reviews: "आगंतुक समीक्षाएँ",
    reviewLink: "गूगल मैप्स पर हाल की समीक्षाएँ पढ़ें",
    stay: "कहाँ ठहरें",
    faq: "अक्सर पूछे जाने वाले सवाल",
    related: "आसपास और देखें",
    field: "दिल्ली यात्रा गाइड",
    travelIntro:
      "स्टेशन या वाहन से उतरने की जगह से अंतिम पैदल रास्ते के लिए मानचित्र में दिए गए स्थल का उपयोग करें।",
    officialHours: "वर्तमान खुलने की व्यवस्था देखें",
    officialTickets: "वर्तमान प्रवेश व्यवस्था देखें",
    reviewTip:
      "कतार, प्रवेश द्वार और पहुँच की जानकारी के लिए आगंतुकों की हाल की समीक्षाएँ पढ़ें।",
    mapQuestion: "मानचित्र में कौन-सा स्थल चुनें?",
    accessQuestion: "निकलने से पहले क्या देखें?",
    routeQuestion: "यात्रा कहाँ से शुरू करें?",
    photoQuestion: "तस्वीर कहाँ से लें?",
    nextQuestion: "इसी इलाके में और क्या देखें?",
    transitGuide: "दिल्ली पर्यटन मेट्रो गाइड",
  },
};

const groups: Record<
  string,
  { name: LocalText; stay: LocalText; advice: LocalText }
> = {
  circuit: {
    name: {
      en: "Teen Murti, Chanakyapuri and the markets of South Delhi",
      hi: "तीन मूर्ति, चाणक्यपुरी और दक्षिण दिल्ली के बाज़ार",
    },
    stay: {
      en: "For an early museum visit, stay near Teen Murti or Chanakyapuri. For shopping days, a base near the Yellow Line gives easy access to INA and the Pink Line interchange.",
      hi: "सुबह संग्रहालय जाना हो तो तीन मूर्ति या चाणक्यपुरी के पास ठहरें। ख़रीदारी के लिए येलो लाइन के पास रहने से आईएनए और पिंक लाइन तक पहुँचना आसान है।",
    },
    advice: {
      en: "Save the entrance pin for your return.",
      hi: "वापसी के लिए द्वार का पता सहेजें।",
    },
  },
  memorial: {
    name: {
      en: "Gandhi and the Raj Ghat area",
      hi: "गांधी और राजघाट का इलाका",
    },
    stay: {
      en: "Choose central Delhi near Mandi House for a base between Raj Ghat and New Delhi’s museums.",
      hi: "राजघाट और नई दिल्ली के संग्रहालयों के बीच ठहरने के लिए मंडी हाउस के पास मध्य दिल्ली चुनें।",
    },
    advice: {
      en: "For museum and memorial days, plan each entry separately and use marked crossings on the main roads.",
      hi: "संग्रहालय और स्मारक की यात्रा में हर प्रवेश की अलग योजना बनाएँ और मुख्य सड़कों पर चिह्नित पारपथ लें।",
    },
  },
  old: {
    name: {
      en: "Old Delhi lanes and landmarks",
      hi: "पुरानी दिल्ली की गलियाँ और स्थल",
    },
    stay: {
      en: "Stay near Chandni Chowk to start on foot, or near a Yellow Line station if vehicle access matters.",
      hi: "पैदल शुरुआत के लिए चांदनी चौक के पास ठहरें। वाहन से आने-जाने के लिए येलो लाइन के किसी स्टेशन के पास ठहरें।",
    },
    advice: {
      en: "Keep the last leg on foot. Carry a small bag and leave room for residents, shoppers and handcarts.",
      hi: "आख़िरी हिस्सा पैदल तय करें। छोटा थैला रखें और निवासियों, खरीदारों तथा हाथगाड़ियों को रास्ता दें।",
    },
  },
  east: {
    name: {
      en: "Mathura Road, Nizamuddin and East Delhi",
      hi: "मथुरा रोड, निज़ामुद्दीन और पूर्वी दिल्ली",
    },
    stay: {
      en: "Nizamuddin and Jangpura suit a trip with several stops along Mathura Road. Use the Blue Line for the Akshardham leg.",
      hi: "मथुरा रोड के कई पड़ावों के लिए निज़ामुद्दीन और जंगपुरा में ठहरें। अक्षरधाम जाने के लिए ब्लू लाइन लें।",
    },
    advice: {
      en: "Allow time between entrances on this route. Carry water for outdoor sites and check each venue’s bag policy.",
      hi: "इस मार्ग पर अलग-अलग प्रवेश द्वारों के बीच आने-जाने का समय रखें। खुले स्थलों के लिए पानी लें और हर स्थल के थैले संबंधी नियम देखें।",
    },
  },
  central: {
    name: {
      en: "New Delhi civic and cultural landmarks",
      hi: "नई दिल्ली के नागरिक और सांस्कृतिक स्थल",
    },
    stay: {
      en: "Rajiv Chowk and Janpath make practical bases for the central circuit and onward metro trips.",
      hi: "मध्य दिल्ली के भ्रमण और आगे मेट्रो से जाने के लिए राजीव चौक या जनपथ के पास ठहरें।",
    },
    advice: {
      en: "Build time for the final walk. Wide avenues and traffic crossings can make short map distances feel longer.",
      hi: "आख़िरी पैदल हिस्से के लिए समय रखें। चौड़ी सड़कों और पारपथों से मानचित्र की छोटी दूरी भी लंबी लग सकती है।",
    },
  },
  south: {
    name: {
      en: "South Delhi gardens, temples and tombs",
      hi: "दक्षिण दिल्ली के उद्यान, मंदिर और मकबरे",
    },
    stay: {
      en: "Stay around Jor Bagh or Khan Market if the Lodhi Road circuit is the first stop in your day.",
      hi: "अगर लोदी रोड दिन का पहला पड़ाव है तो जोर बाग़ या ख़ान मार्केट के आसपास ठहरें।",
    },
    advice: {
      en: "Use shoes with grip around stone steps and keep to open paths in the gardens.",
      hi: "पत्थर की सीढ़ियों के लिए पकड़ वाले जूते पहनें और उद्यानों में खुले रास्तों पर रहें।",
    },
  },
};

const pinnedMaps: Record<string, string> = {
  "sunehri-masjid-chandni-chowk": "https://maps.app.goo.gl/QL7PJV6D9bsZWbtt9",
  "isa-khan-tomb": "https://maps.app.goo.gl/5LhsoHzRAb2jMrkVA",
  "barah-khamba-nizamuddin": "https://maps.app.goo.gl/t1gVYPG353hjq6ZQ8",
};

export const mapsLink = (place: (typeof attractions)[number]) =>
  pinnedMaps[place.slug] ??
  "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`${place.mapQuery}, Delhi, India`);

function GuideSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="section nearby-section" aria-labelledby={id}>
      <div className="section-intro">
        <h2 id={id}>{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

const passSites = new Set([
  "rahim-tomb",
  "isa-khan-tomb",
  "nila-gumbad",
  "qutub-minar",
  "hauz-khas-fort",
  "red-fort",
  "humayuns-tomb",
  "jantar-mantar",
  "purana-qila",
  "feroz-shah-kotla",
  "safdarjungs-tomb",
]);
function Pass({ lang }: { lang: Language }) {
  return (
    <aside className="pass-note">
      <strong>
        {lang === "hi"
          ? "4 दिसंबर 2026 से 21 मार्च 2027"
          : "4 December 2026 – 21 March 2027"}
      </strong>
      <p>
        {lang === "hi"
          ? "लाल किला, क़ुतुब मीनार, हौज़ ख़ास, रहीम का मकबरा, हुमायूँ का मकबरा, जंतर मंतर, पुराना किला, फ़िरोज़ शाह कोटला और सफ़दरजंग के मकबरे सहित 11 स्मारकों में इस अवधि में केवल इंडिया बिएनाले पास मान्य है। एक दिन ₹100, तीन दिन ₹200। सामान्य टिकट इस दौरान लागू नहीं हैं।"
          : "For 11 monuments including Red Fort, Qutub Minar, Hauz Khas, Rahim’s Tomb, Humayun’s Tomb, Jantar Mantar, Purana Qila, Feroz Shah Kotla and Safdarjung’s Tomb, the India Biennale Pass replaces ordinary tickets during these dates. ₹100 covers one day and ₹200 covers three days."}
      </p>
      <a href="https://asi.gov.in/admin/whatsnew/download/1172">
        {lang === "hi" ? "आधिकारिक आदेश" : "ASI order"}{" "}
        <ArrowUpRight
          aria-hidden="true"
          size={15}
          style={{ display: "inline-block", verticalAlign: "middle" }}
        />
      </a>{" "}
      ·{" "}
      <a href="https://indiabiennale.culture.gov.in/booking-ticket/book">
        {lang === "hi" ? "पास लें" : "Get a pass"}{" "}
        <ArrowUpRight
          aria-hidden="true"
          size={15}
          style={{ display: "inline-block", verticalAlign: "middle" }}
        />
      </a>
    </aside>
  );
}

const delhiRoutes = [
  {
    id: "chandni-walk",
    en: "Chandni Chowk from east to west",
    hi: "चाँदनी चौक में पूर्व से पश्चिम",
    stops: [
      "red-fort",
      "digambar-jain-lal-mandir",
      "sunehri-masjid-chandni-chowk",
      "gurudwara-sis-ganj",
      "fatehpuri-masjid",
      "st-stephens-church",
      "khari-baoli",
    ],
    note: {
      en: "Allow two to three hours from Lal Quila metro for the street walk, with extra time for the fort interior. Start opposite the ramparts and stay on the main market axis to Sis Ganj. At Fatehpuri, make a short return walk along Church Mission Road before heading for the spice shops. If worship is underway, enjoy the architecture from the street and keep moving.",
      hi: "लाल किला मेट्रो से गलियों की सैर के लिए दो से तीन घंटे दें। किले के भीतर का समय अलग रखें। प्राचीर के सामने से शुरू कर मुख्य बाज़ार में सीस गंज तक जाएँ। फ़तेहपुरी से चर्च मिशन रोड की छोटी सैर करके मसालों की दुकानों की ओर लौटें। उपासना चल रही हो तो सड़क से स्थापत्य देखकर आगे बढ़ें।",
    },
  },
  {
    id: "city-gates",
    en: "Three gates along the southern edge",
    hi: "दक्षिणी सीमा के तीन दरवाज़े",
    stops: ["delhi-gate", "turkman-gate", "ajmeri-gate"],
    note: {
      en: "From Raj Ghat take an auto to the stone arch in Daryaganj. Follow Asaf Ali Road west, using autos for the stretches between gates. Allow 90 minutes to two hours with transfers. Finish near New Delhi station for the Yellow Line. If you have only 45 minutes, visit Delhi Gate and leave the other two for another morning.",
      hi: "राजघाट से ऑटो लेकर दरियागंज की पत्थर की मेहराब तक आएँ। आसफ़ अली रोड से पश्चिम बढ़ें और द्वारों के बीच ऑटो लें। सवारी सहित डेढ़ से दो घंटे रखें। अंत में नई दिल्ली स्टेशन के पास येलो लाइन लें। केवल 45 मिनट हों तो दिल्ली गेट देखें और बाकी दो द्वार दूसरी सुबह के लिए रखें।",
    },
  },
  {
    id: "nizamuddin-gardens",
    en: "Nizamuddin · two gardens and the blue dome",
    hi: "निज़ामुद्दीन · दो बाग़ और नीला गुम्बद",
    stops: ["sabz-burj", "isa-khan-tomb", "humayuns-tomb", "nila-gumbad"],
    note: {
      en: "Take a cab from Raj Ghat to the Humayun’s Tomb visitor entrance. Look back at Sabz Burj from the pavement, then enter the complex. Start at Isa Khan’s octagonal garden, continue to the imperial terrace and ask about the eastern path to Nila Gumbad before leaving. Allow two and a half to three hours. With only 90 minutes, keep the two main garden tombs.",
      hi: "राजघाट से हुमायूँ के मकबरे के आगंतुक प्रवेश तक टैक्सी लें। फुटपाथ से पीछे सब्ज़ बुर्ज देखें और परिसर में जाएँ। ईसा ख़ाँ के अष्टकोणीय बाग़ से शुरू कर शाही चबूतरे तक जाएँ। बाहर निकलने से पहले नीला गुम्बद का पूर्वी रास्ता पूछें। ढाई से तीन घंटे दें। 90 मिनट में केवल दोनों मुख्य बाग़ वाले मकबरे रखें।",
    },
  },
  {
    id: "nizamuddin-basti",
    en: "Nizamuddin · twelve pillars, sixty-four columns and a poet",
    hi: "निज़ामुद्दीन · बारह खंभे, चौंसठ स्तंभ और एक कवि",
    stops: [
      "barah-khamba-nizamuddin",
      "chausath-khamba",
      "nizamuddin-dargah",
      "rahim-tomb",
    ],
    note: {
      en: "Start on Lodhi Road and look through the open arches of Barah Khamba. Walk into the basti for the marble screens of Chausath Khamba. Add the dargah if you have time for the shoe counter and crowds. Return to a main road for an auto to Rahim’s Tomb in Nizamuddin East. Give the route three hours and check the last admission at Rahim’s Tomb before lingering in the lanes.",
      hi: "लोदी रोड से शुरू करके बारह खंभा की खुली मेहराबें देखें। बस्ती में पैदल जाकर चौंसठ खंभा की संगमरमर की जालियाँ देखें। जूते जमा करने और भीड़ का समय हो तो दरगाह जाएँ। मुख्य सड़क पर लौटकर निज़ामुद्दीन पूर्व में रहीम के मकबरे तक ऑटो लें। तीन घंटे रखें और गलियों में रुकने से पहले रहीम के मकबरे का अंतिम प्रवेश पूछें।",
    },
  },
];
function RouteLinks({
  lang,
  route,
  current,
}: {
  lang: Language;
  route: (typeof delhiRoutes)[number];
  current?: string;
}) {
  return (
    <ol className="old-city-links">
      {route.stops.map(slug => {
        const name = attractions.find(x => x.slug === slug)!.name[lang];
        return (
          <li key={slug}>
            {slug === current ? (
              <strong aria-current="page">{name}</strong>
            ) : (
              <a className="text-link" href={nearbyPath(lang, slug)}>
                {name}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function DelhiGuide({ lang }: { lang: Language }) {
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);
  const stops = [
    "national-gandhi-museum",
    "feroz-shah-kotla",
    ...delhiRoutes[1].stops,
    "red-fort",
    "digambar-jain-lal-mandir",
    "chandni-chowk",
    "sunehri-masjid-chandni-chowk",
    "st-stephens-church",
    "khari-baoli",
    "national-crafts-museum",
    ...delhiRoutes[2].stops,
    ...delhiRoutes[3].stops.filter(s => s !== "nizamuddin-dargah"),
    "sunder-nursery",
    "lodhi-garden",
    "qutub-minar",
    "mehrauli-archaeological-park",
    "hauz-khas-fort",
    "lotus-temple",
    ...Object.keys(features).filter(
      slug => !delhiRoutes.some(r => r.stops.includes(slug))
    ),
  ];
  const questions = [
    [
      t(
        "Which market should I pick for gifts?",
        "उपहार के लिए कौन सा बाज़ार चुनें?"
      ),
      t(
        "Choose Dilli Haat for crafts from different regions, Khari Baoli for spices or Khan Market for books. For a small suitcase, compare the size of packed items before paying.",
        "अलग क्षेत्रों के शिल्प के लिए दिल्ली हाट, मसालों के लिए खारी बावली और किताबों के लिए ख़ान मार्केट चुनें। छोटा सूटकेस हो तो भुगतान से पहले पैक किए सामान का आकार देखें।"
      ),
    ],
    [
      t(
        "Can I see the gardens without a long walk?",
        "क्या बहुत चले बिना बाग़ देख सकते हैं?"
      ),
      t(
        "At Lodhi Garden, go straight to Bara Gumbad and Shish Gumbad and return to the same gate. At Sunder Nursery, choose the central path and skip the longer nature trails.",
        "लोदी गार्डन में बड़ा गुंबद और शीश गुंबद देखकर उसी द्वार पर लौटें। सुंदर नर्सरी में बीच का रास्ता चुनें और लंबी प्राकृतिक पगडंडियाँ छोड़ दें।"
      ),
    ],
    [
      t(
        "Where can I compare two very different stepwells?",
        "दो अलग तरह की बावलियाँ कहाँ देखें?"
      ),
      t(
        "See Agrasen ki Baoli while visiting Connaught Place. Save Rajon ki Baoli for your Mehrauli day and compare the side galleries with the steep urban staircase.",
        "कनॉट प्लेस के साथ अग्रसेन की बावली देखें। महरौली वाले दिन राजों की बावली में बगल के बरामदों की तुलना शहर की खड़ी सीढ़ियों से करें।"
      ),
    ],
    [
      t(
        "How do we plan around a prayer time?",
        "प्रार्थना के समय यात्रा कैसे रखें?"
      ),
      t(
        "In Old Delhi, use the wait for a meal in the lanes. At Nizamuddin, visit Rahim’s Tomb first if open and return to the shrine when visitors are welcome.",
        "पुरानी दिल्ली में प्रतीक्षा के दौरान गलियों में भोजन करें। निज़ामुद्दीन में रहीम का मकबरा खुला हो तो पहले वहाँ जाएँ और दर्शन के समय दरगाह लौटें।"
      ),
    ],
    [
      t(
        "Which stops suit a child interested in trains or space?",
        "रेल या अंतरिक्ष पसंद करने वाले बच्चों को कहाँ ले जाएँ?"
      ),
      t(
        "Choose the Rail Museum for full-size engines. For the planetarium, confirm the language of the show before planning lunch and keep the museum at Teen Murti as your second stop.",
        "असली इंजन देखने के लिए रेल संग्रहालय चुनें। तारामंडल के लिए भोजन तय करने से पहले प्रदर्शन की भाषा देखें और तीन मूर्ति का संग्रहालय दूसरे पड़ाव पर रखें।"
      ),
    ],
    [
      t("Which address should I give the driver?", "चालक को कौन सा पता बताऊँ?"),
      t(
        "Show the Raj Ghat memorial pin on Ring Road. Tees January Marg takes you to Gandhi Smriti, the house where Gandhi spent his last days.",
        "रिंग रोड पर राजघाट समाधि का नक्शा दिखाएँ। तीस जनवरी मार्ग पर गांधी स्मृति है जहाँ गांधी ने अंतिम दिन बिताए थे।"
      ),
    ],
    [
      t(
        "Can I leave the metro at Red Fort and start with the market?",
        "क्या लाल किला मेट्रो से बाज़ार शुरू कर सकते हैं?"
      ),
      t(
        "Yes. Start at the fort end of Chandni Chowk and keep walking west. For just the spice market, ask for Khari Baoli near Fatehpuri.",
        "हाँ। चाँदनी चौक के लाल किले वाले सिरे से पश्चिम जाएँ। सिर्फ़ मसाला बाज़ार जाना हो तो फ़तेहपुरी के पास खारी बावली का पता दें।"
      ),
    ],
    [
      t("What works on a Monday?", "सोमवार को क्या देखें?"),
      t(
        "Choose Raj Ghat and the paths at Lodhi Garden. Move the National Gandhi Museum and Lotus Temple to Tuesday or later.",
        "राजघाट और लोदी गार्डन की सैर चुनें। राष्ट्रीय गांधी संग्रहालय और कमल मंदिर मंगलवार या उसके बाद रखें।"
      ),
    ],
    [
      t(
        "What if rain starts near Purana Qila?",
        "पुराना किला के पास बारिश हो तो कहाँ जाएँ?"
      ),
      t(
        "Check the National Science Centre’s last admission before crossing over. Pick one gallery if the next demonstration is already full.",
        "राष्ट्रीय विज्ञान केंद्र जाने से पहले अंतिम प्रवेश देखें। अगला प्रदर्शन भर गया हो तो एक दीर्घा चुनें।"
      ),
    ],
    [
      t(
        "Where can we shorten the walk with grandparents?",
        "बुज़ुर्गों के साथ पैदल दूरी कहाँ घटाएँ?"
      ),
      t(
        "Skip the spice warehouses and the stepwell descent. Arrange a pickup at the same memorial gate and visit one museum by car. Ask staff for the shortest accessible route on arrival.",
        "मसाला गोदाम और बावली की सीढ़ियाँ छोड़ें। समाधि के उसी द्वार पर गाड़ी बुलाकर एक संग्रहालय जाएँ। पहुँचकर कर्मचारियों से सबसे छोटा सुगम रास्ता पूछें।"
      ),
    ],
    [
      t(
        "Does the Qutub ticket cover the park?",
        "क्या क़ुतुब के टिकट से उद्यान भी देख सकते हैं?"
      ),
      t(
        "The Delhi Development Authority sells a separate pass for Mehrauli Archaeological Park. Keep proof of age handy for a child’s free entry.",
        "महरौली पुरातात्त्विक उद्यान का पास दिल्ली विकास प्राधिकरण अलग देता है। बच्चों के निःशुल्क प्रवेश के लिए आयु प्रमाण साथ रखें।"
      ),
    ],
    [
      t("Which pair costs nothing to enter?", "कौन से दो स्थान निःशुल्क हैं?"),
      t(
        "Pair Raj Ghat with the National Gandhi Museum on an opening day. Budget separately for the ride back and lunch.",
        "संग्रहालय के खुले दिन राजघाट और राष्ट्रीय गांधी संग्रहालय साथ देखें। भोजन और वापसी का किराया अलग रखें।"
      ),
    ],
  ];
  return (
    <>
      <GuideSection
        id="why"
        title={t("Why start at Raj Ghat?", "राजघाट से शुरुआत क्यों करें?")}
      >
        <p>
          {t(
            "At the memorial, a flame and a date tell a very short story. Across Mahatma Gandhi Road the story expands into handwriting, photographs and the wood of a spinning wheel. You can see both before lunch, then follow the old city wall towards the shops of Shahjahanabad.",
            "समाधि पर एक लौ और एक तारीख़ में कहानी सिमटती है। महात्मा गांधी मार्ग के उस पार वही कहानी लिखावट, तस्वीरों और लकड़ी के चरखे में खुलती है। दोपहर से पहले दोनों देखकर पुराने शहर की दीवार के साथ शाहजहानाबाद की दुकानों की ओर बढ़ सकते हैं।"
          )}
        </p>
        <p>
          {t(
            "With two hours, stay on the memorial side of Delhi. With a full day, decide over lunch between the Red Fort’s courtyards and the spice shops beyond Chandni Chowk. The fort rewards a slow walk. The market works better if everyone wants to stop, taste and browse at different times.",
            "दो घंटे हों तो समाधि के आसपास रहें। पूरा दिन हो तो भोजन के समय लाल किले के आँगनों और चाँदनी चौक के आगे की मसाला दुकानों में से चुनें। किले को आराम से पैदल देखें। सब अपनी पसंद से रुकना, चखना और खरीदना चाहें तो बाज़ार बेहतर है।"
          )}
        </p>
        <p>
          {t(
            "For a second morning, start near the monument you most want to see. Humayun’s Tomb and Sunder Nursery share a neighbourhood, while the Qutub complex and Mehrauli make a separate southern outing. Leave room for the journey between gates.",
            "दूसरी सुबह मनपसंद स्मारक के पास से शुरू करें। हुमायूँ का मकबरा और सुंदर नर्सरी एक ही इलाक़े में हैं। कुतुब परिसर और महरौली के लिए दक्षिण की अलग सैर रखें। द्वारों के बीच आने-जाने का समय जोड़ें।"
          )}
        </p>
        <a
          className="text-link"
          href="https://maps.app.goo.gl/b5CCohyNbxtyL6DH8"
        >
          {t("Raj Ghat on the map", "नक्शे पर राजघाट")}{" "}
          <ArrowUpRight
            aria-hidden="true"
            size={15}
            style={{ display: "inline-block", verticalAlign: "middle" }}
          />
        </a>
      </GuideSection>
      <GuideSection
        id="best"
        title={t(
          "31 things to do in Delhi from Raj Ghat",
          "राजघाट से दिल्ली में करने लायक 31 चीज़ें"
        )}
      >
        <label className="jump-stop">
          {t("Jump to a place", "सीधे जगह चुनें")}
          <select
            defaultValue=""
            onChange={e => {
              if (e.currentTarget.value)
                window.location.hash = e.currentTarget.value;
              e.currentTarget.value = "";
            }}
          >
            <option value="">
              {t("Choose one of 31 highlights", "31 आकर्षणों में से चुनें")}
            </option>
            {stops.map((slug, i) => (
              <option value={"stop-" + slug} key={slug}>
                {i + 1}. {attractions.find(a => a.slug === slug)!.name[lang]}
              </option>
            ))}
          </select>
        </label>
        {stops.map((slug, i) => {
          const x = attractions.find(a => a.slug === slug)!;
          return (
            <article className="choice" id={"stop-" + slug} key={slug}>
              <h3>
                <a href={nearbyPath(lang, slug)}>
                  {i + 1}. {x.name[lang]}{" "}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    style={{ display: "inline-block", verticalAlign: "middle" }}
                  />
                </a>
              </h3>
              <img
                src={x.image}
                width={x.width}
                height={x.height}
                alt={x.name[lang]}
                loading="lazy"
              />
              <p>{x.about[lang]}</p>
              <p>{x.history[lang]}</p>
              <p>
                <strong>{t("What to notice", "क्या देखें")} · </strong>
                {x.lookFor[lang]}
              </p>
              <p>
                {
                  (features[slug as keyof typeof features]?.budget ??
                    additionalStops[slug as keyof typeof additionalStops]
                      .short)[lang]
                }
              </p>
              <p>
                {x.transit?.[lang] || x.route[lang][0]} {x.visitTip[lang]}
              </p>
              <a className="text-link" href={nearbyPath(lang, slug) + "#best"}>
                {t("Explore all three highlights", "तीनों आकर्षण देखें")} →
              </a>
              {" · "}
              <a className="text-link" href={mapsLink(x)}>
                {x.duration} {labels[lang].minutes} · {labels[lang].map}{" "}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </a>
            </article>
          );
        })}
      </GuideSection>
      <GuideSection
        id="experiences"
        title={t("Local experiences", "स्थानीय अनुभव")}
      >
        {[8, 9, 12, 16].map(index => {
          const item = delhiDays.days[index];
          return (
            <article key={item.title.en}>
              <h3>{item.title[lang]}</h3>
              <p>{item.local[lang]}</p>
              <a
                className="text-link"
                href={nearbyPath(lang, item.stops[0]) + "#routes"}
              >
                {t("Plan this outing", "इस सैर की योजना देखें")} →
              </a>
            </article>
          );
        })}
        <h3>{t("Lunch in a single lane", "एक गली में दोपहर का खाना")}</h3>
        <p>
          {t(
            "Turn into Gali Paranthe Wali before shopping for spices. Ask which fillings are ready, order one potato and one seasonal vegetable paratha to share, then taste the pickles separately. Return to the main street to regain your bearings.",
            "मसाले ख़रीदने से पहले पराँठे वाली गली में मुड़ें। तैयार भरावन पूछकर एक आलू और एक मौसमी सब्ज़ी का पराँठा बाँटें। अचार अलग-अलग चखें। दिशा समझने के लिए मुख्य सड़क पर लौटें।"
          )}
        </p>
        <h3>{t("Follow a thread", "धागे का सफ़र")}</h3>
        <p>
          {t(
            "Look at how yarn gathers on the spindle in the Gandhi collection. Later, in the Crafts Museum, look for a woven border and trace a single colour through its repeated pattern. Children can sketch the repeat on paper.",
            "गांधी संग्रहालय में तकली पर लिपटा सूत देखें। फिर शिल्प संग्रहालय में बुना किनारा चुनें और एक रंग को दोहराते पैटर्न में खोजें। बच्चे उस आकृति को कागज़ पर बना सकते हैं।"
          )}
        </p>
      </GuideSection>
      <GuideSection
        id="routes"
        title={t("Suggested itineraries", "सुझाए गए यात्रा क्रम")}
      >
        <div className="district-index">
          <h3>
            {t(
              "Choose from 19 neighbourhood itineraries",
              "19 क्षेत्रीय यात्रा क्रमों में से चुनें"
            )}
          </h3>
          {delhiDays.days.map(day => (
            <p key={day.title.en}>
              <a
                className="text-link"
                href={nearbyPath(lang, day.places[0]) + "#routes"}
              >
                {day.title[lang]} →
              </a>
            </p>
          ))}
        </div>
        {delhiRoutes.map(route => (
          <article id={route.id} key={route.id}>
            <h3>{route[lang]}</h3>
            <p>{route.note[lang]}</p>
            <RouteLinks lang={lang} route={route} />
          </article>
        ))}
        <h3>{t("Half a day · Gandhi’s Delhi", "आधा दिन · गांधी की दिल्ली")}</h3>
        <p>
          {t(
            "Begin at Raj Ghat around 09:00. Allow time to collect shoes and use the marked crossing for the museum’s 10:00 opening from Tuesday to Sunday. Leave by 11:30 for lunch or take a car to Gandhi Smriti if the house is your priority.",
            "लगभग 9 बजे राजघाट से शुरू करें। जूते लेने और चिह्नित पारपथ से सड़क पार करने का समय रखें। मंगलवार से रविवार संग्रहालय 10 बजे खुलता है। 11:30 बजे भोजन के लिए निकलें या गांधी का अंतिम निवास देखना हो तो गाड़ी से गांधी स्मृति जाएँ।"
          )}
        </p>
        <h3>{t("One day · add Old Delhi", "एक दिन · पुरानी दिल्ली जोड़ें")}</h3>
        <p>
          {t(
            "After the museum take an auto to the Red Fort visitor entrance. Give the fort two hours, then head west for a late lunch and finish at Fatehpuri. On a slow start, keep the fort exterior and use the remaining daylight in the lanes.",
            "संग्रहालय से ऑटो लेकर लाल किले के पर्यटक प्रवेश पर जाएँ। किले को दो घंटे दें और पश्चिम की ओर जाकर खाना खाएँ। फ़तेहपुरी में सैर पूरी करें। देर हो जाए तो किला बाहर से देखकर बचा उजाला गलियों में बिताएँ।"
          )}
        </p>
        <h3>
          {t(
            "A second day · choose one southern pair",
            "दूसरा दिन · दक्षिण में दो पड़ाव चुनें"
          )}
        </h3>
        <p>
          {t(
            "Pair Qutub Minar with Mehrauli for a morning on foot, changing gates by auto. For less time on uneven paths, begin at the Lotus Temple and take the Magenta Line from Kalkaji Mandir to IIT Delhi for lunch in Hauz Khas Village and an afternoon overlooking the tank.",
            "सुबह पैदल घूमने के लिए क़ुतुब मीनार और महरौली चुनें। दोनों द्वारों के बीच ऑटो लें। ऊबड़-खाबड़ रास्तों से बचना हो तो कमल मंदिर से शुरू कर कालकाजी मंदिर से मैजेंटा लाइन पर आईआईटी दिल्ली जाएँ। हौज़ ख़ास गाँव में भोजन करके दोपहर जलाशय के पास बिताएँ।"
          )}
        </p>
        <h3>
          {t(
            "A third day · one museum and two markets",
            "तीसरा दिन · एक संग्रहालय और दो बाज़ार"
          )}
        </h3>
        <p>
          {t(
            "Start at the National Rail Museum at 10:00, then take an auto to Sarojini Nagar. After shopping, travel one stop on the Pink Line to Dilli Haat–INA for lunch. On Monday, skip the closed rail museum and Sarojini Nagar and go straight to the craft stalls at 11:00.",
            "सुबह 10 बजे राष्ट्रीय रेल संग्रहालय से शुरू करें। ऑटो से सरोजिनी नगर जाकर ख़रीदारी करें और पिंक लाइन पर एक स्टेशन आगे दिल्ली हाट–आईएनए में भोजन करें। सोमवार को रेल संग्रहालय और सरोजिनी नगर बंद रहते हैं इसलिए सीधे 11 बजे शिल्प बाज़ार जाएँ।"
          )}
        </p>
        <h3>
          {t(
            "Teen Murti with a fixed show time",
            "तय प्रदर्शन के साथ तीन मूर्ति"
          )}
        </h3>
        <p>
          {t(
            "For the 13:30 Hindi sky show, reach the museum at opening and leave the galleries by 13:00. For English, choose the 15:00 screening and allow time to eat first. Continue to Khan Market for books and an early dinner.",
            "13:30 के हिंदी प्रदर्शन के लिए संग्रहालय खुलते ही पहुँचें और 13 बजे तक दीर्घाओं से निकलें। अंग्रेज़ी के लिए 15 बजे का प्रदर्शन चुनें और पहले भोजन का समय रखें। फिर किताबों और जल्दी रात के खाने के लिए ख़ान मार्केट जाएँ।"
          )}
        </p>
      </GuideSection>
      <GuideSection
        id="season"
        title={t("Best time to visit", "घूमने का अच्छा समय")}
      >
        <p>
          {t(
            "October to March suits longer walks. If winter fog obscures the skyline, start with close views of the memorial and move tower photography to later in the day. In hot months put outdoor stops first and reserve midday for galleries.",
            "अक्टूबर से मार्च लंबी सैर के लिए अच्छा है। सर्दियों में धुंध हो तो पहले समाधि को पास से देखें और मीनार की तस्वीरें बाद में लें। गर्मी में खुले पड़ाव सुबह और दीर्घाएँ दोपहर में रखें।"
          )}
        </p>
      </GuideSection>
      <GuideSection
        id="transport"
        title={t("Getting around Delhi", "दिल्ली में आना-जाना")}
      >
        <p>
          {t(
            "From Delhi Gate on the Violet Line, take an auto to the Raj Ghat visitor entrance. For a market-only afternoon, rejoin the Violet Line at Delhi Gate and exit at Lal Quila. For Mehrauli, change at Central Secretariat to the Yellow Line towards Gurugram.",
            "वायलेट लाइन के दिल्ली गेट से ऑटो में राजघाट के प्रवेश तक जाएँ। दोपहर सिर्फ़ बाज़ार जाना हो तो दिल्ली गेट से वायलेट लाइन पर लाल किला उतरें। महरौली के लिए केंद्रीय सचिवालय पर गुरुग्राम की ओर येलो लाइन लें।"
          )}
        </p>
      </GuideSection>
      <GuideSection
        id="tips"
        title={t("Tickets and practical tips", "टिकट और काम की बातें")}
      >
        <Pass lang={lang} />
        <p>
          {t(
            "Wear shoes you can slip off. Keep your collection token separate from metro tickets. Save the gate pin before entering a crowded lane and agree on a meeting point outside.",
            "आसानी से उतरने वाले जूते पहनें। जूताघर की पर्ची मेट्रो टिकट से अलग रखें। भीड़ वाली गली में जाने से पहले द्वार का पता सहेजें और बाहर मिलने की जगह तय करें।"
          )}
        </p>
      </GuideSection>
      <GuideSection
        id="duration"
        title={t("How long do you need?", "कितना समय रखें?")}
      >
        <p>
          {t(
            "With 90 minutes stay at the memorial. Three hours leave room for a museum and the crossing. Six to eight hours allow one additional district with lunch. Leave a separate morning for the southern ruins.",
            "90 मिनट हों तो समाधि तक रहें। तीन घंटे में सड़क पार कर संग्रहालय भी देख सकते हैं। छह से आठ घंटे में भोजन और एक दूसरा इलाका जोड़ें। दक्षिण के खंडहरों के लिए अलग सुबह रखें।"
          )}
        </p>
      </GuideSection>
      <GuideSection
        id="worth"
        title={t("Is the detour worth it?", "यहाँ किसे आना चाहिए?")}
      >
        <p>
          {t(
            "For families reading about independence, the museum gives everyday scale to the memorial. For architecture, spend the extra hour at Kotla or save it for the arches at Mehrauli. Travellers with an afternoon train should stay close to the first two stops.",
            "स्वतंत्रता आंदोलन पढ़ रहे बच्चों के लिए संग्रहालय समाधि को रोज़मर्रा की चीज़ों से जोड़ता है। वास्तुकला के लिए अतिरिक्त घंटा कोटला या महरौली की मेहराबों को दें। दोपहर की ट्रेन हो तो पहले दो पड़ावों तक रहें।"
          )}
        </p>
      </GuideSection>
      <GuideSection id="questions" title={labels[lang].faq}>
        <div className="faq-list">
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </GuideSection>
    </>
  );
}

export default function Nearby({
  lang,
  slug,
  routeMap,
}: {
  lang: Language;
  routeMap?: boolean;
  slug?: string;
}) {
  const [menu, setMenu] = useState(false);
  const t = labels[lang];
  const place = attractions.find(item => item.slug === slug);
  const homePath = lang === "hi" ? "/" : "/en/";
  const other = lang === "hi" ? "en" : "hi";
  const walk = walks[slug as keyof typeof walks];
  const feature = features[slug as keyof typeof features];
  const addition = additionalStops[slug as keyof typeof additionalStops];
  const stops = feature?.stops ?? addition?.stops;
  const practical = planningQuestions.find(group =>
    group.places.includes(slug ?? "")
  );
  const label = (en: string, hi: string) => (lang === "hi" ? hi : en);
  const circuit = delhiRoutes.find(r => r.stops.includes(slug ?? ""));
  const cover = place ?? attractions[0];
  const day = delhiDays.days.find(d => d.places.includes(slug ?? ""))!;
  const note = delhiDays.notes[slug as keyof typeof delhiDays.notes];
  const companions =
    day?.stops
      .filter(id => id !== slug)
      .map(id => attractions.find(x => x.slug === id)!) ?? [];
  const related = place
    ? attractions
        .filter(item => item.group === place.group && item.slug !== slug)
        .sort(
          (a, b) => Number(b.slug === walk.next) - Number(a.slug === walk.next)
        )
        .slice(0, 3)
    : [];
  const source = place?.source;
  const map = place ? mapsLink(place) : "";
  const address = place
    ? `${place.displayAddress[lang]}, ${lang === "hi" ? "दिल्ली" : "Delhi"}`
    : "";
  const hours = place?.hours?.[lang];
  const tickets = place?.tickets?.[lang];
  const duration = place ? `${place.duration} ${t.minutes}` : "";

  return (
    <div className="site-shell">
      <header className={place ? "topbar place-header" : "topbar"}>
        {place ? (
          <a
            className="place-identity"
            href={nearbyPath(lang, place.slug)}
            aria-current="page"
          >
            <img
              src="/assets/raj-ghat-mark.svg"
              alt=""
              width="34"
              height="34"
            />
            <span>{place.name[lang]}</span>
          </a>
        ) : (
          <a href={homePath} aria-label={t.home}>
            <Logo />
          </a>
        )}
        <nav
          id="nearby-nav"
          className={menu ? "nav-links open" : "nav-links"}
          aria-label={t.field}
        >
          <a href={homePath}>{t.home}</a>
          <a href={nearbyPath(lang)}>{t.nearby}</a>
          <a className="language" href={routeMap ? mapPaths[other] : nearbyPath(other, slug)} lang={other}>
            {lang === "hi" ? "English" : "हिन्दी"}{" "}
            <span>
              <ArrowUpRight
                aria-hidden="true"
                size={15}
                style={{ display: "inline-block", verticalAlign: "middle" }}
              />
            </span>
          </a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={lang === "hi" ? "मेनू" : "Menu"}
          aria-expanded={menu}
          aria-controls="nearby-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      <main className="guide-page">
        {routeMap ? <RouteMap lang={lang} /> : <>
        <section className="hero">
          <div className="section-intro">
            <nav className="breadcrumb" aria-label={t.field}>
              <a href={homePath}>{t.home}</a>
              {place && <a href={nearbyPath(lang)}>{t.nearby}</a>}
            </nav>
            <h1>{place ? place.name[lang] : t.directory}</h1>
            <p className="hero-intro">
              {place
                ? `${place.kind[lang]} · ${place.displayAddress[lang]}`
                : t.directoryIntro}
            </p>
            {place && (
              <div className="hero-actions">
                <a
                  className="button-primary"
                  href={map}
                  aria-label={`${place.name[lang]} · ${t.map}`}
                >
                  {t.map}
                  <ArrowUpRight size={16} />
                </a>
                {place.rating ? (
                  <a className="text-link" href={place.rating.source}>
                    {label("Google Maps", "गूगल मैप्स")} · {place.rating.value}{" "}
                    ({place.rating.count.toLocaleString(lang)}) ·{" "}
                    {label("Wanderlog", "वांडरलॉग")} · {place.rating.date}
                  </a>
                ) : (
                  <a className="text-link" href={map}>
                    {t.reviewLink}{" "}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      style={{
                        display: "inline-block",
                        verticalAlign: "middle",
                      }}
                    />
                  </a>
                )}
                <a className="text-link" href="#opening-hours">
                  {duration} · {t.hours} ↓
                </a>
              </div>
            )}
            {!place && (
              <nav className="hero-actions">
                <a className="button-primary" href="#best">
                  {lang === "hi" ? "31 पड़ाव" : "31 highlights"}
                </a>
                <a className="text-link" href={mapPaths[lang]}>{label("Five-route map", "पाँच मार्गों का नक्शा")}</a>
                <a className="text-link" href="#nizamuddin-gardens">
                  {label("Nizamuddin walks", "निज़ामुद्दीन की सैर")}
                </a>
                <a className="text-link" href="#chandni-walk">
                  {lang === "hi" ? "पुरानी दिल्ली की सैर" : "Old Delhi walks"}
                </a>
                <a className="text-link" href="#routes">
                  {lang === "hi" ? "यात्रा क्रम" : "Itineraries"} ↓
                </a>
              </nav>
            )}
          </div>
          <figure className="hero-visual">
            <img
              src={cover.image}
              alt={cover.name[lang]}
              fetchPriority="high"
            />
            <figcaption className="image-caption">
              <a href={cover.photoSource}>{t.photoSource}</a>
            </figcaption>
          </figure>
        </section>
        <nav
          className="guide-index"
          aria-label={label("In this guide", "इस लेख में")}
        >
          {(place
            ? [
                ["best", label("What to see", "क्या देखें")],
                ["experiences", label("Local experiences", "स्थानीय अनुभव")],
                ["routes", label("Itineraries", "यात्रा क्रम")],
                ["opening-hours", label("Best time", "सही समय")],
                ["time-budget", label("How long", "कितना समय")],
                ["worth", label("Is it worth it?", "किसके लिए")],
                ["nearby-stops", label("More places", "अन्य स्थल")],
                ["details", t.details],
                ["entry", t.tickets],
                ["travel", t.travel],
                ["questions", t.faq],
              ]
            : [
                ["best", label("31 highlights", "31 आकर्षण")],
                ["experiences", label("Local experiences", "स्थानीय अनुभव")],
                ["routes", label("Itineraries", "यात्रा क्रम")],
                ["season", label("Seasons", "मौसम")],
                ["transport", t.travel],
                ["questions", t.faq],
                ["all-places", label("All 54 places", "सभी 54 स्थल")],
              ]
          ).map(([id, title]) => (
            <a key={id} href={"#" + id}>
              {title}
            </a>
          ))}
        </nav>
        {place ? (
          <>
            <GuideSection
              id="explore"
              title={label(
                "Why visit " + place.name.en + "?",
                place.name.hi + " क्यों जाएँ?"
              )}
            >
              <p>{place.about[lang]}</p>
              <p id="discover">{place.history[lang]}</p>
              <p className="guide-priority">
                <strong>{label("First visit", "पहली यात्रा")} · </strong>
                {place.lookFor[lang]}
              </p>
            </GuideSection>
            <section
              className="section nearby-section guide-about"
              aria-labelledby="place-about"
            >
              <div className="section-intro">
                <h2 id="place-about">{t.aboutTitle(place.name[lang])}</h2>
              </div>
              <div>
                <h3>{t.manager}</h3>
                <p>
                  {place.stewardship[lang]}{" "}
                  <a className="text-link" href={place.stewardshipSource}>
                    {t.managementSource}{" "}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      style={{
                        display: "inline-block",
                        verticalAlign: "middle",
                      }}
                    />
                  </a>
                </p>
              </div>
            </section>
            {stops && (
              <GuideSection
                id="best"
                title={label(
                  "What to see at " + place.name.en,
                  place.name.hi + " में क्या देखें?"
                )}
              >
                {stops.map((v, i) => (
                  <article className="choice" key={v.title.en}>
                    <h3>
                      {i + 1}. {v.title[lang]}
                    </h3>
                    <p>{v.body[lang]}</p>
                    {i === note.at && <p>{note.text[lang]}</p>}
                    {i === 1 &&
                      feature &&
                      "photo" in feature &&
                      feature.photo && (
                        <figure style={{ margin: 0 }}>
                          <img
                            loading="lazy"
                            src={feature.photo}
                            alt={v.title[lang]}
                          />
                          <figcaption>
                            <a href={feature.credit}>
                              {t.photoSource}{" "}
                              <ArrowUpRight
                                aria-hidden="true"
                                size={15}
                                style={{
                                  display: "inline-block",
                                  verticalAlign: "middle",
                                }}
                              />
                            </a>
                          </figcaption>
                        </figure>
                      )}
                  </article>
                ))}
              </GuideSection>
            )}
            <GuideSection
              id="experiences"
              title={label("Local experiences", "स्थानीय अनुभव")}
            >
              <h3 id="highlights">{day.title[lang]}</h3>
              <p>{day.local[lang]}</p>
              <h3>{t.photo}</h3>
              <p id="photo-spots">
                {place.photoTip[lang]} {place.photoExtra[lang]}
              </p>
            </GuideSection>
            <GuideSection
              id="routes"
              title={label("Suggested itineraries", "सुझाए गए यात्रा क्रम")}
            >
              <h3>{label("A shorter outing", "कम समय की सैर")}</h3>
              <p>{day.short[lang]}</p>
              <h3>{label("With a full day", "पूरा दिन हो तो")}</h3>
              <p>{day.long[lang]}</p>
            </GuideSection>
            <GuideSection
              id="walking-route"
              title={label(
                "Finding your way around " + place.name.en,
                place.name.hi + " में कैसे घूमें?"
              )}
            >
              {place.route[lang].map((step, i) => (
                <article key={step}>
                  <h3>
                    {label("Step", "चरण")} {i + 1}
                  </h3>
                  <p>{step}</p>
                </article>
              ))}
            </GuideSection>
            <GuideSection
              id="pair"
              title={
                lang === "hi"
                  ? "आगे कहाँ जाएँ?"
                  : "What to pair with this visit"
              }
            >
              <p>{walk[lang]}</p>
              <a className="text-link" href={nearbyPath(lang, walk.next)}>
                {attractions.find(a => a.slug === walk.next)!.name[lang]}{" "}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </a>
              {circuit && (
                <>
                  <h3>{circuit[lang]}</h3>
                  <RouteLinks lang={lang} route={circuit} current={slug} />
                  <a
                    href={nearbyPath(lang) + "#" + circuit.id}
                    className="text-link"
                  >
                    {label("See the full itinerary", "पूरा यात्रा क्रम देखें")}
                  </a>
                </>
              )}
            </GuideSection>
            <GuideSection
              id="nearby-stops"
              title={label("More places to explore", "और कहाँ घूमें")}
            >
              {companions.map((spot, i) => (
                <article key={spot.slug} className="choice day-stop">
                  <h3>
                    <a href={nearbyPath(lang, spot.slug)}>
                      {i + 1}. {spot.name[lang]} ↗
                    </a>
                  </h3>
                  <figure>
                    <a href={nearbyPath(lang, spot.slug)}>
                      <img
                        src={spot.image}
                        width={spot.width}
                        height={spot.height}
                        loading="lazy"
                        alt={spot.name[lang]}
                      />
                    </a>
                    <figcaption>
                      <a href={spot.photoSource}>{t.photoSource} ↗</a>
                    </figcaption>
                  </figure>
                  <p>{spot.about[lang]}</p>
                  <p>{spot.lookFor[lang]}</p>
                  <p>
                    <strong>
                      {spot.duration} {t.minutes} ·{" "}
                    </strong>
                    {spot.visitTip[lang]}
                  </p>
                  <a
                    className="text-link"
                    href={nearbyPath(lang, spot.slug) + "#travel"}
                  >
                    {t.travel} →
                  </a>
                </article>
              ))}
            </GuideSection>
            <section className="section nearby-section" id="details">
              <div className="section-intro">
                <h2 id="visitor-information">{t.details}</h2>
              </div>
              <table
                className="guide-facts-table"
                aria-labelledby="visitor-information"
              >
                <tbody>
                  <tr>
                    <th scope="row">{t.type}</th>
                    <td>{place.kind[lang]}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.address}</th>
                    <td>
                      <a className="text-link" href={map}>
                        {address}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">{t.duration}</th>
                    <td>{duration}</td>
                  </tr>
                  {place.manager && (
                    <>
                      <tr>
                        <th scope="row">{t.manager}</th>
                        <td>{place.manager[lang]}</td>
                      </tr>
                    </>
                  )}
                  <tr>
                    <th scope="row">{t.hours}</th>
                    <td>
                      <a href="#opening-hours">{t.officialHours}</a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">{t.tickets}</th>
                    <td>
                      <a href="#entry">
                        {passSites.has(place.slug)
                          ? label(
                              "See pass dates and regular entry",
                              "पास की तिथियाँ और सामान्य प्रवेश देखें"
                            )
                          : t.officialTickets}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            <GuideSection
              id="opening-hours"
              title={label(
                "Best time to visit and opening hours",
                "आने का सही समय और खुलने के घंटे"
              )}
            >
              <p>{day.season[lang]}</p>
              {feature && <p>{feature.when[lang]}</p>}
              {hours && <p>{hours}</p>}
              <a
                className="text-link"
                href={place.hoursSource ?? source ?? place.reference}
              >
                {circuit && feature ? t.sources : t.officialHours}{" "}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </a>
            </GuideSection>
            <GuideSection id="travel" title={t.travel}>
              <p>{place.transit?.[lang] ?? t.travelIntro}</p>
              <a
                className="text-link"
                href="https://www.delhitourism.gov.in/itinerary/metro_itinerary.html"
              >
                {t.transitGuide}{" "}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </a>
            </GuideSection>
            <GuideSection id="entry" title={t.tickets}>
              {passSites.has(place.slug) && <Pass lang={lang} />}
              {tickets && (
                <p>
                  {passSites.has(place.slug) &&
                    (lang === "hi"
                      ? "सामान्य व्यवस्था · "
                      : "Regular arrangements · ")}
                  {tickets}
                </p>
              )}
              {feature && "fares" in feature && feature.fares && (
                <p>{feature.fares[lang]}</p>
              )}
              <a
                className="text-link"
                href={place.entrySource ?? source ?? place.reference}
              >
                {circuit && feature ? t.sources : t.officialTickets}{" "}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </a>
            </GuideSection>

            <GuideSection id="visit-tips" title={t.visitTips}>
              <p>{place.visitTip[lang]}</p>
              <p id="etiquette">{groups[place.group].advice[lang]}</p>
            </GuideSection>
            <GuideSection
              id="time-budget"
              title={label("How much time do you need?", "कितना समय रखें?")}
            >
              <p>
                <strong>{duration} · </strong>
                {(feature?.budget ?? addition.short)[lang]}
              </p>
              <table className="guide-facts-table">
                <caption>
                  {label(
                    "Time at each stop, excluding transfers and queues",
                    "हर पड़ाव का समय, सफ़र और कतार के अतिरिक्त"
                  )}
                </caption>
                <tbody>
                  {[place, ...companions].map(x => (
                    <tr key={x.slug}>
                      <td>
                        {x === place ? (
                          x.name[lang]
                        ) : (
                          <a
                            className="text-link"
                            href={nearbyPath(lang, x.slug)}
                          >
                            {x.name[lang]}
                          </a>
                        )}
                      </td>
                      <td>
                        {x.duration} {t.minutes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GuideSection>
            <GuideSection
              id="worth"
              title={label(
                "Is " + place.name.en + " worth visiting?",
                place.name.hi + " की सैर किसके लिए अच्छी है?"
              )}
            >
              <p>{(note.worth ?? feature.worth)[lang]}</p>
            </GuideSection>
            <GuideSection id="stay" title={t.stay}>
              <p>{groups[place.group].stay[lang]}</p>
            </GuideSection>
            <section className="section nearby-section">
              <div className="section-intro">
                <h2>{t.reviews}</h2>
              </div>
              <div>
                {place.rating && (
                  <p>
                    <a href={place.rating.source}>
                      {label("Google Maps", "गूगल मैप्स")} ·{" "}
                      {place.rating.value} (
                      {place.rating.count.toLocaleString(lang)}) ·{" "}
                      {label("Wanderlog", "वांडरलॉग")} · {place.rating.date}
                    </a>
                  </p>
                )}
                <p>{t.reviewTip}</p>
                <a className="text-link" href={map}>
                  {t.reviewLink}{" "}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    style={{ display: "inline-block", verticalAlign: "middle" }}
                  />
                </a>
              </div>
            </section>
            <section className="section faq-section" id="questions">
              <div className="section-intro">
                <h2>{t.faq}</h2>
              </div>
              <div className="faq-list">
                <details>
                  <summary>{place.visitorQuestion.question[lang]}</summary>
                  <p>{place.visitorQuestion.answer[lang]}</p>
                </details>
                {practical?.questions.map(q => (
                  <details key={q.question.en}>
                    <summary>{q.question[lang]}</summary>
                    <p>{q.answer[lang]}</p>
                  </details>
                ))}
                {addition && (
                  <details>
                    <summary>
                      {label(
                        "What should I prioritise on a short visit?",
                        "कम समय में क्या ज़रूर देखें?"
                      )}
                    </summary>
                    <p>{addition.short[lang]}</p>
                  </details>
                )}
                {feature && (
                  <details>
                    <summary>{feature.extra.question[lang]}</summary>
                    <p>{feature.extra.answer[lang]}</p>
                  </details>
                )}
                <details>
                  <summary>{t.mapQuestion}</summary>
                  <p>
                    <a href={map}>
                      {place.name[lang]} · {address}{" "}
                      <ArrowUpRight
                        aria-hidden="true"
                        size={15}
                        style={{
                          display: "inline-block",
                          verticalAlign: "middle",
                        }}
                      />
                    </a>
                  </p>
                </details>
                <details>
                  <summary>{t.accessQuestion}</summary>
                  <p>
                    {place.visitTip[lang]}{" "}
                    <a href="#opening-hours">
                      {t.hours}{" "}
                      <ArrowUpRight
                        aria-hidden="true"
                        size={15}
                        style={{
                          display: "inline-block",
                          verticalAlign: "middle",
                        }}
                      />
                    </a>
                  </p>
                </details>
                <details>
                  <summary>{t.routeQuestion}</summary>
                  <p>{place.route[lang][0]}</p>
                </details>
                <details>
                  <summary>{t.photoQuestion}</summary>
                  <p>
                    {place.photoTip[lang]} {place.photoExtra[lang]}
                  </p>
                </details>
                <details>
                  <summary>{t.timingQuestion}</summary>
                  <p>
                    {duration}. {label("Adding ", "साथ में ")}
                    {attractions.find(x => x.slug === walk.next)!.name[lang]}
                    {label("? Allow another ", " भी देखें तो ")}
                    {attractions.find(x => x.slug === walk.next)!.duration}{" "}
                    {t.minutes}
                    {label(
                      " there, plus travel between stops.",
                      " और दोनों के बीच सफ़र का समय अलग रखें।"
                    )}
                  </p>
                </details>
                <details>
                  <summary>{t.entryQuestion}</summary>
                  <p>
                    {passSites.has(place.slug)
                      ? lang === "hi"
                        ? "बिएनाले पास की तिथियाँ देखें।"
                        : "Check the Biennale pass dates."
                      : tickets}{" "}
                    <a href="#entry">
                      {circuit && feature ? t.sources : t.officialTickets}{" "}
                      <ArrowUpRight
                        aria-hidden="true"
                        size={15}
                        style={{
                          display: "inline-block",
                          verticalAlign: "middle",
                        }}
                      />
                    </a>
                  </p>
                </details>
                <details>
                  <summary>{t.nextQuestion}</summary>
                  <p>
                    {related.map(item => (
                      <a
                        key={item.slug}
                        className="text-link"
                        href={nearbyPath(lang, item.slug)}
                      >
                        {item.name[lang]}{" "}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          style={{
                            display: "inline-block",
                            verticalAlign: "middle",
                          }}
                        />
                      </a>
                    ))}
                  </p>
                </details>
              </div>
            </section>
            <section className="section nearby-section">
              <div className="section-intro">
                <h2>{t.location}</h2>
                <p>{address}</p>
                <a className="text-link" href={map}>
                  {t.map}{" "}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    style={{ display: "inline-block", verticalAlign: "middle" }}
                  />
                </a>
              </div>
              <div className="nearby-list">
                <h3>{t.related}</h3>
                {related.map(item => (
                  <article key={item.slug}>
                    <a className="text-link" href={nearbyPath(lang, item.slug)}>
                      {item.name[lang]} <ArrowUpRight size={16} />
                    </a>
                  </article>
                ))}
                <article>
                  <a className="text-link" href={source ?? place.reference}>
                    {t.sources}{" "}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      style={{
                        display: "inline-block",
                        verticalAlign: "middle",
                      }}
                    />
                  </a>
                </article>
              </div>
            </section>
          </>
        ) : (
          <>
            <DelhiGuide lang={lang} />
            <nav className="guide-index" id="all-places" aria-label={t.nearby}>
              {Object.entries(groups).map(([key, g]) => (
                <a href={"#area-" + key} key={key}>
                  {g.name[lang]}
                </a>
              ))}
            </nav>
            {Object.entries(groups).map(([key, group]) => (
              <section
                className="section nearby-section"
                id={"area-" + key}
                key={key}
              >
                <div className="section-intro">
                  <h2>{group.name[lang]}</h2>
                </div>
                <div className="nearby-list">
                  {attractions
                    .filter(item => item.group === key)
                    .map(item => (
                      <article key={item.slug}>
                        <div>
                          <h3>
                            <a href={nearbyPath(lang, item.slug)}>
                              {item.name[lang]}{" "}
                              <ArrowUpRight
                                aria-hidden="true"
                                size={15}
                                style={{
                                  display: "inline-block",
                                  verticalAlign: "middle",
                                }}
                              />
                            </a>
                          </h3>
                          <p>{item.about[lang]}</p>
                        </div>
                      </article>
                    ))}
                </div>
              </section>
            ))}
          </>
        )}
        </>}
      </main>
      <footer>
        <div className="footer-brand">
          <Logo small />
          <p>{copy[lang].footer}</p>
        </div>
        <div className="footer-links">
          <a href="/privacy/">{lang === "hi" ? "गोपनीयता" : "Privacy"}</a>
          <a href="/terms/">{lang === "hi" ? "शर्तें" : "Terms"}</a>
          <a href="/cookies/">{lang === "hi" ? "कुकीज़" : "Cookies"}</a>
          <span>© 2026 Raj Ghat Field Guide</span>
        </div>
      </footer>
    </div>
  );
}
