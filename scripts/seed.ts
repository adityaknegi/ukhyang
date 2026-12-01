// Adds starter content: npm run db:seed
// Villages are added published; the intro blog post is added as a draft.
// Safe to run again; anything you have edited in /admin is left untouched.
//
// The text was compiled from published articles, which disagree with each
// other in places. Correct it from local knowledge in /admin.
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { articles, villages } from "../src/db/schema";
import { databaseUrl } from "./env";

const REVIEW_NOTE =
  "> **Draft.** Compiled from published articles. Please check every detail with people from the village before publishing, then delete this note.";

const CONFIRM = "Dates change every year. Check the schedule, and confirm with the village before travelling.";

const villageDrafts = [
  {
    slug: "ribba",
    nameEn: "Ribba",
    nameHi: "रिब्बा",
    summaryEn:
      "A village with a traditional seven-day Ukhyang, with its own songs, dances and ritual foods.",
    summaryHi: "सात दिन के पारंपरिक उख्यांग वाला गाँव, जिसके अपने गीत, नृत्य और अनुष्ठानिक भोजन हैं।",
    descriptionEn: `Ribba has one of the best documented Ukhyang celebrations. A 2024 study of the festival records a traditional seven-day sequence here, from 16 to 22 September.

## Songs and dances

The study names **Yam Kayang** and **Jagro** as parts of the Ribba sequence. These names belong to Ribba and should not be assumed for other villages.

## Ritual foods

Foods are made for the festival from buckwheat, wheat and barley: **Dhu** (salted, from buckwheat), **Posat** (sweet, from wheat) and **Pya** (from barley). Ancestors are remembered with offerings of food and drink.

${CONFIRM}`,
  },
  {
    slug: "moorang",
    nameEn: "Moorang",
    nameHi: "मूरंग",
    summaryEn:
      "A village on the left bank of the Sutlej, below an old fort, where the flower gatherers climb to the high kanda.",
    summaryHi: "सतलुज के बाएँ किनारे पर पुराने किले के नीचे बसा गाँव, जहाँ फूल चुनने वाले ऊँचे कंडे तक चढ़ते हैं।",
    descriptionEn: `Moorang lies on the left bank of the Sutlej, among apricot orchards, below an old fort that local tradition links to the Pandavas. The ark of the village deity is kept in the fort.

## Ukhyang in Moorang

A 2024 study of the festival lists Moorang among the villages where the flower gatherers climb to the high places called **kanda** to collect the flowers.

## Visiting

Moorang is in Pooh block, close to the border. Visitors from outside may need a Protected Area Permit, so check before you travel.

${CONFIRM}`,
  },
  {
    slug: "sapni",
    nameEn: "Sapni",
    nameHi: "सापनी",
    summaryEn:
      "A village whose Ukhyang runs for five days and includes the Nagess Kayang dance.",
    summaryHi: "एक गाँव जहाँ उख्यांग पाँच दिन चलता है और नागेस कायंग नृत्य होता है।",
    descriptionEn: `Sapni keeps Ukhyang in its own way, as every Kinnauri village does. An account written from the village describes the festival running for five days, longer than in many other villages, with a dance ritual called **Nagess Kayang**.

${CONFIRM}`,
  },
  {
    slug: "sangla",
    nameEn: "Sangla",
    nameHi: "सांगला",
    summaryEn:
      "The main village of the Baspa valley, where the district administration has also hosted a three-day Ukhyang event.",
    summaryHi: "बस्पा घाटी का मुख्य गाँव, जहाँ ज़िला प्रशासन ने तीन दिवसीय उख्यांग उत्सव भी आयोजित किया है।",
    descriptionEn: `Sangla is the largest village of the Baspa valley and one of the places most often named for Ukhyang.

Alongside the village's own observance, the Kinnaur administration has organised a three-day Ukhyang festival in the Sangla valley, with a food festival and a Kisan Mela, to bring visitors to the region.

${CONFIRM}`,
  },
  {
    slug: "kamru",
    nameEn: "Kamru",
    nameHi: "कामरू",
    summaryEn:
      "The old fort village above Sangla, once the seat of the Bushahr rulers.",
    summaryHi: "सांगला के ऊपर पुराने किले वाला गाँव, जो कभी बुशहर के शासकों की गद्दी था।",
    descriptionEn: `Kamru stands above Sangla, around a tower fort that was once the seat of the rulers of Bushahr. Written accounts of Ukhyang in the Baspa valley often centre on Kamru and its deity.

${CONFIRM}`,
  },
  {
    slug: "rakcham",
    nameEn: "Rakcham",
    nameHi: "रकछम",
    summaryEn:
      "A village between Sangla and Chitkul in the Baspa valley, often named as a place to see the festival.",
    summaryHi: "बस्पा घाटी में सांगला और छितकुल के बीच का गाँव, जिसे त्योहार देखने की जगह के रूप में अक्सर बताया जाता है।",
    descriptionEn: `Rakcham lies between Sangla and Chitkul in the upper Baspa valley. Travel writers name it, with Sangla and Kalpa, among the places where Ukhyang is best seen.

${CONFIRM}`,
  },
  {
    slug: "kalpa",
    nameEn: "Kalpa",
    nameHi: "कल्पा",
    summaryEn:
      "Facing the Kinner Kailash range above Reckong Peo, and a common base for visitors during the festival.",
    summaryHi: "रिकांग पिओ के ऊपर किन्नर कैलाश के सामने बसा गाँव, जो त्योहार के दौरान आगंतुकों का सामान्य ठिकाना है।",
    descriptionEn: `Kalpa sits above Reckong Peo, the district headquarters, about 235 km by road from Shimla, facing the Kinner Kailash range. Travel accounts place its Ukhyang around mid-September, but no fixed date is published.

${CONFIRM}`,
  },
];

