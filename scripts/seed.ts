// Adds starter content: npm run db:seed
// Villages are added published; blog posts are added as drafts. Photos are
// freely licensed images from Wikimedia Commons, credited and linked.
//
// Safe to run again. On a village or post that already exists, only empty
// fields are filled in (deity, Hindi text), so nothing edited in /admin is
// overwritten. To replace the seeded text completely, including your edits
// to these rows, run: npm run db:seed -- --refresh
//
// The text was compiled from published articles, which disagree with each
// other in places. Correct it from local knowledge in /admin.
import { sql, type AnyColumn } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { articles, photos, villages } from "../src/db/schema";
import { databaseUrl } from "./env";

const refresh = process.argv.includes("--refresh");

const REVIEW_NOTE =
  "> **Draft.** Compiled from published articles. Please check every detail with people from the village before publishing, then delete this note.";
const REVIEW_NOTE_HI =
  "> **मसौदा।** प्रकाशित लेखों से संकलित। प्रकाशित करने से पहले हर बात गाँव के लोगों से जाँच लें, फिर यह टिप्पणी हटा दें।";

const CONFIRM =
  "Dates change every year. Check the schedule, and confirm with the village before travelling.";
const CONFIRM_HI =
  "तिथियाँ हर वर्ष बदलती हैं। कार्यक्रम देखें, और यात्रा से पहले गाँव से पुष्टि करें।";

