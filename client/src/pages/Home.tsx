// Design: 德里晨光 / Indian Modernism editorial field guide. Use warm paper, Raj Ghat ochre, deep indigo, archive labels, and asymmetric reading rhythm.
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, BedDouble, Car, ChevronDown, Clock3, Footprints, Fuel, MapPin, Menu, Navigation, Phone, Quote, ShoppingBag, TrainFront, Utensils, Volume2, X } from "lucide-react";

const photos = {
  garden: "/assets/raj-ghat-garden.jpg",
  path: "/assets/raj-ghat-path.jpg",
  flame: "/assets/raj-ghat-flame.webp",
  mark: "/assets/raj-ghat-mark.png",
  texture: "/assets/raj-ghat-paper-texture.png",
  pattern: "/assets/raj-ghat-ochre-pattern.png",
};

// ── Single-attraction SEO entity binding (rajghatdelhi.com) ──────────────────
const site = {
  domain: "rajghatdelhi.com",
  url: "https://rajghatdelhi.com/",
  name: "Raj Ghat Memorial New Delhi",
  shortName: "Raj Ghat",
  city: "New Delhi",
  region: "Delhi",
  country: "India",
  postalCode: "110002",
  lat: 28.640621375660388,
  lng: 77.24692527723485,
  mapsUrl: "https://maps.app.goo.gl/b5CCohyNbxtyL6DH8",
  mapsEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6376099174026!2d77.24692527723485!3d28.640621375660388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfcdafe80dca3%3A0x1a5978757d31b6ef!2sRaj%20Ghat%20Memorial%20New%20Delhi!5e0!3m2!1szh-CN!2s!4v1787818587841!5m2!1szh-CN!2s",
  phone: "+911123273546",
  phoneDisplay: "+91 11 2327 3546",
  govtUrl: "https://www.incredibleindia.org/",
  rating: "4.5",
  reviews: "34,106",
};

const breadcrumb = {
  hi: ["राजघाट स्मारक नई दिल्ली", "नई दिल्ली", "दिल्ली", "भारत"],
  en: ["Raj Ghat Memorial New Delhi", "New Delhi", "Delhi", "India"],
};

// Official sources (E-E-A-T) — proper nouns stay in English in both languages.
const sources = [
  ["Incredible India — Ministry of Tourism, Government of India", "https://www.incredibleindia.org/"],
  ["Delhi Tourism — Government of NCT of Delhi", "https://delhitourism.gov.in/"],
  ["National Gandhi Museum", "https://www.gandhimuseum.org/"],
  ["Gandhi Smriti and Darshan Samiti", "https://gandhismriti.gov.in/"],
  ["Archaeological Survey of India", "https://asi.nic.in/"],
  ["Google Maps listing", "https://maps.app.goo.gl/b5CCohyNbxtyL6DH8"],
];

