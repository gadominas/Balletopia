// Balletopia's per-app values for the app-blueprints testkit (recipes/testing.md › Per-app values).
module.exports = {
  name: 'Balletopia',
  script: '../Balletopia.js',
  folder: 'Balletopia',
  now: '2026-12-04T08:32:00Z',
  timezone: 'Europe/Vilnius',
  locale: 'en_US',

  // A returning family: a few lessons danced, ages 3–4, the Pro demo plan
  settings: { world: 'castle' },
  seed: (h) => ({ files: {
    [h.path('data.json')]: JSON.stringify({
      child: { name: 'Mia', age: '3-4' }, xp: 40, minutes: 16,
      done: { 'first-steps/wake-up-your-toes': 1, 'first-steps/tall-like-a-tree': 1 },
      history: [{ id: 'first-steps/tall-like-a-tree', at: Date.parse('2026-12-03T17:00:00Z'), world: 'castle', slow: false },
        { id: 'first-steps/wake-up-your-toes', at: Date.parse('2026-12-02T17:00:00Z'), world: 'meadow', slow: true }],
      owned: ['first-steps', 'gentle-turnout', 'barre-basics'], outfit: 'leo-lilac', plan: 'pro', questions: [], reviews: [], tips: null,
    }),
  }, kc: {} }),
  data: ['data.json'],

  routes: [],      // no service of its own: only GitHub (updates) and the AI providers, which the testkit fakes
  offline: [],

  packs: 'auto',
  skipPacks: {},
  lint: { ignoreActs: [], allowDuplicates: [] },
  // Settings sit in Backstage, behind the grown-ups' maths gate: answer it, then tap Settings
  openSettings: async (app) => {
    app.tap('[data-act="gate"]');
    await app.until(() => app.$('.gate-q'), 3000, 'the maths gate');
    const q = app.$('.gate-q');
    app.tap(`[data-act="gate-ans"][data-v="${+q.dataset.a * +q.dataset.b}"]`);
    await app.until(() => app.$('[data-act="cfgopen"]'), 3000, 'Backstage');
    app.tap('[data-act="cfgopen"]');
    await app.until(() => app.$('#cfgsheet.open'), 3000, 'Settings');
  },
};
