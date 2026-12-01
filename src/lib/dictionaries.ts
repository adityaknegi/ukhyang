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
    title: "Ukhyang, when the mountains come down in flowers",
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
    dates: "Festival dates",
    photos: "Photos",
    empty: "Villages will appear here soon.",
    back: "All villages",
  },
  schedule: {
    title: "Festival schedule",
    lead: "Dates are set by each village and can change. Confirm locally before you travel.",
    confirmed: "Confirmed",
    tentative: "Tentative",
    empty: "No dates have been announced yet.",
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
    title: "उख्यांग, जब पहाड़ फूलों के साथ गाँव उतरते हैं",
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
    dates: "त्योहार की तिथियाँ",
    photos: "चित्र",
    empty: "गाँवों की जानकारी जल्द यहाँ आएगी।",
    back: "सभी गाँव",
  },
  schedule: {
    title: "त्योहार का कार्यक्रम",
    lead: "तिथियाँ हर गाँव स्वयं तय करता है और वे बदल सकती हैं। यात्रा से पहले स्थानीय स्तर पर पुष्टि करें।",
    confirmed: "पुष्ट",
    tentative: "संभावित",
    empty: "अभी कोई तिथि घोषित नहीं हुई है।",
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
