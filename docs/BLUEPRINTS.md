# Blueprints

This app follows the shared blueprints in https://github.com/gadominas/app-blueprints.
The script's `BLUEPRINTS` block is the source of truth; this table mirrors it and adds deviations.

| Blueprint | Version | Since app version | Deviations |
| --- | --- | --- | --- |
| [stability-patterns](https://github.com/gadominas/app-blueprints/blob/stability-patterns-v1.0.2/blueprints/stability-patterns.md) | 1.0.2 | 1.0.0 | none |
| [in-app-updates](https://github.com/gadominas/app-blueprints/blob/in-app-updates-v1.1.1/blueprints/in-app-updates.md) | 1.1.1 | 1.0.0 | none |
| [settings](https://github.com/gadominas/app-blueprints/blob/settings-v2.0.1/blueprints/settings.md) | 2.0.1 | 1.0.0 | Settings are for grown-ups only: the sliders icon is in the **Backstage** header, behind the maths gate, never in the Studio. The sheet's stacking is unchanged (gate 12 sits under the settings sheet 13). App section is **Dancer** (name, "never sent to AI"; age band; music). Tunables: **Widget** (refresh, out of date) |
| [ai-configuration](https://github.com/gadominas/app-blueprints/blob/ai-configuration-v1.0.2/blueprints/ai-configuration.md) | 1.0.2 | 1.0.0 | One grown-ups feature, Practice tips in Backstage › Progress, so **What AI does** is a sentence with no switch. It sends the age band, its turnout rule and recent lesson names, never the child's name. Feature tags: `tips`, `test`. The **ai-invitation** blueprint is left out on purpose: a child must never be shown an AI offer |
| [launch-screen](https://github.com/gadominas/app-blueprints/blob/launch-screen-v1.0.2/blueprints/launch-screen.md) | 1.0.2 | 1.0.0 | The Draw part is the tutu's outline, the Pop part its pink skirt, the Detail part the sparkle, the Sweep the gold stage line. The tagline is two beats ("Little dancers. Big dreams."), not three words |
| [widgets](https://github.com/gadominas/app-blueprints/blob/widgets-v1.2.1/blueprints/widgets.md) | 1.2.1 | 1.0.0 | No server: `widgetModel()` computes everything from `data.json` (or the app's last snapshot) and never fetches. Never shows a name, a price or a locked pack. The today row opens the lesson (`?lesson=today`) |
| [portrait-only](https://github.com/gadominas/app-blueprints/blob/portrait-only-v1.0.0/blueprints/portrait-only.md) | 1.0.0 | 1.1.0 | Held portrait from 1.0.0 with GrillIt's Always portrait; 1.1.0 replaces it with `PORTRAIT_HEAD`, so fixed parts no longer scroll away sideways |
| [audio-playback](https://github.com/gadominas/app-blueprints/blob/audio-playback-v1.0.2/blueprints/audio-playback.md) | 1.0.2 | 1.0.0 | Music is a Web Audio waltz made in the page while a lesson plays, and a chime on the reward; **Music in lessons** in Settings › Dancer turns both off. A lesson opened from Shortcuts or the widget starts paused, so the sound starts from a tap |

## Recipes

| Recipe | Version | Since app version | Deviations |
| --- | --- | --- | --- |
| [safe-startup](https://github.com/gadominas/app-blueprints/blob/safe-startup-v1.1.0/recipes/safe-startup.md) | 1.1.0 | 1.0.0 | Data files: `data.json` (the dancer, progress, outfits, plan, questions, reviews, saved tips) and `usage.json`. The packs go to the page three at a time (`window.__parts`). There is no 0.7 s refresh after start-up: Balletopia has no server, so there is nothing newer to fetch |
| [portable-bridge](https://github.com/gadominas/app-blueprints/blob/portable-bridge-v1.0.0/recipes/portable-bridge.md) | 1.0.0 | 1.0.0 | none |
| [testing](https://github.com/gadominas/app-blueprints/blob/testing-v1.2.3/recipes/testing.md) | 1.2.3 | 1.0.0 | No service fixture (no server). `openSettings` in `tests/app.config.js` answers the maths gate so the settings pack can reach the sheet |

## Not yet a blueprint

**Parental gate.** A random `a × b` question with three answers, before Backstage and before any locked pack; a wrong answer asks a new one. It's specific to children's apps, so it lives in this app until a second one needs it.