const villageDrafts = [
  {
    slug: "ribba",
    nameEn: "Ribba",
    nameHi: "रिब्बा",
    deityEn: "",
    deityHi: "",
    summaryEn:
      "A vineyard village above the Sutlej with a traditional seven-day Ukhyang, its own songs, dances and ritual foods.",
    summaryHi:
      "सतलुज के ऊपर अंगूर के बागों वाला गाँव, जहाँ सात दिन का पारंपरिक उख्यांग अपने गीतों, नृत्यों और अनुष्ठानिक भोजन के साथ मनाया जाता है।",
    descriptionEn: `Ribba lies above the Sutlej on the road from Reckong Peo towards Pooh, and has one of the best documented Ukhyang celebrations.

## At a glance

- **Where:** on NH-5 beyond Reckong Peo, towards Pooh
- **Height:** about 2,745 m (sources vary)
- **Also called:** Rirang, a name linked to the chilgoza pine
- **Known for:** vineyards and home-made grape spirit

## Grapes and wine

Ribba is known across Kinnaur for its high-altitude grapes. Families make a grape spirit called **angoori** and a lighter wine, **shudang**, mostly for their own use, for rituals and for weddings rather than for sale. One account describes grape wine and flowers being offered together at the temple of the village deity, named there as **Kasuraj**; this needs confirming locally.

## Ukhyang in Ribba

A 2024 study of the festival records a traditional seven-day sequence here, from 16 to 22 September.

- **Songs and dances:** the study names **Yam Kayang** and **Jagro** as parts of the Ribba sequence. These names belong to Ribba and should not be assumed for other villages.
- **Ritual foods:** made from buckwheat, wheat and barley: **Dhu** (salted, from buckwheat), **Posat** (sweet, from wheat) and **Pya** (from barley).
- **Ancestors** are remembered with offerings of food and drink before the village eats.

${CONFIRM}`,
    descriptionHi: `रिब्बा रिकांग पिओ से पूह की ओर जाने वाली सड़क पर सतलुज के ऊपर बसा है, और यहाँ का उख्यांग सबसे अच्छे ढंग से दर्ज उत्सवों में से है।

## एक नज़र में

- **कहाँ:** राष्ट्रीय राजमार्ग 5 पर, रिकांग पिओ से आगे पूह की ओर
- **ऊँचाई:** लगभग 2,745 मीटर (स्रोतों में अंतर है)
- **दूसरा नाम:** रिरंग, जिसे चिलगोज़ा चीड़ से जोड़ा जाता है
- **प्रसिद्ध:** अंगूर के बाग और घर में बनी अंगूरी

## अंगूर और मदिरा

रिब्बा पूरे किन्नौर में ऊँचाई पर उगने वाले अपने अंगूरों के लिए जाना जाता है। परिवार **अंगूरी** नाम की मदिरा और हल्की **शुदंग** बनाते हैं, अधिकतर अपने उपयोग, अनुष्ठानों और विवाहों के लिए, बेचने के लिए नहीं। एक विवरण के अनुसार ग्राम देवता, जिनका नाम वहाँ **कसुराज** बताया गया है, के मंदिर में अंगूर की मदिरा और फूल साथ चढ़ाए जाते हैं; इसकी स्थानीय पुष्टि आवश्यक है।

## रिब्बा में उख्यांग

2024 के एक अध्ययन के अनुसार यहाँ पारंपरिक रूप से 16 से 22 सितंबर तक सात दिन का क्रम चलता है।

- **गीत और नृत्य:** अध्ययन में **याम कायंग** और **जागरो** को रिब्बा के क्रम का हिस्सा बताया गया है। ये नाम रिब्बा के हैं; इन्हें दूसरे गाँवों पर लागू न मानें।
- **अनुष्ठानिक भोजन:** कुट्टू, गेहूँ और जौ से: **धु** (कुट्टू से, नमकीन), **पोसट** (गेहूँ से, मीठा) और **प्या** (जौ से)।
- गाँव के खाने से पहले **पूर्वजों** को भोजन और पेय अर्पित करके याद किया जाता है।

${CONFIRM_HI}`,
  },
  {
    slug: "moorang",
    nameEn: "Moorang",
    nameHi: "मूरंग",
    deityEn: "Ormig Devta",
    deityHi: "ओरमिग देवता",
    summaryEn:
      "An apricot village on the left bank of the Sutlej, below a fort said to be built by the Pandavas, where Ormig Devta's ark is kept.",
    summaryHi:
      "सतलुज के बाएँ किनारे पर खुबानी के बागों वाला गाँव, पांडवों के बनाए माने जाने वाले किले के नीचे, जहाँ ओरमिग देवता का रथ रखा जाता है।",
    descriptionEn: `Moorang lies on the left bank of the Sutlej, among apricot orchards, below an old fort that local tradition links to the Pandavas.

## At a glance

- **Where:** Pooh block, about 39 km beyond Kalpa
- **Deity:** Ormig Devta (also written Urmig or Umrig)
- **Known for:** the Pandava fort, and apricot blossom in April
- **Permits:** foreign visitors need a Protected Area Permit

## The fort and the deity

The fort, now partly in ruins, houses **Ormig Devta**, the reigning deity of the village. His ark is said to be made of gold, brass and silver and to carry **18 faces**, which tradition links to the 18 days of the Mahabharata war. The ark stays in the fort and is brought out for festivals. Accounts also name three satellite shrines, at Thwaring, Garmang and Shilling, a Badrinath temple in the village, and an image of Kamakhya Devi said to have been brought from Assam centuries ago.

## Ukhyang in Moorang

A 2024 study of the festival lists Moorang among the villages where the flower gatherers climb to the high places called **kanda** to collect the flowers. Recordings of Moorang's Phulaich show Ormig Devta brought out to dance, together with the goddess Chandika.

${CONFIRM}`,
    descriptionHi: `मूरंग सतलुज के बाएँ किनारे पर खुबानी के बागों के बीच, एक पुराने किले के नीचे बसा है, जिसे स्थानीय परंपरा पांडवों से जोड़ती है।

## एक नज़र में

- **कहाँ:** पूह खंड, कल्पा से लगभग 39 किमी आगे
- **देवता:** ओरमिग देवता (उरमिग या उमरिग भी लिखा जाता है)
- **प्रसिद्ध:** पांडवों का किला, और अप्रैल में खुबानी के फूल
- **परमिट:** विदेशी आगंतुकों को संरक्षित क्षेत्र परमिट चाहिए

## किला और देवता

किला, जो अब कुछ हद तक खंडहर है, गाँव के प्रमुख देवता **ओरमिग देवता** का स्थान है। उनका रथ सोने, पीतल और चाँदी का बताया जाता है, जिस पर **18 मुख** हैं, जिन्हें परंपरा महाभारत युद्ध के 18 दिनों से जोड़ती है। रथ किले में रहता है और त्योहारों पर बाहर लाया जाता है। विवरणों में थ्वारिंग, गरमांग और शिलिंग में तीन सहायक मंदिरों, गाँव में बद्रीनाथ मंदिर, और सदियों पहले असम से लाई गई मानी जाने वाली कामाख्या देवी की प्रतिमा का भी उल्लेख है।

## मूरंग में उख्यांग

2024 के एक अध्ययन में मूरंग उन गाँवों में गिना गया है जहाँ फूल चुनने वाले **कंडा** कहे जाने वाले ऊँचे स्थानों तक चढ़ते हैं। मूरंग के फुलैच की रिकॉर्डिंग में ओरमिग देवता को देवी चंडिका के साथ नाचने के लिए बाहर लाया जाता दिखता है।

${CONFIRM_HI}`,
  },
  {
    slug: "sapni",
    nameEn: "Sapni",
    nameHi: "सापनी",
    deityEn: "",
    deityHi: "",
    summaryEn:
      "A village of the Sangla valley, home of the Piri Nages temple, whose Ukhyang runs for five days with the Nagess Kayang dance.",
    summaryHi:
      "सांगला घाटी का गाँव और पिरी नागेस मंदिर का स्थान, जहाँ उख्यांग पाँच दिन चलता है और नागेस कायंग नृत्य होता है।",
    descriptionEn: `Sapni is a village of Sangla tehsil, in Kamru panchayat, about 40 km by road from Reckong Peo.

## At a glance

- **Where:** the Sangla (Baspa) valley
- **Temple:** Piri Nages (also written Piryo Nages)
- **Ukhyang:** five days, longer than the two days kept in many villages

## Piri Nages

The village temple of **Piri Nages** is one of the temples of the Sangla valley, listed alongside the Bering Nag temple of Sangla.

## Ukhyang in Sapni

An account written from the village describes the festival running for five days, with a dance ritual called **Nagess Kayang**, in which the village deities are carried out to dance among the people.

${CONFIRM}`,
    descriptionHi: `सापनी सांगला तहसील की कामरू पंचायत का गाँव है, जो रिकांग पिओ से सड़क मार्ग से लगभग 40 किमी दूर है।

## एक नज़र में

- **कहाँ:** सांगला (बस्पा) घाटी
- **मंदिर:** पिरी नागेस (पिर्यो नागेस भी लिखा जाता है)
- **उख्यांग:** पाँच दिन, कई गाँवों के दो दिनों से अधिक

## पिरी नागेस

गाँव का **पिरी नागेस** मंदिर सांगला घाटी के मंदिरों में से है, जिसका नाम सांगला के बेरिंग नाग मंदिर के साथ लिया जाता है।

## सापनी में उख्यांग

गाँव से लिखे गए एक विवरण के अनुसार यहाँ त्योहार पाँच दिन चलता है, जिसमें **नागेस कायंग** नाम का नृत्य अनुष्ठान होता है, जिसमें देवी-देवता लोगों के बीच नाचने के लिए बाहर लाए जाते हैं।

${CONFIRM_HI}`,
  },
  {
    slug: "sangla",
    nameEn: "Sangla",
    nameHi: "सांगला",
    deityEn: "Bering Nag",
    deityHi: "बेरिंग नाग",
    summaryEn:
      "The main village of the Baspa valley, home of the Bering Nag temple, where the district administration has also hosted a three-day Ukhyang event.",
    summaryHi:
      "बस्पा घाटी का मुख्य गाँव और बेरिंग नाग मंदिर का स्थान, जहाँ ज़िला प्रशासन ने तीन दिवसीय उख्यांग उत्सव भी आयोजित किया है।",
    descriptionEn: `Sangla is the largest village of the Baspa valley and one of the places most often named for Ukhyang.

## At a glance

- **Where:** the Baspa valley, about 38 km from Reckong Peo; the road leaves NH-5 at Karcham
- **Height:** about 2,650 m
- **Deity:** Bering Nag
- **Known for:** apple orchards along the Baspa, and the fort village of [Kamru](/en/villages/kamru) just above

## Bering Nag

The village deity is **Bering Nag**, whose pagoda-style temple of wood and stone stands in the old lower town. Some accounts identify the deity with Jagas, a form of Shiva. Travel guides describe the temple's Fulaich fair, in September, as the busiest time of its year, when flowers gathered on the hillsides are brought together in the village square. Some accounts ask women to cover their heads inside the temple; follow your hosts.

## The valley

Valley tradition says the Baspa valley was once a lake that was drained. Sangla's history is bound up with Kamru, the first seat of the Bushahr kings. Today the valley floor is given over to apple orchards, and there is a small Buddhist monastery in the village.

## The district festival

Alongside the village's own observance, the Kinnaur administration has organised a three-day Ukhyang festival in the Sangla valley, with a food festival and a Kisan Mela, to bring visitors to the region.

${CONFIRM}`,
    descriptionHi: `सांगला बस्पा घाटी का सबसे बड़ा गाँव है और उख्यांग के लिए सबसे अधिक बताई जाने वाली जगहों में से है।

## एक नज़र में

- **कहाँ:** बस्पा घाटी, रिकांग पिओ से लगभग 38 किमी; सड़क करछम में राष्ट्रीय राजमार्ग 5 से अलग होती है
- **ऊँचाई:** लगभग 2,650 मीटर
- **देवता:** बेरिंग नाग
- **प्रसिद्ध:** बस्पा किनारे सेब के बाग, और ठीक ऊपर किले वाला गाँव [कामरू](/hi/villages/kamru)

## बेरिंग नाग

ग्राम देवता **बेरिंग नाग** हैं, जिनका लकड़ी और पत्थर का पैगोडा शैली का मंदिर पुराने निचले कस्बे में है। कुछ विवरण देवता को शिव के रूप जगस से जोड़ते हैं। यात्रा विवरणों के अनुसार सितंबर में मंदिर का फुलैच मेला साल का सबसे बड़ा अवसर होता है, जब ढलानों से चुने गए फूल गाँव के चौक में इकट्ठे किए जाते हैं। कुछ विवरणों के अनुसार मंदिर के भीतर महिलाओं को सिर ढकना होता है; अपने मेज़बानों का अनुसरण करें।

## घाटी

घाटी की परंपरा कहती है कि बस्पा घाटी कभी एक झील थी, जिसका पानी निकाल दिया गया। सांगला का इतिहास बुशहर राजाओं की पहली गद्दी कामरू से जुड़ा है। आज घाटी में सेब के बाग फैले हैं, और गाँव में एक छोटा बौद्ध मठ भी है।

## ज़िला स्तर का उत्सव

गाँव के अपने उत्सव के साथ-साथ किन्नौर प्रशासन ने पर्यटकों को आकर्षित करने के लिए सांगला घाटी में तीन दिवसीय उख्यांग उत्सव भी आयोजित किया है, जिसमें खाद्य उत्सव और किसान मेला शामिल थे।

${CONFIRM_HI}`,
  },
  {
    slug: "kamru",
    nameEn: "Kamru",
    nameHi: "कामरू",
    deityEn: "Badri Narayan",
    deityHi: "बद्री नारायण",
    summaryEn:
      "The old fort village above Sangla, first seat of the Bushahr kings, with the goddess Kamakhya in its tower.",
    summaryHi:
      "सांगला के ऊपर पुराने किले वाला गाँव, बुशहर राजाओं की पहली गद्दी, जिसके बुर्ज में देवी कामाख्या विराजती हैं।",
    descriptionEn: `Kamru stands about 2 km above Sangla, around a tower fort of wood and stone. Written accounts of Ukhyang in the Baspa valley often centre on Kamru and its deity.

## At a glance

- **Where:** above [Sangla](/en/villages/sangla), in the Baspa valley
- **Deity:** Badri Narayan
- **Known for:** the tower fort, and the shrine of Kamakhya Devi
- **Old name:** Mone, according to the village priests

## The Bushahr kings

Kamru was the first seat of the Bushahr dynasty, which ruled from here for centuries before moving its capital to Sarahan and, in the early 20th century, to Rampur. Some say the fort was built by the Pandavas; others credit the early Bushahr kings. It rises five to seven storeys, depending on the account.

## Kamakhya and Badri Narayan

The upper floors of the fort hold a shrine of **Kamakhya Devi**. Local belief holds that her image was brought from Guwahati in Assam, and the priests say the village took its present name from her. The village itself is under the protection of **Badri Narayan**, believed to be the brother of Badrinath of Uttarakhand, whose temple is said to date to the 15th century. Valley folklore also makes the deity of Kamru the husband of Mathi, the goddess of Chitkul. The main gate of the village carries an image of the Buddha.

## Ukhyang in Kamru

One account describes the village oracle leading the worship in the meadows before the flower party comes down to Kamru singing Ukhyang songs.

${CONFIRM}`,
    descriptionHi: `कामरू सांगला से लगभग 2 किमी ऊपर लकड़ी और पत्थर के बुर्जनुमा किले के चारों ओर बसा है। बस्पा घाटी के उख्यांग के लिखित विवरण अक्सर कामरू और उसके देवता के इर्द-गिर्द होते हैं।

## एक नज़र में

- **कहाँ:** बस्पा घाटी में [सांगला](/hi/villages/sangla) के ऊपर
- **देवता:** बद्री नारायण
- **प्रसिद्ध:** बुर्जनुमा किला, और कामाख्या देवी का मंदिर
- **पुराना नाम:** गाँव के पुजारियों के अनुसार मोने

## बुशहर के राजा

कामरू बुशहर राजवंश की पहली गद्दी था, जिसने सदियों तक यहाँ से राज किया और फिर राजधानी सराहन और 20वीं सदी की शुरुआत में रामपुर ले गया। कुछ लोग किले को पांडवों का बनाया मानते हैं; दूसरे इसे शुरुआती बुशहर राजाओं का बताते हैं। विवरणों के अनुसार यह पाँच से सात मंज़िल ऊँचा है।

## कामाख्या और बद्री नारायण

किले की ऊपरी मंज़िलों पर **कामाख्या देवी** का मंदिर है। स्थानीय मान्यता है कि उनकी प्रतिमा असम के गुवाहाटी से लाई गई, और पुजारियों के अनुसार गाँव का वर्तमान नाम उन्हीं से पड़ा। गाँव **बद्री नारायण** के संरक्षण में है, जिन्हें उत्तराखंड के बद्रीनाथ का भाई माना जाता है, और जिनका मंदिर 15वीं सदी का बताया जाता है। घाटी की लोककथा कामरू के देवता को छितकुल की देवी माथी का पति भी बताती है। गाँव के मुख्य द्वार पर बुद्ध की प्रतिमा है।

## कामरू में उख्यांग

एक विवरण के अनुसार बुग्यालों में पूजा गाँव का गूर करवाता है, जिसके बाद फूलों का दल उख्यांग के गीत गाते हुए कामरू उतरता है।

${CONFIRM_HI}`,
  },
  {
    slug: "rakcham",
    nameEn: "Rakcham",
    nameHi: "रकछम",
    deityEn: "",
    deityHi: "",
    summaryEn:
      "The \"stone bridge\" village between Sangla and Chitkul in the upper Baspa valley, often named as a place to see the festival.",
    summaryHi:
      "ऊपरी बस्पा घाटी में सांगला और छितकुल के बीच \"पत्थर के पुल\" वाला गाँव, जिसे त्योहार देखने की जगह के रूप में अक्सर बताया जाता है।",
    descriptionEn: `Rakcham lies on the Baspa river between Sangla and Chitkul, about 28 km by road above Sangla. Travel writers name it, with Sangla and Kalpa, among the places where Ukhyang is best seen.

## At a glance

- **Where:** the upper Baspa valley
- **Height:** about 3,050 m (sources give 2,900 to 3,115 m)
- **Name:** *rak*, stone, and *cham*, bridge, in the local dialect

## The stone bridge

Village tradition says a natural bridge of stone once crossed the Baspa here, and gave Rakcham its name. Some of its families still move with their flocks between seasons, and accounts describe the village as partly nomadic.

## Temples

Two temples stand at the heart of the village, one of Shiva and one of the goddess, given in different accounts as Kali or Bhagwati. Valley folklore also names **Shamshare Devta** (the spelling varies) as a deity of Rakcham and a nephew of Mathi of Chitkul; this needs confirming locally.

${CONFIRM}`,
    descriptionHi: `रकछम बस्पा नदी के किनारे सांगला और छितकुल के बीच, सांगला से सड़क मार्ग से लगभग 28 किमी ऊपर बसा है। यात्रा लेखक इसे सांगला और कल्पा के साथ उन जगहों में गिनते हैं जहाँ उख्यांग सबसे अच्छी तरह देखा जा सकता है।

## एक नज़र में

- **कहाँ:** ऊपरी बस्पा घाटी
- **ऊँचाई:** लगभग 3,050 मीटर (स्रोतों में 2,900 से 3,115 मीटर)
- **नाम:** स्थानीय बोली में *रक*, पत्थर, और *छम*, पुल

## पत्थर का पुल

गाँव की परंपरा कहती है कि यहाँ कभी बस्पा पर पत्थर का एक प्राकृतिक पुल था, जिससे रकछम का नाम पड़ा। इसके कुछ परिवार आज भी मौसम के साथ अपने रेवड़ लेकर चलते हैं, और विवरण गाँव को आंशिक रूप से घुमंतू बताते हैं।

## मंदिर

गाँव के बीच दो मंदिर हैं, एक शिव का और एक देवी का, जिन्हें अलग-अलग विवरणों में काली या भगवती बताया गया है। घाटी की लोककथा में **शमशेर देवता** (वर्तनी अलग-अलग मिलती है) को भी रकछम का देवता और छितकुल की माथी देवी का भतीजा बताया गया है; इसकी स्थानीय पुष्टि आवश्यक है।

${CONFIRM_HI}`,
  },
  {
    slug: "kalpa",
    nameEn: "Kalpa",
    nameHi: "कल्पा",
    deityEn: "",
    deityHi: "",
    summaryEn:
      "Facing the Kinner Kailash range above Reckong Peo, once a stop on the Hindustan–Tibet road, and a common base for visitors during the festival.",
    summaryHi:
      "रिकांग पिओ के ऊपर किन्नर कैलाश के सामने बसा गाँव, जो कभी हिंदुस्तान–तिब्बत मार्ग का पड़ाव था और त्योहार के दौरान आगंतुकों का सामान्य ठिकाना है।",
    descriptionEn: `Kalpa sits above Reckong Peo, the district headquarters, about 235 km by road from Shimla, facing the Kinner Kailash range. Travel accounts place its Ukhyang around mid-September, but no fixed date is published.

## At a glance

- **Where:** above Reckong Peo
- **Height:** about 2,960 m
- **Old name:** Chini, still used for the old part of the village
- **Known for:** the view of Kinner Kailash, apple orchards and chilgoza pine forests

## History

Kalpa was a stop for traders on the old Hindustan–Tibet road. Its old quarter, still called Chini, keeps the **Hu-Bu-Lan-Kar** monastery, traditionally linked to the translator Rinchen Zangpo (950–1055). The present building was rebuilt after a fire in 1959.

## Temples

At the heart of the village is the carved wooden temple of **Narayan-Nagini**. Sources disagree about which deity presides there. The temple of Chandika Devi at neighbouring [Kothi](/en/villages/kothi) is a short way below.

## Orchards and pines

The slopes around Kalpa are planted with apples, chiefly Royal Delicious and Golden, and above them grow rare chilgoza pines, whose nuts are a prized local crop.

${CONFIRM}`,
    descriptionHi: `कल्पा ज़िला मुख्यालय रिकांग पिओ के ऊपर, शिमला से सड़क मार्ग से लगभग 235 किमी दूर, किन्नर कैलाश के सामने बसा है। यात्रा विवरण यहाँ के उख्यांग को सितंबर के मध्य में बताते हैं, पर कोई तय तिथि प्रकाशित नहीं होती।

## एक नज़र में

- **कहाँ:** रिकांग पिओ के ऊपर
- **ऊँचाई:** लगभग 2,960 मीटर
- **पुराना नाम:** चीनी, जो आज भी गाँव के पुराने हिस्से के लिए प्रयोग होता है
- **प्रसिद्ध:** किन्नर कैलाश का दृश्य, सेब के बाग और चिलगोज़ा के जंगल

## इतिहास

कल्पा पुरानी हिंदुस्तान–तिब्बत सड़क पर व्यापारियों का पड़ाव था। इसके पुराने हिस्से चीनी में **हू-बू-लान-कार** मठ है, जिसे परंपरा अनुवादक रिनचेन ज़ांगपो (950–1055) से जोड़ती है। वर्तमान भवन 1959 की आग के बाद फिर से बना।

## मंदिर

गाँव के बीच में **नारायण-नागिनी** का नक्काशीदार लकड़ी का मंदिर है। वहाँ के प्रमुख देवता के बारे में स्रोतों में मतभेद है। पड़ोसी [कोठी](/hi/villages/kothi) में चंडिका देवी का मंदिर थोड़ी ही दूरी पर नीचे है।

## बाग और चीड़

कल्पा की ढलानों पर सेब, मुख्यतः रॉयल डिलीशियस और गोल्डन, उगाए जाते हैं, और उनके ऊपर दुर्लभ चिलगोज़ा चीड़ हैं, जिनके बीज यहाँ की कीमती फ़सल हैं।

${CONFIRM_HI}`,
  },
  {
    slug: "kothi",
    nameEn: "Kothi",
    nameHi: "कोठी",
    deityEn: "Chandika Devi",
    deityHi: "चंडिका देवी",
    summaryEn:
      "A village between Kalpa and Reckong Peo, home of Chandika Devi, held to be among the most powerful deities of Kinnaur.",
    summaryHi:
      "कल्पा और रिकांग पिओ के बीच का गाँव, जहाँ किन्नौर की सबसे शक्तिशाली मानी जाने वाली देवी चंडिका का मंदिर है।",
    descriptionEn: `Kothi lies just below Kalpa, about 3 to 5 km from Reckong Peo. It is named in accounts of Ukhyang across the district.

## At a glance

- **Where:** between Reckong Peo and [Kalpa](/en/villages/kalpa)
- **Deity:** Chandika Devi, sometimes called Shuwang Chandika
- **Known for:** one of the finest temples in Kinnaur

## Chandika Devi

Kothi is the chief seat of **Chandika Devi**, the protector goddess of Kinnaur, often described as the most powerful deity of the district. One legend makes her the eldest of the eighteen children of Banasura, who won this part of Kinnaur from a demon ruler.

## The temple

The temple has two peaked towers of wood and stone, the older one the taller. Its doors are covered in silver repoussé work with geometric patterns and supernatural figures. The goddess's golden image rides in an ark that is carried, and danced, by four bearers during worship. In the courtyard is an open hall where the goddess's palanquins rest during ceremonies.

## Not to be confused

Kothi also keeps **Raulane**, a separate festival at the end of winter, shared with Kalpa and nearby villages. Ukhyang is the autumn flower festival.

${CONFIRM}`,
    descriptionHi: `कोठी कल्पा के ठीक नीचे, रिकांग पिओ से लगभग 3 से 5 किमी दूर बसा है। ज़िले भर के उख्यांग विवरणों में इसका नाम आता है।

## एक नज़र में

- **कहाँ:** रिकांग पिओ और [कल्पा](/hi/villages/kalpa) के बीच
- **देवी:** चंडिका देवी, जिन्हें कभी-कभी शुवांग चंडिका भी कहा जाता है
- **प्रसिद्ध:** किन्नौर के सबसे सुंदर मंदिरों में से एक

## चंडिका देवी

कोठी किन्नौर की रक्षक देवी **चंडिका देवी** का प्रमुख स्थान है, जिन्हें अक्सर ज़िले की सबसे शक्तिशाली देवी बताया जाता है। एक कथा के अनुसार वे बाणासुर की अठारह संतानों में सबसे बड़ी थीं, जिन्होंने किन्नौर का यह भाग एक असुर शासक से जीता।

## मंदिर

मंदिर के लकड़ी और पत्थर के दो शिखरदार बुर्ज हैं, जिनमें पुराना वाला ऊँचा है। इसके दरवाज़ों पर चाँदी का उभरा हुआ काम है, जिसमें ज्यामितीय आकृतियाँ और अलौकिक रूप बने हैं। देवी की स्वर्ण प्रतिमा एक रथ में विराजती है, जिसे पूजा के समय चार लोग उठाकर नचाते हैं। आँगन में एक खुला मंडप है, जहाँ अनुष्ठानों के समय देवी की पालकियाँ रखी जाती हैं।

## भ्रम न हो

कोठी में **रौलाने** भी मनाया जाता है, जो सर्दियों के अंत का एक अलग त्योहार है और कल्पा तथा आसपास के गाँवों में भी होता है। उख्यांग शरद ऋतु का फूलों का त्योहार है।

${CONFIRM_HI}`,
  },
];

