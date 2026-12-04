# Product spec

> Status: **draft**, derived from the [strategic blueprint](source/strategic-blueprint.md) and the [project handoff](source/project-handoff.md). Items marked **(prototype)** already exist in the [UI prototype](prototype.md). Requirements use MUST / SHOULD / MAY. Items marked **[gap]** aren't covered by the source and need a decision. Items marked **[proposed]** are this doc's suggestions, not the source's. They are collected in [open-questions.md](open-questions.md).

## 1. Product in one sentence

Balletopia is a parent-guided mobile app that teaches safe, age-appropriate classical ballet to children under 10. It uses short green-screen lessons set in dance worlds the child picks, and it connects families with professional ballerinas for text Q&A and annotated video feedback.

## 2. Users

| User | Who | What they need |
|---|---|---|
| Child (dancer) | Ages 3–10 | Short, playful lessons; minimal text; large touch targets; clear audio and visual cues; a sense of choice and reward. |
| Parent (guide, payer) | Parent or guardian | Progress tracking, payment, asking a professional, uploading practice videos, curriculum overview, privacy controls. |
| Ballerina (reviewer, teacher) | Professional classical ballerina from the curated network | Queue of questions and videos to review, annotation tools, payout. Records lessons on green screen. |
| Operator (Balletopia staff) **[proposed]** | Internal | Content pipeline, reviewer vetting, moderation, compliance, support. |

## 3. Two separate experiences

The app MUST separate the child's space from the parent's.

### 3.1 Studio (child)

- MUST be free of complex settings, external links, purchases and account changes. Anything like that goes behind the parental gate (see [compliance.md](compliance.md)).
- MUST favour visuals, audio and large touch targets over text.
- Lesson flow: **pick a dance world → watch and dance along to the lesson → earn XP → dress the avatar.**
- Lessons SHOULD fit the attention span the source gives (8–10 minutes of focused work).
- **(prototype)** Home shows the child's dancer, points and level, today's lesson and a "My lesson packs" row.
- **(prototype)** Lessons tab shows only packs for the child's age band. A locked pack says "Ask a grown-up" and opens the parental gate. **Children never see prices or buy buttons.**
- **(prototype)** Pack page groups lessons into sections (Warm-up, Jumps, Cool-down), with gold stars on finished lessons.
- **(prototype)** Lesson player has play/pause, back/next and 0.5× speed, lets the child change the world mid-lesson, and has a tip for grown-ups.
- **(prototype)** A reward screen after each lesson, and a Wardrobe of outfits that unlock with points.

### 3.2 Backstage (parent portal)

- MUST be reached only through the parental gate.
- Holds:
  - text Q&A submissions to ballerinas
  - the practice-video upload queue and returned reviews
  - subscription management (**Plan**, in the prototype)
  - a pack **Shop** (prototype): filter by age and technique, pack details, a free preview lesson, purchase confirmation, **Restore purchases**
  - the curriculum overview and the child's progress (**Progress**, in the prototype: stage, the turnout rule for the child's age, next lessons, safety tips for home)
  - consent and privacy settings: VPC status, data export and deletion **[gap: not in the source, but required by COPPA and the GDPR]**
- Multiple child profiles per household **[gap: implied by Family Sharing in the source, but the profile model isn't defined]**.

## 4. Lessons and dance worlds

- Ballerinas MUST be filmed against a physical green screen (chroma key).
- The app composites the lesson over a background the child picks before each lesson. Examples from the source: **magical castle, field of flowers, enchanted forest, grand theatrical stage.**
- The blueprint suggests **Banuba or DeepAR**. The handoff corrects this: those SDKs are mainly for live camera effects. **Recommended:** key the lessons in post-production, export them with a transparent background (alpha video), and place the scenery behind them in the app. Confirm alpha-video playback performance on iOS and Android in a technical spike.
- Lessons are grouped into **lesson packs** by age band and technique (see [monetization.md](monetization.md)). The RAD Pre-Primary scene structure is a useful model for packs (see [prototype.md](prototype.md)).
- Lessons MUST follow the age-phase rules in [curriculum-safety.md](curriculum-safety.md). For example, there is no turned-out first position in the 3–4 phase.

## 5. Q&A and video feedback engine

The source names this the core value proposition, but the section describing its modalities is **cut off** in the supplied copy. What the rest of the source supports:

| Mode | Source support | Tier |
|---|---|---|
| Text Q&A to a professional ballerina | Stated (Backstage, Table 2) | Pro and Elite: unlimited |
| Annotated video review of the child's practice video | Stated (Table 2, "video annotation workflow") | Pro: 1 per month. Elite: 4 per month. |
| Other modes (for example voice notes or live sessions) | **Not stated: [gap]** | Not specified |

Rules for every mode:

- Communication MUST stay inside the app's walled garden. There are no direct contact details or external channels between families and ballerinas.
- Child videos MUST be encrypted in transit and at rest, and uploaded only after Verifiable Parental Consent.
- The source calls the workflow "heavily monitored". Who moderates, and how, is **[gap]**.
- **[proposed]** The parent submits. The child doesn't submit directly. (The source puts the Q&A and upload queue in Backstage.)

Not defined in the source **[gap]**: review turnaround time (SLA), what an annotation contains (drawn overlays, timestamps, voice-over), how ballerinas are matched, whether unused reviews roll over, and the reviewer pay model.

## 6. Gamification

- Every meaningful action earns **XP**: finishing a lesson, practising, watching a ballerina's feedback. **(prototype)** A finished lesson gives +20 points.
- XP unlocks attire for a **customisable avatar**, from practice leotards up to classical tutus.
- There MUST be **no public leaderboards or competitive comparison**. The source says they cause anxiety at this age.
- Reference products for the reward rhythm are Duolingo Kids and Khan Academy Kids: frequent, bite-sized rewards.
- Streak rules, the reward catalogue and how much XP each action gives are **[gap]**.

## 7. Monetization

See [monetization.md](monetization.md). Two models overlap: **lesson packs**, each bought once with a free starter pack for each age band (from the handoff), and **subscription tiers** at USD 14.99, 39.99 and 99.99 a month (from the blueprint). How they fit together is **open decision M1**. Billing is through RevenueCat, and one purchase covers every child in the family.

## 8. Out of scope

- Pointe work, which the app must actively warn against for this age group (stated in the source).
- Ballerina social posts that identify children (the source says children's identities must be protected). See [go-to-market.md](go-to-market.md) for the open tension.
- **[gap]** Community features. The source criticises RAD Video for having no "community engagement" but doesn't say what community Balletopia should have. Any community feature has to fit the walled garden and the ban on leaderboards.
