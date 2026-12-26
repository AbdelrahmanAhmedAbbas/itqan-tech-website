# Ad test kit: Itqan Tech, Saudi Arabia

A one-week Meta (Facebook and Instagram) test, capped at 5,000 EGP, aimed at Saudi business owners whose operations still run on Excel and WhatsApp.

The path is: video ad → landing page → WhatsApp → 20-minute call → paid Blueprint.

The landing page is `public/sa/index.html` in this project, served at `https://itqantech.org/sa` once deployed. It is not deployed yet.

---

## 1. The test at a glance

| Item | Setting |
| --- | --- |
| Total budget | 5,000 EGP, hard cap |
| Daily budget | About 700 EGP a day for 7 days |
| Country | Saudi Arabia only. Egypt stays excluded |
| Goal | One paid Blueprint, or at least two calls with real decision-makers |
| What to expect | A handful of WhatsApp conversations, not dozens. The video you studied paid up to 400 EGP per Saudi conversation and got two serious leads from about 2,500 EGP |

### Stop rules

Decide these before you launch, so you are not deciding while the money runs.

| When | If you see | Then |
| --- | --- | --- |
| After 1,500 EGP | Few people click the ad (under about 1 in 100 who see it) | The hook is failing. Pause the weaker video, keep the other |
| After 1,500 EGP | People click but nobody messages | The page is failing. Change the page, not the ad |
| After 2,500 EGP | No conversation with an owner or manager | Pause and review before spending the second half |
| At 5,000 EGP | Anything | Stop. The test is over whatever the result |

A "qualified" conversation means: an owner or decision-maker, a company of roughly 10 or more people, and a real manual process they can describe.

---

## 2. Campaign setup in Meta Ads Manager

Option names change often in Ads Manager, so match these by meaning if the labels differ.

| Level | Setting | Value |
| --- | --- | --- |
| Account | Spending limit | Set an account spending limit of 5,000 EGP in billing settings, so it cannot overspend |
| Campaign | Objective | Traffic |
| Campaign | Name | `META_Traffic_KSA-Owners_FreeDiagnosis_2027-01` |
| Ad set | Optimise for | Landing page views if you add the Meta pixel; link clicks if you run without it |
| Ad set | Budget | 700 EGP daily, end date 7 days after start |
| Ad set | Location | Saudi Arabia, "people living in this location" |
| Ad set | Age | 28 to 55 |
| Ad set | Language | Arabic |
| Ad set | Detailed targeting | Business page admins, small business owners, entrepreneurship, Microsoft Excel, accounting |
| Ad set | Placements | Facebook and Instagram feeds, Stories and Reels. Turn Audience Network off |
| Ads | Count | Three in the one ad set: Video A, Video B, and the static card |

Use one campaign and one ad set. Splitting 5,000 EGP across several ad sets gives each too little to learn from.

### Destination links

Each ad gets its own link, so the WhatsApp message tells you which ad the person came from.

```
https://itqantech.org/sa?utm_source=meta&utm_medium=paid&utm_campaign=ksa_excel_test&utm_content=A
https://itqantech.org/sa?utm_source=meta&utm_medium=paid&utm_campaign=ksa_excel_test&utm_content=B
https://itqantech.org/sa?utm_source=meta&utm_medium=paid&utm_campaign=ksa_excel_test&utm_content=C
```

The page reads `utm_content` and adds "(A)", "(B)" or "(C)" to the end of the pre-written WhatsApp message.

### Timing

- Saudi Arabia is one hour ahead of Egypt in winter. Quote call times in Saudi time.
- The Saudi work week is Sunday to Thursday. Start the ads on a Saturday evening or Sunday morning.
- Be reachable on WhatsApp from 9:00 to 21:00 Saudi time. A reply within five minutes matters more than any setting above.

---

## 3. Video scripts

Format: vertical (9:16), 35 to 40 seconds, you talking to the camera, Arabic captions burned in because most people watch without sound. A phone and good light are enough; a plain, native-looking video usually beats a polished one.

Speak in your own clear Arabic. Do not put on a Saudi accent; it will sound false. The scripts use simple wording that reads naturally across the Gulf.

### Video A: the Excel chaos