const articleDrafts = [
  {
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

The village dances the **Kayang** together: men and women in a long semicircle around the musicians, moving slowly for hours, with songs kept for the festival. In the *Kayang Mala* form, dancers cross arms and link hands so the line looks like a garland. The music comes from the dhol and nagara drums, the shehnai, and the long karnal and narsingha horns.

## If you visit

- Dates shift, so confirm with the village or your host before travelling.
- Ask before photographing people, the deity or any ritual, and before entering a temple courtyard.
- Do not pick flowers or follow the gatherers up without being invited.
- Some villages near the border need a Protected Area Permit for foreign visitors.`,
    bodyHi: `${REVIEW_NOTE_HI}

उख्यांग, जिसे उखायंग भी लिखा जाता है और फुलैच, फुलाइच या फ्लैच भी कहा जाता है, हिमाचल प्रदेश के किन्नौर ज़िले का फूलों का त्योहार है। इस नाम का अर्थ आमतौर पर "फूलों को देखना" बताया जाता है।

## यह कब होता है

इसकी कोई एक तिथि नहीं है। हर गाँव अपने दिन तय करता है, और ये हर वर्ष बदलते हैं। अधिकतर विवरण इसे सितंबर में, भाद्रपद मास में, मानसून के अंत और फ़सल की शुरुआत के समय बताते हैं। 2024 के एक अध्ययन ने ज़िले भर में 10 अगस्त से 26 अक्टूबर के बीच उत्सव दर्ज किए।

## फूलों के लिए चढ़ाई

गाँव तय करता है कि कौन ऊपर जाएगा। दल ऊँचे बुग्यालों तक चढ़ता है, जिन्हें कुछ गाँवों में *कंडा* कहते हैं, और जंगली फूल चुनता है। उसी अध्ययन में सर्वेक्षण वाले गाँवों में 47 प्रकार के पौधे दर्ज हुए, जिनमें ब्रह्म कमल (*सॉसुरिया ओबवलाटा*) सबसे व्यापक रूप से प्रयोग होता है। कुछ दल उसी दिन लौट आते हैं, कुछ रातें बाहर बिताते हैं।

## अर्पण

फूल लाने वालों का ढोल के साथ स्वागत होता है। फूल पहले देवता को चढ़ते हैं और उसके बाद ही बाँटे जाते हैं, ताकि टोपियों और ऊनी कोट की जेबों पर सजाए जा सकें। कई गाँवों में देवता को पालकी में बाहर लाया जाता है, और देवता का गूर आने वाले वर्ष के मौसम और फ़सल के बारे में बता सकता है।

## पूर्वजों की याद

उख्यांग पूर्वजों को याद करने का समय भी है। किसी के खाने से पहले उनकी याद में भोजन अर्पित किया जाता है, और उसका एक भाग बाँट दिया जाता है।

## नृत्य और गीत

पूरा गाँव मिलकर **कायंग** नाचता है: स्त्री-पुरुष वादकों के चारों ओर लंबे अर्धवृत्त में घंटों धीरे-धीरे थिरकते हैं, और त्योहार के अपने गीत गाते हैं। *कायंग माला* में नर्तक बाँहें आड़ी करके हाथ जोड़ते हैं, जिससे पंक्ति माला जैसी दिखती है। संगीत ढोल, नगाड़े, शहनाई, और लंबे करनाल व नरसिंगे से आता है।

## यदि आप आएँ

- तिथियाँ बदलती हैं, इसलिए यात्रा से पहले गाँव या अपने मेज़बान से पुष्टि करें।
- लोगों, देवता या किसी अनुष्ठान की तस्वीर लेने से पहले, और मंदिर के आँगन में जाने से पहले अनुमति लें।
- बिना बुलाए फूल न तोड़ें और फूल चुनने वालों के पीछे ऊपर न जाएँ।
- सीमा के पास के कुछ गाँवों के लिए विदेशी आगंतुकों को संरक्षित क्षेत्र परमिट चाहिए।`,
  },
  {
    slug: "visiting-kinnaur-for-ukhyang",
    titleEn: "Visiting Kinnaur for Ukhyang",
    titleHi: "उख्यांग के लिए किन्नौर की यात्रा",
    excerptEn:
      "Roads, permits, weather and how to find out when a village is celebrating: a practical guide for visitors.",
    excerptHi:
      "सड़कें, परमिट, मौसम, और कैसे पता करें कि कोई गाँव कब उत्सव मना रहा है: आगंतुकों के लिए व्यावहारिक जानकारी।",
    bodyEn: `${REVIEW_NOTE}

Ukhyang is not staged for visitors. It is a village's own festival, held on days the village chooses. That makes it rewarding to see, and also hard to plan for. These notes should help.

## When to go

Most villages keep Ukhyang between mid-August and October, with the busiest stretch in the second half of September. Each village fixes its own days, often only a few weeks ahead, and they change from year to year. Check the [schedule](/en/schedule), then confirm with the village or your host.

## Getting there

- **From Shimla:** Reckong Peo, the district headquarters, is about 235 km away on NH-5, the old Hindustan–Tibet road, through Narkanda, Rampur and Wangtu. Allow 7 to 8 hours by car, or 9 to 10 by HRTC bus. Several buses run daily.
- **Kalpa and Kothi** are just above Reckong Peo.
- **Sangla, Kamru and Rakcham:** leave NH-5 at Karcham and drive up the Baspa valley. Sangla is about 38 km from Reckong Peo.
- **Ribba and Moorang** lie further along NH-5 towards Pooh.

## Permits

- **Indian citizens** need only a photo ID, which is checked at police posts on the road.
- **Foreign nationals** need a Protected Area Permit for the areas near the border, including Pooh block beyond Jangi, where Moorang lies. Apply in person at the district offices in Reckong Peo.

Fees and rules change, so check with the Kinnaur district administration before you travel.

## Weather and roads

September days are pleasant, but nights in the higher villages are cold: bring warm layers. Late monsoon landslides can still close stretches of NH-5 for hours or days. Keep a spare day in your plan.

## Where to stay

Stay in a village homestay if you can. Your hosts will know when their village is celebrating, can tell you what is open to visitors, and can introduce you.

## At the festival

- Ask before photographing people, the deity or any ritual.
- Do not pick flowers, and do not follow the gatherers up to the meadows unless invited.
- Dress modestly, cover your head if your hosts do, and remove shoes where asked.
- Accept food and drink with thanks; it is part of the festival's hospitality.`,
    bodyHi: `${REVIEW_NOTE_HI}

उख्यांग आगंतुकों के लिए आयोजित नहीं होता। यह गाँव का अपना त्योहार है, जो गाँव के चुने दिनों पर होता है। इसलिए इसे देखना जितना सार्थक है, इसकी योजना बनाना उतना ही कठिन। ये बातें मदद करेंगी।

## कब जाएँ

अधिकतर गाँव उख्यांग मध्य अगस्त से अक्टूबर के बीच मनाते हैं, और सबसे अधिक उत्सव सितंबर के दूसरे पखवाड़े में होते हैं। हर गाँव अपने दिन, अक्सर कुछ ही हफ़्ते पहले, तय करता है, और ये हर वर्ष बदलते हैं। [कार्यक्रम](/hi/schedule) देखें, फिर गाँव या अपने मेज़बान से पुष्टि करें।

## कैसे पहुँचें

- **शिमला से:** ज़िला मुख्यालय रिकांग पिओ राष्ट्रीय राजमार्ग 5, यानी पुरानी हिंदुस्तान–तिब्बत सड़क, पर नारकंडा, रामपुर और वांगतू होते हुए लगभग 235 किमी दूर है। कार से 7 से 8 घंटे, या एचआरटीसी बस से 9 से 10 घंटे लगते हैं। रोज़ कई बसें चलती हैं।
- **कल्पा और कोठी** रिकांग पिओ के ठीक ऊपर हैं।
- **सांगला, कामरू और रकछम:** करछम में राजमार्ग छोड़कर बस्पा घाटी में ऊपर जाएँ। सांगला रिकांग पिओ से लगभग 38 किमी है।
- **रिब्बा और मूरंग** राजमार्ग 5 पर आगे पूह की ओर हैं।

## परमिट

- **भारतीय नागरिकों** को केवल फ़ोटो पहचान पत्र चाहिए, जो सड़क पर पुलिस चौकियों पर जाँचा जाता है।
- **विदेशी नागरिकों** को सीमा के पास के क्षेत्रों के लिए संरक्षित क्षेत्र परमिट चाहिए, जिनमें जंगी से आगे पूह खंड शामिल है, जहाँ मूरंग है। रिकांग पिओ के ज़िला कार्यालयों में स्वयं जाकर आवेदन करें।

शुल्क और नियम बदलते रहते हैं, इसलिए यात्रा से पहले किन्नौर ज़िला प्रशासन से पुष्टि करें।

## मौसम और सड़कें

सितंबर के दिन सुहावने होते हैं, पर ऊँचे गाँवों में रातें ठंडी होती हैं: गर्म कपड़े साथ रखें। मानसून के अंत में भूस्खलन से राजमार्ग 5 के हिस्से घंटों या दिनों तक बंद हो सकते हैं। योजना में एक दिन अतिरिक्त रखें।

## कहाँ ठहरें

हो सके तो गाँव के होमस्टे में ठहरें। आपके मेज़बान जानते होंगे कि गाँव कब उत्सव मना रहा है, आगंतुकों के लिए क्या खुला है, और वे आपका परिचय करा सकते हैं।

## उत्सव में

- लोगों, देवता या किसी अनुष्ठान की तस्वीर लेने से पहले पूछें।
- फूल न तोड़ें, और बिना बुलाए फूल चुनने वालों के पीछे बुग्यालों तक न जाएँ।
- शालीन कपड़े पहनें, मेज़बान सिर ढकें तो आप भी ढकें, और जहाँ कहा जाए जूते उतारें।
- भोजन और पेय धन्यवाद के साथ स्वीकार करें; यह त्योहार के आतिथ्य का हिस्सा है।`,
  },
  {
    slug: "the-flowers-of-ukhyang",
    titleEn: "The flowers of Ukhyang",
    titleHi: "उख्यांग के फूल",
    excerptEn:
      "Ladra, brahma kamal and the other high-meadow flowers carried down to the deities, and why gathering them is governed by the village.",
    excerptHi:
      "लादरा, ब्रह्म कमल और ऊँचे बुग्यालों के दूसरे फूल जो देवताओं के लिए नीचे लाए जाते हैं, और उन्हें चुनने के नियम गाँव क्यों तय करता है।",
    bodyEn: `${REVIEW_NOTE}

Ukhyang is named for its flowers. They are gathered from the high meadows above the villages, at the end of the monsoon when those meadows are in full bloom, and carried down as an offering.

## Ladra

Almost every account names the **Ladra** as the flower of the festival. One source identifies it as *Tricholepis furcata*; others do not give a botanical name. Local knowledge of which plant the Ladra is, and whether the name covers more than one, would be welcome here.

## Brahma kamal and others

A 2024 study in the *Indian Journal of Traditional Knowledge* counted **47 plant species** used in Ukhyang across the villages it covered. The most widely used was the brahma kamal, *Saussurea obvallata*, a pale, papery-bracted flower of high, rocky ground that is sacred across the Himalaya. The study also records:

- *Saussurea gossypiphora*, the woolly "snowball" plant of the highest slopes
- *Bistorta affinis*, a low pink knotweed
- *Aconitum violaceum*, a violet monkshood
- several species of *Delphinium*, the blue larkspurs

## Why gathering is governed

The flowers grow slowly, at heights where the season is short, and several of them are rare. Villages decide who may go up and how much is taken, and some sacred meadows are closed to gathering altogether. For visitors the rule is simple: look, but do not pick.

## From meadow to cap

Once the gatherers return, the flowers go first to the village deity. Only then are they shared out, and worn on caps and in the pockets of woollen coats through the days of dancing.`,
    bodyHi: `${REVIEW_NOTE_HI}

उख्यांग का नाम ही उसके फूलों से है। ये गाँवों के ऊपर के ऊँचे बुग्यालों से, मानसून के अंत में जब वे पूरे खिले होते हैं, चुने जाते हैं और अर्पण के रूप में नीचे लाए जाते हैं।

## लादरा

लगभग हर विवरण में **लादरा** को त्योहार का फूल बताया गया है। एक स्रोत इसे *ट्राइकोलेपिस फ़र्काटा* बताता है; दूसरे कोई वानस्पतिक नाम नहीं देते। लादरा कौन सा पौधा है, और क्या यह नाम एक से अधिक पौधों के लिए है, इस पर स्थानीय जानकारी का यहाँ स्वागत है।

## ब्रह्म कमल और दूसरे फूल

*इंडियन जर्नल ऑफ़ ट्रेडिशनल नॉलेज* में 2024 के एक अध्ययन ने सर्वेक्षण वाले गाँवों में उख्यांग में प्रयोग होने वाले **47 प्रकार के पौधे** गिने। सबसे व्यापक रूप से प्रयोग होने वाला ब्रह्म कमल, *सॉसुरिया ओबवलाटा*, था, जो ऊँची पथरीली ज़मीन का हल्के रंग का फूल है और पूरे हिमालय में पवित्र माना जाता है। अध्ययन में ये भी दर्ज हैं:

- *सॉसुरिया गॉसिपिफ़ोरा*, सबसे ऊँची ढलानों का ऊनी "स्नोबॉल" पौधा
- *बिस्टोर्टा एफ़िनिस*, एक छोटा गुलाबी पौधा
- *एकोनिटम वायोलेसियम*, बैंगनी फूलों वाला
- *डेल्फ़िनियम* की कई प्रजातियाँ, जिनके नीले फूल होते हैं

## फूल चुनने के नियम क्यों

ये फूल धीरे उगते हैं, ऐसी ऊँचाई पर जहाँ मौसम छोटा होता है, और इनमें से कई दुर्लभ हैं। गाँव तय करते हैं कि कौन ऊपर जाएगा और कितना लाया जाएगा, और कुछ पवित्र बुग्यालों में फूल चुनना पूरी तरह मना है। आगंतुकों के लिए नियम सीधा है: देखें, तोड़ें नहीं।

## बुग्याल से टोपी तक

फूल लाने वालों के लौटने पर फूल सबसे पहले ग्राम देवता को चढ़ते हैं। उसके बाद ही वे बाँटे जाते हैं, और नृत्य के दिनों में टोपियों पर और ऊनी कोट की जेबों में सजाए जाते हैं।`,
  },
];

