import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./i18n";

const en = {
  siteName: "Ukhyang",
  tagline: "The flower festival of Kinnaur",
  nav: {
    home: "Home",
    villages: "Villages",
    schedule: "Schedule",
    gallery: "Gallery",
    blog: "Blog",
    about: "About",
  },
  home: {
    eyebrow: "Kinnaur, Himachal Pradesh",
    title: "Ukhyang, when the villages bring the mountain flowers home",
    lead: "Each autumn, villagers climb to the high pastures, gather wild flowers and carry them home to their deities. Every village keeps the festival in its own way, on its own days.",
    ctaSchedule: "See this year's dates",
    ctaVillages: "Explore the villages",
    heroListLabel: "Villages keeping Ukhyang",
    heroListMore: "All villages",
    villagesLead: "No two villages keep the festival the same way. Start with one.",
    readVillage: "Read about {name}",
    whatTitle: "What is Ukhyang?",
    what1Title: "The climb",
    what1Body:
      "A party from the village walks up to the high meadows to gather the season's wild flowers, the Ladra chief among them.",
    what2Title: "The offering",
    what2Body:
      "The flowers are brought down with drums and offered to the village deity and to the ancestors.",
    what3Title: "The gathering",
    what3Body:
      "The village dances the Kayang together, shares food and drink, and welcomes those who have come home.",
    scheduleTitle: "Dates for {year}",
    villagesTitle: "Villages",
    galleryTitle: "From the festival",
    blogTitle: "Latest from the blog",
    viewAll: "View all",
  },
  villages: {
    title: "Villages",
    lead: "Ukhyang is not one event. Each village has its own deity, its own days and its own customs.",
    deity: "Village deity",
    glance: "At a glance",
    dates: "Festival dates",
    photos: "Photos",
    empty: "Villages will appear here soon.",
    back: "All villages",
    more: "More villages",
  },
  schedule: {
    title: "Festival schedule",
    lead: "Dates are set by each village and can change. Confirm locally before you travel.",
    confirmed: "Confirmed",
    tentative: "Tentative",
    empty: "No dates have been announced yet.",
    seasonTitle: "When to expect it",
    seasonLead:
      "Until a village announces its days, these are the windows recorded in past years. Use them to plan, not to book.",
    season: [
      { when: "Mid-August", what: "The earliest celebrations recorded in a 2024 study began around 10 August. Some villages start in Bhadrapada." },
      { when: "15–25 September", what: "The busiest stretch, when most villages hold the festival." },
      { when: "16–22 September", what: "Ribba's traditional seven days.", slug: "ribba" },
      { when: "Mid-September", what: "Kalpa, by travel accounts; no fixed date is published.", slug: "kalpa" },
      { when: "Late October", what: "The latest celebrations in the same study ran to about 26 October." },
    ],
    seasonVisit: "Planning a trip? Read the visitor notes",
  },
  gallery: {
    title: "Gallery",
    lead: "Photographs from Ukhyang across Kinnaur.",
    allVillages: "All villages",
    allYears: "All years",
    empty: "No photos yet.",
    credit: "Photo",
  },
  blog: {
    title: "Blog",
    lead: "Stories, history and notes from the festival.",
    empty: "No posts yet.",
    back: "All posts",
    readMore: "Read more",
  },
  about: {
    title: "About Ukhyang",
    p1: "Ukhyang, also called Fulaich or Phulaich, is the flower festival of Kinnaur district in Himachal Pradesh. The name is understood as \"watching the flowers\".",
    p2: "It is kept in the weeks around September, when the high meadows are in bloom. There is no single date: every village holds it on its own days, and the days change from year to year.",
    flowerTitle: "The Ladra flower",
    flowerBody:
      "The festival turns on the wild flowers of the high pastures, above all the Ladra. Villagers climb to gather them and bring them down as an offering to the village deity and to their ancestors.",
    etiquetteTitle: "If you visit",
    etiquette: [
      "Ask before photographing people or private rituals.",
      "Do not pick flowers yourself. Gathering is governed by each village.",
      "Dates shift. Confirm with the village or your host before travelling.",
      "Dress warmly and modestly, and follow your hosts' lead at the temple.",
    ],
    namesTitle: "One festival, many names",
    namesBody:
      "The spelling changes from village to village and from writer to writer. The Kinnauri name is often explained as oo, flowers, and kayang, festival or dance.",
    names: ["Ukhyang", "Ukhayang", "Fulaich", "Phulaich", "Flaich", "Oo-khayang"],
    stepsTitle: "How the days unfold",
    stepsLead: "The order and the number of days differ from village to village. This is the shape most accounts share.",
    steps: [
      {
        title: "Choosing who climbs",
        body: "The village decides who will go up to the meadows. Some send a small party, others one person from every household.",
      },
      {
        title: "The climb",
        body: "The party walks to the high pastures, called kanda in some villages, and gathers the season's wild flowers. Some return the same day; others spend nights out.",
      },
      {
        title: "The welcome",
        body: "The gatherers are met with drums and horns. The flowers go to the village deity first, who is often carried out in a palanquin, and only then onto caps and coat pockets.",
      },
      {
        title: "Remembering the dead",
        body: "Food is offered in memory of the ancestors before anyone eats, and a share is given away.",
      },
      {
        title: "Dance and song",
        body: "The village dances the Kayang, a long semicircle around the musicians that can last for hours, to dhol, nagara, shehnai and the long karnal horns, with songs kept for the festival.",
      },
    ],
    visitTitle: "Planning a visit",
    visit: [
      {
        title: "Getting there",
        body: "Reckong Peo, the district headquarters, is about 235 km from Shimla on NH-5, the old Hindustan–Tibet road: 7 to 10 hours by car or HRTC bus. The road to Sangla and the Baspa valley turns off at Karcham.",
      },
      {
        title: "Permits",
        body: "Indian citizens need only photo ID at check posts. Foreign nationals need a Protected Area Permit for the border areas, including Pooh block beyond Jangi, issued in person at Reckong Peo. Rules change, so check with the district administration.",
      },
      {
        title: "Weather and roads",
        body: "September days are mild, but nights in the high villages are cold, and late monsoon landslides can still close the road. Keep a spare day.",
      },
      {
        title: "Where to stay",
        body: "A village homestay is the surest way to learn when the festival will be held, since many villages fix their days only a few weeks ahead.",
      },
    ],
    faqTitle: "Questions",
    faq: [
      {
        q: "Is there one date for Ukhyang?",
        a: "No. Each village sets its own days, mostly between mid-August and October, and they change every year. See the schedule, then confirm locally.",
      },
      {
        q: "Can visitors attend?",
        a: "Village celebrations are religious and family occasions, not shows. Visitors are often welcomed, but go with a host from the village where you can and follow their lead.",
      },
      {
        q: "Which flowers are gathered?",
        a: "Accounts name the Ladra above all. A 2024 study counted 47 plant species used across the villages it covered, with the brahma kamal (Saussurea obvallata) among the most widely used.",
      },
      {
        q: "Is Ukhyang the same as Raulane?",
        a: "No. Raulane is a separate festival held at the end of winter in Kalpa, Kothi and nearby villages. Ukhyang is the autumn flower festival.",
      },
    ],
    noteTitle: "About this site",
    noteBody:
      "Accounts of the festival differ from village to village. These pages are corrected as we learn more, and corrections from people who keep the festival are welcome.",
  },
  footer: {
    line: "Made with care for Kinnaur.",
  },
  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist.",
    home: "Go home",
  },
  loading: "Loading…",
};

