// 03 Backstage: progress and the turnout rule, Ask and Reviews on Pro, Basic locks them, AI practice tips
const { scenario, ai } = require(process.env.TESTKIT || '../../../app-blueprints/testkit');

const TIPS = { tips: [
  { title: 'Train-track feet', text: 'Before each plié, check her feet are parallel like train tracks.' },
  { title: 'Slow is fine', text: 'Use 0.5× speed for new steps.' },
  { title: 'Clear the floor', text: 'Dance on a non-slip floor with space around her.' },
] };
const openBackstage = async (app) => {
  app.tap('#top [data-act="gate"]');
  await app.until(() => app.$('#gate.open .gate-q'), 3000, 'the gate');
  const q = app.$('.gate-q');
  app.tap(`[data-act="gate-ans"][data-v="${+q.dataset.a * +q.dataset.b}"]`);
  await app.until(() => app.$('.bs-tabs'), 3000, 'Backstage');
};

scenario('Backstage: progress, Ask, Reviews, Plan and practice tips', async (t) => {
  t.step('A. Without an AI key, practice tips are hidden');
  const plain = await t.open();
  await plain.until(() => plain.$('.hello'), 6000, 'the Studio');
  await openBackstage(plain);
  t.check(/Parallel feet only/.test(plain.text('.rule')), 'the turnout rule for ages 3–4');
  t.check(/No pointe work before age 12/.test(plain.text('.safe')), 'the pointe warning is there');
  t.check(/2/.test(plain.text('.stats div:first-child b')), 'two lessons done');
  t.check(!plain.$('[data-act="tips"]'), 'no practice tips without a key');
  t.check(/Settings › AI settings/.test(plain.text('#view')), 'the hint points to Settings › AI settings');
  await t.close(plain);

  t.step('B. With a key: three tips, labelled, without the child\'s name');
  const app = await t.open({ routes: ai({ answers: [[/practise classical ballet at home/, TIPS]] }), kc: { BALLETOPIA_ANTHROPIC_KEY: 'sk-ant-test' } });
  await app.until(() => app.$('.hello'), 6000, 'the Studio');
  await openBackstage(app);
  app.tap('[data-act="tips"]');
  await app.until(() => app.$$('.tips li').length === 3, 4000, 'three tips');
  t.check(/✦ AI tips by Claude/.test(app.text('.card.ai .note')), 'the tips are labelled ✦ AI by Claude');
  const sent = JSON.stringify(app.log.ai || []);
  t.check(sent.length > 50 && /3–4/.test(sent), 'the age band is sent');
  t.check(!/Mia/.test(sent), 'the child\'s name is never sent');
  t.check(/max_tokens/.test(sent), 'the Claude request sets max_tokens');

  t.step('C. Ask a ballerina on Pro');
  app.tap('[data-act="bs-tab"][data-v="ask"]');
  await app.until(() => app.$('#qtext'), 2000, 'Ask');
  t.check(/Example/.test(app.text('.badge-ex')), 'an example question shows before the first one');
  app.type('#qtext', 'How often should she practise each week?');
  app.tap('[data-act="ask"]');
  await app.until(() => (app.json(app.path('data.json')).questions || []).length === 1, 3000, 'the question saved');
  await app.until(() => /How often/.test(app.text('.qcard')), 2000, 'the question listed');
  t.check(!app.$('.badge-ex'), 'the example goes');

  t.step('D. Reviews on Pro: one a month');
  app.tap('[data-act="bs-tab"][data-v="reviews"]');
  await app.until(() => app.$('[data-act="review-add"]'), 2000, 'Reviews');
  t.check(/1 review left/.test(app.text('.card')), 'one review left this month');
  app.tap('[data-act="review-add"]');
  await app.until(() => /0 reviews left/.test(app.text('.card')), 3000, 'the review counted');
  t.check(app.$('[data-act="review-add"]').disabled, 'no more this month');

  t.step('E. Basic locks Ask and Reviews');
  app.tap('[data-act="bs-tab"][data-v="plan"]');
  await app.until(() => app.$('.plan'), 2000, 'Plan');
  app.tap('[data-act="plan"][data-v="basic"]');
  await app.until(() => (app.json(app.path('data.json')) || {}).plan === 'basic', 3000, 'Basic saved');
  app.tap('[data-act="bs-tab"][data-v="ask"]');
  await app.until(() => /Questions come with Pro and Elite/.test(app.text('#view')), 2000, 'Ask locked');
  app.tap('[data-act="bs-tab"][data-v="reviews"]');
  await app.until(() => /Video reviews come with Pro and Elite/.test(app.text('#view')), 2000, 'Reviews locked');

  t.step('F. Settings: the dancer\'s age changes the Studio');
  app.tap('[data-act="cfgopen"]');
  await app.until(() => app.$('#cfgsheet.open [data-act="age"]'), 2000, 'Settings');
  app.tap('#cfgsheet [data-act="age"][data-v="7-10"]');
  await app.until(() => (app.json(app.path('data.json')).child || {}).age === '7-10', 3000, 'the age band saved');
  app.tap('[data-act="cfgclose"]');
  app.tap('.backbtn[data-v="home"]');
  await app.until(() => /First position pliés/.test(app.text('.today h3')), 3000, 'a 7–10 lesson today');
  await t.close(app);
});
