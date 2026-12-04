# UI prototype

> From the [project handoff](source/project-handoff.md). The prototype is a separate Claude artifact. It is not in this repo.

**[Balletopia: App Prototype](https://claude.ai/artifact/6sdRSqtj3rMHh8VcZGJwAj)** is a playable phone mock-up on a design canvas. Press Play on the phone frame and tap through it.

## Kids' Studio

- **Home:** the child's dancer, points and level, today's lesson, and a "My lesson packs" row.
- **Lessons tab:** only the packs for the child's age. A locked pack says "Ask a grown-up" and opens the parental gate.
- **Pack page:** lessons grouped into sections (Warm-up, Jumps, Cool-down), with gold stars on finished lessons.
- **Worlds:** Magic Castle, Flower Meadow, Enchanted Forest, Grand Stage.
- **Lesson player:** the teacher in the chosen world; play/pause, back/next, 0.5× speed; changing the world mid-lesson; a tip for grown-ups.
- **Reward screen** (+20 points, plus any outfit unlocked) and **Wardrobe** (outfits unlock with points).

## Parents' Backstage (behind a random maths gate)

- **Progress:** the child's stage, the turnout rule for their age, next lessons, safety tips for home.
- **Shop:** filter packs by age and technique; pack details with contents; a free preview lesson; purchase confirmation; Restore purchases.
- **Ask:** questions to a ballerina.
- **Reviews:** practice-video uploads, counted against the monthly allowance.
- **Plan:** switch between Basic, Pro and Elite. On Basic, Ask and Reviews are locked.

## Canvas settings

- Child's age band (3–4, 4–6, 7–10). It changes the lessons, the stage and the turnout rule.
- Accent colour.

## Placeholders

"Mia", "Teacher Ana", the sample questions and reviews, `[RESPONSE TIME]`, and the example pack prices. In the mock-up a lesson takes about 10 seconds instead of 8 minutes.

## Known mismatch

The prototype has **both** lesson-pack purchases and the Basic/Pro/Elite subscription tiers, and the two overlap. The Plan tab has to be updated once the pricing model is chosen (see [monetization.md](monetization.md), decision M1 in [open-questions.md](open-questions.md)).

## Playtest script

1. Pick a different dance world, then start the lesson.
2. Tap Change world in the middle of the lesson to swap the backdrop.
3. Finish a lesson at 0.5× speed and collect the points.
4. Dress the avatar in the item just unlocked.
5. Tap Grown-ups, solve the maths gate and open Backstage.
6. Ask a ballerina a question and upload a practice video.
7. Switch the plan to Basic and see what gets locked.
8. As the child, open Lessons and tap a locked pack.
9. Solve the gate, buy the pack in Shop, then open it in the Studio.
10. In Shop, filter by age and technique and watch a free preview.

## Lessons from the RAD app

Six reference screenshots of the Royal Academy of Dance app informed the design. **The screenshots aren't in this repo.** Add them to `docs/reference/rad-screenshots/` if they can be kept here.

| RAD app | Balletopia's answer |
|---|---|
| VIEW and BUY buttons on every item, visible to children. This would fail Apple's Kids Category rules. | Children never see prices or buy buttons. A locked pack sends the child to a grown-up. |
| Children's grades mixed with adult Silver Swans in one long list | Packs filtered by age and technique |
| Section labels like "Legs and feet Content Detail" | Plain section and lesson names, with progress stars |
| Pre-Primary scenes (galops, claps and jumps, skips, imaginative movement, cool-down; each in A/B versions) | A useful model for how to structure packs |