| Time | Say | Show |
| --- | --- | --- |
| 0–3 s | لو شركتك فيها أكثر من عشرة موظفين، وشغلها ما زال على إكسل… هذا الفيديو لك. | You, close to camera. Caption in large text |
| 3–12 s | كل عميل جديد له ملف جديد. كل موظف عنده نسخته. وإذا سألت: كم ربحنا من هذا المشروع؟ الجواب يحتاج يومين. | Quick cut to a screen full of files named "نهائي", "نهائي 2", "نهائي معدّل" |
| 12–18 s | المشكلة ما هي في الموظفين. المشكلة أن الشغل كبر، والأدوات ما كبرت معه. | Back to you |
| 18–30 s | أنا عبدالرحمن من إتقان تك. أبني للشركات نظاماً داخلياً واحداً على مقاس طريقة شغلها: الموافقات، التقارير، وتكاليف المشاريع في مكان واحد. والشغل المتكرر تتولاه الأتمتة بالذكاء الاصطناعي، وموظفك يراجع ويعتمد. | Screen recording of a system with test data only |
| 30–38 s | اضغط الرابط واحجز جلسة تشخيص مجانية، عشرين دقيقة على الواتساب. وأقول لك بصراحة: هل نظام مخصص يفيدك أو لا. | You, then the page's button |

### Video B: the owner's blind spot

| Time | Say | Show |
| --- | --- | --- |
| 0–3 s | سؤال لصاحب الشركة: تعرف الآن، في هذه اللحظة، كم ربحك من كل مشروع؟ | You, close to camera |
| 3–12 s | إذا الجواب: لازم أسأل المحاسب، والمحاسب يفتح أربعة ملفات إكسل… فأنت تدير شركتك بأرقام الشهر الماضي. | Cut to someone scrolling through spreadsheets |
| 12–20 s | والموافقات؟ في الواتساب. والتقارير؟ موظف يجمعها بيده كل أسبوع. | Back to you, counting on fingers |
| 20–31 s | أنا عبدالرحمن من إتقان تك. أبني نظاماً واحداً على قواعد شركتك أنت، يجمع هذا كله في شاشة واحدة، وتفتحها متى ما تبغى. | Screen recording with test data only |
| 31–38 s | الرابط تحت. جلسة تشخيص مجانية عشرين دقيقة على الواتساب، بدون أي التزام. | You, then the page's button |

Rules that apply to both videos, from your own plan: show only screens with test data, name no client, and claim no numbers such as hours saved or money returned.

---

## 4. Ad text

Meta's recommended lengths: 40 characters for a headline, 30 for a description, and the first 125 characters of the primary text are what people see before "See more".

### Primary text

**For Video A**

```
شركتك كبرت وشغلها ما زال على إكسل وواتساب؟
كل موظف عنده نسخته من الملف، والرقم اللي تبغاه يحتاج يومين.

نبني لك نظاماً داخلياً واحداً على مقاس طريقة شغلك: الموافقات، التقارير، وتكاليف المشاريع في مكان واحد.

احجز جلسة تشخيص مجانية (20 دقيقة) على الواتساب.
```

**For Video B**

```
تعرف الآن كم ربحك من كل مشروع؟
إذا الجواب يحتاج محاسباً وأربعة ملفات إكسل، فأنت تدير شركتك بأرقام الشهر الماضي.

نبني لك نظاماً واحداً على قواعد شركتك أنت، يجمع الموافقات والتقارير وتكاليف المشاريع في شاشة واحدة.

جلسة تشخيص مجانية، 20 دقيقة على الواتساب.
```

**For the static card**

```
موظف شاطر يقضي نصف أسبوعه ينسخ ويلصق بين الملفات؟
هذا شغل يتولاه النظام، وموظفك يراجع ويعتمد.

أنظمة داخلية وأتمتة بالذكاء الاصطناعي للشركات من 10 إلى 100 موظف.

احجز جلسة تشخيص مجانية (20 دقيقة) على الواتساب.
```

### Headlines

| # | Headline |
| --- | --- |
| 1 | نظام واحد بدل عشرات ملفات الإكسل |
| 2 | جلسة تشخيص مجانية، 20 دقيقة |
| 3 | شغل شركتك كله في مكان واحد |
| 4 | اعرف ربح كل مشروع بدون انتظار |

### Descriptions

| # | Description |
| --- | --- |
| 1 | أنظمة داخلية وأتمتة للشركات |
| 2 | بدون التزام. نرد عليك بأنفسنا |

Button: "Learn more" (اعرف المزيد).

### The static card (Ad C)

A square image, 1080 × 1080, in the website's style (warm paper background, dark text, Itqan blue and sand accents, the logo in a corner):

- Top, crossed out in sand: `المبيعات_نهائي.xlsx` · `المبيعات_نهائي2.xlsx` · `نهائي_معدل_أحمد.xlsx`
- Middle, large: **شغل شركتك يستاهل أكثر من "نهائي 2"**
- Bottom, small: إتقان تك · أنظمة داخلية وأتمتة بالذكاء الاصطناعي

