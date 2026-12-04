# Open questions and source gaps

The things the source material doesn't settle, gets wrong or leaves contradictory. Each one needs an owner and a decision. Items are tagged **[gap]** in the other docs.

## Errors and gaps in the sources

| # | Issue | Where | What to do |
|---|---|---|---|
| S1 | **"App Store Review Guideline Rule 24.3" doesn't exist.** The Kids Category rule is **1.3**; the children's-privacy rule is **5.1.4** (checked 2026-12-04). | Blueprint, compliance | Fixed in [compliance.md](compliance.md). Correct any pitch material that cites "24.3". |
| S2 | **The feedback-engine section is cut off.** It ends at "...a multi-modal Q&A and feedback engine:" and lists no modes. | Blueprint, Q&A section | Find the original text, or define the modes. See [product-spec.md](product-spec.md) §5. |
| S3 | **The citations don't match.** The kinesiology and green-screen claims cite [1] (a market report) and [2] (a payments blog). The turnout sources [3] and [4] are never cited. | Blueprint, throughout | Re-cite the curriculum claims to [3] and [4], or to clinical sources. |
| S4 | **Statistics without sources**: parent-spending figures, "44% higher revenue growth" with three or more tiers, the 8–10 minute attention span. | Blueprint | Find a source for each, or remove it before external use. |
| S5 | **The naming report is incomplete here.** The handoff supplied the test languages, the store copy and the full filing plan, but the list of 14 names checked is still missing. | Naming report | Add the full report to `docs/source/` if it exists. |
| S7 | **Banuba and DeepAR are the wrong kind of tool** for pre-recorded lessons; they are mainly for live camera effects (correction from the handoff). | Blueprint, green screen | Use alpha video with the scenery placed behind it. See [product-spec.md](product-spec.md) §4. |
| S8 | **Reference material not in the repo:** the six RAD app screenshots and the original strategy file (attachment.txt). The blueprint text is in `docs/source/`. | Handoff | Add the screenshots to `docs/reference/` if they can be kept here. |
| S6 | **"GDPR-K" isn't a legal name.** It means the GDPR's rules for children (Art. 8). | Blueprint | Wording only. Explained in [compliance.md](compliance.md). |

## Monetization

| # | Question |
|---|---|
| **M1** | **How do lesson packs and subscriptions fit together?** (a) Packs bought one at a time, with subscriptions only for ballerina feedback; or (b) packs, plus Elite includes all packs. The prototype has both, and they overlap. See [monetization.md](monetization.md). |
| M2 | Real pack prices (the catalogue's are placeholders). |
| M3 | Ballerina pay per question and per video review; margins after the 15–30% store fee. |
| M4 | Reply-time promise for ballerina questions (`[RESPONSE TIME]` in the prototype). |
| M5 | Rights to story-dance music and choreography (Swan Lake, Nutcracker packs): original or public domain only. |

## Product decisions

| # | Question |
|---|---|
| P1 | Which feedback modes besides text Q&A and annotated video, if any (voice, live)? |
| P2 | Review turnaround SLA and what an annotation contains. |
| P3 | Does "unlimited" text Q&A need a fair-use limit? |
| P4 | Child-profile model, and household sharing on Android. |
| P5 | Confirm that alpha-video playback (the recommended approach) performs well on iOS and Android. |
| P6 | XP values, streak rules and the avatar reward catalogue. |
| P7 | Do unused video reviews roll over? |

## Curriculum

| # | Question |
|---|---|
| C1 | The age brackets overlap at 4 (3–4 and 4–6). Which phase applies? |
| C2 | Are 45° and 90° the total angle between the feet or the rotation of each leg? |
| C3 | What are the criteria for moving up a phase, and who decides? |
| C4 | Who signs off the curriculum? |

## Legal and compliance

| # | Question |
|---|---|
| L1 | Which VPC method and vendor? |
| L2 | Is each SDK (RevenueCat, compositing, crash and analytics) allowed under App Store 1.3? |
| L3 | Children's data rules in APAC markets (China, Hong Kong, Japan, Korea, India). The source covers only the US and EU. |
| L4 | Retention, storage location and reviewer access policy for child videos. |
| L5 | Safeguarding and background checks for ballerinas who see children's videos. |
| L6 | Google Play Families Policy. |
| L7 | App Store 1.3 says Kids Category apps "may not send personally identifiable information ... to third parties". **Do child videos sent to contracted ballerinas count?** This affects the core feature and needs counsel (for example, ballerinas as the company's processors rather than third parties). |

## Brand

| # | Question |
|---|---|
| B1 | The Hong Kong "Balletopia" school: risk assessment, coexistence, or a different name in APAC? |
| B2 | "Étoile" is on the avoid list but is proposed as a tier name. Keep it or rename? |
| B3 | Which tier name goes with which price? (Inferred: Petite = Basic, Première = Pro, Étoile = Elite.) |

## Strategy tensions

| # | Tension |
|---|---|
| T1 | **Ballerinas posting about coaching versus the walled-garden privacy model.** See [go-to-market.md](go-to-market.md). |
| T2 | **APAC is the growth market**, but the naming risk (Hong Kong) and the compliance work are heaviest there. |
| T3 | **Reviewer capacity caps the Pro and Elite tiers.** How many reviewers, and how much they cost, decides how far the premium tiers can scale. |
