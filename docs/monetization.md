# Monetization

> Two models are on the table. The subscription tiers come from the [strategic blueprint](source/strategic-blueprint.md) (Table 2). The lesson packs come from the later [project handoff](source/project-handoff.md), which records a decision to **sell lesson packs one at a time**. **How the two fit together is the main open decision (M1).** The blueprint's claim that three or more tiers bring "44% higher revenue growth" has **no source**.

## Decision M1: how packs and subscriptions fit together

The prototype has both models, and they overlap. The handoff gives two options:

| Option | Lessons | Subscription pays for |
|---|---|---|
| **(a)** | Lesson packs, each bought once. A free starter pack for each age band. | **Ballerina feedback only:** text questions and video reviews (Pro and Elite). |
| **(b)** | Lesson packs, each bought once | Feedback, and **Elite includes all packs** |

Neither option keeps the blueprint's Basic tier as "all lessons for USD 14.99 a month". Under (a), Basic as a paid tier may disappear. **Undecided.** Once it's chosen, update the prototype's Plan tab ([prototype.md](prototype.md)) and this doc.

## Lesson packs (handoff)

- Packs are organised by **age band** and **technique**, and **each is bought once**.
- There is **one free starter pack for each age band**.
- **Children never see prices or buy buttons.** A locked pack sends the child to a grown-up. The maths gate names the pack the child asked for, then opens it in the Shop.
- Each pack page has a **free first lesson as a preview**.
- **One purchase covers every child in the family.** **Restore purchases** is included, because Apple requires it.

### Example catalogue (placeholder prices)

| Pack | Ages | Technique | Lessons | Price |
|---|---|---|---|---|
| First Steps | 3–4 | Technique | 7 | Included |
| Bunny Hops and Galops | 3–4 | Jumps | 7 | USD 4.99 |
| Fairy Tale Dances | 3–4 | Story dances | 4 | USD 5.99 |
| Gentle Turnout | 4–6 | Technique | 5 | Included |
| Balance and Spin | 4–6 | Balance and spin | 5 | USD 4.99 |
| Swan Lake Story | 4–6 | Story dances | 4 | USD 6.99 |
| Barre Basics | 7–10 | Technique | 5 | Included |
| Strong and Flexible | 7–10 | Strength and stretch | 4 | USD 5.99 |
| Nutcracker Dances | 7–10 | Story dances | 3 | USD 8.99 |

Every pack has to follow the age-phase turnout rules in [curriculum-safety.md](curriculum-safety.md). Story-dance packs (Swan Lake, Nutcracker) adapt ballet repertoire for children. The music and choreography have to be original or in the public domain, which needs a rights check.

## Subscription tiers (blueprint)

| Tier (source) | Proposed brand name\* | Price / month | Includes | Cost of delivery |
|---|---|---|---|---|
| Basic | Petite | USD 14.99 | Full green-screen curriculum, dance worlds, avatar and XP | Close to zero: hosting and CDN bandwidth |
| Pro | Première | USD 39.99 | Basic + **unlimited text Q&A** + **1 annotated video review a month** | Ballerina pay for text answers and 1 review |
| Elite | Étoile | USD 99.99 | Basic + **unlimited text Q&A** + **4 annotated video reviews a month** (weekly) | Ballerina pay for 4 reviews (the source lists only the reviews; unlimited text Q&A also costs money) |

\* **This mapping is an inference.** The naming report proposes tiers called Petite / Première / Étoile but doesn't say which goes with which price. The same report also lists "Étoile" among the crowded names to avoid, so check it before using it even as a tier name.

In the prototype, switching to Basic locks Ask and Reviews.

## Billing

- **RevenueCat** handles subscriptions and one-time purchases across iOS and Android.
- **Apple Family Sharing**: one parent purchase covers several children in the household. The blueprint says RevenueCat supports this. Check Family Sharing for one-time pack purchases (non-consumable) as well as for subscriptions. **[gap]** Android has no exact equivalent, so household sharing there needs its own design (for example several child profiles under one parent account).
- RevenueCat has to be checked against Apple's Kids Category rules on third-party SDKs (see [compliance.md](compliance.md)).

## Unit economics to work out **[gap]**

Neither source gives cost figures. These are needed:

- Ballerina pay for each video review and each text question, and how often subscribers actually ask questions.
- **Store fees**: the handoff puts them at 15–30% of each sale, and the blueprint's pricing ignores them. **Verify current terms per store, programme and region.**
- Real pack prices (the catalogue's are placeholders), and the reply-time promise for ballerina questions.
- Elite margin: 4 reviews a month at, say, USD X each, plus unlimited Q&A. "Unlimited" text Q&A carries open-ended cost and may need a fair-use limit.
- Reviewer capacity: how many reviews each ballerina can do a week, which caps how many Pro and Elite subscribers there can be.
- Production cost for each pack: the green-screen shoot, editing, the ballerina's fee.
- Whether there are annual plans or a free trial.
- Regional pricing for APAC.