---

## 5. WhatsApp replies

Answer by hand, and fast. The video's WhatsApp bot was the thing that hurt its results most, and your own plan already rules out bots.

| Situation | Reply |
| --- | --- |
| First reply | وعليكم السلام، حياك الله. معك عبدالرحمن من إتقان تك. قبل ما نحدد موعد الجلسة، ممكن تعطيني فكرة سريعة: وش نشاط الشركة، وكم موظف تقريباً؟ |
| Find the decision-maker | وأنت صاحب الشركة أو من فريق الإدارة؟ |
| Find the pain | وش أكثر شغلة تأخذ وقتكم اليوم على الإكسل أو الواتساب؟ |
| Book the call | واضح أن فيه شغل نقدر نرتبه. يناسبك اتصال 20 دقيقة اليوم الساعة [..] أو بكرة الساعة [..]؟ بتوقيت السعودية. |
| They ask the price first | السعر يعتمد على حجم الشغل، وأعطيك رقماً ثابتاً مكتوباً. أحتاج 20 دقيقة أفهم فيها وضعكم أول، والجلسة مجانية. |
| An employee, not the decision-maker | شكراً لتواصلك. الجلسة فيها أسئلة عن أولويات الشركة، فنحتاج صاحب القرار معنا. لو تحب، رتّب لنا موعداً معه وتكون أنت معنا. |
| Wants a website or a shop | شكراً لتواصلك. تخصصنا الأنظمة الداخلية والأتمتة، وما نبني مواقع تعريفية أو متاجر. بالتوفيق إن شاء الله. |
| No answer after the first message (send once, next day) | مساء الخير. إذا ما زلت مهتماً بجلسة التشخيص، أرسل لي نشاط الشركة وعدد الموظفين ونحدد الموعد. |

Send the follow-up once only. Chasing a silent lead costs time the serious ones need.

---

## 6. The call

Follow the call flow already in your offer sheet, with one addition from the video.

1. **Let them talk.** Which spreadsheets, WhatsApp threads and manual steps run the business, and where it breaks.
2. **Put a cost on it with their numbers.** Hours a week, errors, delays. Never yours.
3. **Close on the paid Blueprint.** A short scoping step that ends in a clear scope and a fixed quote.
4. **Do not end the call without agreement and a payment.** In the video, the call that ended with "I'll send you the details" went silent; the one that ended with a deposit became the sale. Ask: "نبدأ بالمخطط هذا الأسبوع؟ أرسل لك طريقة الدفع الآن ونحجز أول جلسة."
5. **When they ask "why should I trust you?"** share your screen and walk through Core En, then Middlemen MDOS for a real-estate lead, with test data. Send the case-study links from itqantech.org afterwards. That is your equivalent of the video creator's YouTube channel.

---

## 7. Daily log

Fill this in each evening. It takes two minutes and it is what the stop rules read from.

| Day | Spent (EGP) | Link clicks | WhatsApp chats | Qualified | Calls booked | Paid | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |

---

## 8. Before you launch

### Decisions only you can make

1. **Arabic copy.** This project's rule is that Arabic text needs your approval before it ships. Read the page and the ad text, and approve or correct the wording.
2. **Production deploy.** The project forbids deploying without your authorization, and automatic deploys from `master` are switched off in `vercel.json`. The page goes live only when you deploy it.
3. **Meta pixel.** The site currently loads no third-party analytics. The pixel is off unless you add its ID. Without it, optimise the ad set for link clicks.
4. **Blueprint price in riyals.** Your offer sheet lists it as pending: SAR 1,500 or SAR 2,500. You need one number before the first call. The page shows no prices.
5. **How a Saudi client pays you.** Bank transfer, Wise, or another route. Have the details ready to send during the call.

### Setup checklist

- [ ] WhatsApp number added to the page (the `CONFIG` block near the bottom of `public/sa/index.html`)
- [ ] Page deployed and `https://itqantech.org/sa` opened once on your own phone
- [ ] If you use the pixel: created, and its ID added to the same `CONFIG` block
- [ ] Your photo added to the "who you'll talk to" section (optional)
- [ ] WhatsApp button tested: it opens a chat with the pre-written message, ending in (A), (B) or (C)
- [ ] Both videos recorded with captions; static card exported at 1080 × 1080
- [ ] Account spending limit set to 5,000 EGP
- [ ] Three ads created, each with its own link (A, B, C)
- [ ] Payment details and Blueprint price ready for the first call
