// 04 Shortcuts' Run Script with "lesson" opens today's lesson; the widget shows level, XP, today's lesson and the next outfit
const { scenario } = require(process.env.TESTKIT || '../../../app-blueprints/testkit');

scenario('Shortcuts "lesson" and the widget', async (t) => {
  t.step('A. Run Script with the parameter "lesson"');
  const app = await t.open({ args: { shortcutParameter: 'lesson' } });
  await app.until(() => app.$('.lp'), 6000, 'the player');
  t.check(/Pliés in parallel/.test(app.text('.lp-title')), 'today\'s lesson');
  t.check(app.$('[data-act="play"][aria-label="Play"]'), 'ready, waiting for a tap to play');
  await t.close(app);

  t.step('B. The medium widget');
  const w = await t.open({ widget: true, family: 'medium' });
  await w.until(() => w.widget(), 4000, 'the widget');
  const txt = w.widgetText();
  t.see('widget', txt);
  t.check(/Level 1/.test(txt) && /40/.test(txt), 'level and XP');
  t.check(/Today: Pliés in parallel/.test(txt), 'today\'s lesson');
  t.check(/10 XP to the tutu and tiara/.test(txt), 'the next outfit');
  t.check(!/Mia|\$\d/.test(txt), 'no name and no price');
  await t.close(w);
});