export type Dictionary = typeof en;

const hi: Dictionary = {
  siteName: "उख्यांग",
  tagline: "किन्नौर का फूलों का त्योहार",
  nav: {
    home: "मुख्य पृष्ठ",
    villages: "गाँव",
    schedule: "कार्यक्रम",
    gallery: "चित्र",
    blog: "ब्लॉग",
    about: "परिचय",
  },
  home: {
    eyebrow: "किन्नौर, हिमाचल प्रदेश",
    title: "उख्यांग, जब गाँव पहाड़ों से फूल घर लाते हैं",
    lead: "हर शरद ऋतु में गाँव के लोग ऊँचे चरागाहों पर चढ़ते हैं, जंगली फूल चुनते हैं और उन्हें अपने देवता के पास लाते हैं। हर गाँव यह त्योहार अपने ढंग से और अपने दिनों पर मनाता है।",
    ctaSchedule: "इस वर्ष की तिथियाँ देखें",
    ctaVillages: "गाँवों को जानें",
    heroListLabel: "उख्यांग मनाने वाले गाँव",
    heroListMore: "सभी गाँव",
    villagesLead: "कोई दो गाँव यह त्योहार एक जैसा नहीं मनाते। किसी एक से शुरू करें।",
    readVillage: "{name} के बारे में पढ़ें",
    whatTitle: "उख्यांग क्या है?",
    what1Title: "चढ़ाई",
    what1Body:
      "गाँव का एक दल ऊँचे बुग्यालों तक जाता है और मौसम के जंगली फूल चुनता है, जिनमें लादरा प्रमुख है।",
    what2Title: "अर्पण",
    what2Body:
      "फूल ढोल-नगाड़ों के साथ नीचे लाए जाते हैं और ग्राम देवता तथा पूर्वजों को अर्पित किए जाते हैं।",
    what3Title: "मेला",
    what3Body:
      "पूरा गाँव मिलकर कायंग नाचता है, भोजन बाँटता है और घर लौटे लोगों का स्वागत करता है।",
    scheduleTitle: "{year} की तिथियाँ",
    villagesTitle: "गाँव",
    galleryTitle: "त्योहार की झलकियाँ",
    blogTitle: "ब्लॉग से",
    viewAll: "सभी देखें",
  },
  villages: {
    title: "गाँव",
    lead: "उख्यांग कोई एक आयोजन नहीं है। हर गाँव का अपना देवता, अपने दिन और अपनी परंपराएँ हैं।",
    deity: "ग्राम देवता",
    glance: "एक नज़र में",
    dates: "त्योहार की तिथियाँ",
    photos: "चित्र",
    empty: "गाँवों की जानकारी जल्द यहाँ आएगी।",
    back: "सभी गाँव",
    more: "और गाँव",
  },
  schedule: {
    title: "त्योहार का कार्यक्रम",
    lead: "तिथियाँ हर गाँव स्वयं तय करता है और वे बदल सकती हैं। यात्रा से पहले स्थानीय स्तर पर पुष्टि करें।",
    confirmed: "पुष्ट",
    tentative: "संभावित",
    empty: "अभी कोई तिथि घोषित नहीं हुई है।",
    seasonTitle: "कब होने की संभावना है",
    seasonLead:
      "जब तक कोई गाँव अपने दिन घोषित न करे, ये पिछले वर्षों में दर्ज समय हैं। इनसे योजना बनाएँ, बुकिंग नहीं।",
    season: [
      { when: "मध्य अगस्त", what: "2024 के एक अध्ययन में सबसे पहले उत्सव लगभग 10 अगस्त को शुरू हुए। कुछ गाँव भाद्रपद में शुरू करते हैं।" },
      { when: "15–25 सितंबर", what: "सबसे व्यस्त समय, जब अधिकतर गाँव त्योहार मनाते हैं।" },
      { when: "16–22 सितंबर", what: "रिब्बा के पारंपरिक सात दिन।", slug: "ribba" },
      { when: "मध्य सितंबर", what: "यात्रा विवरणों के अनुसार कल्पा; कोई तय तिथि प्रकाशित नहीं होती।", slug: "kalpa" },
      { when: "अक्टूबर के अंत में", what: "उसी अध्ययन में सबसे देर के उत्सव लगभग 26 अक्टूबर तक चले।" },
    ],
    seasonVisit: "यात्रा की योजना? आगंतुकों के लिए जानकारी पढ़ें",
  },
  gallery: {
    title: "चित्र",
    lead: "किन्नौर भर से उख्यांग की तस्वीरें।",
    allVillages: "सभी गाँव",
    allYears: "सभी वर्ष",
    empty: "अभी कोई चित्र नहीं है।",
    credit: "चित्र",
  },
  blog: {
    title: "ब्लॉग",
    lead: "त्योहार की कहानियाँ, इतिहास और टिप्पणियाँ।",
    empty: "अभी कोई लेख नहीं है।",
    back: "सभी लेख",
    readMore: "आगे पढ़ें",
  },
  about: {
    title: "उख्यांग के बारे में",
    p1: "उख्यांग, जिसे फुलाइच भी कहा जाता है, हिमाचल प्रदेश के किन्नौर ज़िले का फूलों का त्योहार है। इस नाम का अर्थ \"फूलों को देखना\" माना जाता है।",
    p2: "यह सितंबर के आसपास के हफ़्तों में मनाया जाता है, जब ऊँचे बुग्याल फूलों से भरे होते हैं। इसकी कोई एक तिथि नहीं है: हर गाँव इसे अपने दिनों पर मनाता है और ये दिन हर वर्ष बदलते हैं।",
    flowerTitle: "लादरा का फूल",
    flowerBody:
      "यह त्योहार ऊँचे चरागाहों के जंगली फूलों पर टिका है, विशेषकर लादरा पर। गाँव के लोग चढ़कर इन्हें चुनते हैं और ग्राम देवता तथा अपने पूर्वजों को अर्पित करने के लिए नीचे लाते हैं।",
    etiquetteTitle: "यदि आप आएँ",
    etiquette: [
      "लोगों या निजी अनुष्ठानों की तस्वीर लेने से पहले अनुमति लें।",
      "स्वयं फूल न तोड़ें। फूल चुनने के नियम हर गाँव तय करता है।",
      "तिथियाँ बदलती हैं। यात्रा से पहले गाँव या अपने मेज़बान से पुष्टि करें।",
      "गर्म और शालीन कपड़े पहनें, और मंदिर में मेज़बानों का अनुसरण करें।",
    ],
    namesTitle: "एक त्योहार, कई नाम",
    namesBody:
      "नाम की वर्तनी गाँव-गाँव और लेखक-लेखक में बदलती है। किन्नौरी नाम को अक्सर ऊ, यानी फूल, और कायंग, यानी त्योहार या नृत्य, से मिलकर बना बताया जाता है।",
    names: ["उख्यांग", "उखायंग", "फुलैच", "फुलाइच", "फ्लैच", "ऊ-खायंग"],
    stepsTitle: "त्योहार के दिन कैसे बीतते हैं",
    stepsLead: "क्रम और दिनों की संख्या हर गाँव में अलग है। अधिकतर विवरण इसी रूप पर सहमत हैं।",
    steps: [
      {
        title: "कौन चढ़ेगा, यह तय करना",
        body: "गाँव तय करता है कि बुग्यालों तक कौन जाएगा। कुछ गाँव छोटा दल भेजते हैं, तो कुछ हर घर से एक व्यक्ति।",
      },
      {
        title: "चढ़ाई",
        body: "दल ऊँचे चरागाहों तक जाता है, जिन्हें कुछ गाँवों में कंडा कहते हैं, और मौसम के जंगली फूल चुनता है। कुछ दल उसी दिन लौट आते हैं, कुछ रातें वहीं बिताते हैं।",
      },
      {
        title: "स्वागत",
        body: "फूल लाने वालों का ढोल और नरसिंगे से स्वागत होता है। फूल पहले ग्राम देवता को चढ़ते हैं, जिन्हें अक्सर पालकी में बाहर लाया जाता है, और उसके बाद ही टोपियों और कोट की जेबों में सजते हैं।",
      },
      {
        title: "पूर्वजों की याद",
        body: "किसी के खाने से पहले पूर्वजों की याद में भोजन अर्पित किया जाता है, और उसका एक भाग बाँट दिया जाता है।",
      },
      {
        title: "नृत्य और गीत",
        body: "पूरा गाँव कायंग नाचता है: वादकों के चारों ओर लंबा अर्धवृत्त, जो घंटों चल सकता है, ढोल, नगाड़े, शहनाई और लंबे करनाल की धुन पर, त्योहार के अपने गीतों के साथ।",
      },
    ],
    visitTitle: "यात्रा की योजना",
    visit: [
      {
        title: "कैसे पहुँचें",
        body: "ज़िला मुख्यालय रिकांग पिओ शिमला से राष्ट्रीय राजमार्ग 5, यानी पुरानी हिंदुस्तान–तिब्बत सड़क, पर लगभग 235 किमी दूर है: कार या एचआरटीसी बस से 7 से 10 घंटे। सांगला और बस्पा घाटी की सड़क करछम से मुड़ती है।",
      },
      {
        title: "परमिट",
        body: "भारतीय नागरिकों को जाँच चौकियों पर केवल फ़ोटो पहचान पत्र चाहिए। विदेशी नागरिकों को सीमावर्ती क्षेत्रों, जिनमें जंगी से आगे पूह खंड शामिल है, के लिए संरक्षित क्षेत्र परमिट चाहिए, जो रिकांग पिओ में स्वयं जाकर मिलता है। नियम बदलते हैं, इसलिए ज़िला प्रशासन से पुष्टि करें।",
      },
      {
        title: "मौसम और सड़कें",
        body: "सितंबर के दिन सुहावने होते हैं, पर ऊँचे गाँवों में रातें ठंडी होती हैं, और मानसून के अंत में भूस्खलन से सड़क अब भी बंद हो सकती है। एक दिन अतिरिक्त रखें।",
      },
      {
        title: "कहाँ ठहरें",
        body: "त्योहार कब होगा, यह जानने का सबसे भरोसेमंद तरीका गाँव का होमस्टे है, क्योंकि कई गाँव अपने दिन कुछ ही हफ़्ते पहले तय करते हैं।",
      },
    ],
    faqTitle: "प्रश्न",
    faq: [
      {
        q: "क्या उख्यांग की कोई एक तिथि है?",
        a: "नहीं। हर गाँव अपने दिन तय करता है, अधिकतर मध्य अगस्त से अक्टूबर के बीच, और ये हर वर्ष बदलते हैं। कार्यक्रम देखें, फिर स्थानीय स्तर पर पुष्टि करें।",
      },
      {
        q: "क्या बाहर के लोग शामिल हो सकते हैं?",
        a: "गाँव के उत्सव धार्मिक और पारिवारिक अवसर हैं, प्रदर्शन नहीं। आगंतुकों का अक्सर स्वागत होता है, पर हो सके तो गाँव के किसी मेज़बान के साथ जाएँ और उनका अनुसरण करें।",
      },
      {
        q: "कौन से फूल चुने जाते हैं?",
        a: "विवरणों में सबसे पहले लादरा का नाम आता है। 2024 के एक अध्ययन में उसके सर्वेक्षण वाले गाँवों में 47 प्रकार के पौधे दर्ज हुए, जिनमें ब्रह्म कमल (सॉसुरिया ओबवलाटा) सबसे अधिक प्रयोग होने वालों में है।",
      },
      {
        q: "क्या उख्यांग और रौलाने एक ही हैं?",
        a: "नहीं। रौलाने सर्दियों के अंत में कल्पा, कोठी और आसपास के गाँवों में मनाया जाने वाला अलग त्योहार है। उख्यांग शरद ऋतु का फूलों का त्योहार है।",
      },
    ],
    noteTitle: "इस साइट के बारे में",
    noteBody:
      "त्योहार का विवरण गाँव-गाँव में अलग है। जानकारी मिलने पर ये पृष्ठ सुधारे जाते हैं, और त्योहार मनाने वाले लोगों के सुझावों का स्वागत है।",
  },
  footer: {
    line: "किन्नौर के लिए स्नेह से बनाया गया।",
  },
  notFound: {
    title: "पृष्ठ नहीं मिला",
    body: "आप जिस पृष्ठ को खोज रहे हैं वह मौजूद नहीं है।",
    home: "मुख्य पृष्ठ पर जाएँ",
  },
  loading: "लोड हो रहा है…",
};

const dictionaries: Record<Locale, Dictionary> = { en, hi };

/** The locale of the current request, from the /[lang] URL segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary() {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