type Lang = "hi" | "en";
const copy = {
  hi: {
    entityName: "राजघाट स्मारक नई दिल्ली",
    label: "राजघाट / फील्ड गाइड",
    nav: ["स्मारक", "इतिहास", "कथाएं", "विरासत", "यात्रा", "आस-पास"],
    title: "एक लौ,\nएक सार्वजनिक स्मृति।",
    intro: "राजघाट स्मारक नई दिल्ली में आपका स्वागत है, जिसे केंद्रीय राजघाट के रूप में व्यापक रूप से पहचाना जाता है। नई दिल्ली, दिल्ली, भारत के हृदय में स्थित यह शांत स्मारक महात्मा गांधी के अंतिम संस्कार स्थल पर बना है और क्षेत्र की यात्रा करने वाले आगंतुकों के लिए एक प्रमुख पड़ाव है। यह गाइड आपको यहां के इतिहास, शिष्टाचार और पहुंचने के व्यावहारिक तरीकों से परिचित कराता है।",
    explore: "गाइड पढ़ें",
    map: "मानचित्र खोलें",
    facts: [["स्थान", "नई दिल्ली, दिल्ली"], ["प्रवेश", "निःशुल्क होने की पुष्टि करें"], ["रुकने का समय", "लगभग 45–90 मिनट"], ["रेटिंग", "4.5 · 34,106 समीक्षाएं"], ["फ़ोन", "+91 11 2327 3546"], ["भाव", "शांत, खुला, स्मरणशील"]],
    aboutKicker: "01 / स्मारक",
    aboutTitle: "पत्थर से अधिक,\nएक ठहराव।",
    aboutText: "राजघाट एक काले संगमरमर के चबूतरे को केंद्र में रखता है। उस पर अंकित ‘हे राम’ प्रार्थना और स्मरण का संकेत है। चारों ओर का हरित परिसर आगंतुक को शोर से दूर, धीमे चलने और मौन में उपस्थित रहने का अवसर देता है।",
    historyKicker: "02 / इतिहास",
    historyTitle: "एक स्थान, कई परतें",
    historyText: "यह स्थल 31 जनवरी 1948 को महात्मा गांधी के अंतिम संस्कार से जुड़ा है। आज यह स्मारक राष्ट्रपिता की विरासत और अहिंसा की सार्वजनिक भाषा को याद करने का स्थान है। आसपास के स्मारक आधुनिक भारत के अन्य नेताओं और राष्ट्रीय स्मृति के अध्यायों को भी जोड़ते हैं।",
    historyTimeline: [["1947", "भारत स्वतंत्र हुआ"], ["30 जन. 1948", "नई दिल्ली में गांधी की हत्या"], ["31 जन. 1948", "यमुना तट पर अंतिम संस्कार — आज का राजघाट"], ["1949–50 का दशक", "काले संगमरमर का स्मारक और उद्यान आकार लेते हैं"], ["आज", "राजकीय यात्राओं और नागरिकों के लिए राष्ट्रीय स्मरण स्थल"]],
    visitKicker: "03 / आगमन नोट्स",
    visitTitle: "जाने से पहले जानें",
    visit: [["समय", "दैनिक समय मौसम और परिसर संचालन के अनुसार बदल सकता है। यात्रा से पहले आधिकारिक स्रोत से जांचें।", Clock3], ["वस्त्र", "कंधे और घुटने ढके हुए सादे, सम्मानजनक कपड़े चुनें। प्रवेश से पहले जूते उतारने की व्यवस्था हो सकती है।", Footprints], ["शांति", "यह स्मरण का स्थान है—धीमी आवाज़ रखें, फूल/दीपक या परिसर के तत्वों को न छुएं।", Volume2]],
    travelKicker: "04 / कैसे पहुंचें",
    travelTitle: "पुरानी दिल्ली के\nदक्षिणी किनारे तक",
    transit: [["मेट्रो", "निकटतम सुविधाजनक स्टेशन और अंतिम पैदल दूरी यात्रा के दिन जांचें। Delhi Gate क्षेत्र से ऑटो/टैक्सी कनेक्शन उपयोगी हो सकता है।", TrainFront], ["बस", "DTC बसें Ring Road और आसपास के प्रमुख मार्गों से आती-जाती हैं। रूट और सेवा समय लाइव ट्रांजिट ऐप में देखें।", Navigation], ["टैक्सी / ऑटो", "ड्राइवर को ‘Raj Ghat, near National Gandhi Museum’ बताएं। गेट पर उतरने के बाद पैदल संकेतों का पालन करें।", Car]],
    practicalKicker: "05 / उपयोगी जानकारी",
    practicalTitle: "एक नज़र में",
    practical: [["शौचालय (WC)", "प्रवेश द्वार और पार्किंग के पास सार्वजनिक शौचालय मिलते हैं; स्थल के संकेतों का पालन करें। सप्ताहांत और सार्वजनिक अवकाश पर कतारें हो सकती हैं।", MapPin], ["पार्किंग", "परिसर के पास सीमित निर्धारित पार्किंग उपलब्ध है; शुल्क बदल सकता है। केवल चिह्नित क्षेत्रों में पार्क करें और सुरक्षा के निर्देश मानें।", Car], ["भोजन व पेय", "आसपास सादे शाकाहारी भोजनालय, चाय की दुकानें और छोटे नाश्ता विक्रेता मिलते हैं। गैर-लाभकारी गाइड होने के नाते हम किसी व्यवसाय की सिफारिश नहीं करते।", Utensils], ["आवास", "मध्य दिल्ली के विभिन्न क्षेत्रों में बजट होटल, गेस्टहाउस और हॉस्टल उपलब्ध हैं। त्योहारों और लंबे सप्ताहांत में पहले बुक करें।", BedDouble], ["दुकानें व ज़रूरी सामान", "पानी, आवश्यक वस्तुएं और छोटे स्मृति चिह्नों के लिए पास में छोटे सुविधा स्टोर, दवा की दुकानें और स्मारिका स्टॉल मिल सकते हैं।", ShoppingBag], ["पेट्रोल व ईवी चार्जिंग", "दिल्ली के आसपास के क्षेत्रों में पेट्रोल पंप और इलेक्ट्रिक वाहन चार्जिंग पॉइंट संचालित होते हैं। यात्रा से पहले लाइव उपलब्धता जांचें।", Fuel]],
    nearbyKicker: "06 / आसपास",
    nearbyTitle: "एक दिन को लंबा करें",
    nearbyIntro: "राजघाट स्मारक नई दिल्ली आने पर आगंतुक आसानी से आसपास के ऐतिहासिक स्थलों और दर्शनीय स्थलों को देख सकते हैं, जिनमें लाल किला और गांधी स्मृति शामिल हैं।",
    nearby: [["Red Fort", "पुरानी दिल्ली का मुगलकालीन किला और UNESCO विश्व धरोहर स्थल।", "asi.nic.in"], ["Gandhi Smriti", "वह स्मारक संग्रहालय जहां महात्मा गांधी ने अपने अंतिम दिन बिताए।", "gandhismriti.gov.in"], ["National Gandhi Museum", "गांधी के जीवन, लेखन और आंदोलन पर केंद्रित संग्रहालय।", "gandhimuseum.org"], ["Veer Bhumi", "पूर्व प्रधानमंत्री राजीव गांधी का स्मारक परिसर, यमुना के किनारे।", "देखने से पहले समय जांचें"]],
    storyKicker: "07 / कथाएं",
    storyTitle: "एक लौ,\nकथाओं में",
    stories: [["अंतिम शब्द: ‘हे राम’", "व्यापक रूप से दर्ज विवरणों के अनुसार, गांधी का अंतिम उच्चारण ‘हे राम’ था। ये शब्द आज चबूतरे के केंद्र में खुदे हैं, एक व्यक्तिगत क्षण को सार्वजनिक स्मरण की रस्म बनाते हुए।", "ऐतिहासिक अभिलेख"], ["लंबी शोक-यात्रा", "31 जनवरी 1948 को एक धीमी शोक-यात्रा गांधी के पार्थिव शरीर को बिरला हाउस से यमुना तक ले गई — कई किलोमीटर का मार्ग, जिसे प्रत्यक्षदर्शियों ने लाखों की भीड़ से घिरा बताया।", "1948 अभिलेख"], ["राख के टीले से संगमरमर तक", "स्थल को पहले एक साधारण टीले और फूलों से चिह्नित किया गया था। बाद के वर्षों में इसे आज के काले पत्थर के चबूतरे और उद्यान के रूप में औपचारिक रूप दिया गया।", "स्थल का विकास"], ["माल्यार्पण की परंपरा", "1948 से अब तक आने वाले राष्ट्राध्यक्ष, गणमान्य व्यक्ति और आम नागरिक चबूतरे पर माल्यार्पण करते आए हैं — एक सतत रस्म जो राजघाट को परिभाषित करती है।", "जीवंत परंपरा"]],
    legacyKicker: "08 / विरासत",
    legacyTitle: "अहिंसा से\nआगे",
    legacyText: "राजघाट केवल एक समाधि स्थल नहीं; यह एक नागरिक पाठशाला है। गांधी के विचार — अहिंसा, सत्याग्रह, स्वावलंबन और मतभेदों के बीच संवाद — आज भी भारत के सार्वजनिक जीवन को आकार देते हैं और दुनिया भर के आंदोलनों को प्रेरित करते हैं। उद्यान की शांति उसी शिक्षा का हिस्सा है: यहां स्मरण एक क्रिया के रूप में किया जाता है, केवल भावना के रूप में नहीं।",
    quotes: ["वह बदलाव बनिए, जो आप दुनिया में देखना चाहते हैं।", "आंख के बदले आंख पूरी दुनिया को अंधा कर देती है।", "धीमे अंदाज में आप दुनिया को झकझोर सकते हैं।"],
    quoteNote: "महात्मा गांधी के उद्धृत सार्वजनिक-डोमेन कथन, शैक्षिक उद्देश्यों के लिए।",
    faqKicker: "09 / सामान्य प्रश्न",
    faqTitle: "जिज्ञासा से पहले\nजिम्मेदारी",
    faqs: [["राजघाट स्मारक नई दिल्ली कहां स्थित है?", "राजघाट स्मारक नई दिल्ली, दिल्ली, भारत में स्थित है। पता है: रिंग रोड, लाल किला शाहजहानाबाद के पीछे, गांधी स्मृति, राजघाट, नई दिल्ली, दिल्ली 110002।"], ["क्या प्रवेश शुल्क है?", "कई सार्वजनिक स्रोत राजघाट में प्रवेश को निःशुल्क बताते हैं, लेकिन सेवाएं या विशेष अवसर बदल सकते हैं। प्रस्थान से पहले नवीनतम आधिकारिक सूचना जांचें।"], ["राजघाट के खुलने का समय क्या है?", "राजघाट आम तौर पर हर दिन जनता के लिए खुला रहता है। सटीक समय ऋतु, मौसम और परिसर संचालन के अनुसार बदल सकता है, इसलिए यात्रा से पहले किसी आधिकारिक स्रोत से वर्तमान समय की पुष्टि करें।"], ["राजघाट कैसे पहुंचें?", "राजघाट दिल्ली के केंद्र में रिंग रोड पर स्थित है। आगंतुक आमतौर पर मेट्रो, रिंग रोड पर चलने वाली DTC बसों, या टैक्सी और ऑटो-रिक्शा से आते हैं — ड्राइवर से ‘राजघाट, नेशनल गांधी संग्रहालय के पास’ कहें।"], ["राजघाट के पास कौन से स्थल हैं?", "पास के स्थलों में लाल किला, गांधी स्मृति, नेशनल गांधी संग्रहालय और वीर भूमि शामिल हैं — ये सभी पुरानी दिल्ली क्षेत्र में थोड़ी दूरी पर हैं।"], ["क्या फोटोग्राफी की अनुमति है?", "खुले परिसर में लोग आमतौर पर तस्वीरें लेते हैं, फिर भी स्मारक के निकट संयम रखें और स्थानीय संकेतों/कर्मचारियों के निर्देश मानें।"], ["कितना समय रखना चाहिए?", "स्मारक और उद्यान के लिए 45–90 मिनट रखें; संग्रहालय या आसपास के स्थलों को शामिल करने पर अधिक समय दें।"], ["क्या पहनना चाहिए या किन बातों से बचना चाहिए?", "कंधे और घुटने ढकने वाले सादे, सम्मानजनक कपड़े चुनें। स्मारक क्षेत्र में प्रवेश से पहले जूते उतारने की आवश्यकता हो सकती है। यह स्मरण का स्थान है — धीमी आवाज़ रखें और फूल, दीपक या स्मारक के तत्वों को न छुएं।"], ["राजघाट के पास पार्किंग है?", "परिसर के पास सीमित निर्धारित पार्किंग उपलब्ध है; शुल्क बदल सकता है। सप्ताहांत और सार्वजनिक अवकाश पर स्थान जल्दी भर जाते हैं, इसलिए मेट्रो या टैक्सी से आना अक्सर आसान होता है।"], ["पास में रेस्तरां या दुकानें हैं?", "आसपास सादे शाकाहारी भोजनालय, चाय की दुकानें, सुविधा स्टोर और स्मारिका स्टॉल संचालित होते हैं। गैर-लाभकारी गाइड होने के नाते हम किसी विशेष व्यवसाय की अनुशंसा नहीं करते।"], ["राजघाट के पास कहां ठहर सकते हैं?", "मध्य दिल्ली के विभिन्न क्षेत्रों में बजट होटल, गेस्टहाउस और हॉस्टल उपलब्ध हैं। त्योहारों और लंबे सप्ताहांत में पहले बुक करें।"], ["राजघाट के पास निकटतम मेट्रो स्टेशन कौन सा है?", "दिल्ली गेट स्टेशन (वायलेट लाइन) आम तौर पर राजघाट के सबसे निकटतम मेट्रो स्टेशन के रूप में देखा जाता है, जो गेट से थोड़ी ऑटो-रिक्शा या टैक्सी यात्रा पर है; आईटीओ और जामा मस्जिद (ये भी वायलेट लाइन पर) अन्य नज़दीकी विकल्प हैं। यात्रा के दिन वर्तमान निकास और अंतिम पैदल मार्ग जांच लें, क्योंकि पहुंच में बदलाव हो सकता है।"], ["क्या राजघाट आज या अवकाश के दिन खुला है?", "राजघाट आम तौर पर हर दिन आगंतुकों के लिए खुला रहता है। दैनिक समय मौसम, परिसर संचालन या विशेष व्यवस्थाओं के अनुसार बदल सकते हैं, इसलिए निकलने से पहले वर्तमान समय किसी आधिकारिक स्रोत से जांच लें। गांधी जयंती (2 अक्टूबर) और बापू की बलिदान दिवस (30 जनवरी) जैसी महत्वपूर्ण तिथियों पर स्मारक पर समारोह आयोजित होते हैं।"]],
    source: "स्रोत और सत्यापन",
    sourceText: "यह स्वतंत्र, गैर-लाभकारी आगंतुक सूचना परियोजना है। यात्रा-समय, परिवहन और परिसर सेवाएं बदल सकती हैं। महत्वपूर्ण जानकारी के लिए आधिकारिक स्रोत से पुष्टि करें।",
    sourcesLabel: "आधिकारिक स्रोत",
    govtText: "आधिकारिक अपडेट और क्षेत्रीय पर्यटन जानकारी के लिए भारत / दिल्ली के आधिकारिक पर्यटन पोर्टल पर जाएं।",
    updated: "अंतिम अपडेट: अगस्त 2026।",
    imageCopyright: "इस वेबसाइट पर प्रदर्शित सभी छवियां संबंधित फोटोग्राफरों और स्रोतों की संपत्ति हैं।",
    footer: "एक स्वतंत्र गैर-लाभकारी आगंतुक सूचना गाइड परियोजना। किसी सरकारी या आधिकारिक संस्था से संबद्ध नहीं।",
  },
  en: {
    entityName: "Raj Ghat Memorial New Delhi",
    label: "RAJ GHAT / FIELD GUIDE",
    nav: ["Memorial", "History", "Stories", "Legacy", "Visit", "Nearby"],
    title: "One flame,\na shared memory.",
    intro: "Welcome to Raj Ghat Memorial New Delhi, widely recognised as the central Raj Ghat. Located in the heart of New Delhi, Delhi, India, this quiet memorial at the site of Mahatma Gandhi's cremation is a primary stop for travellers visiting the region. This guide brings together its history, visitor etiquette, and the practical details of arriving with care.",
    explore: "Read the guide",
    map: "Open in Maps",
    facts: [["Place", "New Delhi, Delhi"], ["Entry", "Confirm before visiting"], ["Allow", "About 45–90 minutes"], ["Rating", "4.5 · 34,106 reviews"], ["Phone", "+91 11 2327 3546"], ["Atmosphere", "Quiet, open, reflective"]],
    aboutKicker: "01 / THE MEMORIAL",
    aboutTitle: "More than stone,\na pause.",
    aboutText: "Raj Ghat centres on a black marble platform. The words ‘Hey Ram’ mark it as a place of prayer and remembrance. The surrounding garden offers a deliberate distance from the city: walk slowly, lower your voice, and let the site remain present.",
    historyKicker: "02 / HISTORY",
    historyTitle: "One site, many layers",
    historyText: "The site is associated with Mahatma Gandhi’s cremation on 31 January 1948. Today, it holds public memory of Gandhi’s legacy and the language of non-violence. Nearby memorials extend the story into other chapters of modern India.",
    historyTimeline: [["1947", "India becomes independent"], ["30 Jan 1948", "Gandhi is assassinated in New Delhi"], ["31 Jan 1948", "Cremation at the Yamuna site now called Raj Ghat"], ["1949–50s", "The black marble memorial and garden take shape"], ["Today", "A national place of remembrance for state visits and citizens"]],
    visitKicker: "03 / VISITOR NOTES",
    visitTitle: "Know before\nyou go",
    visit: [["Hours", "Daily hours can vary with weather and site operations. Check an official source shortly before your visit.", Clock3], ["Dress", "Choose simple, respectful clothing covering shoulders and knees. Shoes may need to be removed before entering the memorial area.", Footprints], ["Quiet", "This is a place of remembrance. Keep voices low, and do not touch flowers, lamps, or memorial elements.", Volume2]],
    travelKicker: "04 / ARRIVAL",
    travelTitle: "To the southern edge\nof Old Delhi",
    transit: [["Metro", "Check the most convenient station and final walking distance on the day. Delhi Gate area can be useful for an auto-rickshaw or taxi connection.", TrainFront], ["Bus", "DTC services run along Ring Road and nearby corridors. Check live transit apps for routes and service hours.", Navigation], ["Taxi / auto", "Tell your driver ‘Raj Ghat, near National Gandhi Museum’. Follow pedestrian signs after leaving at the gate.", Car]],
    practicalKicker: "05 / PRACTICAL",
    practicalTitle: "At a glance",
    practical: [["Toilets (WC)", "Public toilets are usually available near the entrance and parking area, with directional signs on site. Queues are common on weekends and public holidays.", MapPin], ["Parking", "Limited designated parking operates near the complex with charges that can vary. Use only marked areas and follow security instructions.", Car], ["Food & drink", "Simple vegetarian eateries, tea stalls and small snack vendors operate in the surrounding streets. As a nonprofit guide we do not endorse any particular business.", Utensils], ["Accommodation", "Budget hotels, guesthouses and hostels are available across central Delhi within a short ride of Raj Ghat. Book ahead during festivals and long weekends.", BedDouble], ["Shops & essentials", "Small convenience stores, chemists and souvenir stalls can be found near the site for water, essentials and small mementos.", ShoppingBag], ["Fuel & EV charging", "Petrol pumps and electric vehicle charging points operate in the surrounding districts of Delhi. Check live availability before driving.", Fuel]],
    nearbyKicker: "06 / NEARBY",
    nearbyTitle: "Make a day of it",
    nearbyIntro: "When visiting Raj Ghat Memorial New Delhi, visitors can easily explore surrounding historical landmarks and points of interest, including Red Fort and Gandhi Smriti.",
    nearby: [["Red Fort", "The Mughal-era fort of Old Delhi and a UNESCO World Heritage Site.", "asi.nic.in"], ["Gandhi Smriti", "The memorial museum at the site where Mahatma Gandhi spent his last days.", "gandhismriti.gov.in"], ["National Gandhi Museum", "A museum focused on Gandhi’s life, writing, and movement.", "gandhimuseum.org"], ["Veer Bhumi", "A memorial complex for former prime minister Rajiv Gandhi beside the Yamuna.", "Check before visiting"]],
    storyKicker: "07 / STORIES",
    storyTitle: "A flame,\nretold",
    stories: [["The last words: ‘Hey Ram’", "According to widely recorded accounts, Gandhi’s final utterance was ‘Hey Ram’ — ‘O God’. Those words now sit carved at the heart of the platform, turning a personal moment into a public ritual of remembrance.", "Recorded history"], ["The long procession", "On 31 January 1948 a slow procession carried Gandhi’s body from Birla House to the Yamuna — a route of several kilometres lined by crowds that eyewitnesses described in hundreds of thousands.", "1948 archive"], ["From ash mound to marble", "The site was first marked by a simple mound and flowers. Over the following years it was formalised into the black stone platform and garden visitors see today.", "Site evolution"], ["A tradition of wreaths", "Since 1948, visiting heads of state, dignitaries and citizens have laid wreaths and flowers at the platform — a continuing ritual that still defines Raj Ghat.", "Living tradition"]],
    legacyKicker: "08 / LEGACY",
    legacyTitle: "Beyond\nnon-violence",
    legacyText: "Raj Ghat is not only a grave site; it is a civic classroom. Gandhi’s ideas — non-violence, satyagraha, self-reliance and dialogue across difference — continue to shape public life in India and inspire movements worldwide. The quiet of the garden is part of that teaching: remembrance is practised here as an act, not just a feeling.",
    quotes: ["Be the change that you wish to see in the world.", "An eye for an eye only ends up making the whole world blind.", "In a gentle way, you can shake the world."],
    quoteNote: "Attributed public-domain sayings of Mahatma Gandhi, quoted for educational purposes.",
    faqKicker: "09 / FAQ",
    faqTitle: "Curiosity with\ncare",
    faqs: [["Where is Raj Ghat Memorial New Delhi located?", "Raj Ghat Memorial New Delhi is located in New Delhi, Delhi, India. The address is Ring Road, behind Red Fort Shahjahanabad, Gandhi Smriti, Raj Ghat, New Delhi, Delhi 110002."], ["Is Raj Ghat free to visit?", "Many public sources describe entry to Raj Ghat as free, but services and special arrangements can change. Check the latest official information before leaving."], ["What are the opening hours of Raj Ghat?", "Raj Ghat is generally open daily to the public. Exact hours can vary with season, weather and site operations, so confirm the current timing with an official source shortly before your visit."], ["How do I reach Raj Ghat?", "Raj Ghat sits on Ring Road in central Delhi. Visitors commonly arrive by metro, by DTC bus along Ring Road, or by taxi and auto-rickshaw — tell your driver ‘Raj Ghat, near National Gandhi Museum’."], ["What landmarks are near Raj Ghat?", "Nearby landmarks include the Red Fort, Gandhi Smriti, the National Gandhi Museum and Veer Bhumi, all within a short distance in the Old Delhi area."], ["Can I take photographs?", "Visitors commonly photograph the open grounds, but please be restrained near the memorial and follow local signs or staff instructions."], ["How long should I stay?", "Allow 45–90 minutes for the memorial and garden; add more time if you include the museum or nearby sites."], ["What should I wear or avoid?", "Choose simple, respectful clothing covering shoulders and knees. Shoes may need to be removed before entering the memorial area. This is a place of remembrance — keep voices low and do not touch flowers, lamps, or memorial elements."], ["Is there parking near Raj Ghat?", "Limited designated parking operates near the complex with charges that can vary. Spaces fill quickly on weekends and public holidays, so arriving by metro or taxi is often easier."], ["Are there restaurants or shops nearby?", "Simple vegetarian eateries, tea stalls, convenience shops and souvenir stalls operate in the surrounding area. As a nonprofit guide we do not recommend any particular business."], ["Where can I stay near Raj Ghat?", "Budget hotels, guesthouses and hostels are available across central Delhi within a short ride of Raj Ghat. Book ahead during festivals and long weekends."], ["What is the nearest metro station to Raj Ghat?", "The Delhi Gate station on the Violet Line is commonly cited as the nearest metro station to Raj Ghat, about a short auto-rickshaw or taxi ride from the gate; ITO and Jama Masjid (also on the Violet Line) are other nearby options. Check the current exit and last-mile walking route on the day of travel, as access can change."], ["Is Raj Ghat open today or on public holidays?", "Raj Ghat is generally open to visitors every day. Daily timings can shift with weather, site operations or special arrangements, so confirm the current hours with an official source before you set out. On significant dates such as Gandhi Jayanti (2 October) and the anniversary of Gandhiji's martyrdom (30 January), ceremonies are held at the memorial."]],
    source: "Sources & verification",
    sourceText: "This is an independent, nonprofit visitor-information project. Hours, transport, and site services can change. Verify important details with official sources before travelling.",
    sourcesLabel: "Official sources",
    govtText: "For official updates and regional tourism information, visit the India / Delhi Official Tourism Portal.",
    updated: "Last updated August 2026.",
    imageCopyright: "All images displayed on this website are the property of their respective photographers and sources.",
    footer: "An independent nonprofit visitor-information guide. Not affiliated with any government or official organisation.",
  },
} as const;

