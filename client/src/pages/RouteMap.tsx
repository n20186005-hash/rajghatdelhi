import places from "./nearby-attractions.json";

type Lang = "hi" | "en";
export const mapPaths = { en: "/en/delhi-route-map/", hi: "/delhi-route-map/" };
export const mapHeading = {
  en: "Five Delhi routes from Raj Ghat",
  hi: "राजघाट से दिल्ली के पाँच सफ़र",
};

export default function RouteMap({ lang }: { lang: Lang }) {
  const t = (en: string, hi: string) => (lang === "en" ? en : hi);
  const routes = [
    {
      name: t("Gandhi’s life", "गांधी का जीवन"),
      time: "5–6",
      color: "#994425",
      tip: t(
        "For history readers, follow the spinning wheel from the museum to Gandhi’s last residence. Choose Tuesday to Sunday for both free museums. Leave the afternoon for the final garden path.",
        "इतिहास में रुचि हो तो संग्रहालय के चरखे से गांधी के अंतिम निवास तक जाएँ। दोनों मुफ़्त संग्रहालयों के लिए मंगलवार से रविवार चुनें। दोपहर बाद बगीचे के अंतिम पथ के लिए समय रखें।"
      ),
      stops: [
        [
          "national-gandhi-museum",
          t(
            "Cross Ring Road at a designated crossing, allowing 15–25 min on foot. Arrive around 10 am for 60–75 min. Free, last entry 4:30 pm.",
            "रिंग रोड तय पारपथ से पार करें। पैदल 15–25 मिनट रखें। सुबह दस बजे पहुँचकर 60–75 मिनट दें। प्रवेश मुफ़्त है और अंतिम प्रवेश शाम साढ़े चार बजे है।"
          ),
        ],
        [
          "gandhi-smriti",
          t(
            "Taxi 25–50 min to Tees January Marg after lunch. Allow 60–90 min before 5 pm. Free entry.",
            "भोजन के बाद टैक्सी से तीस जनवरी मार्ग तक 25–50 मिनट। शाम पाँच बजे से पहले 60–90 मिनट रखें। प्रवेश मुफ़्त है।"
          ),
        ],
      ],
    },
    {
      name: t("Garden habitats", "बाग़ों की जैव विविधता"),
      time: "5–7",
      color: "#27634c",
      tip: t(
        "Birdwatchers can compare planted beds with mature trees. Buy park admission directly and carry binoculars. On a hot day shorten the second walk to a shaded loop.",
        "पक्षी प्रेमी फूलों की क्यारियों और पुराने पेड़ों के बीच का फ़र्क देखें। पार्क का टिकट सीधे लें और दूरबीन लाएँ। गर्मी में दूसरी सैर छायादार पगडंडी तक रखें।"
      ),
      stops: [
        [
          "sunder-nursery",
          t(
            "Taxi south 20–45 min. Spend 90–120 min on the garden paths before midday. Ticketed park, check child rates.",
            "टैक्सी से दक्षिण की ओर 20–45 मिनट। दोपहर से पहले बाग़ के रास्तों पर 90–120 मिनट दें। पार्क में टिकट लगता है, बच्चों की दर देखें।"
          ),
        ],
        [
          "lodhi-garden",
          t(
            "Taxi west 15–35 min. After a lunch break watch the pond from the path for part of a 60–90 min walk. Free.",
            "टैक्सी से पश्चिम की ओर 15–35 मिनट। भोजन के बाद 60–90 मिनट की सैर में रास्ते से तालाब के पक्षी देखें। प्रवेश मुफ़्त है।"
          ),
        ],
      ],
    },
    {
      name: t("Stepwell to reservoir", "बावली से जलाशय"),
      time: "5–6",
      color: "#235e96",
      tip: t(
        "Inland Delhi rewards photographers with water architecture. Compare the stepped shaft with the broad tank. Water levels vary. Check fort admission before travelling south and keep clear of ledges.",
        "समुद्र से दूर दिल्ली में जल वास्तुकला की तस्वीरें लें। सीढ़ीदार कुएँ की तुलना चौड़े हौज़ से करें। जलस्तर बदलता है। दक्षिण जाने से पहले किले का प्रवेश जाँचें और किनारों से दूर रहें।"
      ),
      stops: [
        [
          "agrasen-ki-baoli",
          t(
            "Taxi 20–40 min to Hailey Road. After 9 am allow 25–40 min at the upper landing. Check access at the gate. No tour needed.",
            "टैक्सी से हेली रोड 20–40 मिनट। सुबह नौ के बाद ऊपरी चबूतरे पर 25–40 मिनट दें। प्रवेश की स्थिति द्वार पर पूछें। गाइड ज़रूरी नहीं।"
          ),
        ],
        [
          "hauz-khas-fort",
          t(
            "Taxi 35–65 min including the final walk through the lanes. Buy fort entry and allow 60–90 min for lake views in afternoon light.",
            "टैक्सी और गलियों में आख़िरी पैदल हिस्से समेत 35–65 मिनट। किले का टिकट लें और दोपहर बाद झील देखने के लिए 60–90 मिनट रखें।"
          ),
        ],
      ],
    },
    {
      name: t("Dolls and discoveries", "गुड़िया और विज्ञान"),
      time: "5–6",
      color: "#844780",
      tip: t(
        "With children, pick one costume to sketch from memory over lunch. Check the dolls museum opening day first. Choose a science show only after checking its language and start time.",
        "बच्चों के साथ एक पोशाक चुनें और भोजन के समय याद से उसका चित्र बनाएँ। पहले गुड़िया संग्रहालय के खुलने का दिन जाँचें। विज्ञान शो की भाषा और समय देखकर ही टिकट लें।"
      ),
      stops: [
        [
          "shankar-dolls-museum",
          t(
            "Taxi 10–25 min to Bahadur Shah Zafar Marg. Aim for 10:30 am and 45–60 min inside. Ask for child tickets at the counter.",
            "टैक्सी से बहादुर शाह ज़फ़र मार्ग 10–25 मिनट। सुबह साढ़े दस बजे पहुँचें और 45–60 मिनट रखें। काउंटर पर बच्चों का टिकट पूछें।"
          ),
        ],
        [
          "national-science-centre",
          t(
            "Taxi 15–30 min to Bhairon Road. Give the galleries 90–120 min after lunch. Paid admission, shows can cost extra.",
            "टैक्सी से भैरों रोड 15–30 मिनट। भोजन के बाद दीर्घाओं को 90–120 मिनट दें। प्रवेश सशुल्क है, शो का शुल्क अलग हो सकता है।"
          ),
        ],
      ],
    },
    {
      name: t("Village crafts in the city", "शहर में ग्रामीण शिल्प"),
      time: "5–7",
      color: "#855e0f",
      tip: t(
        "For craft lovers, trace one textile from a reconstructed rural courtyard to a market stall. The entire outing stays in Delhi. Stalls rotate, so ask who made a piece before buying it.",
        "शिल्प प्रेमी गाँव के आँगन की प्रतिकृति से बाज़ार तक एक ही तरह के कपड़े की बुनाई तलाशें। पूरी सैर दिल्ली के भीतर है। दुकानें बदलती रहती हैं, खरीदने से पहले कारीगर के बारे में पूछें।"
      ),
      stops: [
        [
          "national-crafts-museum",
          t(
            "Taxi 15–35 min to Bhairon Marg. From 10 am Tuesday–Sunday allow 75–100 min for the Village Complex and galleries. Check entry category and bring student ID for concessions.",
            "टैक्सी से भैरों मार्ग 15–35 मिनट। मंगलवार से रविवार सुबह दस बजे से ग्राम परिसर और दीर्घाओं के लिए 75–100 मिनट रखें। प्रवेश श्रेणी देखें और छूट के लिए छात्र पहचान पत्र लाएँ।"
          ),
        ],
        [
          "dilli-haat-ina",
          t(
            "Taxi 25–50 min to the INA market site. Allow 75–105 min in the afternoon. Buy entry at the gate and budget separately for lunch and crafts.",
            "टैक्सी से आईएनए के हाट तक 25–50 मिनट। दोपहर बाद 75–105 मिनट दें। टिकट द्वार पर लें और भोजन व शिल्प का खर्च अलग रखें।"
          ),
        ],
      ],
    },
  ];
  const home = lang === "hi" ? "/" : "/en/";
  const get = (slug: string) => places.find(p => p.slug === slug)!;
  // North up. Separate nearby stops for legibility.
  const lines = [
    [
      [185, 20],
      [140, 24],
      [49, 109],
    ],
    [
      [185, 20],
      [172, 105],
      [52, 110],
    ],
    [
      [185, 20],
      [109, 44],
      [45, 110],
    ],
    [
      [185, 20],
      [137, 57],
      [152, 110],
    ],
    [
      [185, 20],
      [159, 66],
      [53, 110],
    ],
  ];
  const faqs = [
    [
      t("Is there a Raj Ghat ticket?", "क्या राजघाट का टिकट लगता है?"),
      t(
        "Entry is free. A guide or taxi is an optional service. Check the committee notice before leaving for ceremonies.",
        "प्रवेश मुफ़्त है। गाइड और टैक्सी वैकल्पिक हैं। समारोह के दिन निकलने से पहले समिति की सूचना देखें।"
      ),
    ],
    [
      t("Only two hours?", "सिर्फ़ दो घंटे हैं?"),
      t(
        "Start at Raj Ghat around 9 am on a museum day, cross safely and see one gallery at the National Gandhi Museum from 10. Skip Gandhi Smriti.",
        "संग्रहालय खुलने वाले दिन सुबह नौ बजे राजघाट पहुँचें। सुरक्षित जगह से सड़क पार कर दस बजे राष्ट्रीय गांधी संग्रहालय की एक दीर्घा देखें। गांधी स्मृति छोड़ दें।"
      ),
    ],
    [
      t("Can I go without a car?", "क्या बिना कार जा सकते हैं?"),
      t(
        "Take the Violet Line to Delhi Gate and use an auto for the last stretch. The museum opposite is the simplest pairing. For longer trips agree the auto fare before boarding.",
        "वायलेट लाइन से दिल्ली गेट उतरें और आगे ऑटो लें। सामने का संग्रहालय साथ जोड़ना सबसे आसान है। लंबी दूरी के लिए बैठने से पहले किराया तय करें।"
      ),
    ],
    [
      t(
        "What works on Monday with children?",
        "सोमवार को बच्चों के साथ कहाँ जाएँ?"
      ),
      t(
        "Skip the Gandhi museums. Check the Science Centre holiday calendar and go straight there after the memorial. One gallery may be enough for younger children.",
        "गांधी संग्रहालयों को छोड़ें। विज्ञान केंद्र की छुट्टियाँ जाँचें और राजघाट से सीधे वहाँ जाएँ। छोटे बच्चों के लिए एक दीर्घा काफ़ी हो सकती है।"
      ),
    ],
  ];
  return (
    <article className="rg-map">
      <style>{`
 .rg-map{width:min(100% - 32px,960px);margin:clamp(30px,6vw,90px) auto;line-height:1.7;overflow-wrap:anywhere}
 .rg-map h1,.rg-map h2,.rg-map h3{line-height:1.23;margin:1em 0 .5em}
 .rg-map h1{font-size:clamp(2rem,5vw,4.8rem)}
 .rg-map h2{font-size:clamp(1.45rem,3vw,2rem)}
 .rg-map p,.rg-map li{margin:.7em 0;max-width:75ch}
 .rg-map a{text-decoration:underline;text-underline-offset:3px}
 .rg-map figure,.rg-map section{margin:2rem 0;padding:1rem 0;border-top:1px solid #86765c66;scroll-margin-top:105px}
 .rg-map figure a{display:grid;grid-template-columns:24% 1fr;align-items:center;gap:12px;padding:12px 0;text-decoration:none;border-bottom:1px solid #86765c44}
 .rg-map svg{width:100%;height:auto}
 .rg-map figure small{display:block;color:#47453d}
 .rg-map ol{padding-left:1.5rem}
 .rg-map details{padding:1em 0;border-bottom:1px solid #86765c55}
 .rg-map summary{font-weight:600;cursor:pointer}
 .rg-map .tour-option{margin:2rem 0;padding:1.25rem;background:var(--paper-deep);border-left:4px solid #27634c}
 .rg-map .tour-option h2{margin-top:0}
 .rg-map a.tour-price{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:min(100%,320px);min-height:64px;padding:10px 14px;background:#164638;color:#fff;text-align:center;font-size:18px;font-weight:700;line-height:1.35;text-decoration:none}
 .rg-map a.tour-price:hover{text-decoration:underline}
 .rg-map a.tour-price:focus-visible{outline:4px solid #123f80;outline-offset:4px}
 @media(max-width:640px){.rg-map a.tour-price{width:100%}}
 .rg-map :focus-visible{outline:3px solid #235e96;outline-offset:3px}
 @media(max-width:520px){.rg-map figure a{grid-template-columns:1fr;gap:0}.rg-map svg{max-width:175px}}
 `}</style>
      <a href={home + "nearby/"}>← {t("Delhi guide", "दिल्ली गाइड")}</a>
      <h1>{mapHeading[lang]}</h1>
      <p>
        {t(
          "Pick one line to keep your day on one theme. Stay near the memorial for Gandhi’s story, go south for birds or water views, or head towards Pragati Maidan for children’s exhibits or village crafts.",
          "एक दिन के लिए एक ही रेखा चुनें। गांधी की कहानी के लिए स्मारक के पास रुकें, पक्षियों या जलाशयों के लिए दक्षिण जाएँ। बच्चों की प्रदर्शनियों या ग्रामीण शिल्प के लिए प्रगति मैदान की ओर बढ़ें।"
        )}
      </p>
      <figure>
        <figcaption>
          {t(
            "North up • schematic only • select a line for directions",
            "ऊपर उत्तर • सांकेतिक चित्र • विवरण के लिए रेखा चुनें"
          )}
        </figcaption>
        {routes.map((r, i) => (
          <a key={i} href={"#line-" + (i + 1)} style={{ color: r.color }}>
            <svg viewBox="0 0 215 130" aria-hidden="true">
              <path d="M24 12 L17 34 L24 30 L31 34 Z" fill="currentColor" />
              <text
                x="24"
                y="49"
                textAnchor="middle"
                fill="currentColor"
                fontSize="12"
              >
                {t("N", "उत्तर")}
              </text>
              <polyline
                points={lines[i].map(point => point.join(",")).join(" ")}
                strokeWidth="3"
                fill="none"
                stroke="currentColor"
                strokeDasharray="6 5"
              />
              {lines[i].map(([x, y], j) => (
                <g key={j} transform={`translate(${x} ${y})`}>
                  <circle r="15" fill="currentColor" />
                  <text fill="white" textAnchor="middle" y="5" fontSize="15">
                    {j + 1}
                  </text>
                </g>
              ))}
            </svg>
            <span>
              <strong>
                {i + 1}. {r.name} · {r.time} {t("hours", "घंटे")}
              </strong>
              <small>
                {t("Raj Ghat", "राजघाट")} →{" "}
                {r.stops.map(([slug]) => get(slug).name[lang]).join(" → ")}
              </small>
            </span>
          </a>
        ))}
      </figure>
      <p>
        {t(
          "Allowances cover a meal, short waits and a taxi back to Raj Ghat from the last stop (30–75 min). Check live traffic before setting out. In rush hour drop a stop if needed.",
          "कुल समय में भोजन, थोड़ा इंतज़ार और अंतिम पड़ाव से राजघाट वापसी की टैक्सी (30–75 मिनट) शामिल हैं। निकलने से पहले यातायात देखें। भीड़ में ज़रूरत हो तो एक पड़ाव छोड़ दें।"
        )}
      </p>
      <aside className="tour-option" aria-labelledby="tour-title">
        <h2 id="tour-title">
          {t("A private tour of Old and New Delhi", "पुरानी और नई दिल्ली की निजी सैर")}
        </h2>
        <p>
          {t(
            "Raj Ghat is free to visit on your own. If you prefer a guide and car for the wider city, Viator lists a 4–8 hour private tour with a 30-minute stop at Raj Ghat. Check your date and chosen option for stops and monument fees, especially on a half-day tour.",
            "राजघाट आप खुद घूम सकते हैं और प्रवेश मुफ़्त है। शहर में गाइड और गाड़ी के साथ घूमना चाहें तो Viator पर 4–8 घंटे की निजी सैर के कार्यक्रम में राजघाट के लिए 30 मिनट दिए गए हैं। अपनी तारीख और चुने हुए विकल्प के पड़ाव व स्मारकों के प्रवेश शुल्क जाँचें, ख़ासकर आधे दिन की सैर के लिए।"
          )}
        </p>
        <p id="tour-disclosure">
          {t(
            "This link identifies our guide to Viator. If you book there, we may earn a commission. Viator’s privacy and booking terms apply.",
            "इस लिंक से Viator को पता चलता है कि आप हमारी गाइड से वहाँ पहुँचे हैं। वहाँ बुकिंग करने पर हमें कमीशन मिल सकता है। Viator की गोपनीयता नीति और बुकिंग की शर्तें लागू होती हैं।"
          )}
        </p>
        <a
          className="tour-price"
          href={"https://www.viator.com/tours/New-Delhi/Delhi-Private-Old-and-New-Delhi-Guided-City-Tour-in-4-8-Hours/d804-427542P2?pid=P00339361&mcid=42383&medium=link&campaign=rajghatdelhi-com"}
          rel="sponsored"
          aria-describedby="tour-disclosure"
        >
          {t("Check tour prices on Viator", "Viator पर सैर की कीमत देखें")}
        </a>
      </aside>
      {routes.map((r, i) => (
        <section key={i} id={"line-" + (i + 1)}>
          <h2 style={{ color: r.color }}>
            {i + 1}. {r.name} · {r.time} {t("hours", "घंटे")}
          </h2>
          <p>{r.tip}</p>
          <ol>
            <li>
              <a href={home}>{t("Raj Ghat", "राजघाट")}</a> ·{" "}
              {t(
                "Morning, 30–45 min, free. Allow 10–20 min by auto from Delhi Gate metro. Leave shoes at the designated point and keep voices low.",
                "सुबह 30–45 मिनट, निःशुल्क। दिल्ली गेट मेट्रो से ऑटो में 10–20 मिनट रखें। जूते तय स्थान पर उतारें और धीमे बोलें।"
              )}
            </li>
            {r.stops.map(([slug, note]) => {
              const p = get(slug);
              return (
                <li key={slug}>
                  <a href={home + "nearby/" + slug + "/"}>{p.name[lang]}</a> ·{" "}
                  {note}{" "}
                  <a href={p.entrySource || p.hoursSource || p.source}>
                    {t("Visitor details", "प्रवेश विवरण")}
                  </a>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <section>
        <h2>{t("Before leaving", "निकलने से पहले")}</h2>
        <p>
          {t(
            "October to March suits longer walks. In fog wait for better visibility. In summer start early and move indoors before noon. Check opening notices before reserving a ride.",
            "अक्तूबर से मार्च लंबी सैर के लिए अच्छा है। कोहरे में दृश्यता सुधरने दें। गर्मियों में जल्दी शुरू करके दोपहर से पहले अंदर जाएँ। गाड़ी बुक करने से पहले खुलने की सूचना देखें।"
          )}
        </p>
        <p>
          {t(
            "Keep offline copies of passport, visa if required, itinerary and insurance. Download maps on Wi-Fi, carry small rupee notes alongside a card and check your adapter for Type D sockets and 230 V. Agree the fare separately from any optional tip.",
            "पासपोर्ट, आवश्यक वीज़ा, यात्रा क्रम और बीमा की प्रतियाँ ऑफ़लाइन रखें। वाई-फ़ाई पर नक्शे डाउनलोड करें। कार्ड के साथ छोटे नोट रखें और टाइप डी सॉकेट व 230 वोल्ट के लिए अडैप्टर जाँचें। किराया पहले तय करें, बख्शीश आपकी इच्छा है।"
          )}
        </p>
        <p>
          {t(
            "Dress modestly, respect photography signs and keep bags in sight. In an emergency call 112.",
            "सादे कपड़े पहनें, फ़ोटो संबंधी संकेत मानें और सामान पर नज़र रखें। आपात स्थिति में 112 मिलाएँ।"
          )}
        </p>
        <a href="https://rajghat.gov.in/contact-us">
          {t("Memorial hours and access", "समाधि के समय और पहुँच")}
        </a>{" "}
        ·{" "}
        <a href="https://maps.app.goo.gl/b5CCohyNbxtyL6DH8">
          {t("Raj Ghat map", "राजघाट का नक्शा")}
        </a>{" "}
        ·{" "}
        <a href="https://nationalcraftsmuseum.nic.in/village-complex">
          {t("Village Complex", "ग्राम परिसर")}
        </a>
      </section>
      <section>
        <h2>{t("Planning questions", "यात्रा के सवाल")}</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </article>
  );
}