const COMMONS = "https://upload.wikimedia.org/wikipedia/commons/thumb";

const photoDrafts = [
  {
    village: "sangla",
    url: `${COMMONS}/6/69/Shree_Bering_Nag_Ji_Temple%2C_Sangla%2C_Himachal_Pradesh.jpg/1280px-Shree_Bering_Nag_Ji_Temple%2C_Sangla%2C_Himachal_Pradesh.jpg`,
    captionEn: "The temple of Bering Nag, Sangla",
    captionHi: "बेरिंग नाग का मंदिर, सांगला",
    credit: "Amitabha Gupta, CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Shree_Bering_Nag_Ji_Temple,_Sangla,_Himachal_Pradesh.jpg",
  },
  {
    village: "kamru",
    url: `${COMMONS}/5/52/Kamru_Fort%2C_Kamru_village%2C_Sangla_Valley%2C_Himachal_Pradesh_02.jpg/1280px-Kamru_Fort%2C_Kamru_village%2C_Sangla_Valley%2C_Himachal_Pradesh_02.jpg`,
    captionEn: "The tower fort of Kamru, above Sangla",
    captionHi: "सांगला के ऊपर कामरू का बुर्जनुमा किला",
    credit: "Amitabha Gupta, CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kamru_Fort,_Kamru_village,_Sangla_Valley,_Himachal_Pradesh_02.jpg",
  },
  {
    village: "kalpa",
    url: `${COMMONS}/7/7a/Kinner_Kailash_Mountain_Range.jpg/1280px-Kinner_Kailash_Mountain_Range.jpg`,
    captionEn: "The Kinner Kailash range, seen from Kalpa",
    captionHi: "कल्पा से दिखती किन्नर कैलाश पर्वतमाला",
    credit: "Anubhav Agarwal, CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kinner_Kailash_Mountain_Range.jpg",
  },
  {
    village: "kalpa",
    url: `${COMMONS}/4/4a/Narayan_Nagini_Temple%2C_Kinnaur.jpg/1280px-Narayan_Nagini_Temple%2C_Kinnaur.jpg`,
    captionEn: "The Narayan-Nagini temple near Kalpa",
    captionHi: "कल्पा के पास नारायण-नागिनी मंदिर",
    credit: "Tanvi.sharmaaa, CC BY 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Narayan_Nagini_Temple,_Kinnaur.jpg",
  },
  {
    village: "kothi",
    url: `${COMMONS}/8/87/Devi_Chandika_Temple_Kothi_Village_Kinnaur.jpg/960px-Devi_Chandika_Temple_Kothi_Village_Kinnaur.jpg`,
    captionEn: "The open hall in the courtyard of the Chandika temple, Kothi, where the goddess's palanquins rest during ceremonies",
    captionHi: "कोठी में चंडिका मंदिर के आँगन का खुला मंडप, जहाँ अनुष्ठानों के समय देवी की पालकियाँ रखी जाती हैं",
    credit: "Sapna Sony, CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Devi_Chandika_Temple_Kothi_Village_Kinnaur.jpg",
  },
  {
    village: null,
    url: `${COMMONS}/b/b7/Kinnauri_dance_being_performed_by_the_people_of_Chitkul.jpg/1280px-Kinnauri_dance_being_performed_by_the_people_of_Chitkul.jpg`,
    captionEn: "A Kinnauri dance in Chitkul, in the upper Baspa valley",
    captionHi: "ऊपरी बस्पा घाटी के छितकुल में किन्नौरी नृत्य",
    credit: "BhotaRohit, CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kinnauri_dance_being_performed_by_the_people_of_Chitkul.jpg",
  },
  {
    village: null,
    url: `${COMMONS}/0/07/Brahma_kamal_at_Valley_of_flowers_national_park%2C_India.jpg/1280px-Brahma_kamal_at_Valley_of_flowers_national_park%2C_India.jpg`,
    captionEn: "Brahma kamal (Saussurea obvallata), one of the flowers offered at Ukhyang. Photographed in Uttarakhand.",
    captionHi: "ब्रह्म कमल (सॉसुरिया ओबवलाटा), उख्यांग में अर्पित फूलों में से एक। चित्र उत्तराखंड में लिया गया।",
    credit: "Rohit Sharma, CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Brahma_kamal_at_Valley_of_flowers_national_park,_India.jpg",
  },
];

