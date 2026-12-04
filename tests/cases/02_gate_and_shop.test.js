// 02 a locked pack: the child asks a grown-up, the maths gate, the Shop, a demo purchase, the pack in the Studio
const { scenario } = require(process.env.TESTKIT || '../../../app-blueprints/testkit');

const answer = (app, right) => { const q = app.$('.gate-q'), n = +q.dataset.a * +q.dataset.b; return app.$(`[data-act="gate-ans"]${right ? `[data-v="${n}"]` : `:not([data-v="${n}"])`}`); };

scenario('a locked pack: the gate, the Shop, a demo purchase, then the Studio', async (t) => {
  const app = await t.open();
  await app.until(() => app.$('.hello'), 6000, 'the Studio');

  t.step('A. Lessons: the locked pack sends the child to a grown-up');
  app.tap('#tabs [data-v="lessons"]');
  await app.until(() => app.$('.pcard'), 2000, 'the lessons');
  t.check(app.$$('.pcard').length === 3, 'only the three packs for ages 3–4');
  t.check(/Ask a grown-up/.test(app.text('.pcard[data-v="bunny-hops"]')), 'the locked pack says Ask a grown-up');
  app.tap('.pcard[data-v="bunny-hops"]');
  await app.until(() => app.$('#gate.open .gate-q'), 2000, 'the gate');
  t.check(/Bunny Hops and Galops/.test(app.text('.gate-pack')), 'the gate names the pack');
  t.check(/settings, messages and payments/.test(app.text('#gate')), 'it says what Backstage holds');

  t.step('B. A wrong answer asks a new question');
  app.tap(answer(app, false));
  await app.until(() => app.$('.gate-err'), 2000, 'the error');
  t.check(/isn’t right/.test(app.text('.gate-err')), 'the gate says the answer was wrong');
  t.check(!app.$('.bs-tabs'), 'Backstage stays shut');

  t.step('C. The right answer opens the pack in the Shop');
  app.tap(answer(app, true));
  await app.until(() => app.$('[data-act="buy-open"]'), 2000, 'the pack in the Shop');
  t.check(/\$4\.99/.test(app.text('[data-act="buy-open"]')), 'the grown-up sees the price');
  app.tap('[data-act="buy-open"]');
  await app.until(() => app.$('.buy'), 2000, 'the confirmation');
  t.check(/Apple or Google shows its own payment sheet/.test(app.text('.buy')), 'it says the real app uses the store\'s own sheet');
  app.tap('.buy [data-act="buy"]');
  await app.until(() => (app.json(app.path('data.json')).owned || []).includes('bunny-hops'), 3000, 'the pack saved as owned');
  t.check(/In the Studio/.test(app.text('.owned')), 'the Shop says it is in the Studio');

  t.step('D. Back in the Studio the pack opens');
  app.tap('.backbtn[data-v="home"]');
  await app.until(() => app.$('.hello'), 2000, 'the Studio');
  app.tap('#tabs [data-v="lessons"]');
  await app.until(() => app.$('.pcard[data-v="bunny-hops"]:not(.locked)'), 2000, 'the unlocked pack');
  app.tap('.pcard[data-v="bunny-hops"]');
  await app.until(() => app.$$('.lrow').length === 7, 2000, 'its seven lessons');

  t.step('E. Restore purchases and the filters');
  app.tap('#top [data-act="gate"]');
  await app.until(() => app.$('#gate.open .gate-q'), 2000, 'the gate');
  app.tap(answer(app, true));
  await app.until(() => app.$('.bs-tabs'), 2000, 'Backstage');
  app.tap('[data-act="bs-tab"][data-v="shop"]');
  await app.until(() => app.$('.scard'), 2000, 'the Shop');
  app.tap('[data-act="shop-age"][data-v="all"]');
  await app.until(() => app.$$('.scard').length === 9, 2000, 'all nine packs');
  app.tap('[data-act="shop-tech"][data-v="story"]');
  await app.until(() => app.$$('.scard').length === 3, 2000, 'three story packs');
  app.tap('[data-act="restore"]');
  await app.until(() => /Purchases restored/.test(app.text('#toast')), 2000, 'the restore toast');
  await t.close(app);
});
