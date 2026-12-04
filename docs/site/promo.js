// Balletopia's one-minute promo film (app-blueprints repo-site PROMO.md): Mia, the three-year-old from the site's
// story, wants to dance ballet at home; her mum wants steps that are safe at her age and no shop in reach of small
// fingers. The app's part is the real Balletopia.js in the Scriptable emulator with scenario.js's invented family.
//
//   node ../app-blueprints/repo-site/tools/promo.js .     → docs/media/promo.mp4, site/assets/media/promo.vtt, promo-poster.jpg
'use strict';

// The gate's question is random (seeded in scenario.js): answer it the way a grown-up would
const answer = (h) => h.page.evaluate(() => { const q = document.querySelector('.gate-q'); return +q.dataset.a * +q.dataset.b; });

module.exports = {
  voice: 'af_heart',
  say: [['\\bBalletopia\\b', '[Balletopia](/bˌæləˈtOpiə/)'], ['\\bplié\\b', '[plié](/pliˈA/)'], ['\\bAna\\b', 'Anna']],   // Kokoro phonemes (its own notation: A as in day, O as in go); captions keep the real words
  tagline: ['Little', 'dancers.', 'Big dreams.'],
  shot: {},
  site: {
    headline: 'Mia dances a lesson made for her age',
    lead: 'Mia is three and a half and dances everywhere. Her mum wanted ballet at home without guessing which steps are safe, and without a shop in reach. Watch Balletopia do both.',
    label: 'Mia picks the Flower Meadow, dances Pliés in parallel with Teacher Ana, her mum opens the grown-ups tip, Mia earns 20 XP and a tutu and tiara, then her mum answers the maths question and opens Backstage',
    note: 'Balletopia\'s real screens, recorded in the Scriptable emulator with an invented dancer and sample data; the practice tips are a saved example. The voice is synthetic. A proof of concept: the lessons await sign-off by a dance professional. Not affiliated with Scriptable, Apple, Anthropic or OpenAI.',
    cta: 'Watch Mia\'s lesson',
  },
  cover: { shots: [{ id: 'dance', at: 0.75 }, 'reward'] },
  intro: { question: 'Little feet,<br>big ballet dreams?', vo: 'Does your little one dance everywhere? Meet Balletopia.', cue: 'Meet' },
  problem: {
    title: 'Meet Mia.', line: 'Three and a half, and always dancing.',
    vo: 'Mia is three and a half, and she dances everywhere. Her mum would love ballet at home. But guessing which steps are safe at her age? And a shop in reach of little fingers? Not in this house.',
    props: [{ emoji: '🩰', label: 'Always dancing', cue: 'dances' }, { emoji: '🏠', label: 'Ballet at home', cue: 'home' }, { emoji: '🎂', label: 'Three and a half', cue: 'half' }],
    chores: [{ icon: '🤔', text: 'Guessing which steps are safe at her age', cue: 'guessing' }, { icon: '🛒', text: 'A shop in reach of little fingers', cue: 'shop' }],
    strike: 'Not',
  },
  chapters: [
    { id: 'world', kick: 'Pick', title: 'Pick a world.', line: 'A castle, a meadow, a forest or a grand stage.', min: 5,
      vo: 'After nursery, Mia picks where to dance today: the Flower Meadow.',
      run: async (h) => {
        await h.wait(900);
        await h.at(2600);
        await h.tap('.chips [data-act="world"][data-v="meadow"]', 0);
      } },
    { id: 'dance', kick: 'Dance', title: 'Dance with Teacher Ana.', line: 'Five short steps, made for ages 3–4.', min: 8,
      vo: 'Teacher Ana shows five short steps, made for her age. Feet side by side, like train tracks. Then bend the knees: a plié!',
      run: async (h) => {
        await h.tap('.today [data-act="start"]', 0);
        await h.until(`!!document.querySelector('[data-act="tip"]')`);
      } },
    { id: 'tip', kick: 'Grown-ups', title: 'A tip for grown-ups.', line: 'Parallel feet only. No turnout yet.', min: 5,
      vo: 'Her mum opens the tip: at three, the feet stay parallel. No turnout yet.',
      run: async (h) => {
        await h.tap('[data-act="tip"]', 500);
        await h.tap('[data-act="play"]', 0);   // pause while the tip is read, so the lesson doesn't end under it
      } },
    { id: 'reward', kick: 'Shine', title: 'Bravo, Mia!', line: '+20 XP, level 2, and a tutu and tiara.', min: 6.5,
      vo: 'A bow to say thank you, twenty points, and a new tutu and tiara for her wardrobe.',
      run: async (h) => {
        for (let i = 0; i < 5 && !(await h.page.$('.reward')); i++) await h.tap('[data-act="step"][data-v="1"]', 350);
        await h.until(`!!document.querySelector('[data-act="try-on"]')`);
        await h.at(h.hold - 2000);
        await h.tap('[data-act="try-on"]', 0);
      } },
    { id: 'backstage', kick: 'Backstage', title: 'Grown-ups only.', line: 'The shop, the settings and practice tips, behind a maths question.', min: 9,
      vo: 'The shop, the settings and practice tips stay Backstage, behind a question only a grown-up can answer. There, the stage for her age, and its turnout rule.',
      run: async (h) => {
        await h.tap('#top [data-act="gate"]', 1300);
        const n = await answer(h);
        await h.at(4200);
        await h.tap(`[data-act="gate-ans"][data-v="${n}"]`, 0);
        await h.until(`!!document.querySelector('.rule')`);
        await h.wait(1200);
        await h.page.evaluate(() => { const r = document.querySelector('.stats'); if (r) window.scrollTo({ top: scrollY + r.getBoundingClientRect().top - 140, behavior: 'smooth' }); });
      } },
  ],
  outro: {
    vo: 'Balletopia. Little dancers, big dreams. Free, for your iPhone.',
    facts: ['Free · for iPhone and iPad, in the free Scriptable app', 'A proof of concept: the lessons await sign-off by a dance professional'],
    url: 'gadominas.github.io/Balletopia',
    fine: 'Invented dancer and sample data; the practice tips are a saved example. Nothing is bought. Balletopia is a working name. Not affiliated with Scriptable, Apple, Anthropic or OpenAI.',
  },
};
