// Screenshot scenario for Balletopia (repo-site, app-blueprints).
//
//   node ../app-blueprints/repo-site/tools/capture.js .            # every card
//   node ../app-blueprints/repo-site/tools/capture.js . --only=01-home
//
// Every shot runs Balletopia's real script on an invented family: Mia, aged 3–4, two weeks in, on the Pro demo plan.
// Practice tips are seeded as saved (the AI is never called). Nothing reaches the internet.
'use strict';
const path = require('path');
process.env.TZ = 'Europe/Vilnius';   // widget runs format times in Node: the scenario's time zone

const NOW = Date.UTC(2026, 11, 3, 15, 40);   // Thursday 3 December 2026, 17:40 in Vilnius (UTC+2): after school
const H = 3600e3, D = 24 * H;
const ICLOUD = '/var/mobile/Library/Mobile Documents/iCloud~dk~simonbs~Scriptable/Documents';
const APPDIR = ICLOUD + '/Balletopia';
const MODEL = 'claude-haiku-5-5';
const REPO = path.join(__dirname, '..', '..');

const dayKey = (t) => new Date(t + 2 * H).toISOString().slice(0, 10);
function usage() {
  const days = {};
  [0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1].forEach((n, i) => { if (n) days[dayKey(NOW - (13 - i) * D)] = { calls: n, in: 410, out: 230 }; });
  const tot = { calls: 4, in: 1640, out: 920 };
  return { since: NOW - 20 * D, p: { anthropic: Object.assign({}, tot, {
    models: { [MODEL]: tot }, features: { tips: { calls: 3, in: 1610, out: 905 }, test: { calls: 1, in: 30, out: 15 } }, days }) } };
}
const settings = (extra = {}) => Object.assign({
  aiProvider: 'anthropic', checkUpdates: true, sound: true, world: 'castle', slow: false,
  theme: 'auto', density: 'comfortable', font: 'sans', textSize: 1,
  models: { anthropic: { at: NOW - 3 * D, list: [{ id: 'claude-haiku-5-5', name: 'Claude Haiku 5.5' }, { id: 'claude-sonnet-5-5', name: 'Claude Sonnet 5.5' }] } },
}, extra);
const data = (extra = {}) => Object.assign({
  child: { name: 'Mia', age: '3-4' }, xp: 40, minutes: 16,
  done: { 'first-steps/wake-up-your-toes': 1, 'first-steps/tall-like-a-tree': 1 },
  history: [
    { id: 'first-steps/tall-like-a-tree', at: NOW - 1 * D, world: 'castle', slow: false },
    { id: 'first-steps/wake-up-your-toes', at: NOW - 3 * D, world: 'meadow', slow: true },
  ],
  owned: ['first-steps', 'gentle-turnout', 'barre-basics'], outfit: 'leo-lilac', plan: 'pro',
  questions: [
    { id: 'q1', text: 'How often should Mia practise between lessons? Mia asks to dance every day.', at: NOW - 5 * H, status: 'Waiting' },
  ],
  reviews: [],
  tips: { at: NOW - 2 * H, age: '3-4', lessons: ['Tall like a tree', 'Wake up your toes'], provider: 'Claude', model: MODEL, tips: [
    { title: 'Train-track feet', text: 'Before each plié, look down together and check both feet are side by side, like train tracks.' },
    { title: 'Short and happy', text: 'Five minutes of the warm-up on days without a lesson is plenty. Stop while your dancer still wants more.' },
    { title: 'Statue game', text: 'Play music and freeze in a tall pose when it stops. It builds balance without any turnout.' },
  ] },
}, extra);

// The gate's question is random: answer it the way a grown-up would
const throughGate = async (h) => {
  await h.tap('#top [data-act="gate"]'); await h.wait(350);
  const n = await h.eval(() => { const q = document.querySelector('.gate-q'); return +q.dataset.a * +q.dataset.b; });
  await h.tap(`[data-act="gate-ans"][data-v="${n}"]`); await h.wait(450);
};
const backstage = (tab) => async (h) => {
  await throughGate(h);
  if (tab) { await h.tap(`[data-act="bs-tab"][data-v="${tab}"]`); await h.wait(350); }
};