/** Keep the stored value unless it is empty (or --refresh was given). */
function fillEmpty(column: AnyColumn, name: string) {
  if (refresh) return sql.raw(`excluded.${name}`);
  return sql`case when ${column} = '' then excluded.${sql.raw(name)} else ${column} end`;
}

async function main() {
  const client = postgres(databaseUrl(), { max: 1 });
  const db = drizzle({ client });

  const keepEdited = (column: AnyColumn, name: string) =>
    refresh ? sql.raw(`excluded.${name}`) : sql`${column}`;

  const savedVillages = await db
    .insert(villages)
    .values(villageDrafts.map((v) => ({ ...v, published: true })))
    .onConflictDoUpdate({
      target: villages.slug,
      set: {
        nameHi: fillEmpty(villages.nameHi, "name_hi"),
        deityEn: fillEmpty(villages.deityEn, "deity_en"),
        deityHi: fillEmpty(villages.deityHi, "deity_hi"),
        summaryEn: keepEdited(villages.summaryEn, "summary_en"),
        summaryHi: fillEmpty(villages.summaryHi, "summary_hi"),
        descriptionEn: keepEdited(villages.descriptionEn, "description_en"),
        descriptionHi: fillEmpty(villages.descriptionHi, "description_hi"),
      },
    })
    .returning({ slug: villages.slug });

  const savedArticles = await db
    .insert(articles)
    .values(articleDrafts.map((a) => ({ ...a, published: false })))
    .onConflictDoUpdate({
      target: articles.slug,
      set: {
        titleHi: fillEmpty(articles.titleHi, "title_hi"),
        excerptHi: fillEmpty(articles.excerptHi, "excerpt_hi"),
        bodyHi: fillEmpty(articles.bodyHi, "body_hi"),
        bodyEn: keepEdited(articles.bodyEn, "body_en"),
      },
    })
    .returning({ slug: articles.slug });

  // Photos have no natural key, so a photo is added only if its URL is new.
  const slugToId = new Map(
    (await db.select({ id: villages.id, slug: villages.slug }).from(villages)).map((v) => [v.slug, v.id]),
  );
  const knownUrls = new Set((await db.select({ url: photos.url }).from(photos)).map((p) => p.url));
  const newPhotos = photoDrafts
    .filter((p) => !knownUrls.has(p.url))
    .map(({ village, ...p }) => ({ ...p, villageId: village ? (slugToId.get(village) ?? null) : null }));
  if (newPhotos.length > 0) await db.insert(photos).values(newPhotos);

  await client.end();
  console.log(
    `${refresh ? "Refreshed" : "Added or filled in"} ${savedVillages.length} village(s): ${savedVillages.map((v) => v.slug).join(", ")}. ` +
      `${savedArticles.length} post(s): ${savedArticles.map((a) => a.slug).join(", ")}. New posts are drafts. Added ${newPhotos.length} photo(s).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
