> Source: the project handoff, copied unchanged from the original planning chat (2026-12-04). It is newer than the [strategic blueprint](strategic-blueprint.md) and the [naming report summary](naming-report-summary.md), and adds the prototype, lesson packs, the full naming plan and open decisions. The structured docs in `docs/` merge all three sources.

---

# Balletopia — Project Handoff

Dec 4, 2026 · @Gediminas Siutilas

Everything from the original Balletopia chat in one place: a kids' classical ballet app for under-10s, its working name, a playable prototype and a lesson-pack purchase model.

## Where things stand

The app has a working name (Balletopia), a playable UI prototype and a decision to sell lesson packs one at a time.

- **Idea:** a classical ballet app for children under 10, used together with a parent. Kids follow short lessons by professional ballerinas; parents can get personal feedback from real ballerinas.
- **Role:** you are the founder and builder.
- **Key asset:** a strong network of professional ballerinas through Kristina, who teaches ballet. This solves the teacher-supply problem at launch.
- **Working name:** Balletopia (not yet trademark-cleared).
- **Prototype:** a clickable phone mock-up with a kids' area (Studio) and a parents' area (Backstage), including a pack shop.
- **Monetisation direction:** several lesson packs, each bought separately, organised by age and technique. How this sits alongside the subscription tiers is still open (see Open decisions).

## Strategy document summary

The original strategy document argues there is no app that combines a safe ballet curriculum for under-10s, modern interactive video and feedback from real professionals.

### Market

- Online dance training: about $1.25B in 2025, growing to $3.6B by 2034 (12.4% a year). Apps hold 46–68% of it, so mobile-first is right.
- Families spend on average $1,016 a year on one child's main activity; 64% feel stressed about it and 62% have taken on debt, yet 81% think it is worth it.
- 48% of activity clubs already charge monthly subscriptions.
- North America is the largest market today; Asia-Pacific grows fastest (13.7% a year), led by Japan, Korea, China and India.

### Competitors

| App | Strength | Weakness | Audience |
| --- | --- | --- | --- |
| STEEZY | Best app experience: camera angles, speed control, looping, TV casting | Almost no ballet; bugs | Teens and adults, hip-hop and street |
| CLI Studios | Star teachers, tiered difficulty | Shrinking catalogue, billing problems, churn | Intermediate and advanced |
| Dance Masterclass | Cinematic production, technique masterclasses | Payment before sign-up; nothing for young kids | Adults and late beginners |
| RAD Video | Trusted Royal Academy syllabus | DVD-style menus, no interactivity, re-buy when switching iPhone to Android | Teachers and exam students |

### Child safety rules

Forcing turnout (outward leg rotation from the hip) causes twisted knees, rolled ankles and long-term injury.

1. Ages 3–4: all movement in parallel, no turnout.
2. Ages 4–6: turnout mostly in sitting or lying exercises; standing turnout at most 45°.
3. Ages 7–10: up to 90° in first position, never forced.
4. No pointe work before age 12 at the earliest; tell parents explicitly.

### Content

- Lessons of 8–10 minutes, matching young children's focus span.
- Teachers filmed on green screen; the child picks the setting: magic castle, flower meadow, enchanted forest or grand stage.

### App design

- Kids' **Studio**: bright, little text, big buttons, no settings or outside links.
- Parents' **Backstage**: questions to teachers, video uploads, billing, progress.
- Duolingo-Kids-style rewards: points unlock avatar outfits from leotards to tutus. No leaderboards.

### Pricing in the document

| Tier | Price a month | Includes |
| --- | --- | --- |
| Basic | $14.99 | All lessons, worlds and avatar features |
| Pro | $39.99 | Basic + unlimited text questions + 1 video review a month |
| Elite | $99.99 | Basic + unlimited text questions + 4 video reviews a month |

RevenueCat suggested for billing on iPhone and Android, including Apple Family Sharing.

### Legal and app store

- COPPA (US) and EU GDPR child rules apply; child videos are personal data, so verified parental consent comes first.
- Apple Kids Category needs a parental gate (for example a maths question) before purchases, outside links or settings.
- Family–ballerina messages and videos stay inside the app, encrypted in transit and at rest.

### Go-to-market

- Start with the founder's own ballerina network.
- Grow through ballerinas posting about their coaching on social media, never showing children, instead of costly paid ads.

## Gaps and corrections in the strategy document

Five things in the document need fixing before anyone relies on it.

