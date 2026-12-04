# Monetization

> Prices and tier contents come from the [strategic blueprint](source/strategic-blueprint.md), Table 2. The claim there that three or more tiers bring "44% higher revenue growth" has **no source**.

## Tiers

| Tier (source) | Proposed brand name\* | Price / month | Includes | Cost of delivery |
|---|---|---|---|---|
| Basic | Petite | USD 14.99 | Full green-screen curriculum, dance worlds, avatar and XP | Close to zero: hosting and CDN bandwidth |
| Pro | Première | USD 39.99 | Basic + **unlimited text Q&A** + **1 annotated video review a month** | Ballerina pay for text answers and 1 review |
| Elite | Étoile | USD 99.99 | Basic + **unlimited text Q&A** + **4 annotated video reviews a month** (weekly) | Ballerina pay for 4 reviews (the source lists only the reviews; unlimited text Q&A also costs money) |

\* **This mapping is an inference.** The naming report proposes tiers called Petite / Première / Étoile but doesn't say which goes with which price. The same report also lists "Étoile" among the crowded names to avoid, so check it before using it even as a tier name.

## Billing

- **RevenueCat** handles subscriptions across iOS and Android.
- **Apple Family Sharing**: one parent purchase covers several children in the household. The source says RevenueCat supports this. **[gap]** Android has no exact equivalent, so household sharing there needs its own design (for example several child profiles under one parent account).
- RevenueCat has to be checked against Apple's Kids Category rules on third-party SDKs (see [compliance.md](compliance.md)).

## Unit economics to work out **[gap]**

The source gives prices and what drives costs, but no numbers. These are needed:

- Ballerina pay for each video review and each text answer, and how often subscribers actually ask questions.
- Store fees for Apple and Google. The usual reference is 15% for small developers and second-year subscriptions, otherwise 30%. **Verify current terms per store and region.**
- Elite margin: 4 reviews a month at, say, USD X each, plus unlimited Q&A. "Unlimited" text Q&A carries open-ended cost and may need a fair-use limit.
- Reviewer capacity: how many reviews each ballerina can do a week, which caps how many Pro and Elite subscribers there can be.
- Whether there are annual plans or a free trial.
- Regional pricing for APAC.
