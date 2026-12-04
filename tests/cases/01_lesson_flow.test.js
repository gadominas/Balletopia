// 01 a lesson in the Studio: today's lesson, 0.5× and Change world, the reward, a new outfit tried on, all saved
const { scenario } = require(process.env.TESTKIT || '../../../app-blueprints/testkit');

scenario('a lesson: start, change world, slow down, finish, reward and a new outfit', async (t) => {
  const app = await t.open();
  await app.until(() => app.win() && app.win().__booted && app.$('.hello'), 6000, 'the Studio');

  t.step('A. Home greets the dancer and offers today\'s lesson');
  t.check(/Hi, Mia!/.test(app.text('.hello h2')), 'the dancer is greeted by name');
  t.check(/Level 1/.test(app.text('.lvl')) && /40 XP/.test(app.text('.lvl')), 'level and XP are shown');
  t.check(/Pliés in parallel/.test(app.text('.today h3')), 'today\'s lesson is the first one not danced yet');
  t.check(!/\$\d/.test(app.text('#view')), 'no price anywhere in the Studio');
  t.check(app.$$('.ptile.locked').length === 2, 'the two packs not owned show a lock');

  t.step('B. The lesson player');
  app.tap('.today [data-act="start"]');
  await app.until(() => app.$('.lp'), 2000, 'the player');
  t.check(/Step 1 of 5/.test(app.text('.lp-cue')), 'five steps, the last a bow');
  t.check(app.$('.teacher') && app.$('.lp-stage svg.art'), 'Teacher Ana dances in a world');
  app.tap('[data-act="speed"]');
  await app.until(() => app.$('[data-act="speed"].on'), 2000, '0.5× on');
  app.tap('[data-act="world-pick"]');
  await app.until(() => app.$('[data-act="lesson-world"]'), 2000, 'the world picker');
  app.tap('[data-act="lesson-world"][data-v="forest"]');
  await app.until(() => /Enchanted Forest/.test(app.$('.lp-stage svg.art').getAttribute('aria-label')), 2000, 'the forest');
  app.tap('[data-act="tip"]');
  await app.until(() => app.$('.tipbox'), 2000, 'the grown-ups tip');
  t.check(/Parallel feet only/.test(app.text('.tipbox')), 'the tip carries the turnout rule for ages 3–4');
  for (let i = 0; i < 5; i++) app.tap('[data-act="step"][data-v="1"]');

  t.step('C. The reward');
  await app.until(() => app.$('.reward'), 4000, 'the reward screen');
  t.check(/Bravo, Mia!/.test(app.text('.reward h2')), 'Bravo, Mia!');
  t.check(/\+20 XP/.test(app.text('.rw-xp')), '+20 XP');
  t.check(/Tutu and tiara/.test(app.text('.rw-new')), '60 XP unlocks the tutu and tiara');
  const saved = app.json(app.path('data.json'));
  t.check(saved.xp === 60 && saved.minutes === 24, 'XP and minutes are saved');
  t.check(saved.done['first-steps/plies-in-parallel'] === 1, 'the lesson is marked as danced');
  t.check(saved.history[0].world === 'forest' && saved.history[0].slow === true, 'the world and 0.5× are kept with it');
  const st = app.json(app.path('settings.json'));
  t.check(st.world === 'forest' && st.slow === true, 'the world and 0.5× are remembered');

  t.step('D. Try it on');
  app.tap('[data-act="try-on"]');
  await app.until(() => app.$('.otile.on'), 2000, 'the wardrobe');
  t.check(/Tutu and tiara/.test(app.text('.otile.on')), 'the new outfit is worn');
  await app.until(() => (app.json(app.path('data.json')) || {}).outfit === 'tiara', 3000, 'the outfit saved');
  app.tap('[data-act="outfit-locked"][data-v="swan"]');
  await app.until(() => /10 XP more/.test(app.text('#toast')), 2000, 'the locked outfit hint');
  await t.close(app);

  t.step('E. Reopening');
  const again = await t.reopen(app);
  await again.until(() => again.$('.hello'), 6000, 'the Studio again');
  t.check(/60 XP/.test(again.text('.lvl')) && /Level 2/.test(again.text('.lvl')), 'level 2 at 60 XP');
  t.check(/Pointed and flexed feet/.test(again.text('.today h3')), 'today\'s lesson moved on');
  t.check(again.$('.wchip.on[data-v="forest"]'), 'the forest is still picked');
  await t.close(again);
});