1. **The feedback section is empty.** It promises a multi-modal Q&A and video feedback engine, the core of the product, but the content is missing. It still needs designing.
2. **No ballerina pay figures.** Pro and Elite margins can't be checked. Apple and Google also take 15–30% of each sale, which the pricing ignores.
3. **Wrong App Store rule number.** There is no "Rule 24.3". Kids Category rules are guideline 1.3, with privacy rules in 5.1.4. "GDPR-K" is an informal name, not a separate law.
4. **Tool choice may not fit.** Banuba and DeepAR are mainly for live camera effects. For pre-recorded green-screen lessons, export videos with a transparent background and place the scenery behind them in the app.
5. **Sources don't match claims.** Injury and turnout claims cite market reports; the two real ballet-teaching sources are never cited. Have a dance teacher or physiotherapist check the safety rules.

## Name

The recommended name is **Balletopia** (bal-ay-TOE-pee-uh): it had the fewest conflicts of 14 names checked, contains "ballet" for search, and fits the choose-your-world feature.

| Name | App Store name | Subtitle | Tagline | Main risk |
| --- | --- | --- | --- | --- |
| Balletopia (top pick) | Balletopia: Kids Ballet Class (29 chars) | Learn with real ballerinas | Choose your world. Dance your dream. | A children's ballet school with this name in Hong Kong |
| Arabelle | Arabelle: Ballet for Kids | Lessons by real ballerinas | Every little dancer deserves a stage. | A real given name, girl-coded; UK jewellery/furniture mark |
| Balleroo | Balleroo: Kids Ballet Class | Magical lessons from pros | Little leaps, big dreams. | Feels casual for a $99.99 tier |

- Balletopia.com appears parked, so it may be for sale. No US trademark or app found under the name.
- **Avoid:** Swanling (US registered mark for baby products), anything starting with "Tutu" (Tutu School, US Reg. 4,160,212), and Plié, Pirouette, Étoile, Twirl, Tiptoe, Cygnet, Tiny Dancer, Ballet World. Also avoid "Ballerina", which App Store dress-up games crowd.
- **Sub-brands:** Studio (kids), Backstage (parents), and tiers Petite / Première / Étoile.
- **App Store limits:** name and subtitle 30 characters each, keyword field 100.

### Trademark plan

1. Hire an attorney for full searches (budget about €1.5–3k) at USPTO, EUIPO, WIPO, Japan, Korea, China, India and Hong Kong, in classes 9 (apps), 41 (education), 25 (clothing) and 28 (toys).
2. Assess the Hong Kong school's prior use before launching in Asia-Pacific.
3. File in the EU first from Lithuania, then extend through WIPO's Madrid system within six months to keep the priority date.
4. File early in China, including a Chinese-character mark, because China is first-to-file.
5. Test the name with 5–10 native-speaker parents each in Japanese, Korean, Mandarin, Hindi, French and Lithuanian.
6. Make an offer on balletopia.com; register balletopia.app and claim @balletopia social handles.

None of the names is cleared yet: official trademark databases, app stores, domain records and handles were not searched directly.

## Prototype