function Logo({ small = false }: { small?: boolean }) { return <div className="brand-mark"><img src={photos.mark} alt="" /><span className={small ? "text-xs" : ""}>RAJ GHAT <i>/</i> FIELD GUIDE</span></div>; }

export default function Home() {
  const [lang, setLang] = useState<Lang>("hi");
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = copy[lang];
  const langLabel = useMemo(() => lang === "en" ? "हिन्दी" : "English", [lang]);
  const toggleLang = () => setLang(lang === "en" ? "hi" : "en");
  useEffect(() => { document.documentElement.lang = lang === "hi" ? "hi" : "en"; }, [lang]);
  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": t.faqs.map(([question, answer]) => ({ "@type": "Question", "name": question, "acceptedAnswer": { "@type": "Answer", "text": answer } })) };
  return <div className="site-shell" style={{ "--paperTexture": `url(${photos.texture})`, "--ochrePattern": `url(${photos.pattern})` } as React.CSSProperties}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
    <header className="topbar"><a href="#top" aria-label="Raj Ghat Field Guide home"><Logo /></a><nav className={menu ? "nav-links open" : "nav-links"}>{t.nav.map((n, i) => <a key={n} href={["#memorial", "#history", "#story", "#legacy", "#visit", "#nearby"][i]} onClick={() => setMenu(false)}>{n}</a>)}<button className="language" onClick={toggleLang}>{langLabel}<span>↗</span></button><Link href="/privacy" onClick={() => setMenu(false)}>Privacy</Link></nav><button className="menu-button" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X size={20}/> : <Menu size={20}/>}</button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><nav className="breadcrumb" aria-label="Breadcrumb">{breadcrumb[lang].map((b, i) => <span key={b}>{b}{i < breadcrumb[lang].length - 1 ? <i aria-hidden="true">/</i> : null}</span>)}</nav><p className="eyebrow">{t.label}</p><h1><span className="hero-name">{t.entityName}</span><span className="hero-poem">{t.title.split("\n").map((line, i) => <span key={i}>{line}<br/></span>)}</span></h1><p className="hero-intro">{t.intro}</p><div className="hero-actions"><a className="button-primary" href="#memorial">{t.explore}<ArrowUpRight size={17}/></a><a className="button-quiet" href={site.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16}/>{t.map}</a></div></div><div className="hero-visual"><img src={photos.garden} alt={lang === "en" ? "Raj Ghat Memorial New Delhi - main view in New Delhi, India" : "राजघाट स्मारक नई दिल्ली - नई दिल्ली, भारत में मुख्य दृश्य"} loading="eager" /><div className="image-caption"><span>28°38′26″N / 77°14′49″E</span><span>NEW DELHI · INDIA</span></div><div className="hero-stamp">03<br/><small>QUIET<br/>GROUND</small></div></div></section>
      <section className="facts-strip">{t.facts.map(([a,b]) => <div key={a}><span>{a}</span><strong>{b}</strong></div>)}</section>
      <section className="section split-section" id="memorial"><div className="section-intro"><p className="eyebrow">{t.aboutKicker}</p><h2><span className="sr-only">About Raj Ghat Memorial New Delhi</span>{t.aboutTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="section-body"><p className="lede">{t.aboutText}</p><img className="inline-photo" src={photos.flame} alt={lang === "en" ? "Black marble memorial platform at Raj Ghat Memorial New Delhi" : "राजघाट स्मारक नई दिल्ली का काला संगमरमर स्मारक"} loading="lazy"/><small className="caption">Raj Ghat · a place for quiet attention</small></div></section>
      <section className="section history-section" id="history"><div className="history-image"><img src={photos.path} alt={lang === "en" ? "Path through Raj Ghat Memorial New Delhi memorial garden" : "राजघाट स्मारक नई दिल्ली के स्मारक उद्यान का मार्ग"} loading="lazy"/><div className="vertical-note">ARCHIVE / 1948 → NOW</div></div><div className="history-copy"><p className="eyebrow">{t.historyKicker}</p><h2><span className="sr-only">History & Significance of Raj Ghat Memorial New Delhi</span>{t.historyTitle}</h2><p>{t.historyText}</p><div className="timeline">{t.historyTimeline.map(([y,s])=><div key={y}><b>{y}</b><span>{s}</span></div>)}</div></div></section>
      <section className="section visit-section" id="visit"><div className="section-intro"><p className="eyebrow">{t.visitKicker}</p><h2><span className="sr-only">Visitor Information for Raj Ghat in New Delhi</span>{t.visitTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="note-list">{t.visit.map(([title,text,Icon])=><article className="note-card" key={title}><Icon size={21}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
      <section className="section transit-section" id="location"><div className="section-intro"><p className="eyebrow">{t.travelKicker}</p><h2><span className="sr-only">Location & How to Visit Raj Ghat in New Delhi</span>{t.travelTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2><a className="text-link" href={site.mapsUrl} target="_blank" rel="noreferrer">{t.map} <ArrowUpRight size={15}/></a></div><div className="transit-list">{t.transit.map(([title,text,Icon])=><article key={title}><div className="icon-square"><Icon size={19}/></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="map-wrap"><iframe title="Raj Ghat Memorial New Delhi location map" src={site.mapsEmbedSrc} width="100%" height="450" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div></section>
      <section className="section practical-section"><div className="section-intro"><p className="eyebrow">{t.practicalKicker}</p><h2>{t.practicalTitle}</h2></div><div className="practical-grid">{t.practical.map(([title,text,Icon])=><article key={title}><Icon size={19}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section nearby-section" id="nearby"><div className="section-intro"><p className="eyebrow">{t.nearbyKicker}</p><h2><span className="sr-only">Landmarks & Attractions Around Raj Ghat</span>{t.nearbyTitle}</h2></div><div className="nearby-body"><p className="nearby-intro">{t.nearbyIntro}</p><div className="nearby-list">{t.nearby.map(([title,text,meta],i)=><article key={title}><span className="nearby-number">0{i+1}</span><div><h3>{title}</h3><p>{text}</p><small>{meta}</small></div><ArrowUpRight size={16}/></article>)}</div></div></section>
      <section className="section story-section" id="story"><div className="section-intro"><p className="eyebrow">{t.storyKicker}</p><h2><span className="sr-only">Stories and Legends of Raj Ghat Memorial New Delhi</span>{t.storyTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="story-list">{t.stories.map(([title,text,kind])=><article className="story-card" key={title}><span className="story-kind">{kind}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section legacy-section" id="legacy"><div className="section-intro"><p className="eyebrow">{t.legacyKicker}</p><h2><span className="sr-only">Legacy and Cultural Significance of Mahatma Gandhi at Raj Ghat</span>{t.legacyTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="legacy-body"><p className="legacy-text">{t.legacyText}</p><div className="quote-list">{t.quotes.map((q,i)=><figure className="quote-card" key={i}><Quote size={18}/><blockquote>{q}</blockquote></figure>)}</div><small className="caption">{t.quoteNote}</small></div></section>
      <section className="section faq-section"><div className="section-intro"><p className="eyebrow">{t.faqKicker}</p><h2>{t.faqTitle.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h2></div><div className="faq-list">{t.faqs.map(([q,a],i)=><div className={openFaq===i ? "faq open" : "faq"} key={q}><button onClick={() => setOpenFaq(openFaq===i ? null : i)}><span>{q}</span><ChevronDown size={18}/></button>{openFaq===i && <p>{a}</p>}</div>)}</div></section>
      <section className="source-band"><div><p className="eyebrow">{t.source}</p><p>{t.sourceText}</p><p className="source-label">{t.sourcesLabel}</p><div className="source-links">{sources.map(([name,url])=><a key={url} href={url} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={13}/></a>)}</div><p className="govt-link">{t.govtText} <a href={site.govtUrl} target="_blank" rel="noopener noreferrer">{site.country} / {site.region} Official Tourism Portal <ArrowUpRight size={13}/></a></p><p className="source-updated">{t.updated}</p></div><div className="source-contact"><a className="phone-chip" href={`tel:${site.phone}`}><Phone size={20}/>{site.phoneDisplay}</a></div></section>
    </main>
    <footer><div className="footer-brand"><Logo small/><p>{t.footer}</p><p className="footer-copyright">{t.imageCopyright}</p></div><div className="footer-links"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link><span>© 2026 Raj Ghat Field Guide</span></div></footer>
  </div>;
}
