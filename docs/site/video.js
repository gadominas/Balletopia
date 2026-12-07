// Balletopia's intro video (repo-site › VIDEO.md › 1b): the real script in the Scriptable emulator with the
// scenario's invented family. Mia picks the Flower Meadow and dances today's lesson with Teacher Ana; her mum opens
// the grown-ups tip; the bow brings +20 XP and the tutu and tiara, which Mia tries on. Then a grown-up answers the
// maths question and Backstage shows her progress and the turnout rule for her age. No AI is called.
//
//   node ../app-blueprints/repo-site/tools/record-video.js .   → docs/media/intro.mp4
//   node ../app-blueprints/repo-site/tools/video-card.js .     → docs/media/intro-card.webp
'use strict';

module.exports = {
  emulator: true,
  caption: 'Mia dances a lesson in the meadow, earns a tutu, then a grown-up opens Backstage, sped up.',
  shot: { id: 'video' },
  settle: 3400,   // the launch screen plays first
  run: async (h) => {
    await h.wait(2200);                                                   // Home: level, today's lesson, the worlds
    await h.tap('.chips [data-act="world"][data-v="meadow"]', 1600);
    await h.tap('.today [data-act="start"]', 0);
    await h.until(`!!document.querySelector('[data-act="tip"]')`, 8000);
    await h.wait(3200);                                                   // Teacher Ana's first step
    await h.tap('[data-act="tip"]', 2600);                                // the grown-ups tip: parallel feet, no turnout
    await h.until(`!!document.querySelector('.reward')`, 40000);          // the steps play on to the bow
    await h.until(`!!document.querySelector('[data-act="try-on"]')`, 8000);
    await h.wait(2600);
    await h.tap('[data-act="try-on"]', 2600);                             // the wardrobe, wearing the new tutu
    await h.tap('#top [data-act="gate"]', 1600);
    const n = await h.page.evaluate(() => { const q = document.querySelector('.gate-q'); return +q.dataset.a * +q.dataset.b; });
    await h.tap(`[data-act="gate-ans"][data-v="${n}"]`, 0);
    await h.until(`!!document.querySelector('.rule')`, 8000);
    await h.wait(2400);                                                   // Backstage › Progress: stage for her age
    await h.scrollTo(380, 1200);
    await h.wait(2800);                                                   // the turnout rule and the practice tips
  },
};