The [Balletopia — App Prototype](https://claude.ai/artifact/6sdRSqtj3rMHh8VcZGJwAj) is a playable phone mock-up on a design canvas: press Play on the phone frame and tap through it.

**Kids' Studio**

- Home: the child's dancer, points and level, today's lesson, and a "My lesson packs" row.
- Lessons tab: only packs for the child's age; locked packs say "Ask a grown-up" and open the parent gate.
- Pack page: lessons grouped in sections (Warm-up, Jumps, Cool-down), with gold stars on finished ones.
- Worlds: Magic Castle, Flower Meadow, Enchanted Forest, Grand Stage.
- Lesson player: teacher figure in the chosen world, play/pause, back/next, 0.5× speed, Change world mid-lesson, a grown-ups tip.
- Reward screen (+20 points, any outfit unlocked) and Wardrobe (outfits unlock with points).

**Parents' Backstage** (behind a random maths gate)

- Progress: stage, the turnout rule for the age, next lessons, home safety tips.
- Shop: filter packs by age and technique, pack detail with contents, free preview lesson, buy confirmation, Restore purchases.
- Ask: questions to a ballerina. Reviews: practice video uploads against the monthly allowance.
- Plan: switch Basic / Pro / Elite; on Basic, Ask and Reviews lock.

**Settings on the canvas:** child age band (3–4, 4–6, 7–10; changes lessons, stage and turnout rule) and accent colour.

**Placeholders:** "Mia", "Teacher Ana", sample questions and reviews, \[RESPONSE TIME\], and example pack prices. A lesson takes about 10 seconds in the mock-up instead of 8 minutes.

### Playtest script

1. Pick a different dance world, then start the lesson.
2. Tap Change world mid-lesson to swap the backdrop.
3. Finish a lesson at 0.5× speed and collect the points.
4. Dress the avatar in the item just unlocked.
5. Tap Grown-ups, solve the maths gate, open Backstage.
6. Ask a ballerina a question and upload a practice video.
7. Switch the plan to Basic and see what locks.
8. As the child, open Lessons and tap a locked pack.
9. Solve the gate, buy the pack in Shop, then open it in the Studio.
10. In Shop, filter by age and technique and watch a free preview.

## Lesson packs

Lessons are sold as packs, each bought once, organised by age band and technique; one free starter pack comes with each age band.

### How it works in the prototype

- Children never see prices or buy buttons; a locked pack sends them to a parent.
- The maths gate names the pack the child asked for, then opens it in the Shop.
- Each pack page has a free first lesson as a preview.
- One purchase covers every child in the family; Restore purchases is included because Apple requires it.

### Lessons from the RAD app (reference screenshots)

- RAD puts VIEW and BUY on every item in front of children, which would fail Apple's Kids rules.
- RAD mixes children's grades with adult Silver Swans in one long list; Balletopia filters by age and technique.
- RAD labels sections like "Legs and feet Content Detail"; Balletopia uses plain section and lesson names with progress stars.
- RAD's Pre-Primary scenes (galops, claps and jumps, skips, imaginative movement, cool-down, each in A/B versions) are a useful model for pack structure.

### Example catalogue (placeholder prices)

| Pack | Ages | Technique | Lessons | Price |
| --- | --- | --- | --- | --- |
| First Steps | 3–4 | Technique | 7 | Included |
| Bunny Hops and Galops | 3–4 | Jumps | 7 | $4.99 |
| Fairy Tale Dances | 3–4 | Story dances | 4 | $5.99 |
| Gentle Turnout | 4–6 | Technique | 5 | Included |
| Balance and Spin | 4–6 | Balance and spin | 5 | $4.99 |
| Swan Lake Story | 4–6 | Story dances | 4 | $6.99 |
| Barre Basics | 7–10 | Technique | 5 | Included |
| Strong and Flexible | 7–10 | Strength and stretch | 4 | $5.99 |
| Nutcracker Dances | 7–10 | Story dances | 3 | $8.99 |

## Open decisions and next steps

The biggest open question is how pack purchases and subscriptions fit together; the prototype currently has both, and they overlap.

- [ ] Choose the monetisation model: (a) sell packs one at a time and keep subscriptions only for ballerina feedback (questions and video reviews), or (b) include all packs in Elite.
- [ ] Update the prototype's Plan tab once the model is chosen.
- [ ] Design the ballerina feedback flow (the empty section of the strategy document).
- [ ] Set ballerina pay per question and per video review, then re-check margins net of the 15–30% app store fee.
- [ ] Set real pack prices and the reply-time promise for ballerina questions.
- [ ] Have a dance teacher or physiotherapist review the age-band safety rules.
- [ ] Start trademark clearance for Balletopia and buy the domain and handles.
- [ ] Run the playtest script with a few parents and children.

## Files, links and sources

Re-upload these into the new project; the artifact links keep working from any project.

| Item | What it is | Where |
| --- | --- | --- |
| Strategy document | "Comprehensive Strategic Blueprint for a Pediatric Classical Ballet Application" (attachment.txt) | Re-upload from your device |
| RAD app screenshots | Six reference screenshots of the Royal Academy of Dance app: catalogue with VIEW/BUY, Continue Watching, Silver Swans detail, Pre-Primary content and scene lists | Re-upload from your device |
| UI prototype | Playable Balletopia phone mock-up with Studio, Backstage and Shop | [Balletopia — App Prototype](https://claude.ai/artifact/6sdRSqtj3rMHh8VcZGJwAj) |
| This handoff | Everything above | This doc |

### Sources cited by the strategy document

- [Online Dance Training Market report](https://www.forinsightsconsultancy.com/reports/online-dance-training-market)
- [Why parents and clubs choose monthly payments](https://www.classforkids.com/blog/monthly-payments-for-parents-and-clubs/)
- [Use of feet and turnout in pre-ballet](https://balletcurriculum.com/use-of-feet-and-turnout-in-pre-ballet/)
- [Correctly teaching turnout in pre-ballet](https://onceuponaballet.org/blog/how-do-you-know-if-youre-correctly-teaching-turnout-in-pre-ballet)

### Sources from the naming research

- [Balletopia.com (parked)](https://balletopia.com/)
- [Balletopia ballet school, Hong Kong](https://www.facebook.com/p/Balletopia-100057090685423/)
- [Tutu School](https://tutuschool.com/)
- [Swanling US trademark](https://trademarks.justia.com/855/85/swanling-85585581.html)
- [My Ballet World app](https://apps.apple.com/us/app/my-ballet-world/id6447509766)
- [Arabelle UK trademark](https://www.trademarkia.com/uk/trademark-UK00002456109.htm)
- [App name optimisation guide](https://appfigures.com/resources/guides/app-name-optimization)
