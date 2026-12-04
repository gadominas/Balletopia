# Testing Balletopia

The app follows the app-blueprints [testing recipe](https://github.com/gadominas/app-blueprints/blob/main/recipes/testing.md): the real script runs in Node with Scriptable's APIs replaced by stand-ins. Balletopia has no server, so there is no service fixture.

```sh
# app-blueprints checked out next to this repository
(cd ../app-blueprints/testkit && npm ci)
node ../app-blueprints/testkit/bin/run.js        # lint, the blueprint packs, tests/cases
```

| Scenario | What it covers |
| --- | --- |
| Packs | safe-startup, stability-patterns, in-app-updates, widgets, settings (through the maths gate) |
| 01 lesson flow | Greeted by name with no price in the Studio; today's lesson steps through five cues to the bow; Change world; the grown-ups tip carries the turnout rule; +20 XP, level 2 and the tutu and tiara unlocked and worn; a locked outfit says how much XP is missing |
| 02 gate and shop | A locked pack says Ask a grown-up; the gate names the pack; a wrong answer asks a new question; the right one opens that pack in the Shop with its price and the store-sheet note; Buy unlocks it in the demo; Restore purchases |
| 03 backstage | Progress: the turnout rule and pointe warning for the age band, no Practice tips without a key; with a key, three tips labelled ✦ AI by Claude, sent with the age band and `max_tokens`, never the child's name; Ask and Reviews save on the iPhone with their example cards and monthly limit; Basic locks Ask and Reviews; a new age band changes today's lesson |
| 04 shortcuts and widget | Run Script with `lesson` opens today's lesson; the widget's model shows the level, XP, today's lesson and the next outfit, never a name or a price |

Screenshots come from `docs/site/scenario.js` (repo-site's `capture.js`); the GIF wall from `gif-wall.js`.

## On an iPhone

The tests can't hear sound or feel the Ring/Silent switch. Before a release, on a real iPhone:

1. Install with the two-line installer; Balletopia opens on the launch screen, then Home.
2. Dance a lesson with the Ring/Silent switch on silent: the waltz plays, the chime plays on the reward.
3. Turn Music in lessons off in Settings › Dancer: the next lesson is silent.
4. Grown-ups: a wrong answer asks a new question; the right one opens Backstage.
5. Add the medium widget; tap Today: the lesson opens paused, and ▶ starts the music.
6. Shortcuts: Run Script, *Balletopia*, parameter `lesson`: the same.
7. With a Claude key: Practice tips writes three tips labelled ✦ AI; Token usage counts them.