module.exports = {
  app: { name: 'Balletopia', script: 'Balletopia.js', accent: '#FF8FB8' },   // accent = WIDGET.accent in the script
  now: NOW, locale: 'en_US', timezone: 'Europe/Vilnius',
  settle: 3200,
  fixtures: (shot) => ({
    files: {
      [APPDIR + '/settings.json']: JSON.stringify(settings(shot.settings || {})),
      [APPDIR + '/data.json']: JSON.stringify(data(shot.data || {})),
      [APPDIR + '/usage.json']: JSON.stringify(usage()),
    },
    keychain: { BALLETOPIA_ANTHROPIC_KEY: 'sk-ant-demo-0000000000001234' },
    alerts: [],
    pageInit: 'Math.random = (function () { var s = 11; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();',
    routes: [
      { match: /releases\.json/, respond: { file: path.join(REPO, 'releases.json') } },
      { match: /icon-1024\.png/, respond: { file: path.join(REPO, 'docs', 'icon-1024.png') } },
    ],
  }),
  shots: [
    { id: '01-home', label: 'Today\'s lesson, ready', caption: 'Level, today\'s lesson and the chosen world, one tap to start.' },
    { id: '02-lesson', label: 'Dance in any world', caption: 'Teacher Ana in the castle, with 0.5× speed and a tip for grown-ups.',
      run: async (h) => { await h.tap('.today [data-act="start"]'); await h.wait(300); await h.tap('[data-act="play"]'); await h.tap('[data-act="step"][data-v="1"]'); await h.tap('[data-act="step"][data-v="1"]'); await h.tap('[data-act="tip"]'); await h.wait(400); } },
    { id: '03-reward', label: '+20 XP and a new outfit', caption: 'Every lesson ends with a bow, points and sometimes a new tutu.',
      run: async (h) => { await h.tap('.today [data-act="start"]'); await h.wait(300); for (let i = 0; i < 5; i++) await h.tap('[data-act="step"][data-v="1"]'); await h.wait(900); } },
    { id: '04-lessons', label: 'Packs for their age only', caption: 'A locked pack sends the child to a grown-up. No prices, ever.',
      run: async (h) => { await h.tap('#tabs [data-v="lessons"]'); await h.wait(400); } },
    { id: '05-pack', label: 'Gold stars along the way', caption: 'Lessons grouped from warm-up to cool-down, each about 8 minutes.',
      run: async (h) => { await h.tap('#tabs [data-v="lessons"]'); await h.wait(300); await h.tap('.pcard[data-v="first-steps"]'); await h.wait(400); } },
    { id: '06-worlds', label: 'Four dance worlds', caption: 'A castle, a meadow, a forest or a grand stage: the child picks.',
      run: async (h) => { await h.tap('#tabs [data-v="worlds"]'); await h.wait(400); } },
    { id: '07-wardrobe', label: 'Outfits earned by dancing', caption: 'Outfits unlock with XP. Nothing in the wardrobe is ever bought.',
      run: async (h) => { await h.tap('#tabs [data-v="wardrobe"]'); await h.wait(400); } },
    { id: '08-gate', label: 'Grown-ups only', caption: 'Settings, messages and payments sit behind a maths question.',
      run: async (h) => { await h.tap('#tabs [data-v="lessons"]'); await h.wait(300); await h.tap('.pcard[data-v="bunny-hops"]'); await h.wait(500); } },
    { id: '09-progress', label: 'The turnout rule for their age', caption: 'Progress, safety at home and ✦ AI practice tips for the week.',
      run: async (h) => { await backstage()(h); await h.scrollTo('.stats', 140); } },
    { id: '10-shop', label: 'Packs, bought once', caption: 'Contents, a free preview lesson and one price for the whole family.',
      run: async (h) => { await h.tap('#tabs [data-v="lessons"]'); await h.wait(300); await h.tap('.pcard[data-v="bunny-hops"]'); await h.wait(350);
        const n = await h.eval(() => { const q = document.querySelector('.gate-q'); return +q.dataset.a * +q.dataset.b; });
        await h.tap(`[data-act="gate-ans"][data-v="${n}"]`); await h.wait(500); await h.tap('[data-act="buy-open"]'); await h.wait(400); } },
    { id: '11-ask', label: 'Ask a ballerina', caption: 'Questions about technique and safety, answered by professionals.', run: backstage('ask') },
    { id: '12-reviews', label: 'Video reviews', caption: 'A ballerina marks up a practice video, forced turnout first.', run: backstage('reviews') },
    { id: '13-plan', label: 'Plans', caption: 'Switch plans to see what changes. The demo charges nothing.', run: backstage('plan') },
    { id: '14-launch', label: 'Launch screen', caption: 'The tutu draws itself, then the sparkle and the stage light up.', settle: 2000, after: 0 },
    { id: '15-settings', label: 'Settings', caption: 'Colours, layout and text size, the dancer\'s name, age band and music.',
      run: async (h) => { await backstage()(h); await h.tap('[data-act="cfgopen"]'); await h.wait(500); } },
    { id: '16-ai-settings', label: 'Your own AI key', caption: 'Claude or OpenAI, kept in the Keychain; every token counted.',
      settings: { textSize: 0.92 }, run: async (h) => { await backstage()(h); await h.tap('[data-act="cfgopen"]'); await h.wait(300); await h.tap('#cfgsheet [data-act="aiopen"]'); await h.wait(500); } },
    { id: '17-update', label: 'Updates itself', caption: 'New versions arrive with their three best changes.',
      script: 'docs/site/raw/Balletopia-0.9.0.js', settle: 5200 },
    { id: '18-dark', label: 'Dark mode', caption: 'Follows the iPhone, or pick one of six palettes.', dark: true },
    { id: '19-widget', label: 'Home Screen widget', caption: 'Level, today\'s lesson and the next outfit, one tap away.', widget: 'medium' },
  ],
  NOW,
};