const articleDraft = {
  slug: "what-is-ukhyang",
  titleEn: "What is Ukhyang?",
  titleHi: "उख्यांग क्या है?",
  excerptEn:
    "An introduction to Kinnaur's flower festival: the climb for the flowers, the offering, and why every village keeps its own dates.",
  excerptHi:
    "किन्नौर के फूलों के त्योहार का परिचय: फूलों के लिए चढ़ाई, अर्पण, और हर गाँव की अपनी तिथियाँ क्यों होती हैं।",
  bodyEn: `${REVIEW_NOTE}

Ukhyang, also written Ukhayang and known as Fulaich, Phulaich or Flaich, is the flower festival of Kinnaur district in Himachal Pradesh. The name is usually translated as "watching the flowers".

## When it happens

There is no single date. Each village sets its own days, and they change from year to year. Most accounts place the festival in September, in the Hindu month of Bhadrapada, as the monsoon ends and the harvest begins. A 2024 study recorded celebrations across the district between 10 August and 26 October.

## The climb for the flowers

The village chooses who will go up. The party climbs to the high meadows, called *kanda* in some villages, and gathers wild flowers. The same study counted 47 plant species used across the villages it covered, with the brahma kamal (*Saussurea obvallata*) used widely. Some parties return the same day and others stay out for nights.

## The offering

The gatherers are welcomed back with drums. The flowers are offered to the deity first and only then shared out, to be worn on caps and on the pockets of woollen coats. In many villages the deity is carried out in a palanquin, and the deity's oracle may speak about the weather and harvest of the coming year.

## Remembering the dead

Ukhyang is also a time to remember ancestors. Food is offered in their memory before anyone eats, and a share is given away.

## Dance and song

The village dances together in slow circle dances that can go on for hours, with songs kept for the festival.

## If you visit

- Dates shift, so confirm with the village or your host before travelling.
- Ask before photographing people, the deity or any ritual, and before entering a temple courtyard.
- Do not pick flowers or follow the gatherers up without being invited.
- Some villages near the border need a Protected Area Permit.`,
  bodyHi: "",
};

async function main() {
  const client = postgres(databaseUrl(), { max: 1 });
  const db = drizzle({ client });

  // New villages are added published. A village that already exists is only
  // refreshed if it is still an untouched draft from an earlier seed, so
  // anything edited in /admin is never overwritten.
  const addedVillages = await db
    .insert(villages)
    .values(villageDrafts.map((v) => ({ ...v, published: true })))
    .onConflictDoUpdate({
      target: villages.slug,
      set: {
        summaryEn: sql`excluded.summary_en`,
        summaryHi: sql`excluded.summary_hi`,
        descriptionEn: sql`excluded.description_en`,
        published: true,
      },
      setWhere: sql`${villages.published} = false and ${villages.descriptionEn} like '> **Draft.**%'`,
    })
    .returning({ slug: villages.slug });

  const addedArticles = await db
    .insert(articles)
    .values({ ...articleDraft, published: false })
    .onConflictDoNothing({ target: articles.slug })
    .returning({ slug: articles.slug });

  await client.end();
  console.log(
    `Added or refreshed ${addedVillages.length} village(s): ${addedVillages.map((v) => v.slug).join(", ") || "none"}. ` +
      `Added ${addedArticles.length} draft post(s).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
