// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: purple; icon-glyph: star;

/*
 * Balletopia — safe classical ballet for children under 10, guided by parents. For Scriptable on iPhone.
 * https://github.com/gadominas/Balletopia
 *
 *  First proof of concept of the app in docs/planning: the child's Studio and the grown-ups' Backstage.
 *  - Studio: today's lesson, lesson packs for the child's age, four dance worlds, the lesson player
 *    (Change world, 0.5× speed, a tip for grown-ups), +20 XP and outfits that unlock in the Wardrobe
 *  - Backstage, behind a maths gate: progress with the turnout rule for the child's age, safety tips,
 *    a demo Shop (nothing is charged), Ask a ballerina and Reviews (demo: nothing is sent), Plan
 *  - Practice tips for grown-ups with your own Claude or OpenAI key (app-blueprints · ai-configuration)
 *  - Home Screen widget with the dancer's level and today's lesson (app-blueprints · widgets)
 *  - Shortcuts: Run Script with the parameter "lesson" opens today's lesson
 *  - Opens on a 2.4 s launch screen (app-blueprints · launch-screen); in-app updates from GitHub
 *  - The BLUEPRINTS block below lists every shared blueprint this app follows (Settings › Built with)
 *
 * Children never see prices, buy buttons, messages or settings: all of those sit in Backstage.
 * The lesson content is a placeholder until a dance professional signs off docs/planning/curriculum-safety.md.
 * Data lives in iCloud Drive › Scriptable › Balletopia (or on the phone without iCloud). AI keys live in the
 * iOS Keychain and go only to their own provider, with the age band and the lesson name: never the child's name.
 */

// ───────── In-app updates (app-blueprints · in-app-updates) ─────────
// This build's version. When releasing, bump it and add a matching entry to releases.json.
const VERSION = '1.1.0';
const APP_ID = 'balletopia';   // unique per app, never changes
const REPO_RAW = 'https://raw.githubusercontent.com/gadominas/Balletopia/main/';
const SCRIPT_FILE = 'Balletopia.js';   // the script's file name in the repository
const UPDATE_SNOOZE_MS = 2 * 24 * 3600 * 1000;   // "Later" = 2 days
const KC_UPDATE_SNOOZE = 'balletopia-update-snooze';   // Keychain key, unique per app
// In a native shell (BuildIt) new versions come from the App Store or TestFlight, never from GitHub (Step 8).
const NATIVE_SHELL = (() => { try { return config.runsInNativeShell === true; } catch (e) { return false; } })();

// ───────── Blueprints ─────────
// Shared blueprints this app was built with. One line per blueprint, in this exact shape:
// inventory tools read it without running the script, and Settings › Built with shows it.
const BLUEPRINTS = [
  { id: 'stability-patterns', name: 'Stability patterns', version: '1.0.2', since: '1.0.0' },
  { id: 'in-app-updates', name: 'In-app updates', version: '1.1.1', since: '1.0.0' },
  { id: 'settings', name: 'Settings', version: '2.0.1', since: '1.0.0' },
  { id: 'ai-configuration', name: 'AI configuration', version: '1.0.2', since: '1.0.0' },
  { id: 'launch-screen', name: 'Launch screen', version: '1.0.2', since: '1.0.0' },
  { id: 'widgets', name: 'Widgets', version: '1.2.1', since: '1.0.0' },
  { id: 'portrait-only', name: 'Portrait only', version: '1.0.0', since: '1.1.0' },
  { id: 'audio-playback', name: 'Sound with the Ring/Silent switch on', version: '1.0.2', since: '1.0.0' },
];
// What each blueprint is, shown when a Built with row is tapped (settings blueprint, Step 9).
// Written by `node tools/about.js` in app-blueprints from the versions in BLUEPRINTS; never edit by hand.
const BLUEPRINT_ABOUT = {
  'stability-patterns': { what: "The rules that keep the app opening on any iPhone.", does: "Uses iCloud only when this iPhone has it, keeps data on the phone otherwise, and checks the Keychain before reading from it.", drives: "Where the app keeps its data, the widget, the installer and in-app updates.", why: "A new phone, one without iCloud or one with nothing saved yet still opens the app, instead of stopping with an error." },
  'in-app-updates': { what: "The way the app offers and installs its own new versions.", does: "When the app opens it checks for a newer version, shows its three best features, and installs it with Update now; Later waits two days.", drives: "The update sheet, Settings › Updates and the installer.", why: "Fixes and features reach you without reinstalling by hand, and the app only replaces itself with a checked, newer copy." },
  'settings': { what: "The shared Settings sheet every app has.", does: "Keeps the app's look, behaviour and limits in one place; changes apply at once and survive updates.", drives: "Appearance (colours, layout, text size, font), the app's own choices, Updates, every adjustable value, and this Built with list.", why: "Nobody edits code to change a setting, and every app is set up the same familiar way." },
  'ai-configuration': { what: "How the app connects to Claude or OpenAI.", does: "Keeps your key in the iPhone Keychain, lets you pick the provider and model, tests the connection and counts the tokens each feature uses.", drives: "Settings › AI settings, every AI feature, and the ✦ AI label on everything AI wrote.", why: "Your key goes only to its own provider, you can see what AI uses, and the app still works without a key." },
  'launch-screen': { what: "The branded screen the app opens on.", does: "Shows the app's logo, name and tagline for about two and a half seconds; a tap skips it, and Reduce Motion keeps it still.", drives: "The first moment after the app opens, with the same logo as the icon and the widget.", why: "The app starts the same recognisable way every time while its page gets ready behind the screen, and the screen can never get stuck." },
  'widgets': { what: "The shared design for the app's Home Screen and Lock Screen widgets.", does: "Draws the app's logo and name, one headline figure or title, a few rows and an updated line, from the app's own data.", drives: "Every widget size, the Lock Screen versions, and the widget's settings.", why: "Widgets name their app, look like one family, say when their data is old, and never show a script error." },
  'portrait-only': { what: "The app stays upright: turn your iPhone or iPad sideways and the screen doesn't turn with it.", does: "When the device turns, the app turns the other way, so it stays upright in your hand, at the place you were, as if rotation were locked.", drives: "Every screen of the app, its sheets and its launch screen; not iOS's own keyboard, prompts and share sheet, which turn with the device.", why: "The app is laid out for portrait; sideways it would squeeze into a wide, short window and lose your place." },
  'audio-playback': { what: "The rule that lets sound you asked for play with the Ring/Silent switch on.", does: "While the app reads, speaks or plays a sound you started, it tells iOS it is a media player, and gives sound back to other apps when it stops.", drives: "Reading aloud, spoken words, timer beeps and any other sound the app makes.", why: "Without it, iOS silently mutes the app while it looks as if it is playing." },
};

// ---------- config ----------
const APP = "Balletopia";
const SCHEME = "balletopia://";
const AI = {
  anthropic: { key: "BALLETOPIA_ANTHROPIC_KEY", model: "claude-haiku-5-5" },
  openai: { key: "BALLETOPIA_OPENAI_KEY", model: "gpt-4o-mini" },
};

// ---------- the curriculum (placeholder content until a dance professional signs it off) ----------
// Every pack is tagged with an age band; the Studio only offers packs for the child's band (curriculum-safety.md).
const XP_PER_LESSON = 20;
const LESSON_MIN = 8;       // minutes per lesson, as filmed (8–10 minutes of focused work)
const XP_PER_LEVEL = 50;
const AGES = ["3-4", "4-6", "7-10"];
const AGE_LABEL = { "3-4": "3–4", "4-6": "4–6", "7-10": "7–10" };
const STAGES = {
  "3-4": { stage: "Stage 1: parallel foundation (ages 3–4)", focus: "Feet stay parallel. We build balance, posture and listening to music before any turnout.",
    rule: "Parallel feet only. No turnout yet.", tip: "Knees and toes point the same way. If the feet roll inward, bring them back to parallel." },
  "4-6": { stage: "Stage 2: gentle turnout (ages 4–6)", focus: "Turnout is introduced slowly, mostly in exercises done sitting or lying down.",
    rule: "Standing turnout no wider than 45°.", tip: "Turnout comes from the hips. If knees twist or arches roll in, make the V smaller." },
  "7-10": { stage: "Stage 3: building technique (ages 7–10)", focus: "Turnout from the hips, alignment and control, with first-position work at the barre.",
    rule: "Up to 90° in first position. Never force it.", tip: "Never force 90°. Knees always line up over the toes, even in a deep plié." },
};
const SAFETY_TIPS = [
  "No pointe work before age 12 at the earliest. Bones need to mature first.",
  "Never force turnout. If knees twist or arches roll inward, make the angle smaller.",
  "Clear a space on a non-slip floor before each lesson.",
];
const TECH = { technique: "Technique", jumps: "Jumps", balance: "Balance and spin", story: "Story dances", strength: "Strength and stretch" };
// Prices are placeholders (docs/planning/monetization.md); only Backstage ever shows them.
const PACKS = [
  { id: "first-steps", title: "First Steps", age: "3-4", tech: "technique", price: "Included", world: "castle",
    desc: "Posture, pliés in parallel and tiptoe walks. Every new dancer starts here.",
    sections: [["Warm-up", ["Wake up your toes", "Tall like a tree"]], ["Legs and feet", ["Pliés in parallel", "Pointed and flexed feet"]], ["Travel and balance", ["Tiptoe fairies", "Statue balance"]], ["Cool-down", ["Sleepy swans stretch"]]] },
  { id: "bunny-hops", title: "Bunny Hops and Galops", age: "3-4", tech: "jumps", price: "$4.99", world: "meadow",
    desc: "Little jumps, galops and skips in parallel, landing softly through the feet.",
    sections: [["Warm-up", ["Bouncy knees"]], ["Jumps", ["Bunny hops A", "Bunny hops B", "Claps and jumps"]], ["Travelling", ["Picked-up galops", "Skips across the meadow"]], ["Cool-down", ["Floppy rag doll"]]] },
  { id: "fairy-tales", title: "Fairy Tale Dances", age: "3-4", tech: "story", price: "$5.99", world: "forest",
    desc: "Imaginative movement stories: a magic seed, a fairy parade and a sleepy forest.",
    sections: [["Stories", ["The magic seed", "Fairy parade", "Sleepy forest"]], ["Cool-down", ["Moonlight stretch"]]] },
  { id: "gentle-turnout", title: "Gentle Turnout", age: "4-6", tech: "technique", price: "Included", world: "castle",
    desc: "Turnout introduced safely, mostly sitting and lying down, then a small V standing.",
    sections: [["Floor work", ["Frog stretch", "Seated turnout circles"]], ["Standing", ["Gentle turnout pliés", "Pointing to the front"]], ["Cool-down", ["Butterfly stretch"]]] },
  { id: "balance-spin", title: "Balance and Spin", age: "4-6", tech: "balance", price: "$4.99", world: "stage",
    desc: "Balances on one foot, finding a spot to look at, and safe little turns.",
    sections: [["Balance", ["Flamingo balance", "Rise and hold"]], ["Turns", ["Spot the star", "Little spins"]], ["Cool-down", ["Wind-down sway"]]] },
  { id: "swan-lake", title: "Swan Lake Story", age: "4-6", tech: "story", price: "$6.99", world: "forest",
    desc: "Dance the story of the swan princess with simple steps and big, soft arms.",
    sections: [["The story", ["Swans on the lake", "The prince arrives", "The swan’s goodbye"]], ["Cool-down", ["Folding wings stretch"]]] },
  { id: "barre-basics", title: "Barre Basics", age: "7-10", tech: "technique", price: "Included", world: "stage",
    desc: "First-position barre work at home, using a sturdy chair as the barre.",
    sections: [["Barre", ["First position pliés", "Tendus from first", "Rises and relevés"]], ["Centre", ["Port de bras", "Little jumps in first"]]] },
  { id: "strong-flexible", title: "Strong and Flexible", age: "7-10", tech: "strength", price: "$5.99", world: "meadow",
    desc: "Core, feet and hip strength that keeps turnout safe as it grows.",
    sections: [["Strength", ["Strong tummy plank", "Foot doming"]], ["Stretch", ["Hamstring stretch", "Gentle hip openers"]]] },
  { id: "nutcracker", title: "Nutcracker Dances", age: "7-10", tech: "story", price: "$8.99", world: "castle",
    desc: "Short dances from The Nutcracker, adapted for young dancers.",
    sections: [["Dances", ["Snowflakes", "Sugar Plum steps", "Waltz of the Flowers"]]] },
];
// What Teacher Ana says in each step, by technique and age band, with the pose shown. Every lesson ends with a bow.
const STEPS = {
  technique: {
    "3-4": [["Stand tall like a princess", "stand"], ["Feet side by side, like train tracks", "stand"], ["Bend your knees, it’s a plié!", "plie"], ["Stretch up tall and reach for the stars", "up"]],
    "4-6": [["Stand tall, tummy in", "stand"], ["Heels together, toes make a small V", "stand"], ["Bend your knees over your toes", "plie"], ["Stretch up tall, arms up high", "up"]],
    "7-10": [["Stand tall, one hand on the barre", "stand"], ["First position, turning out from the hips", "stand"], ["Demi-plié with knees over toes", "plie"], ["Rise and lift your arms to fifth", "up"]],
  },
  jumps: { "*": [["Bouncy knees, soft like a bunny", "plie"], ["Feet together and parallel", "stand"], ["Little hop up high!", "up"], ["Land softly, knees bend", "plie"]] },
  story: { "*": [["Listen to the story", "stand"], ["Big soft arms, like wings", "up"], ["Walk in a circle on your tiptoes", "stand"], ["Fold down small, like a sleepy swan", "plie"]] },
  balance: { "*": [["Stand tall and find a spot to look at", "stand"], ["Lift one foot to your ankle", "stand"], ["Hold like a flamingo… 1, 2, 3", "up"], ["Swap feet. A little wobble is fine", "stand"]] },
  strength: { "*": [["Lie down, tummy strong", "plie"], ["Make a little bridge with your feet", "stand"], ["Gentle stretch, never bounce", "plie"], ["Breathe out and relax", "stand"]] },
};
const BOW = ["Bow to say thank you", "bow"];
const slug = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const lessonsOf = p => p.sections.flatMap(([sec, ls]) => ls.map(title => ({ id: p.id + "/" + slug(title), title, sec, pack: p.id })));
const ALL_LESSONS = PACKS.flatMap(lessonsOf);
const lessonById = id => ALL_LESSONS.find(l => l.id === id);
const packById = id => PACKS.find(p => p.id === id);
const WORLDS = [["castle", "Magic Castle"], ["meadow", "Flower Meadow"], ["forest", "Enchanted Forest"], ["stage", "Grand Stage"]];
// Outfits unlock when the dancer's XP reaches their cost; nothing is spent.
const OUTFITS = [
  { id: "leo-pink", label: "Pink leotard", cost: 0, color: "#FF8FB8", tutu: false, tiara: false },
  { id: "leo-lilac", label: "Lilac leotard", cost: 20, color: "#B79CF2", tutu: false, tiara: false },
  { id: "tutu-practice", label: "Practice tutu", cost: 30, color: "#FFB3CC", tutu: true, tiara: false },
  { id: "tiara", label: "Tutu and tiara", cost: 50, color: "#8FD3FF", tutu: true, tiara: true },
  { id: "swan", label: "Swan tutu", cost: 70, color: "#F4F1FF", tutu: true, tiara: true },
  { id: "sugarplum", label: "Sugar Plum tutu", cost: 100, color: "#C77DFF", tutu: true, tiara: true },
];
const PLANS = { basic: { name: "Basic", reviews: 0 }, pro: { name: "Pro", reviews: 1 }, elite: { name: "Elite", reviews: 4 } };
const QUESTION_MAX = 600;   // characters in a question to a ballerina

// Everything tunable lives here; the Settings screen edits these (stored in settings.cfg, defaults below).
const CONFIG = [
  ["Widget", [
    { k: "widgetRefreshMin", label: "Ask iOS to refresh every", help: "iOS decides the exact timing", unit: "min", def: 30, min: 15, max: 240, step: 15 },
    { k: "widgetStaleMin", label: "Mark the widget as out of date after", help: "Older data shows \"Updated …\" in amber", unit: "min", def: 720, min: 60, max: 2880, step: 60 },
  ]],
];
const CFG_FLAT = CONFIG.flatMap(([, items]) => items);
const cfgDef = k => CFG_FLAT.find(x => x.k === k);
const cfg = k => { const v = settings.cfg && settings.cfg[k]; return v === undefined ? cfgDef(k).def : v; };
function setCfg(k, v) {
  const d = cfgDef(k);
  if (!d) return;
  settings.cfg = settings.cfg || {};
  if (v === null) { delete settings.cfg[k]; return; }
  v = Number(String(v).replace(",", "."));
  if (!isFinite(v)) v = d.def;
  v = Math.min(d.max, Math.max(d.min, v));
  v = d.step < 1 ? Math.round(v / d.step) * d.step : Math.round(v);
  v = Number(v.toFixed(2));
  if (JSON.stringify(v) === JSON.stringify(d.def)) delete settings.cfg[k]; else settings.cfg[k] = v;
}

// The six shared palettes in Balletopia's colours: plum signal, blush pink and gold on every one.
const PALETTES = {
  ink:      { paper: "#FBF7FD", sheet: "#FFFFFF", ink: "#241B33", ink2: "#43385A", muted: "#675C7C", rule: "#E4DEEE", signal: "#6A3FB5", signalWash: "#F1ECFA", amber: "#8A5A00", amberWash: "#FFF1D6", danger: "#B42343", blush: "#D63F7D", gold: "#B07D00", scheme: "light" },
  sepia:    { paper: "#F5ECDC", sheet: "#FBF5E9", ink: "#2A1F14", ink2: "#4B3B2A", muted: "#73604A", rule: "#E1D3B5", signal: "#7A3F8F", signalWash: "#F0E1EC", amber: "#8F5A06", amberWash: "#F6E5BF", danger: "#9F1239", blush: "#B8436E", gold: "#9A6A00", scheme: "light" },
  mint:     { paper: "#F2F8F5", sheet: "#FFFFFF", ink: "#0D2318", ink2: "#2C4A3B", muted: "#556D60", rule: "#D3E2D9", signal: "#5B3FB0", signalWash: "#ECE7FA", amber: "#9A4D08", amberWash: "#FBEED8", danger: "#B91C1C", blush: "#C93C77", gold: "#987000", scheme: "light" },
  contrast: { paper: "#FFFFFF", sheet: "#FFFFFF", ink: "#000000", ink2: "#111111", muted: "#333333", rule: "#9A9A9A", signal: "#4B1FA8", signalWash: "#E9E0FF", amber: "#6E4400", amberWash: "#FFEEC2", danger: "#A30000", blush: "#A3164F", gold: "#6E5200", scheme: "light" },
  slate:    { paper: "#1E2029", sheet: "#272A35", ink: "#ECEAF3", ink2: "#CBC8D8", muted: "#A39FB5", rule: "#3A3D4B", signal: "#B89CFF", signalWash: "#33295A", amber: "#E3B341", amberWash: "#3A2F12", danger: "#FF8A8A", blush: "#FF8FB8", gold: "#F7C948", scheme: "dark" },
  night:    { paper: "#1A1229", sheet: "#24183A", ink: "#FFF7FB", ink2: "#E9DDF2", muted: "#B9A9CC", rule: "#3A2B55", signal: "#C9A8FF", signalWash: "#3A2766", amber: "#FFD36E", amberWash: "#3A2F12", danger: "#FF8A9A", blush: "#FF8FB8", gold: "#F7C948", scheme: "dark" },
};

// ---------- pure helpers (no Scriptable APIs) ----------
const clip = (s, n) => { s = String(s == null ? "" : s).trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s; };
const nowTs = () => Date.now();
// ---------- end pure helpers ----------

// ---------- storage ----------
// Stability patterns (app-blueprints · stability-patterns 1.0.2): iCloud only when this script itself lives in iCloud Drive.
// On a phone that isn't signed in to iCloud, the first call on Scriptable's iCloud manager ends the script
// ("iCloud is not supported"), and a try/catch doesn't reliably stop it: so there, iCloud is never touched.
const ICLOUD_OK = (() => { try { return /\/Mobile Documents\//.test(module.filename); } catch (e) { return false; } })();
function icloudFm() {   // the iCloud manager, or null on a phone without iCloud
  if (!ICLOUD_OK) return null;
  try { const ic = FileManager.iCloud(); ic.documentsDirectory(); return ic; } catch (e) { return null; }
}
const scriptFm = (path) => (/\/Mobile Documents\//.test(path) && icloudFm()) || FileManager.local();   // where the running script lives (updates)
const fm = icloudFm() || FileManager.local();   // storage: iCloud Drive, or the phone
const DIR = fm.joinPath(fm.documentsDirectory(), APP);
if (!fm.fileExists(DIR)) fm.createDirectory(DIR, true);
const P = n => fm.joinPath(DIR, n + ".json");
const kcGet = k => Keychain.contains(k) ? Keychain.get(k) : null;   // never read a Keychain item that isn't there
const loadIssues = [];    // files that didn't arrive (iCloud too slow, or unreadable): never written this run
const loadRepaired = [];  // files that arrived damaged: kept aside as <name>.broken-<time>.json, then started fresh
async function load(n, def, waitMs = 10000) {
  const p = P(n), t0 = Date.now();
  if (!fm.fileExists(p)) { if (n !== "settings") startLog(`${n}.json: none yet`); return def; }
  let txt;
  try {
    if (fm.isFileStoredIniCloud(p) && !fm.isFileDownloaded(p)) {
      startLog(`${n}.json: waiting for iCloud to deliver it (at most ${waitMs / 1000} s)`);
      // iCloud can take a long time (or forever, offline): never let start-up hang on it
      await Promise.race([fm.downloadFileFromiCloud(p), new Promise(r => Timer.schedule(waitMs, false, r))]);
      if (!fm.isFileDownloaded(p)) { loadIssues.push(n); startLog(`iCloud didn't deliver ${n}.json in ${waitMs / 1000} s`); return def; }
    }
    txt = fm.readString(p);
    if (n !== "settings") startLog(`${n}.json: ${(txt.length / 1024).toFixed(1)} KB read in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  } catch (e) { loadIssues.push(n); startLog(`Couldn't read ${n}.json: ${e}`); return def; }   // not read: never saved over
  try { return JSON.parse(txt); }
  catch (e) { keepBroken(fm, p, n, txt); return def; }
}
// It arrived but is damaged: keep a copy next to it, then start this file fresh so saving can carry on (safe-startup 1.1.0).
function keepBroken(fm, p, n, txt) {
  try {
    const base = p.replace(/\.json$/, ""), dir = p.slice(0, p.lastIndexOf("/")), pre = base.slice(dir.length + 1) + ".broken-";
    let kept = false;
    try { kept = fm.listContents(dir).some(f => f.startsWith(pre) && fm.readString(fm.joinPath(dir, f)) === txt); } catch (_) {}
    if (!kept) fm.writeString(base + ".broken-" + Date.now() + ".json", txt);
    if (!loadRepaired.includes(n)) loadRepaired.push(n);
    startLog(`${n}.json was damaged (not valid JSON); ${kept ? "a copy was already kept" : "kept a copy"} and started it fresh`);
  } catch (e) { loadIssues.push(n); startLog(`${n}.json was damaged and couldn't be copied aside`); }   // no copy, no overwrite
}
// Data files are only written once they were read, so a slow start can never save an empty list over them.
const write = (n, v) => {
  if (n === "settings" ? !settingsOk : !dataLoaded) return;
  fm.writeString(P(n), JSON.stringify(v));
};

// A short start-up log on the phone (local, not iCloud), shown in Settings › Updates › Start-up log.
const LOG_PATH = FileManager.local().joinPath(FileManager.local().documentsDirectory(), "balletopia-startup.log");
let logHook = null;   // set once the page is on screen: each line also appears live in its "What's happening" console
function startLog(msg) {
  const line = new Date().toISOString().slice(11, 19) + "  " + msg;
  try {
    const lfm = FileManager.local();
    const old = lfm.fileExists(LOG_PATH) ? lfm.readString(LOG_PATH).split("\n").slice(-300) : [];
    lfm.writeString(LOG_PATH, old.concat(line).join("\n"));
  } catch (e) {}
  try { if (logHook) logHook(line); } catch (e) {}
}


// The dancer's progress, the family's packs and plan, and grown-ups' questions and reviews (data.json), and AI token
// usage (usage.json), are read in loadData(): the app shows its first screen before reading them (safe-startup recipe).
const freshData = () => ({
  child: { name: "", age: "3-4" },
  xp: 0, minutes: 0, done: {}, history: [],
  owned: PACKS.filter(p => p.price === "Included").map(p => p.id),
  outfit: "leo-pink", plan: "pro",
  questions: [], reviews: [], tips: null,
});
let data = freshData(), dataLoaded = false;
async function loadData() {
  loadIssues.length = 0;   // loadRepaired is kept, so a damaged settings.json (read before this) still gets its toast
  const [d, u] = await Promise.all([load("data", {}), load("usage", usage)]);   // side by side: at most one iCloud wait
  data = Object.assign(freshData(), d);
  data.child = Object.assign(freshData().child, d.child);
  if (!AGES.includes(data.child.age)) data.child.age = "3-4";
  usage = u;
  dataLoaded = loadIssues.length === 0;   // anything missing: show what we have, save nothing over it
}
const settings = Object.assign(
  { aiProvider: "anthropic",
    checkUpdates: true,   // offer new versions from GitHub (asks again 2 days after "Later")
    sound: true,          // music in lessons and the reward chime, with the Ring/Silent switch on (audio-playback)
    world: "castle", slow: false,   // remembered picks: the last dance world and 0.5× speed
    theme: "auto", density: "comfortable", font: "sans", textSize: 1 },
  await load("settings", {})
);
const settingsOk = !loadIssues.includes("settings");   // settings that were never read are never saved over

function saveAll() {
  write("data", data);       // write() skips it until it was read
  write("settings", settings);
}

// ---------- the dancer ----------
const levelOf = xp => Math.floor(xp / XP_PER_LEVEL) + 1;
const outfitOf = id => OUTFITS.find(o => o.id === id) || OUTFITS[0];
const nextOutfit = xp => OUTFITS.find(o => o.cost > xp) || null;
const lessonsDone = () => Object.keys(data.done).length;
// Packs the Studio offers: the child's age band only, owned first; locked ones say "Ask a grown-up".
const packsFor = age => PACKS.filter(p => p.age === age);
// Today's lesson: the first lesson not yet danced in the owned packs for the child's age, else the first one again.
function todaysLesson() {
  const own = packsFor(data.child.age).filter(p => data.owned.includes(p.id));
  const all = own.flatMap(lessonsOf);
  return all.find(l => !data.done[l.id]) || all[0] || lessonsOf(packsFor(data.child.age)[0])[0];
}
function upNext(n = 3) {
  const own = packsFor(data.child.age).filter(p => data.owned.includes(p.id));
  return own.flatMap(lessonsOf).filter(l => !data.done[l.id]).slice(0, n);
}
function stepsOf(l) {
  const p = packById(l.pack), t = STEPS[p.tech] || STEPS.technique;
  return (t[p.age] || t["*"] || STEPS.technique["3-4"]).concat([BOW]);
}
function finishLesson(id, world, slow) {
  const l = lessonById(id);
  if (!l) throw new Error("That lesson isn't in this version of Balletopia");
  const p = packById(l.pack);
  if (!data.owned.includes(p.id)) throw new Error("This pack needs a grown-up first");
  const before = data.xp;
  data.xp += XP_PER_LESSON;
  data.minutes += LESSON_MIN;
  data.done[id] = (data.done[id] || 0) + 1;
  data.history = [{ id, at: Date.now(), world: WORLDS.some(w => w[0] === world) ? world : "castle", slow: !!slow }].concat(data.history).slice(0, 60);
  const unlocked = OUTFITS.filter(o => o.cost > before && o.cost <= data.xp).map(o => o.id);
  return { xp: data.xp, gained: XP_PER_LESSON, unlocked, level: levelOf(data.xp), levelUp: levelOf(data.xp) > levelOf(before) };
}

// ---------- AI configuration (app-blueprints · ai-configuration 1.0.2) ----------
const PROVIDERS = { anthropic: "Claude", openai: "OpenAI" };
const keyFor = p => Keychain.contains(AI[p].key) ? Keychain.get(AI[p].key) : null;
const aiKey = () => keyFor(settings.aiProvider);
const modelFor = p => (settings.model && settings.model[p]) || AI[p].model;
const maskKey = k => k ? (k.length > 14 ? k.slice(0, 7) + "…" + k.slice(-4) : "…" + k.slice(-4)) : null;

// token usage, kept per provider, model, feature and day
let usage = { since: Date.now(), p: {} };   // read in loadData()
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function recordUsage(provider, model, feature, tin, tout, chars = 0) {
  const P = usage.p[provider] = usage.p[provider] || { calls: 0, in: 0, out: 0, models: {}, features: {}, days: {} };
  const b = (o, k) => o[k] = o[k] || { calls: 0, in: 0, out: 0 };
  for (const x of [P, b(P.models, model), b(P.features, feature), b(P.days, dayKey())]) { x.calls++; x.in += tin; x.out += tout; if (chars) x.chars = (x.chars || 0) + chars; }
  const days = Object.keys(P.days).sort();
  while (days.length > 400) delete P.days[days.shift()];
  write("usage", usage);
}

async function fetchModels(p) {
  const key = keyFor(p);
  if (!key) throw new Error(`Add a ${PROVIDERS[p]} key first`);
  const r = new Request(p === "openai" ? "https://api.openai.com/v1/models" : "https://api.anthropic.com/v1/models?limit=100");
  r.headers = p === "openai" ? { "Authorization": "Bearer " + key } : { "x-api-key": key, "anthropic-version": "2023-06-01" };
  r.timeoutInterval = 20;
  const j = await r.loadJSON();
  if (j.error) throw new Error(j.error.message || "Couldn't load models");
  let list = (j.data || []).map(m => ({ id: m.id, name: m.display_name || m.id, t: m.created_at ? Date.parse(m.created_at) : (m.created || 0) * 1000 }));
  if (p === "openai") list = list.filter(m => /^(gpt-|o\d|chatgpt-)/.test(m.id) && !/(audio|realtime|tts|transcribe|image|search|embedding|instruct|moderation)/.test(m.id));
  list.sort((a, b) => b.t - a.t);
  settings.models = settings.models || {};
  settings.models[p] = { at: Date.now(), list: list.map(m => ({ id: m.id, name: m.name })) };
  return list.length;
}

async function askKey(p) {
  const cur = keyFor(p);
  const al = new Alert();
  al.title = `${PROVIDERS[p]} API key`;
  al.message = cur ? `The saved key ends in …${cur.slice(-4)}. Paste a new key to replace it.` : "Paste your API key. It's stored in the iOS Keychain on this device only.";
  al.addSecureTextField(p === "openai" ? "sk-…" : "sk-ant-…", "");
  al.addAction("Save key");
  al.addCancelAction("Cancel");
  if (await al.present() !== 0) return false;
  const v = al.textFieldValue(0).trim();
  if (!v) return false;
  Keychain.set(AI[p].key, v);
  if (!aiKey()) settings.aiProvider = p;
  return true;
}

async function aiCall(system, user, maxTokens = 2500, feature = "other", provider = settings.aiProvider) {
  const key = keyFor(provider);
  if (!key) throw new Error(`No ${PROVIDERS[provider]} key saved`);
  const openai = provider === "openai", model = modelFor(provider);
  const r = new Request(openai ? "https://api.openai.com/v1/chat/completions" : "https://api.anthropic.com/v1/messages");
  r.method = "POST";
  r.timeoutInterval = 90;
  if (openai) {
    r.headers = { "Authorization": "Bearer " + key, "Content-Type": "application/json" };
    r.body = JSON.stringify({ model, messages: [{ role: "system", content: system }, { role: "user", content: user }] });
  } else {
    r.headers = { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" };
    r.body = JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: "user", content: user }] });
  }
  const j = await r.loadJSON();
  if (j.error) throw new Error(j.error.message || "AI request failed");
  const u = j.usage || {};
  recordUsage(provider, model, feature,
    openai ? (u.prompt_tokens || 0) : (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0),
    openai ? (u.completion_tokens || 0) : (u.output_tokens || 0));
  return openai ? ((j.choices && j.choices[0] && j.choices[0].message.content) || "") : (j.content || []).map(c => c.text || "").join("");
}
function parseJSON(txt) {
  const s = String(txt).replace(/```json|```/g, "").trim();
  const a = s.search(/[\[{]/), b = Math.max(s.lastIndexOf("}"), s.lastIndexOf("]"));
  return JSON.parse(s.slice(a, b + 1));
}


// ---------- Practice tips for grown-ups (AI feature "tips", Backstage only) ----------
// Only the age band, its turnout rule and the names of the last lessons go to the provider: never the child's name.
const TIPS_SYSTEM = `You help a parent practise classical ballet at home with a young child, between short video lessons.
Write exactly three practice tips for this week. Each tip is one or two plain sentences a parent can act on today.
Safety rules you must never break: no pointe work, and nothing that suggests it, before age 12 at the earliest;
never force turnout; follow the turnout rule given for the child's age band exactly; a non-slip floor and a clear space.
Encourage, never pressure: no comparisons, no scores, no goals about flexibility or looks.
Answer only with JSON: {"tips":[{"title":"at most 5 words","text":"one or two sentences"}]}`;
async function practiceTips() {
  const st = STAGES[data.child.age];
  const recent = data.history.map(h => (lessonById(h.id) || {}).title).filter(Boolean);
  const names = [...new Set(recent)].slice(0, 3);
  const user = `Age band: ${AGE_LABEL[data.child.age]} years. ${st.stage}. Turnout rule: ${st.rule}
Lessons danced lately: ${names.length ? names.join(", ") : "none yet; suggest how to start"}.`;
  const txt = await aiCall(TIPS_SYSTEM, user, 700, "tips");
  const j = parseJSON(txt);
  const tips = (j.tips || []).slice(0, 3).map(t => ({ title: clip(t.title, 60), text: clip(t.text, 300) })).filter(t => t.text);
  if (!tips.length) throw new Error("The answer had no tips in it");
  data.tips = { at: Date.now(), age: data.child.age, lessons: names, provider: PROVIDERS[settings.aiProvider], model: modelFor(settings.aiProvider), tips };
  return data.tips;
}

// ---------- in-app updates (app-blueprints · in-app-updates 1.1.1) ----------
// Compares "1.10.0" and "1.9.2" as numbers: returns 1, 0 or -1.
function cmpVer(a, b) {
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}
function updateSnoozed() {
  try { return Keychain.contains(KC_UPDATE_SNOOZE) && Date.now() < +Keychain.get(KC_UPDATE_SNOOZE); } catch (e) { return false; }
}
function snoozeUpdate() { try { Keychain.set(KC_UPDATE_SNOOZE, String(Date.now() + UPDATE_SNOOZE_MS)); } catch (e) {} }
function clearUpdateSnooze() { try { if (Keychain.contains(KC_UPDATE_SNOOZE)) Keychain.remove(KC_UPDATE_SNOOZE); } catch (e) {} }

// force: Settings › Check for updates now, which asks even while "Later" is waiting or offers are off
async function checkForUpdate(force = false) {
  if (NATIVE_SHELL) return null;   // Step 8: updates come through the App Store
  if (!force && (settings.checkUpdates === false || updateSnoozed())) return null;
  try {
    const req = new Request(`${REPO_RAW}releases.json?t=${Date.now()}`);
    req.timeoutInterval = 10;
    const data = await req.loadJSON();
    if (!data || !Array.isArray(data.releases)) return null;
    const newer = data.releases
      .filter(r => r && r.version && cmpVer(r.version, VERSION) > 0)
      .sort((x, y) => cmpVer(y.version, x.version));
    if (!newer.length) return null;
    // The newest release's highlights first, topped up from older versions the user skipped.
    const highlights = [];
    newer.forEach(r => (r.highlights || []).forEach(h => {
      if (highlights.length < 3 && h && h.title) highlights.push(h);
    }));
    return {
      current: VERSION, latest: newer[0].version, title: newer[0].title || '', date: newer[0].date || '',
      skipped: newer.length, highlights, script: data.script || SCRIPT_FILE,
    };
  } catch (e) {
    console.log('Update check skipped: ' + e);
    return null;
  }
}

async function applyUpdate(info) {
  if (NATIVE_SHELL) throw new Error('This app is updated through the App Store.');   // Step 8: never download code
  const req = new Request(`${REPO_RAW}${encodeURI((info && info.script) || SCRIPT_FILE)}?t=${Date.now()}`);
  req.timeoutInterval = 30;
  const code = await req.loadString();
  const okStatus = req.response && req.response.statusCode === 200;
  const m = code && code.match(/const VERSION = '([^']+)'/);
  // 1. A real script for THIS app, not an error page or another project's file
  if (!okStatus || !m || !code.includes(`const APP_ID = '${APP_ID}'`)) {
    throw new Error("The download didn't look right. Try again later.");
  }
  // 2. Actually newer: GitHub's cache can serve the old file for a few minutes after a release
  if (cmpVer(m[1], VERSION) <= 0) {
    throw new Error('GitHub is still serving the old version. Try again in a few minutes.');
  }
  // 3. Write it where the running script lives (iCloud or on the phone)
  const path = module.filename;
  let lfm = FileManager.local();
  lfm = scriptFm(path);   // stability-patterns: iCloud only when the script lives there
  lfm.writeString(path, code);
  return m[1];   // the version now installed
}

let pendingUpdate = null, updateChecked = false;
const offerUpdate = () => { if (pendingUpdate) call("__showUpdate", pendingUpdate); };

// ---------- state sent to the UI ----------
function catalogue() {
  return PACKS.map(p => Object.assign({}, p, { lessons: lessonsOf(p).map(l => Object.assign({}, l, { steps: stepsOf(l) })) }));
}
function clientState() {
  const t = todaysLesson(), nx = nextOutfit(data.xp);
  return {
    data: {
      child: data.child, xp: data.xp, level: levelOf(data.xp), minutes: data.minutes, done: data.done, lessonsDone: lessonsDone(),
      history: data.history.slice(0, 20), owned: data.owned, outfit: data.outfit, plan: data.plan,
      questions: data.questions, reviews: data.reviews, tips: data.tips,
      today: t ? t.id : "", upNext: upNext().map(l => l.id), nextOutfit: nx ? nx.id : "",
      reviewsLeft: reviewsLeft(),
    },
    stages: STAGES, safety: SAFETY_TIPS, tech: TECH, worlds: WORLDS, outfits: OUTFITS, plans: PLANS, ageLabel: AGE_LABEL,
    xpPerLesson: XP_PER_LESSON, xpPerLevel: XP_PER_LEVEL, lessonMin: LESSON_MIN, questionMax: QUESTION_MAX,
    packs: catalogue(),
    ai: {
      provider: settings.aiProvider,
      keys: Object.fromEntries(Object.keys(PROVIDERS).map(p => [p, maskKey(keyFor(p))])),
      model: Object.fromEntries(Object.keys(PROVIDERS).map(p => [p, modelFor(p)])),
      models: settings.models || {}, usage, today: dayKey(),
    },
    cfg: Object.fromEntries(CFG_FLAT.map(d => [d.k, cfg(d.k)])),
    cfgSchema: CONFIG.map(([title, items]) => ({ title, items })),
    settings: {
      aiProvider: settings.aiProvider, hasKey: !!aiKey(), checkUpdates: settings.checkUpdates !== false,
      sound: settings.sound !== false, world: settings.world, slow: !!settings.slow,
      theme: settings.theme, density: settings.density, font: settings.font, textSize: settings.textSize,
    },
    palettes: PALETTES, version: VERSION, nativeShell: NATIVE_SHELL,
    blueprints: BLUEPRINTS, blueprintAbout: BLUEPRINT_ABOUT, appName: APP,
  };
}
// Video reviews this calendar month, against the plan's allowance (Pro 1, Elite 4).
function reviewsLeft() {
  const d = new Date(), month = d.getFullYear() + "-" + (d.getMonth() + 1);
  const used = data.reviews.filter(r => { const x = new Date(r.at); return x.getFullYear() + "-" + (x.getMonth() + 1) === month; }).length;
  return Math.max(0, ((PLANS[data.plan] || PLANS.basic).reviews) - used);
}

const safeJSON = x => JSON.stringify(x === undefined ? null : x).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/<\//g, "<\\/");

// ---------- UI ----------
// The WebView is built in main() only, so a widget run never builds one (app-blueprints · widgets, Step 4).
let wv = null;
const call = (fn, ...args) => wv ? wv.evaluateJavaScript(`window.${fn} && window.${fn}(${args.map(safeJSON).join(",")})`, false).catch(() => {}) : Promise.resolve();
const toast = msg => call("toast", msg);
const push = () => call("recv", clientState());
const nav = (screen, extra = {}) => call("onNav", Object.assign({ screen }, extra));
const errText = e => String((e && e.message) || e).slice(0, 140);

async function askText(title, message, placeholder, value = "", action = "OK") {
  const al = new Alert();
  al.title = title; al.message = message;
  al.addTextField(placeholder, value);
  al.addAction(action);
  al.addCancelAction("Cancel");
  if (await al.present() !== 0) return null;
  return al.textFieldValue(0).trim();
}

async function handle(m) {
  switch (m.type) {
    // ── shared: settings, AI configuration, updates ──
    case "set":
      if (["theme", "density", "font", "textSize", "checkUpdates", "sound", "slow"].includes(m.k)) settings[m.k] = m.v;
      if (m.k === "world" && WORLDS.some(w => w[0] === m.v)) settings.world = m.v;
      break;
    case "state": return push();
    case "update-later": pendingUpdate = null; snoozeUpdate(); return;   // asked again in 2 days
    case "update-now": {
      let ok = false, msg = "";
      try { msg = await applyUpdate(pendingUpdate); ok = true; pendingUpdate = null; }
      catch (e) { msg = String(e.message || e); }
      return call("__done", m.req, ok, msg);
    }
    case "startlog": {
      let txt = "";
      try { txt = FileManager.local().readString(LOG_PATH).split("\n").slice(-300).join("\n"); } catch (e) {}
      return call("__done", m.req, true, txt);
    }
    case "reboot":   // the start-up screen's Try again: hand the data over again if it never arrived
      startLog("Try again on the start-up screen");
      if (boot.done) return push();
      if (!boot.running) return bootApp(boot.isClosed).catch(e => startLog("start-up failed again: " + (e.message || e)));
      return startLog("start-up is still running; waiting for it");
    case "update-check": {
      const u = await checkForUpdate(true);
      await call("__done", m.req, true, u ? `Version ${u.latest} is available` : `You're on the latest version (${VERSION})`);
      if (u) { clearUpdateSnooze(); pendingUpdate = u; offerUpdate(); }
      return;
    }
    case "aikey": {
      const p = PROVIDERS[m.v] ? m.v : settings.aiProvider;
      if (await askKey(p)) {
        saveAll(); push();
        try { const n = await fetchModels(p); toast(`${PROVIDERS[p]} key saved — ${n} models available`); }
        catch (e) { toast(`Key saved, but checking it failed: ${String(e.message || e).slice(0, 70)}`); }
      }
      saveAll(); return push();
    }
    case "airm": { const p = m.v; if (PROVIDERS[p] && Keychain.contains(AI[p].key)) Keychain.remove(AI[p].key); toast(`${PROVIDERS[p]} key removed`); saveAll(); return push(); }
    case "aiprov": if (PROVIDERS[m.v]) settings.aiProvider = m.v; saveAll(); return push();
    case "aimodels":
      try { const n = await fetchModels(m.v); toast(`${n} ${PROVIDERS[m.v]} models found`); }
      catch (e) { toast(String(e.message || e).slice(0, 90)); }
      saveAll(); return push();
    case "aimodel": if (PROVIDERS[m.p] && m.v) { settings.model = settings.model || {}; settings.model[m.p] = m.v; toast(`${PROVIDERS[m.p]} now uses ${m.v}`); } saveAll(); return push();
    case "aitest": {
      const p = m.v, t0 = Date.now();
      try { await aiCall("Reply with the single word OK.", "Connection test.", 10, "test", p); toast(`${PROVIDERS[p]} works — ${modelFor(p)} answered in ${((Date.now() - t0) / 1000).toFixed(1)} s`); }
      catch (e) { toast(`${PROVIDERS[p]} test failed: ${String(e.message || e).slice(0, 80)}`); }
      return push();
    }
    case "cfg":
      if (m.k === "*") settings.cfg = {}; else setCfg(m.k, m.v);
      saveAll(); return push();
    case "usagereset": usage = { since: Date.now(), p: {} }; write("usage", usage); toast("Usage counters reset"); return push();

    // ── the Studio ──
    case "lesson-done": {
      let ok = false, res;
      try { res = finishLesson(m.id, m.world, m.slow); ok = true; startLog(`lesson danced: ${m.id}${m.slow ? " at 0.5×" : ""}`); }
      catch (e) { res = errText(e); }
      saveAll();
      await call("__done", m.req, ok, res);
      saveWidget(widgetSnapshot());
      return push();
    }
    case "outfit": {
      const o = OUTFITS.find(x => x.id === m.v);
      if (o && o.cost <= data.xp) data.outfit = o.id;
      saveAll(); return push();
    }

    // ── Backstage (the page shows it only after the maths gate) ──
    case "dancer-name": {
      const v = await askText("Your dancer's name", "Shown in the Studio and kept with Balletopia's data. It is never sent to AI, a ballerina or anyone else.", "First name or nickname", data.child.name, "Save");
      if (v === null) return;
      data.child.name = clip(v, 24); saveAll(); return push();
    }
    case "age":
      if (AGES.includes(m.v)) { data.child.age = m.v; data.tips = null; toast(`Lessons for ages ${AGE_LABEL[m.v]} are in the Studio now`); }
      saveAll(); saveWidget(widgetSnapshot()); return push();
    case "plan":
      if (PLANS[m.v]) { data.plan = m.v; toast(`Demo plan: ${PLANS[m.v].name}. Nothing is charged.`); }
      saveAll(); return push();
    case "buy": {   // demo: unlocks the pack; the real app shows Apple's or Google's own payment sheet
      const p = packById(m.v);
      if (p && !data.owned.includes(p.id)) { data.owned.push(p.id); toast(`${p.title} is unlocked in the Studio. Nothing was charged: this is a demo.`); }
      saveAll(); saveWidget(widgetSnapshot()); return push();
    }
    case "restore": toast("Purchases restored. Everything you’ve bought is unlocked."); return;
    case "ask": {
      if (data.plan === "basic") return toast("Questions come with Pro and Elite");
      const text = clip(m.text, QUESTION_MAX);
      if (!text) return;
      data.questions.unshift({ id: "q" + Date.now().toString(36), text, at: Date.now(), status: "Waiting" });
      saveAll(); await call("__done", m.req, true, ""); toast("Saved. In this demo nothing is sent to a ballerina."); return push();
    }
    case "review-add": {
      if (data.plan === "basic") return toast("Video reviews come with Pro and Elite");
      if (!reviewsLeft()) return toast("No reviews left this month on your plan");
      const l = lessonById(m.lesson) || todaysLesson();
      data.reviews.unshift({ id: "r" + Date.now().toString(36), title: l.title, at: Date.now(), status: "Waiting", notes: [] });
      saveAll(); toast("Added. In this demo no video is picked or uploaded."); return push();
    }
    case "tips": {
      if (!aiKey()) { await call("__done", m.req, false, "Practice tips need a Claude or OpenAI key: Settings › AI settings"); return; }
      let ok = false, res;
      try { res = await practiceTips(); ok = true; }
      catch (e) { res = errText(e); }
      saveAll(); await call("__done", m.req, ok, res);
      return push();
    }
    case "share": if (m.text) await ShareSheet.present([m.text]); return;
    case "copy": if (m.text) { Pasteboard.copy(m.text); toast("Copied"); } return;
  }
  saveAll();
}

function buildWebView() {
  wv = new WebView();
  wv.shouldAllowRequest = req => {
    const u = req.url || "";
    if (u.startsWith(SCHEME)) {
      let m = {};
      try { m = JSON.parse(decodeURIComponent(u.split("?d=")[1] || "%7B%7D")); } catch (e) {}
      handle(m).catch(e => toast(String(e.message || e)));
      return false;
    }
    if (/^https?:/i.test(u)) { Safari.openInApp(u, false); return false; }
    return true;
  };
}

// What opened the app: Shortcuts' Run Script with the parameter "lesson", or the widget's lesson row (?lesson=today)
async function handleLinks() {
  const q = args.queryParameters || {};
  const sp = String(args.shortcutParameter == null ? "" : args.shortcutParameter).trim().toLowerCase();
  if (q.lesson || sp === "lesson") {
    const l = lessonById(q.lesson) || todaysLesson();
    if (l && data.owned.includes(l.pack)) nav("lesson", { lesson: l.id });
  }
}

// ---------- the page ----------
// Runs in the WebView (clientApp.toString() goes into the page): no Scriptable APIs here.
function clientApp() {
  let S = window.__INIT;
  const look = { theme: S.settings.theme || "auto", density: S.settings.density || "comfortable", font: S.settings.font || "sans", textSize: +S.settings.textSize || 1 };
  // Studio screens: home, lessons, pack, worlds, wardrobe, lesson, reward. Backstage (after the gate): backstage, with a tab.
  let nav = { screen: "home" };
  const form = {};            // what's typed, by element id: kept across re-renders
  let armed = null;
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function rel(ts) {
    const s = (Date.now() - ts) / 1000;
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago";
    if (s < 7 * 86400) return Math.floor(s / 86400) + " d ago";
    return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  // What's happening: the live log, with the earlier lines from the phone's start-up log, and Copy
  let logOpen = false, logHistory = "";
  function logText() { const now = window.__logs.join("\n"); return logHistory ? logHistory + (logHistory.indexOf(now) < 0 && now ? "\n" + now : "") : now; }
  function renderLog() {
    const el = $("#logsheet");
    el.classList.toggle("open", logOpen); lockBody();
    if (!logOpen) return;
    el.innerHTML = `<div class="sh-head"><h2>What's happening</h2><button class="link" data-act="log-close">Done</button></div><div class="sh-body">
      <p class="hint">Everything Balletopia does as it starts and loads: files, updates and AI calls, newest last. No keys or secrets are in it.</p>
      <pre class="console" id="logpre">${esc(logText() || "Nothing logged yet.")}</pre>
      <div class="acts-row"><button class="primary" data-act="log-copy">Copy log</button><span class="hint">Paste it into a message to whoever helps you.</span></div></div>`;
    const pre = $("#logpre"); pre.scrollTop = pre.scrollHeight;
  }
  window.__onLog = () => { if (!logOpen) return; const pre = $("#logpre"); if (!pre) return; const end = pre.scrollTop + pre.clientHeight >= pre.scrollHeight - 30; pre.textContent = logText(); if (end) pre.scrollTop = pre.scrollHeight; };
  // Portrait only (app-blueprints · portrait-only): sideways, <body> is the page's scroller inside the turned <html>
  const rot = () => document.documentElement.getAttribute("data-rot") || "";
  const scroller = () => rot() ? document.body : (document.scrollingElement || document.documentElement);
  const toTop = () => { scroller().scrollTop = 0; if (!rot()) window.scrollTo(0, 0); };
  function armOnce(key, after) {   // destructive actions take two taps, with a ~3.5 s Confirm state
    if (armed === key) { armed = null; return true; }
    armed = key; after();
    setTimeout(() => { if (armed === key) { armed = null; after(); } }, 3500);
    return false;
  }

  // ---- Settings (app-blueprints · settings 2.0.1), opened from Backstage only ----
  let cfgOpen = false, cfgArmed = false;
  const cfgItem = k => { for (const sec of S.cfgSchema) for (const d of sec.items) if (d.k === k) return d; return null; };
  const cfgChanged = k => { const d = cfgItem(k); return d && JSON.stringify(S.cfg[k]) !== JSON.stringify(d.def); };
  const fmtCfg = (d, v) => d.step && d.step < 1 ? Number(v).toFixed(String(d.step).split(".")[1].length) : String(v);
  // Settings › Built with: the shared blueprints this app follows. A tap shows what one is, from text bundled in the app.
  let bpOpen = null;   // a blueprint id, "*" for About blueprints, or null
  const BP_FIELDS = [["what", "What it is"], ["does", "What it does"], ["drives", "What it drives"], ["why", "Why it matters"]];
  const BP_ALL = {
    what: "Shared designs this app and its sister apps are built from, one for each part they have in common.",
    does: "Each one fixes how its part works: what you see, the words used, where data is kept and the safety rules.",
    drives: "Every row above; each says which version this app follows, and since which version of the app.",
    why: "A fix or improvement made once reaches every app the same way, so the apps stay alike and dependable.",
  };
  function builtWithHTML() {
    return `<h3 class="sec">Built with</h3><p class="hint">${esc(S.appName)} is built from shared blueprints that its sister apps use too. Tap one to see what it does.</p>
      ${S.blueprints.map(b => `<button class="srow bp" data-act="bpabout" data-v="${esc(b.id)}"><div class="grow"><b>${esc(b.name)}</b><small class="muted">Blueprint ${esc(b.version)} · since ${esc(S.appName)} ${esc(b.since)}</small></div><span class="go" aria-hidden="true">›</span></button>`).join("")}
      <button class="srow bp" data-act="bpabout" data-v="*"><div class="grow"><b>About blueprints</b><small class="muted">What they are and why every app has them</small></div><span class="go" aria-hidden="true">›</span></button>`;
  }
  function renderBp() {
    const el = $("#bpabout");
    const b = S.blueprints.find(x => x.id === bpOpen), a = bpOpen === "*" ? BP_ALL : b && (S.blueprintAbout || {})[b.id];
    el.classList.toggle("open", !!(a || b)); el.setAttribute("aria-hidden", a || b ? "false" : "true");
    if (!a && !b) return;   // closing: keep the old content while the card slides away
    el.innerHTML = `<div class="bp-dim" data-act="bpclose"></div>
      <div class="bp-card" role="dialog" aria-modal="true" aria-labelledby="bp-h">
        <div class="bp-top"><div class="grow"><small class="bp-kick">${b ? "Blueprint" : "Built with"}</small>
          <h2 id="bp-h">${esc(b ? b.name : "About blueprints")}</h2>
          ${b ? `<small class="muted">Blueprint ${esc(b.version)} · since ${esc(S.appName)} ${esc(b.since)}</small>` : ""}</div>
          <button class="link" data-act="bpclose">Done</button></div>
        ${a ? BP_FIELDS.map(([k, l]) => `<h3 class="bp-l">${l}</h3><p class="bp-p">${esc(a[k])}</p>`).join("")
            : `<p class="bp-p muted">This version of ${esc(S.appName)} carries no description of this blueprint.</p>`}
      </div>`;
    el.querySelector(".bp-card").scrollTop = 0;
  }
  // Settings blueprint 1.1.0: each section's rows in one card (.grp), built right after every render.
  function cardSections(body) {
    if (!body) return;
    var inSec = false, grp = null, kids = Array.prototype.slice.call(body.children);
    kids.forEach(function (n) {
      var c = n.classList;
      if (n.tagName === "H3" && c.contains("sec")) { inSec = true; grp = null; return; }
      if (!inSec || c.contains("grp") || c.contains("cfg-foot")) { grp = null; return; }
      if (!grp && n.tagName === "P" && c.contains("hint")) return;
      if (!grp) { grp = document.createElement("div"); grp.className = "grp"; body.insertBefore(grp, n); }
      grp.appendChild(n);
    });
  }
  function renderCfg() {
    const el = $("#cfgsheet"), keepTop = el.scrollTop;
    el.classList.toggle("open", cfgOpen); lockBody();
    if (!cfgOpen) return;
    const field = d => {
      const v = S.cfg[d.k], ch = cfgChanged(d.k);
      const reset = ch ? `<button class="link small" data-act="cfgreset" data-k="${d.k}">Reset</button>` : "";
      const head = `<div class="cfg-h"><b>${esc(d.label)}</b>${reset}</div>${d.help ? `<small class="muted">${esc(d.help)}</small>` : ""}`;
      return `<div class="cfg ${ch ? "ch" : ""}">${head}
        <div class="stepper"><button data-act="cfgstep" data-k="${d.k}" data-v="-1" aria-label="Decrease" ${v <= d.min ? "disabled" : ""}>−</button>
        <input class="cfgin" data-k="${d.k}" value="${fmtCfg(d, v)}" inputmode="decimal" aria-label="${esc(d.label)}">
        <button data-act="cfgstep" data-k="${d.k}" data-v="1" aria-label="Increase" ${v >= d.max ? "disabled" : ""}>+</button>
        <span class="unit">${esc(d.unit || "")}</span><span class="range">${fmtCfg(d, d.min)}–${fmtCfg(d, d.max)}${ch ? ` — original ${fmtCfg(d, d.def)}` : ""}</span></div></div>`;
    };
    const changed = Object.keys(S.cfg).filter(cfgChanged).length, D = S.data;
    el.innerHTML = `<div class="sh-head"><h2>Settings</h2><button class="link" data-act="cfgclose">Done</button></div><div class="sh-body">
      <p class="hint">Changes apply right away and are kept on this iPhone.</p>
      <h3 class="sec">Appearance</h3>${lookHTML()}
      <h3 class="sec">Dancer</h3>
      <div class="srow"><div class="grow"><b>Name</b><small class="muted">${D.child.name ? esc(D.child.name) + " · never sent to AI" : "Not set: the Studio says “Hi, dancer!”"}</small></div><button class="sm" data-act="dancer-name">${D.child.name ? "Change" : "Set"}</button></div>
      <div class="lk-row"><span class="lk-l">Age band: sets the lessons and the turnout rule</span>${ageSeg()}</div>
      <div class="srow"><div class="grow"><b>Music in lessons</b><small class="muted">Plays even in silent mode</small></div><button class="switch ${S.settings.sound ? "on" : ""}" data-act="toggle" data-v="sound" aria-label="Music in lessons"></button></div>
      <h3 class="sec">Updates</h3>
      ${S.nativeShell
        ? `<div class="srow"><div class="grow"><b>Updates</b><small class="muted">You have Balletopia ${esc(S.version)}. New versions come through the App Store (or TestFlight).</small></div></div>`
        : `<div class="srow"><div class="grow"><b>Offer new versions</b><small class="muted">You have Balletopia ${esc(S.version)}. “Later” waits two days.</small></div><button class="switch ${S.settings.checkUpdates ? "on" : ""}" data-act="toggle" data-v="checkUpdates" aria-label="Offer new versions"></button></div>
      <div class="srow"><div class="grow"><b>Check for updates now</b><small id="updmsg" class="muted" aria-live="polite"></small></div><button class="sm" data-act="updcheck">Check</button></div>`}
      <div class="srow"><div class="grow"><b>What's happening</b><small class="muted">The live log: start-up, files, updates and AI, with Copy</small></div><button class="sm" data-act="log-open">Show</button></div>
      <h3 class="sec">AI</h3>
      <div class="srow"><div class="grow"><b>Keys, models and token usage</b><small class="muted">${S.settings.hasKey ? `${PN[S.ai.provider]} — ${esc(S.ai.model[S.ai.provider])}${S.ai.usage.p[S.ai.provider] ? " — " + fmtN(S.ai.usage.p[S.ai.provider].in + S.ai.usage.p[S.ai.provider].out) + " tokens used" : ""}` : "Add a Claude or OpenAI key for practice tips in Backstage"}</small></div>
        <button class="sm ${S.settings.hasKey ? "" : "primary"}" data-act="aiopen">AI settings</button></div>
      ${S.cfgSchema.map(sec => `<h3 class="sec">${esc(sec.title)}</h3>${sec.items.map(field).join("")}`).join("")}
      <div class="aic-btns cfg-foot"><span class="note">${changed ? changed + " setting" + (changed === 1 ? "" : "s") + " changed" : "All settings are at their original values"}</span>
        ${changed ? `<button class="sm danger ${cfgArmed ? "armed" : ""}" data-act="cfgall">${cfgArmed ? "Confirm reset" : "Reset all"}</button>` : ""}</div>
      ${builtWithHTML()}
    </div>`;
    cardSections(el.querySelector(".sh-body"));   // Settings 1.1.0: one card per section
    el.scrollTop = keepTop;
  }
  const ageSeg = () => `<div class="seg wide">${Object.keys(S.ageLabel).map(a => `<button class="${S.data.child.age === a ? "on" : ""}" data-act="age" data-v="${a}">Ages ${S.ageLabel[a]}</button>`).join("")}</div>`;

  // ---- AI settings (app-blueprints · ai-configuration 1.0.2) ----
  let aiOpen = false, aiArmed = null; const aiLoading = new Set();
  const PN = { anthropic: "Claude", openai: "OpenAI" };
  const FEAT = { tips: "Practice tips", test: "Connection tests", other: "Other" };
  const fmtN = n => n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e4 ? Math.round(n / 1e3) + "k" : n >= 1e3 ? (n / 1e3).toFixed(1) + "k" : String(n);
  function arm(key) { aiArmed = key; renderAI(); setTimeout(() => { if (aiArmed === key) { aiArmed = null; renderAI(); } }, 3500); }
  function usageBlock(p, P) {
    const days = [], now = new Date();
    for (let i = 13; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate() - i); days.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`); }
    const tot = k => { const x = P.days[k]; return x ? x.in + x.out : 0; };
    const max = Math.max(1, ...days.map(tot));
    const month = S.ai.today.slice(0, 7);
    const monthTot = Object.entries(P.days).filter(([k]) => k.startsWith(month)).reduce((n, [, x]) => n + x.in + x.out, 0);
    const rows = (obj, label) => Object.entries(obj).sort((x, y) => (y[1].in + y[1].out) - (x[1].in + x[1].out))
      .map(([k, x]) => `<tr><td>${esc(label(k))}</td><td>${x.calls}</td><td>${fmtN(x.in)}</td><td>${fmtN(x.out)}</td></tr>`).join("");
    return `<div class="ucard"><div class="aic-h"><b>${PN[p]}</b><span class="muted small">${P.calls} request${P.calls === 1 ? "" : "s"}</span></div>
      <div class="ustat"><div><b>${fmtN(P.in + P.out)}</b><small>total tokens</small></div><div><b>${fmtN(P.in)}</b><small>input</small></div><div><b>${fmtN(P.out)}</b><small>output</small></div></div>
      <p class="note">Today ${fmtN(tot(S.ai.today))} tokens — this month ${fmtN(monthTot)} tokens</p>
      <div class="ubars" aria-label="Tokens per day, last 14 days">${days.map(k => `<span style="height:${Math.max(tot(k) ? 6 : 2, tot(k) / max * 100)}%" class="${tot(k) ? "" : "zero"}" title="${k}: ${tot(k)} tokens"></span>`).join("")}</div>
      <div class="ubars-l"><span>2 weeks ago</span><span>Today</span></div>
      <table class="utab"><tr><th>Feature</th><th>Requests</th><th>In</th><th>Out</th></tr>${rows(P.features, k => FEAT[k] || k)}</table>
      <table class="utab"><tr><th>Model</th><th>Requests</th><th>In</th><th>Out</th></tr>${rows(P.models, k => k)}</table></div>`;
  }
  function renderAI() {
    const el = $("#aisheet"), keep = el.scrollTop;
    el.classList.toggle("open", aiOpen); lockBody();
    if (!aiOpen) return;
    const A = S.ai;
    const card = p => {
      const key = A.keys[p], ml = (A.models[p] || {}).list || [], cur = A.model[p];
      const opts = ml.some(m => m.id === cur) ? ml : [{ id: cur, name: cur }].concat(ml);
      return `<div class="aicard ${A.provider === p ? "active" : ""}">
        <div class="aic-h"><b>${PN[p]}</b>${A.provider === p ? `<span class="badge-ai">In use</span>` : key ? `<button class="sm" data-act="aiprov" data-v="${p}">Use ${PN[p]}</button>` : ""}</div>
        <div class="aic-row"><span class="lbl">API key</span>${key ? `<code>${esc(key)}</code>` : `<span class="muted">Not set</span>`}</div>
        <div class="aic-btns"><button class="sm ${key ? "" : "primary"}" data-act="aikey" data-v="${p}">${key ? "Change key" : "Add key"}</button>
          ${key ? `<button class="sm" data-act="aitest" data-v="${p}">Test connection</button><button class="sm danger ${aiArmed === "rm" + p ? "armed" : ""}" data-act="airm" data-v="${p}">${aiArmed === "rm" + p ? "Confirm" : "Remove"}</button>` : ""}</div>
        <label class="aic-row lbl" for="ms-${p}">Model</label>
        <select id="ms-${p}" class="modelsel" data-p="${p}">${opts.map(m => `<option value="${esc(m.id)}" ${m.id === cur ? "selected" : ""}>${esc(m.name)}${m.name !== m.id ? " — " + esc(m.id) : ""}</option>`).join("")}</select>
        <div class="aic-btns"><button class="sm" data-act="aimodels" data-v="${p}" ${key && !aiLoading.has(p) ? "" : "disabled"}>${aiLoading.has(p) ? "Loading…" : ml.length ? "Refresh model list" : "Load my models"}</button>
          <span class="note">${ml.length ? `${ml.length} models, updated ${rel(A.models[p].at)}` : key ? "Loads the models your key can use" : "Add a key to load models"}</span></div>
      </div>`;
    };
    const used = Object.keys(A.usage.p).filter(p => A.usage.p[p].calls);
    el.innerHTML = `<div class="sh-head"><h2>AI</h2><button class="link" data-act="aiclose">Done</button></div><div class="sh-body">
      <p class="hint">Keys stay in this iPhone's Keychain. Only the provider marked “In use” is called, and only when a grown-up asks for practice tips.</p>
      ${card("anthropic")}${card("openai")}
      <h3 class="sec">What AI does</h3>
      <p class="note pad">Nothing runs in the background. In Backstage › Progress, Practice tips sends the age band and the names of recent lessons, never your dancer's name, and writes three tips for the week. Children never see AI.</p>
      <h3 class="sec">Token usage</h3>
      ${used.length ? used.map(p => usageBlock(p, A.usage.p[p])).join("") : `<p class="muted pad">No AI requests yet.</p>`}
      ${used.length ? `<div class="aic-btns"><span class="note">Counting since ${new Date(A.usage.since).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</span>
        <button class="sm danger ${aiArmed === "reset" ? "armed" : ""}" data-act="usagereset">${aiArmed === "reset" ? "Confirm reset" : "Reset counters"}</button></div>` : ""}
    </div>`;
    el.scrollTop = keep;
  }

  // ---- appearance ----
  const THEMES = [["auto", "Auto"]].concat(Object.keys(S.palettes).map(k => [k, k[0].toUpperCase() + k.slice(1)]));
  const dark = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : { matches: false };
  function applyLook() {
    const root = document.documentElement;
    root.dataset.theme = look.theme === "auto" ? (dark.matches ? "night" : "ink") : look.theme;
    root.dataset.font = look.font;
    root.style.setProperty("--ts", look.textSize);
    document.body.classList.remove("d-comfortable", "d-compact", "d-tiny");
    document.body.classList.add("d-" + look.density);
  }
  const onDark = () => { if (look.theme === "auto") applyLook(); };
  if (dark.addEventListener) dark.addEventListener("change", onDark); else if (dark.addListener) dark.addListener(onDark);
  const segRow = (k, opts) => `<div class="seg wide">${opts.map(([v, l]) => `<button class="${String(look[k]) === String(v) ? "on" : ""}" data-act="look" data-k="${k}" data-v="${v}">${l}</button>`).join("")}</div>`;
  function lookHTML() {
    return `
      <div class="lk-row"><span class="lk-l">Colours</span><div class="sws">${THEMES.map(t => `
        <button class="sw ${look.theme === t[0] ? "on" : ""}" data-act="look" data-k="theme" data-v="${t[0]}" aria-label="${t[1]} colours">
          <span class="prev" style="${t[0] === "auto" ? `background:linear-gradient(135deg,${S.palettes.ink.paper} 50%,${S.palettes.night.sheet} 50%);color:${S.palettes.night.signal}` : `background:${S.palettes[t[0]].paper};color:${S.palettes[t[0]].ink}`}">Aa<i style="background:${(S.palettes[t[0]] || S.palettes.night).signal}"></i></span>
          <small>${t[1]}</small></button>`).join("")}</div></div>
      <div class="lk-row"><span class="lk-l">Layout</span>${segRow("density", [["comfortable", "Comfortable"], ["compact", "Compact"], ["tiny", "Tiny"]])}</div>
      <div class="lk-row"><span class="lk-l">Text size</span>${segRow("textSize", [[0.92, "Small"], [1, "Default"], [1.12, "Large"], [1.25, "Larger"]])}</div>
      <div class="lk-row"><span class="lk-l">Headline font</span>${segRow("font", [["sans", "Sans serif"], ["serif", "Serif"]])}</div>`;
  }

  // ---- bridge → Scriptable (queued so rapid taps aren't lost) ----
  const q = []; let flushing = false;
  const pending = {}; let reqN = 0;
  function send(type, data, cb) {
    const m = Object.assign({ type }, data);
    if (cb) { m.req = "r" + (++reqN); pending[m.req] = cb; }
    q.push(m); if (!flushing) flush();
  }
  window.__done = (req, ok, msg) => { const cb = pending[req]; delete pending[req]; if (cb) cb(ok, msg); };
  function flush() {
    const m = q.shift();
    if (!m) { flushing = false; return; }
    flushing = true;
    const url = "balletopia://a?d=" + encodeURIComponent(JSON.stringify(m));
    if (window.__hostBridge) window.__hostBridge(url); else window.location.href = url;   // portable-bridge recipe
    setTimeout(flush, 80);
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // Sound with the Ring/Silent switch on (app-blueprints · audio-playback 1.0.0) — PAGE SIDE
  // Taken from BlogPulse 1.19.3 with names kept. Paste into the page script, before the code that makes sound.
  // No other helpers needed. See blueprints/audio-playback.md for when to call audioOn / audioOff / audioOffSoon.
  // ─────────────────────────────────────────────────────────────────────────────
  // iOS mutes a page's sound while the switch is on, unless the page plays media. While the app is making sound
  // the user asked for, it declares itself a media player (navigator.audioSession, iOS 17+); for speech and
  // Web Audio a looping second of silence does the same on older iOS. Start inside a tap; stop with the sound.
  const silentWav = secs => {   // silence as an 8 kHz WAV data URI
    const n = Math.round(8000 * secs), buf = new Uint8Array(44 + n), dv = new DataView(buf.buffer);
    const w = (o, t) => { for (let i = 0; i < t.length; i++) buf[o + i] = t.charCodeAt(i); };
    w(0, "RIFF"); dv.setUint32(4, 36 + n, true); w(8, "WAVE"); w(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, "data"); dv.setUint32(40, n, true); buf.fill(128, 44);
    let str = ""; buf.forEach(b => { str += String.fromCharCode(b); }); return "data:audio/wav;base64," + btoa(str);
  };
  const keepAwake = new Audio(); keepAwake.loop = true; keepAwake.setAttribute("playsinline", "");
  let keepSrc = "", audioOffT = null;
  // kind: "speech" (Web Speech), "webaudio" (an AudioContext), "media" (the sound is an <audio> element itself:
  // iOS plays one media element at a time, so no silence loop next to it)
  function audioOn(kind) {
    clearTimeout(audioOffT);
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    if (kind === "media") return;
    try { if (!keepSrc) keepAwake.src = keepSrc = silentWav(1); const p = keepAwake.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  }
  function audioOff() {   // other apps' music can play again
    clearTimeout(audioOffT);
    try { keepAwake.pause(); } catch (e) {}
    try { if (navigator.audioSession) navigator.audioSession.type = "auto"; } catch (e) {}
  }
  function audioOffSoon(ms) { clearTimeout(audioOffT); audioOffT = setTimeout(audioOff, ms); }   // sounds that come and go (games, timers)

  // ---- lesson music: a soft waltz while the lesson plays, and a chime for the reward (Web Audio) ----
  let actx = null, musicT = null, beat = 0;
  const NOTES = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 1046.5];
  function actxOn() {
    if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; actx = new C(); }
    if (actx.state === "suspended" && actx.resume) actx.resume();
    return actx;
  }
  function tone(f, at, dur, vol) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(actx.destination); o.start(at); o.stop(at + dur + 0.05);
  }
  function musicOn() {   // called inside the Play or Start tap: iOS only starts sound from a tap
    clearInterval(musicT); musicT = null;
    if (!S.settings.sound) return;
    try {
      if (!actxOn()) return;
      audioOn("webaudio");
      const ms = player && player.slow ? 800 : 450;
      const step = () => { try { const t = actx.currentTime + 0.01, n = NOTES[beat % NOTES.length]; tone(n, t, ms / 1000 * 0.9, 0.07); if (beat % 3 === 0) tone(n / 4, t, ms / 1000 * 2.6, 0.05); beat++; } catch (e) {} };
      step(); musicT = setInterval(step, ms);
    } catch (e) {}
  }
  function musicOff(soon) { clearInterval(musicT); musicT = null; if (soon) audioOffSoon(soon); else audioOff(); }
  function chime() {
    if (!S.settings.sound) return;
    try { if (!actxOn()) return; audioOn("webaudio"); [784, 988, 1175, 1568].forEach((f, i) => tone(f, actx.currentTime + 0.02 + i * 0.12, 0.6, 0.08)); audioOffSoon(2000); } catch (e) {}
  }

  // ---- catalogue helpers ----
  const D = () => S.data;
  const packOf = id => S.packs.find(p => p.id === id);
  const lessonOf = id => { for (const p of S.packs) { const l = p.lessons.find(x => x.id === id); if (l) return l; } return null; };
  const owns = id => D().owned.includes(id);
  const outfitOf = id => S.outfits.find(o => o.id === id) || S.outfits[0];
  const worldName = id => (S.worlds.find(w => w[0] === id) || S.worlds[0])[1];
  const hi = () => D().child.name ? esc(D().child.name) : "dancer";
  const packDone = p => p.lessons.filter(l => D().done[l.id]).length;

  // ---- pictures ----
  const I = {
    lock: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
    star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>`,
    play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M8 5v14l11-7z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="fill" x="6" y="5" width="4" height="14" rx="1.5"/><rect class="fill" x="14" y="5" width="4" height="14" rx="1.5"/></svg>`,
    prev: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 19l-7-7 7-7M20 19l-7-7 7-7"/></svg>`,
    next: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5l7 7-7 7M4 5l7 7-7 7"/></svg>`,
    close: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    back: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`,
    home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>`,
    lessons: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/></svg>`,
    worlds: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V9l3-2 3 2v3h4V9l3-2 3 2v12z"/><path d="M10 21v-4h4v4"/></svg>`,
    wardrobe: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6a2 2 0 1 1 3 1.7L12 9"/><path d="M12 9l-9 7h18z"/></svg>`,
    world: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>`,
    tip: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>`,
  };
  const WORLD_ART = { castle: '<rect width="390" height="300" fill="#2E2152"/><circle cx="40" cy="40" r="2" fill="#FFF3C4"/><circle cx="92" cy="22" r="1.6" fill="#FFF3C4"/><circle cx="150" cy="54" r="2.2" fill="#FFF3C4"/><circle cx="226" cy="28" r="1.6" fill="#FFF3C4"/><circle cx="268" cy="70" r="2" fill="#FFF3C4"/><circle cx="368" cy="110" r="1.8" fill="#FFF3C4"/><circle cx="18" cy="120" r="1.6" fill="#FFF3C4"/><circle cx="320" cy="58" r="26" fill="#FFF3C4"/><circle cx="333" cy="50" r="24" fill="#2E2152"/><path d="M0 232 Q100 200 200 226 T390 214 V300 H0Z" fill="#3D2C6B"/><rect x="150" y="120" width="90" height="112" fill="#5B4396"/><rect x="150" y="110" width="12" height="12" fill="#5B4396"/><rect x="172" y="110" width="12" height="12" fill="#5B4396"/><rect x="206" y="110" width="12" height="12" fill="#5B4396"/><rect x="228" y="110" width="12" height="12" fill="#5B4396"/><rect x="122" y="96" width="34" height="136" fill="#6A51A8"/><rect x="234" y="96" width="34" height="136" fill="#6A51A8"/><rect x="181" y="78" width="28" height="54" fill="#6A51A8"/><polygon points="117,96 139,56 161,96" fill="#FF8FB8"/><polygon points="229,96 251,56 273,96" fill="#FF8FB8"/><polygon points="177,78 195,42 213,78" fill="#FF8FB8"/><path d="M139 56 V40 L152 45 L139 50" stroke="#FFF3C4" stroke-width="2" fill="#F7C948"/><path d="M251 56 V40 L264 45 L251 50" stroke="#FFF3C4" stroke-width="2" fill="#F7C948"/><rect x="133" y="120" width="12" height="18" rx="6" fill="#F7C948"/><rect x="245" y="120" width="12" height="18" rx="6" fill="#F7C948"/><rect x="189" y="92" width="12" height="16" rx="6" fill="#F7C948"/><path d="M178 232 V202 Q195 184 212 202 V232Z" fill="#2A1E44"/><path d="M0 246 Q120 232 200 244 T390 240 V300 H0Z" fill="#241A40"/>', meadow: '<rect width="390" height="300" fill="#BFE6F5"/><circle cx="70" cy="62" r="32" fill="#F7C948"/><ellipse cx="250" cy="56" rx="44" ry="16" fill="#FFFFFF"/><ellipse cx="282" cy="46" rx="28" ry="14" fill="#FFFFFF"/><ellipse cx="160" cy="96" rx="30" ry="11" fill="#FFFFFF"/><path d="M0 190 Q90 140 190 176 T390 160 V300 H0Z" fill="#9ED38A"/><path d="M0 236 Q110 200 220 228 T390 214 V300 H0Z" fill="#74BE62"/><circle cx="40" cy="250" r="6" fill="#FF8FB8"/><circle cx="40" cy="250" r="2.4" fill="#F7C948"/><circle cx="86" cy="270" r="7" fill="#FFFFFF"/><circle cx="86" cy="270" r="2.6" fill="#F7C948"/><circle cx="130" cy="244" r="6" fill="#C77DFF"/><circle cx="130" cy="244" r="2.4" fill="#F7C948"/><circle cx="262" cy="262" r="7" fill="#FF8FB8"/><circle cx="262" cy="262" r="2.6" fill="#F7C948"/><circle cx="306" cy="240" r="6" fill="#FFFFFF"/><circle cx="306" cy="240" r="2.4" fill="#F7C948"/><circle cx="350" cy="274" r="7" fill="#C77DFF"/><circle cx="350" cy="274" r="2.6" fill="#F7C948"/><circle cx="22" cy="200" r="5" fill="#FF8FB8"/><circle cx="368" cy="196" r="5" fill="#FFFFFF"/><path d="M318 120 q6 -10 12 0 q6 -10 12 0 q-6 8 -12 4 q-6 4 -12 -4z" fill="#FF8FB8"/>', forest: '<rect width="390" height="300" fill="#1E3F38"/><polygon points="20,240 60,110 100,240" fill="#2A5A4B"/><polygon points="90,240 140,80 190,240" fill="#2A5A4B"/><polygon points="220,240 268,90 316,240" fill="#2A5A4B"/><polygon points="300,240 344,120 388,240" fill="#2A5A4B"/><rect x="0" y="236" width="390" height="64" fill="#173229"/><rect x="34" y="210" width="12" height="40" fill="#4A3326"/><polygon points="-6,224 40,96 86,224" fill="#2F7A5C"/><rect x="344" y="210" width="12" height="40" fill="#4A3326"/><polygon points="304,224 350,92 396,224" fill="#2F7A5C"/><path d="M96 262 q14 -22 28 0z" fill="#E2574C"/><rect x="106" y="262" width="8" height="12" fill="#F4E9DA"/><circle cx="104" cy="254" r="2" fill="#FFFFFF"/><circle cx="114" cy="252" r="2" fill="#FFFFFF"/><path d="M276 266 q10 -16 20 0z" fill="#E2574C"/><rect x="283" y="266" width="6" height="9" fill="#F4E9DA"/><circle cx="78" cy="160" r="3" fill="#F7E37A"/><circle cx="190" cy="120" r="2.6" fill="#F7E37A"/><circle cx="300" cy="170" r="3" fill="#F7E37A"/><circle cx="236" cy="200" r="2.4" fill="#F7E37A"/><circle cx="140" cy="196" r="2.4" fill="#F7E37A"/><circle cx="358" cy="80" r="2.6" fill="#F7E37A"/>', stage: '<rect width="390" height="300" fill="#1A1324"/><polygon points="160,0 230,0 300,250 90,250" fill="#FFF1C7" opacity=".16"/><rect x="0" y="232" width="390" height="68" fill="#6B4423"/><rect x="0" y="232" width="390" height="6" fill="#4E3018"/><circle cx="60" cy="244" r="3" fill="#F7C948"/><circle cx="130" cy="244" r="3" fill="#F7C948"/><circle cx="200" cy="244" r="3" fill="#F7C948"/><circle cx="270" cy="244" r="3" fill="#F7C948"/><circle cx="340" cy="244" r="3" fill="#F7C948"/><path d="M0 0 H96 Q66 140 84 300 H0Z" fill="#A3264A"/><path d="M30 20 Q24 150 34 300 M60 20 Q50 150 60 300" stroke="#7E1A38" stroke-width="4" fill="none"/><path d="M390 0 H294 Q324 140 306 300 H390Z" fill="#A3264A"/><path d="M360 20 Q366 150 356 300 M330 20 Q340 150 330 300" stroke="#7E1A38" stroke-width="4" fill="none"/><rect x="0" y="0" width="390" height="26" fill="#7E1A38"/><circle cx="26" cy="26" r="13" fill="#7E1A38"/><circle cx="78" cy="26" r="13" fill="#7E1A38"/><circle cx="130" cy="26" r="13" fill="#7E1A38"/><circle cx="182" cy="26" r="13" fill="#7E1A38"/><circle cx="234" cy="26" r="13" fill="#7E1A38"/><circle cx="286" cy="26" r="13" fill="#7E1A38"/><circle cx="338" cy="26" r="13" fill="#7E1A38"/><circle cx="390" cy="26" r="13" fill="#7E1A38"/><rect x="0" y="22" width="390" height="3" fill="#F7C948"/>' };
  const worldSVG = (id, cls) => `<svg class="${cls || "art"}" viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(worldName(id))}">${WORLD_ART[id] || WORLD_ART.castle}</svg>`;
  function dancerSVG(o, label) {
    return `<svg class="dancer" viewBox="0 0 160 220" role="img" aria-label="${esc(label)}">
      <ellipse cx="80" cy="210" rx="40" ry="6" fill="#000" opacity=".18"/>
      <path d="M72 128 L70 198 M88 128 L90 198" stroke="#F5C6D3" stroke-width="9" stroke-linecap="round" fill="none"/>
      <ellipse cx="68" cy="202" rx="9" ry="5" fill="#FF8FB8"/><ellipse cx="92" cy="202" rx="9" ry="5" fill="#FF8FB8"/>
      <path d="M64 74 Q38 92 50 118" stroke="#E8B48F" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M96 74 Q122 92 110 118" stroke="#E8B48F" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M64 66 Q80 60 96 66 L92 128 L68 128 Z" fill="${o.color}"/>
      ${o.tutu ? `<ellipse cx="80" cy="126" rx="48" ry="12" fill="${o.color}" opacity=".95"/><ellipse cx="80" cy="121" rx="40" ry="8" fill="#FFFFFF" opacity=".45"/>` : ""}
      <rect x="75" y="54" width="10" height="12" fill="#E8B48F"/>
      <circle cx="80" cy="40" r="20" fill="#E8B48F"/>
      <path d="M60 40 Q60 18 80 18 Q100 18 100 40 Q96 28 80 27 Q64 28 60 40Z" fill="#5A3420"/>
      <circle cx="80" cy="14" r="9" fill="#5A3420"/>
      <circle cx="73" cy="42" r="2" fill="#3A2416"/><circle cx="87" cy="42" r="2" fill="#3A2416"/>
      <circle cx="68" cy="48" r="3" fill="#FF8FB8" opacity=".5"/><circle cx="92" cy="48" r="3" fill="#FF8FB8" opacity=".5"/>
      <path d="M74 50 Q80 55 86 50" stroke="#3A2416" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${o.tiara ? `<path d="M66 24 L70 16 L75 22 L80 12 L85 22 L90 16 L94 24 Z" fill="#F7C948"/>` : ""}
    </svg>`;
  }
  const POSES = {
    stand: { legs: "M55 92 L54 168 M65 92 L66 168", arms: "M50 46 Q40 70 54 84 M70 46 Q80 70 66 84", t: "translate(0,0)" },
    plie: { legs: "M55 100 L44 136 L52 170 M65 100 L76 136 L68 170", arms: "M50 54 Q30 76 58 80 M70 54 Q90 76 62 80", t: "translate(0,8)" },
    up: { legs: "M56 88 L57 166 M64 88 L63 166", arms: "M51 44 Q36 14 56 6 M69 44 Q84 14 64 6", t: "translate(0,-4)" },
    bow: { legs: "M55 92 L54 168 M65 92 L66 168", arms: "M50 50 Q34 70 44 88 M70 50 Q86 70 76 88", t: "rotate(12 60 92)" },
  };
  function teacherSVG(pose, text) {
    const p = POSES[pose] || POSES.stand;
    return `<svg class="teacher" viewBox="0 0 120 180" role="img" aria-label="Teacher Ana shows: ${esc(text)}">
      <ellipse cx="60" cy="172" rx="26" ry="5" fill="#000" opacity=".3"/>
      <path d="${p.legs}" stroke="#F5C6D3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <g transform="${p.t}">
        <path d="${p.arms}" stroke="#E2AE8A" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M51 40 Q60 36 69 40 L67 76 L53 76 Z" fill="#C9B6F2"/>
        <path d="M46 76 Q60 70 74 76 L82 94 Q60 87 38 94 Z" fill="#FF8FB8"/>
        <rect x="57" y="32" width="6" height="8" fill="#E2AE8A"/>
        <circle cx="60" cy="24" r="11" fill="#E2AE8A"/>
        <path d="M49 24 Q49 12 60 12 Q71 12 71 24 Q68 17 60 17 Q52 17 49 24Z" fill="#3B2418"/>
        <circle cx="60" cy="9" r="6" fill="#3B2418"/>
      </g></svg>`;
  }

  // ---- the maths gate: Backstage has settings, messages and payments ----
  let gate = null;   // { a, b, opts, err, then: { tab, pack } }
  function newGate(then, err) {
    const a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 7), ans = a * b;
    const opts = [ans, ans + b, ans - a].sort(() => Math.random() - 0.5);
    gate = { a, b, opts, err: !!err, then: then || { tab: "progress" } };
    renderGate();
  }
  function renderGate() {
    const el = $("#gate");
    el.classList.toggle("open", !!gate); lockBody();
    if (!gate) return;
    const p = gate.then.pack && packOf(gate.then.pack);
    el.innerHTML = `<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-h">
      <span class="gate-ico">${I.lock}</span>
      <h2 id="gate-h">Grown-ups only</h2>
      <p>Backstage has settings, messages and payments. Answer this to continue.</p>
      ${p ? `<p class="gate-pack">A grown-up can add “${esc(p.title)}” in the Shop.</p>` : ""}
      <p class="gate-q" data-a="${gate.a}" data-b="${gate.b}">What is ${gate.a} × ${gate.b}?</p>
      <div class="gate-opts">${gate.opts.map(n => `<button data-act="gate-ans" data-v="${n}">${n}</button>`).join("")}</div>
      ${gate.err ? `<p class="gate-err" role="alert">That answer isn’t right. Here’s a new question.</p>` : ""}
      <button class="gate-back" data-act="gate-close">Back to the Studio</button></div>`;
  }

  // ---- the lesson player ----
  let player = null;   // { id, step, at (ms into the step), playing, slow, world, tip, pick, preview, from }
  let playT = null;
  const STEP_MS = 3000;
  function stepMs() { return STEP_MS * (player && player.slow ? 2 : 1); }
  function startLesson(id, opts) {
    const l = lessonOf(id); if (!l) return;
    player = Object.assign({ id, step: 0, at: 0, playing: true, slow: !!S.settings.slow, world: S.settings.world || packOf(l.pack).world, tip: false, pick: false, preview: false, from: nav.screen === "backstage" ? nav : { screen: nav.screen === "lesson" || nav.screen === "reward" ? "home" : nav.screen, pack: nav.pack } }, opts || {});
    nav = { screen: "lesson" };
    musicOn(); tick(); render(); toTop();
  }
  function tick() {
    clearInterval(playT); playT = null;
    if (!player || !player.playing) return;
    let last = Date.now();
    playT = setInterval(() => {
      if (!player || !player.playing) return;
      const now = Date.now(); player.at += now - last; last = now;
      if (player.at >= stepMs()) { player.at = 0; goStep(1); return; }
      const bar = $("#lp-bar"); if (bar) bar.style.width = progress() + "%";
    }, 100);
  }
  const progress = () => { const n = lessonOf(player.id).steps.length; return Math.min(100, (player.step + player.at / stepMs()) / n * 100); };
  function goStep(d) {
    const n = lessonOf(player.id).steps.length;
    player.at = 0;
    if (player.step + d >= n) return finish();
    player.step = Math.max(0, player.step + d);
    render();
  }
  function stopPlayer() { clearInterval(playT); playT = null; musicOff(); }
  function finish() {
    const p = player; stopPlayer();
    if (p.preview) { player = null; nav = p.from; render(); window.toast("That was the free preview lesson"); return; }
    p.playing = false; chime();
    send("lesson-done", { id: p.id, world: p.world, slow: p.slow }, (ok, res) => {
      if (!ok) { window.toast(res || "Couldn't save the lesson"); nav = { screen: "home" }; player = null; render(); return; }
      reward = Object.assign({ id: p.id }, res); player = null; nav = { screen: "reward" }; render(); toTop();
    });
  }
  let reward = null;

  // ---- header and tab bars ----
  function renderTop() {
    const top = $("#top"), s = nav.screen;
    top.hidden = s === "lesson";
    if (s === "backstage") {
      top.className = "bs";
      top.innerHTML = `<div class="tb"><div class="tb-l"><button class="backbtn" data-act="go" data-v="home">${I.back}<span>Studio</span></button><h1 class="bs-h">Backstage</h1></div>
        <div class="tb-a"><button class="icon" data-act="cfgopen" aria-label="Settings">${window.__SETTINGS}</button></div></div>
        <nav class="bs-tabs" aria-label="Backstage">${[["progress", "Progress"], ["shop", "Shop"], ["ask", "Ask"], ["reviews", "Reviews"], ["plan", "Plan"]].map(([k, l]) => `<button class="${nav.tab === k ? "on" : ""}" data-act="bs-tab" data-v="${k}" aria-current="${nav.tab === k ? "page" : "false"}">${l}</button>`).join("")}</nav>`;
      return;
    }
    top.className = "studio";
    const back = s === "pack" ? `<button class="backbtn" data-act="go" data-v="lessons">${I.back}<span>Lessons</span></button>` : "";
    top.innerHTML = `<div class="tb"><div class="tb-l">${back || `<h1 class="brand"><svg class="brand-mark" viewBox="0 0 240 240" aria-hidden="true">${window.__LOGO}</svg><span>Ballet<span class="x">opia</span></span></h1>`}</div>
      <div class="tb-a"><button class="grownups" data-act="gate">${I.lock}<span>Grown-ups</span></button></div></div>`;
  }
  function renderTabs() {
    const t = $("#tabs"), s = nav.screen, on = s === "pack" ? "lessons" : s;
    const show = ["home", "lessons", "pack", "worlds", "wardrobe"].includes(s);
    t.hidden = !show;
    if (!show) return;
    t.innerHTML = [["home", "Home", I.home], ["lessons", "Lessons", I.lessons], ["worlds", "Worlds", I.worlds], ["wardrobe", "Wardrobe", I.wardrobe]]
      .map(([k, l, ic]) => `<button class="${on === k ? "on" : ""}" data-act="go" data-v="${k}" aria-current="${on === k ? "page" : "false"}">${ic}<span>${l}</span></button>`).join("");
  }

  // ---- Studio screens ----
  function homeHTML() {
    const d = D(), t = lessonOf(d.today), o = outfitOf(d.outfit), w = S.settings.world;
    const lvlPct = (d.xp % S.xpPerLevel) / S.xpPerLevel * 100, toNext = S.xpPerLevel - d.xp % S.xpPerLevel;
    const mine = S.packs.filter(p => p.age === d.child.age);
    return `<section class="hello"><div class="grow"><small class="kick">Welcome back</small><h2>Hi, ${hi()}!</h2>
        <div class="lvl"><b>Level ${d.level}</b><span>${d.xp} XP</span></div>
        <div class="bar" role="progressbar" aria-valuenow="${Math.round(lvlPct)}" aria-valuemin="0" aria-valuemax="100" aria-label="${toNext} XP to level ${d.level + 1}"><i style="width:${lvlPct}%"></i></div>
        <small class="muted">${toNext} XP to level ${d.level + 1}</small></div>
      <button class="avatar" data-act="go" data-v="wardrobe" aria-label="Open my wardrobe">${dancerSVG(o, "Your dancer in the " + o.label.toLowerCase())}</button></section>
      ${t ? `<section class="today"><div class="today-art">${worldSVG(w)}</div><div class="today-b"><small class="kick">Today’s lesson</small>
        <h3>${esc(t.title)}</h3><p class="muted">${S.lessonMin} min · Teacher Ana · ${esc(worldName(w))}</p>
        <button class="primary big" data-act="start" data-v="${esc(t.id)}">${I.play}<span>Start</span></button></div></section>` : ""}
      <h3 class="lh">Where shall we dance?</h3>
      <div class="chips">${S.worlds.map(([id, name]) => `<button class="wchip ${w === id ? "on" : ""}" data-act="world" data-v="${id}" aria-pressed="${w === id}">${worldSVG(id, "mini")}<span>${esc(name)}</span></button>`).join("")}</div>
      <h3 class="lh">My lesson packs</h3>
      <div class="hscroll">${mine.map(packTile).join("")}</div>`;
  }
  function packTile(p) {
    const own = owns(p.id), n = p.lessons.length, dn = packDone(p);
    return `<button class="ptile ${own ? "" : "locked"}" data-act="${own ? "pack" : "ask-grownup"}" data-v="${p.id}">
      <span class="pt-art">${worldSVG(p.world, "mini")}${own ? "" : `<span class="pt-lock">${I.lock}</span>`}</span>
      <b>${esc(p.title)}</b><small>${own ? `${dn} of ${n} lessons` : "Ask a grown-up"}</small></button>`;
  }
  function lessonsHTML() {
    const d = D(), mine = S.packs.filter(p => p.age === d.child.age);
    return `<div class="pad-x"><h2 class="h2">Lessons</h2><p class="muted">For ages ${S.ageLabel[d.child.age]}. Packs with a lock need a grown-up to add them.</p></div>
      <div class="list">${mine.map(p => {
        const own = owns(p.id), dn = packDone(p);
        return `<button class="pcard ${own ? "" : "locked"}" data-act="${own ? "pack" : "ask-grownup"}" data-v="${p.id}">
          <span class="pc-art">${worldSVG(p.world, "mini")}</span>
          <span class="grow"><b>${esc(p.title)}</b><small>${esc(S.tech[p.tech])} · ${p.lessons.length} lessons</small>
          ${own ? `<span class="bar thin"><i style="width:${dn / p.lessons.length * 100}%"></i></span>` : `<span class="ask">${I.lock} Ask a grown-up</span>`}</span></button>`;
      }).join("")}</div>`;
  }
  function packHTML() {
    const p = packOf(nav.pack);
    if (!p || !owns(p.id)) { nav = { screen: "lessons" }; return lessonsHTML(); }
    const secs = [];
    p.lessons.forEach(l => { let s = secs.find(x => x.t === l.sec); if (!s) secs.push(s = { t: l.sec, ls: [] }); s.ls.push(l); });
    return `<section class="phead"><div class="ph-art">${worldSVG(p.world)}</div><div class="pad-x"><h2 class="h2">${esc(p.title)}</h2><p class="muted">${esc(p.desc)}</p>
      <p class="small">${packDone(p)} of ${p.lessons.length} lessons danced</p></div></section>
      ${secs.map(s => `<h3 class="lh">${esc(s.t)}</h3><div class="list">${s.ls.map(l => `<button class="lrow" data-act="start" data-v="${esc(l.id)}">
        <span class="lr-star ${D().done[l.id] ? "on" : ""}" aria-label="${D().done[l.id] ? "Danced" : "Not danced yet"}">${I.star}</span>
        <span class="grow"><b>${esc(l.title)}</b><small>${S.lessonMin} min · Teacher Ana</small></span><span class="lr-go">${I.play}</span></button>`).join("")}</div>`).join("")}`;
  }
  function worldsHTML() {
    const w = S.settings.world;
    return `<div class="pad-x"><h2 class="h2">Where shall we dance?</h2><p class="muted">Teacher Ana will dance with you in any world.</p></div>
      <div class="wgrid">${S.worlds.map(([id, name]) => `<button class="wtile ${w === id ? "on" : ""}" data-act="world" data-v="${id}" aria-pressed="${w === id}">${worldSVG(id)}<b>${esc(name)}</b></button>`).join("")}</div>`;
  }
  function wardrobeHTML() {
    const d = D(), o = outfitOf(d.outfit);
    return `<div class="pad-x"><h2 class="h2">My wardrobe</h2><p class="muted">Outfits unlock as you dance. Every lesson gives ${S.xpPerLesson} XP.</p></div>
      <div class="stagebox">${worldSVG(S.settings.world, "bgart")}${dancerSVG(o, "Your dancer in the " + o.label.toLowerCase())}</div>
      <div class="ogrid">${S.outfits.map(x => {
        const open = d.xp >= x.cost, on = d.outfit === x.id;
        return `<button class="otile ${on ? "on" : ""} ${open ? "" : "locked"}" data-act="${open ? "outfit" : "outfit-locked"}" data-v="${x.id}" aria-pressed="${on}">
          <span class="sw-dot" style="background:${x.color}">${open ? "" : I.lock}</span><b>${esc(x.label)}</b>
          <small>${on ? "Wearing" : open ? "Try it on" : `${x.cost - d.xp} XP more`}</small></button>`;
      }).join("")}</div>`;
  }
  function lessonHTML() {
    const l = lessonOf(player.id), [text, pose] = l.steps[player.step], st = S.stages[D().child.age];
    return `<div class="lp">
      <div class="lp-stage">${worldSVG(player.world)}${teacherSVG(pose, text)}
        <div class="lp-top"><button class="round" data-act="lesson-close" aria-label="Stop the lesson">${I.close}</button>
          <span class="lp-title">${esc(l.title)}${player.preview ? " · Preview" : ""}</span>
          <button class="pill ${player.slow ? "on" : ""}" data-act="speed" aria-pressed="${player.slow}">0.5×</button></div>
        <div class="lp-bar"><i id="lp-bar" style="width:${progress()}%"></i></div></div>
      <div class="lp-cue" aria-live="polite"><small>Step ${player.step + 1} of ${l.steps.length}</small><p>${esc(text)}</p></div>
      <div class="lp-ctl">
        <button class="round" data-act="step" data-v="-1" aria-label="Back a step" ${player.step ? "" : "disabled"}>${I.prev}</button>
        <button class="round big" data-act="play" aria-label="${player.playing ? "Pause" : "Play"}">${player.playing ? I.pause : I.play}</button>
        <button class="round" data-act="step" data-v="1" aria-label="${player.step === l.steps.length - 1 ? "Finish the lesson" : "Next step"}">${I.next}</button></div>
      <div class="lp-more">
        <button class="ghost ${player.pick ? "on" : ""}" data-act="world-pick">${I.world}<span>Change world</span></button>
        <button class="ghost ${player.tip ? "on" : ""}" data-act="tip">${I.tip}<span>Grown-ups tip</span></button></div>
      ${player.pick ? `<div class="chips lp-worlds">${S.worlds.map(([id, name]) => `<button class="wchip ${player.world === id ? "on" : ""}" data-act="lesson-world" data-v="${id}">${worldSVG(id, "mini")}<span>${esc(name)}</span></button>`).join("")}</div>` : ""}
      ${player.tip ? `<div class="tipbox"><b>For grown-ups</b><p>${esc(st.tip)}</p><p class="muted">${esc(st.rule)}</p></div>` : ""}
    </div>`;
  }
  function rewardHTML() {
    const r = reward || {}, l = lessonOf(r.id), nu = (r.unlocked || []).map(outfitOf), o = nu[0];
    return `<div class="reward"><div class="rw-stars" aria-hidden="true">${I.star}${I.star}${I.star}</div>
      <h2>Bravo, ${hi()}!</h2>
      <p class="rw-xp">+${r.gained || S.xpPerLesson} XP</p>
      <p class="muted">${l ? esc(l.title) + " · " : ""}Level ${r.level || D().level}${r.levelUp ? " — a new level!" : ""}</p>
      ${o ? `<div class="rw-new"><small class="kick">New in your wardrobe</small>${dancerSVG(o, "Your dancer in the " + o.label.toLowerCase())}<b>${esc(o.label)}</b>
        <button class="primary" data-act="try-on" data-v="${o.id}">Try it on</button></div>` : ""}
      <div class="rw-acts">${l ? `<button class="${o ? "ghost-b" : "primary"}" data-act="start" data-v="${esc(l.id)}">Dance it again</button>` : ""}
        <button class="ghost-b" data-act="go" data-v="home">Back to Studio</button></div></div>`;
  }

  // ---- Backstage screens (only after the gate) ----
  let shopAge = null, shopTech = "all", shopPack = null, buyOpen = false, tipsBusy = false;
  function progressHTML() {
    const d = D(), st = S.stages[d.child.age];
    const nx = d.upNext.map(lessonOf).filter(Boolean);
    const tips = d.tips && d.tips.age === d.child.age ? d.tips : null;
    return `<div class="bs-body">
      <div class="stats"><div><b>${d.lessonsDone}</b><small>Lessons done</small></div><div><b>${d.xp}</b><small>XP earned</small></div><div><b>${d.minutes}</b><small>Minutes danced</small></div></div>
      <div class="card"><small class="kick">Current stage</small><h3>${esc(st.stage)}</h3><p>${esc(st.focus)}</p>
        <div class="rule">${I.shield}<p><b>Turnout rule:</b> ${esc(st.rule)}</p></div></div>
      <div class="card"><small class="kick">Up next</small>${nx.length ? `<ol class="nx">${nx.map(l => `<li>${esc(l.title)} <small class="muted">${esc(packOf(l.pack).title)}</small></li>`).join("")}</ol>` : `<p class="muted">Every lesson in the packs you have is danced. More are in the Shop.</p>`}</div>
      ${S.settings.hasKey ? `<div class="card ai">
        <div class="row-h"><small class="kick">Practice tips</small><span class="badge-ai">✦ AI</span></div>
        ${tips ? `<ul class="tips">${tips.tips.map(t => `<li><b>${esc(t.title)}</b><span>${esc(t.text)}</span></li>`).join("")}</ul>
          <p class="note">✦ AI tips by ${esc(tips.provider)} · ${rel(tips.at)}. Check every tip against the turnout rule above.</p>`
          : `<p class="muted">Three ideas for practising this week, for ages ${S.ageLabel[d.child.age]}. Only the age band and the names of recent lessons are sent, never your dancer's name.</p>`}
        <button class="sm ${tips ? "" : "primary"}" data-act="tips" ${tipsBusy ? "disabled" : ""}>${tipsBusy ? "Writing tips…" : tips ? "New tips" : "Get practice tips"}</button></div>` : ""}
      <div class="card"><small class="kick">Safety at home</small><ul class="safe">${S.safety.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      ${S.settings.hasKey ? "" : `<p class="hint pad-x">Practice tips for the week need a Claude or OpenAI key: Settings › AI settings.</p>`}
    </div>`;
  }
  function shopHTML() {
    const age = shopAge || D().child.age;
    if (shopPack) return packDetailHTML(packOf(shopPack));
    const list = S.packs.filter(p => (age === "all" || p.age === age) && (shopTech === "all" || p.tech === shopTech));
    const chip = (act, v, l, on) => `<button class="chip ${on ? "on" : ""}" data-act="${act}" data-v="${v}" aria-pressed="${on}">${l}</button>`;
    return `<div class="bs-body">
      <div class="chips flat">${[["3-4", "Ages 3–4"], ["4-6", "Ages 4–6"], ["7-10", "Ages 7–10"], ["all", "All ages"]].map(([v, l]) => chip("shop-age", v, l, age === v)).join("")}</div>
      <div class="chips flat">${[["all", "All"]].concat(Object.entries(S.tech)).map(([v, l]) => chip("shop-tech", v, l, shopTech === v)).join("")}</div>
      <div class="list tight">${list.map(p => `<button class="scard" data-act="shop-pack" data-v="${p.id}"><span class="pc-art">${worldSVG(p.world, "mini")}</span>
        <span class="grow"><b>${esc(p.title)}</b><small>Ages ${S.ageLabel[p.age]} · ${esc(S.tech[p.tech])} · ${p.lessons.length} lessons</small></span>
        <span class="price ${owns(p.id) ? "own" : ""}">${owns(p.id) ? "Owned" : esc(p.price)}</span></button>`).join("") || `<p class="muted">No packs match these filters.</p>`}</div>
      <button class="sm" data-act="restore">Restore purchases</button>
      <p class="hint">One purchase covers every child in the family. Prices are examples: this demo charges nothing.</p></div>`;
  }
  function packDetailHTML(p) {
    const secs = [];
    p.lessons.forEach(l => { let s = secs.find(x => x.t === l.sec); if (!s) secs.push(s = { t: l.sec, ls: [] }); s.ls.push(l); });
    const own = owns(p.id);
    return `<div class="bs-body"><button class="backbtn" data-act="shop-back">${I.back}<span>Shop</span></button>
      <div class="ph-art r">${worldSVG(p.world)}</div>
      <h2 class="h2">${esc(p.title)}</h2><p class="muted">Ages ${S.ageLabel[p.age]} · ${esc(S.tech[p.tech])} · ${p.lessons.length} lessons</p><p>${esc(p.desc)}</p>
      ${secs.map(s => `<h3 class="lh flush">${esc(s.t)}</h3><ul class="contents">${s.ls.map(l => `<li>${esc(l.title)}</li>`).join("")}</ul>`).join("")}
      <div class="acts-row"><button class="sm" data-act="preview" data-v="${esc(p.lessons[0].id)}">${I.play} Free preview: ${esc(p.lessons[0].title)}</button></div>
      ${own ? `<p class="owned">✓ In the Studio for ages ${S.ageLabel[p.age]}</p>` : `<button class="primary block" data-act="buy-open">Buy · ${esc(p.price)}</button>`}
      ${buyOpen && !own ? `<div class="buy-dim" data-act="buy-close"></div><div class="buy" role="dialog" aria-modal="true" aria-label="Confirm purchase">
        <h2>Buy ${esc(p.title)}?</h2><p>${esc(p.price)}, one-time purchase. Works for every child in the family.</p>
        <p class="muted small">In the real app, Apple or Google shows its own payment sheet here. This demo charges nothing.</p>
        <div class="acts-row"><button class="ghost-b" data-act="buy-close">Cancel</button><button class="primary" data-act="buy" data-v="${p.id}">Buy</button></div></div>` : ""}
    </div>`;
  }
  const pill = st => `<span class="spill ${st === "Answered" || st === "Reviewed" ? "done" : ""}">${esc(st === "Waiting" ? "Waiting for a reply" : st)}</span>`;
  const EX_Q = { text: "My dancer's feet roll inward in pliés. Is that normal?", status: "Answered", answer: "Very common at this age. Keep the feet parallel and ask for knees over toes. Try the lesson at 0.5× speed so there's time to feel it." };
  const EX_R = { title: "Pliés in the castle", status: "Reviewed", notes: [["0:12", "Lovely tall back. Keep it!"], ["0:31", "Heels stay on the floor in plié. Only bend as far as feels comfy."]] };
  function lockedHTML(title, text) {
    return `<div class="bs-body"><div class="card center">${I.lock}<h3>${esc(title)}</h3><p class="muted">${esc(text)}</p><button class="primary" data-act="bs-tab" data-v="plan">See plans</button></div></div>`;
  }
  function askHTML() {
    const d = D();
    if (d.plan === "basic") return lockedHTML("Questions come with Pro and Elite", "Ask a professional ballerina about technique, safety or practice at home.");
    const qs = d.questions.length ? d.questions : [Object.assign({ ex: true }, EX_Q)];
    return `<div class="bs-body"><h2 class="h2">Ask a ballerina</h2>
      <p class="muted">Questions about technique, safety or practice at home. Don't share anything that identifies your child.</p>
      <textarea id="qtext" class="in" rows="3" maxlength="${S.questionMax}" placeholder="Type your question">${esc(form.qtext || "")}</textarea>
      <div class="acts-row"><button class="primary" data-act="ask">Send question</button><span class="note">Demo: nothing is sent</span></div>
      <div class="list flush">${qs.map(x => `<div class="qcard">${x.ex ? `<span class="badge-ex">Example</span>` : ""}<p class="q">${esc(x.text)}</p>${pill(x.status)}
        ${x.answer ? `<div class="reply"><small class="kick">Teacher Ana replied</small><p>${esc(x.answer)}</p></div>` : ""}${x.at ? `<small class="muted">${rel(x.at)}</small>` : ""}</div>`).join("")}</div></div>`;
  }
  function reviewsHTML() {
    const d = D();
    if (d.plan === "basic") return lockedHTML("Video reviews come with Pro and Elite", "Film your dancer practising and a ballerina marks up the video with tips.");
    const rs = d.reviews.length ? d.reviews : [Object.assign({ ex: true }, EX_R)];
    return `<div class="bs-body"><h2 class="h2">Video reviews</h2>
      <p class="muted">Film ${hi()} practising and a ballerina marks up the video with tips. Reviewers check for forced turnout and rolling feet first.</p>
      <div class="card"><b>${d.reviewsLeft} review${d.reviewsLeft === 1 ? "" : "s"} left this month</b><small class="muted"> on ${esc(S.plans[d.plan].name)}</small>
        <div class="acts-row"><button class="primary" data-act="review-add" ${d.reviewsLeft ? "" : "disabled"}>Add a practice video</button><span class="note">Demo: no video is picked or uploaded</span></div></div>
      <div class="list flush">${rs.map(r => `<div class="qcard">${r.ex ? `<span class="badge-ex">Example</span>` : ""}<p class="q">${esc(r.title)}</p>${pill(r.status)}
        ${(r.notes || []).map(([t, n]) => `<p class="note-row"><b>${esc(t)}</b> ${esc(n)}</p>`).join("")}${r.at ? `<small class="muted">${rel(r.at)}</small>` : ""}</div>`).join("")}</div></div>`;
  }
  function planHTML() {
    const d = D(), INC = { basic: ["Every lesson pack you own", "Dance worlds, XP and the wardrobe"], pro: ["Everything in Basic", "Questions to a ballerina", "1 video review a month"], elite: ["Everything in Basic", "Questions to a ballerina", "4 video reviews a month"] };
    return `<div class="bs-body"><h2 class="h2">Plan</h2><p class="muted">Switch plans to see what changes. This demo charges nothing, and how plans and packs fit together isn't decided yet.</p>
      ${Object.entries(S.plans).map(([k, p]) => `<div class="plan ${d.plan === k ? "on" : ""}"><div class="row-h"><b>${esc(p.name)}</b>${d.plan === k ? `<span class="spill done">Your plan</span>` : `<button class="sm" data-act="plan" data-v="${k}">Switch to ${esc(p.name)}</button>`}</div>
        <ul>${INC[k].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
      <button class="sm" data-act="restore">Restore purchases</button></div>`;
  }

  function render() {
    renderTop(); renderTabs();
    const el = $("#view"), s = nav.screen;
    document.body.dataset.screen = s;
    const focus = document.activeElement && document.activeElement.id, sel = focus && document.activeElement.selectionStart;
    if (s === "lesson" && !player) nav = { screen: "home" };
    el.innerHTML = nav.screen === "lesson" ? lessonHTML() : s === "reward" ? rewardHTML() : s === "lessons" ? lessonsHTML() : s === "pack" ? packHTML()
      : s === "worlds" ? worldsHTML() : s === "wardrobe" ? wardrobeHTML()
      : s === "backstage" ? (nav.tab === "shop" ? shopHTML() : nav.tab === "ask" ? askHTML() : nav.tab === "reviews" ? reviewsHTML() : nav.tab === "plan" ? planHTML() : progressHTML())
      : homeHTML();
    if (focus) { const f = document.getElementById(focus); if (f) { f.focus(); try { f.setSelectionRange(sel, sel); } catch (e) {} } }
  }

  // ---- bridge ← Scriptable ----
  window.recv = st => {
    S = st;
    aiLoading.clear();
    if (nav.screen !== "lesson") render();
    renderAI(); renderCfg();
  };
  window.onNav = n => {
    n = n || {};
    if (n.screen === "lesson" && n.lesson) { gate = null; renderGate(); if (player) stopPlayer(); startLesson(n.lesson, { playing: false }); return; }   // Shortcuts or the widget: ready, playing starts with a tap
  };
  // ── update pitch (app-blueprints · in-app-updates) ──
  window.__showUpdate = function (u) {
    if (!u || document.getElementById("upd")) return;
    var ov = document.createElement("div"); ov.id = "upd";
    var cards = (u.highlights || []).map(function (h) {
      return '<div class="updi"><span class="updic">' + escH(h.icon || "✨") + "</span><div><b>" +
        escH(h.title) + "</b><span>" + escH(h.text || "") + "</span></div></div>";
    }).join("");
    var more = u.skipped > 1 ? " (and " + (u.skipped - 1) + " more update" + (u.skipped > 2 ? "s" : "") + ")" : "";
    ov.innerHTML = '<div class="updp" role="dialog" aria-label="Update available">' +
      '<div class="updtag">New version ' + escH(u.latest) + "</div>" +
      '<h2 class="updt">' + escH(u.title || "An update is ready") + "</h2>" +
      '<div class="upds">You have ' + escH(u.current) + more + ". Here’s what you get:</div>" +
      '<div class="updl">' + cards + "</div>" +
      '<div class="updmsg" aria-live="polite"></div>' +
      '<button class="primary updgo" data-act="upd-now">Update now</button>' +
      '<button class="updlater" data-act="upd-later">Later, remind me in 2 days</button></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) updLater(); });   // outside = Later
  };
  function escH(t) { var d = document.createElement("div"); d.textContent = String(t == null ? "" : t); return d.innerHTML; }
  function updLater() { var ov = document.getElementById("upd"); if (!ov) return; ov.remove(); send("update-later", {}); }
  function updNow(btn) {
    var ov = document.getElementById("upd"), msg = ov.querySelector(".updmsg"), later = ov.querySelector(".updlater");
    btn.disabled = true; btn.textContent = "Updating…"; later.hidden = true; msg.textContent = "";
    send("update-now", {}, function (ok, res) {
      if (ok) {
        ov.querySelector(".updtag").textContent = "Updated to " + res;
        msg.innerHTML = "<b>✓ Done.</b> Close Balletopia and open it again to start using the new version.";
        btn.disabled = false; btn.textContent = "Got it"; btn.dataset.act = "upd-close";
      } else {
        msg.textContent = res || "Update failed"; btn.disabled = false; btn.textContent = "Try again"; later.hidden = false;
      }
    });
  }
  window.toast = msg => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(window.__tt); window.__tt = setTimeout(() => t.classList.remove("on"), 3200);
  };
  const lockBody = () => document.body.classList.toggle("locked", aiOpen || cfgOpen || logOpen || !!gate);

  // ---- interactions ----
  document.addEventListener("input", e => { if (e.target.id) form[e.target.id] = e.target.value; });
  document.addEventListener("click", e => {
    if (e.target.closest("select, option, input, textarea")) return;   // form controls handle themselves
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const act = t.dataset.act, v = t.dataset.v;
    switch (act) {
      // the Studio
      case "go":
        if (player) { stopPlayer(); player = null; }
        nav = { screen: v }; buyOpen = false; shopPack = null; render(); toTop(); break;
      case "pack": nav = { screen: "pack", pack: v }; render(); toTop(); break;
      case "world": S.settings.world = v; send("set", { k: "world", v }); render(); break;
      case "start": startLesson(v); break;
      case "outfit": S.data.outfit = v; send("outfit", { v }); render(); break;
      case "outfit-locked": { const o = outfitOf(v); window.toast(`${o.cost - D().xp} XP more for the ${o.label.toLowerCase()}. Dance a lesson!`); break; }
      case "try-on": S.data.outfit = v; send("outfit", { v }); nav = { screen: "wardrobe" }; render(); toTop(); break;
      // the lesson player
      case "play":
        if (!player) break;
        player.playing = !player.playing;
        if (player.playing) { musicOn(); tick(); } else { clearInterval(playT); playT = null; musicOff(); }
        render(); break;
      case "step": if (player) goStep(+v); break;
      case "speed":
        if (!player) break;
        player.at = player.at * (player.slow ? 0.5 : 2); player.slow = !player.slow; S.settings.slow = player.slow;
        send("set", { k: "slow", v: player.slow }); if (player.playing) musicOn(); render(); break;
      case "world-pick": if (player) { player.pick = !player.pick; render(); } break;
      case "lesson-world": if (player) { player.world = v; player.pick = false; S.settings.world = v; send("set", { k: "world", v }); render(); } break;
      case "tip": if (player) { player.tip = !player.tip; render(); } break;
      case "lesson-close": { const from = player ? player.from : { screen: "home" }; stopPlayer(); player = null; nav = from; render(); toTop(); break; }
      // the gate
      case "gate": newGate({ tab: "progress" }); break;
      case "ask-grownup": newGate({ tab: "shop", pack: v }); break;
      case "gate-ans":
        if (+v === gate.a * gate.b) {
          const then = gate.then; gate = null; renderGate();
          nav = { screen: "backstage", tab: then.tab }; shopPack = then.pack || null; shopAge = null; shopTech = "all"; buyOpen = false;
          render(); toTop();
        } else newGate(gate.then, true);
        break;
      case "gate-close": gate = null; renderGate(); break;
      // Backstage
      case "bs-tab": nav = { screen: "backstage", tab: v }; shopPack = null; buyOpen = false; render(); toTop(); break;
      case "shop-age": shopAge = v; render(); break;
      case "shop-tech": shopTech = v; render(); break;
      case "shop-pack": shopPack = v; buyOpen = false; render(); toTop(); break;
      case "shop-back": shopPack = null; buyOpen = false; render(); break;
      case "buy-open": buyOpen = true; render(); break;
      case "buy-close": buyOpen = false; render(); break;
      case "buy": buyOpen = false; S.data.owned = S.data.owned.concat([v]); send("buy", { v }); render(); break;
      case "restore": send("restore", {}); break;
      case "preview": startLesson(v, { preview: true }); break;
      case "plan": S.data.plan = v; send("plan", { v }); render(); break;
      case "ask": {
        const text = (form.qtext || "").trim();
        if (!text) { window.toast("Type your question first"); break; }
        t.disabled = true;
        send("ask", { text }, ok => { t.disabled = false; if (ok) { delete form.qtext; render(); } });
        break;
      }
      case "review-add": send("review-add", { lesson: D().history[0] ? D().history[0].id : "" }); break;
      case "tips":
        tipsBusy = true; render();
        send("tips", {}, (ok, res) => { tipsBusy = false; if (ok) S.data.tips = res; else window.toast(res || "No tips this time"); render(); });
        break;
      case "dancer-name": send("dancer-name", {}); break;
      case "age": S.data.child.age = v; send("age", { v }); renderCfg(); break;
      case "log-open": logOpen = true; renderLog(); send("startlog", {}, (ok, txt) => { logHistory = txt || ""; window.__onLog(); const pre = $("#logpre"); if (pre) pre.scrollTop = pre.scrollHeight; }); break;
      case "log-close": logOpen = false; renderLog(); break;
      case "log-copy": send("copy", { text: logText() }); break;
      // shared sheets
      case "upd-now": updNow(t); break;
      case "upd-later": updLater(); break;
      case "upd-close": { const uo = document.getElementById("upd"); if (uo) uo.remove(); break; }
      case "bpabout": bpOpen = v; renderBp(); break;
      case "bpclose": bpOpen = null; renderBp(); break;
      case "updcheck": {
        const um = $("#updmsg"); t.disabled = true; um.textContent = "Checking…";
        send("update-check", {}, (ok, res) => { t.disabled = false; um.textContent = res || ""; if (/available/.test(res || "")) { cfgOpen = false; renderCfg(); } });
        break;
      }
      case "look": {
        const k = t.dataset.k, val2 = k === "textSize" ? +v : v;
        look[k] = val2; applyLook(); send("set", { k, v: val2 }); render(); renderCfg(); break;
      }
      case "toggle": S.settings[v] = !S.settings[v]; send("set", { k: v, v: S.settings[v] }); renderCfg(); render(); break;
      case "aiopen": aiOpen = true; renderAI(); send("state", {}); break;   // fresh token counts
      case "cfgopen": cfgOpen = true; renderCfg(); break;
      case "cfgclose": cfgOpen = false; cfgArmed = false; bpOpen = null; renderBp(); renderCfg(); break;
      case "cfgreset": { const dd = cfgItem(t.dataset.k); S.cfg[dd.k] = dd.def; send("cfg", { k: dd.k, v: null }); renderCfg(); break; }
      case "cfgstep": {
        const dd = cfgItem(t.dataset.k), step = dd.step || 1;
        const nv = Number(Math.min(dd.max, Math.max(dd.min, Number(S.cfg[dd.k]) + step * +v)).toFixed(2));
        S.cfg[dd.k] = nv; send("cfg", { k: dd.k, v: nv }); renderCfg(); break;
      }
      case "cfgall":
        if (cfgArmed) { cfgArmed = false; send("cfg", { k: "*" }); }
        else { cfgArmed = true; renderCfg(); setTimeout(() => { if (cfgArmed) { cfgArmed = false; renderCfg(); } }, 3500); }
        break;
      case "aiclose": aiOpen = false; renderAI(); break;
      case "aikey": send("aikey", { v }); break;
      case "aitest": send("aitest", { v }); break;
      case "aiprov": send("aiprov", { v }); break;
      case "aimodels": aiLoading.add(v); renderAI(); send("aimodels", { v }); break;
      case "airm": if (aiArmed === "rm" + v) { aiArmed = null; send("airm", { v }); } else arm("rm" + v); break;
      case "usagereset": if (aiArmed === "reset") { aiArmed = null; send("usagereset", {}); } else arm("reset"); break;
    }
  });
  // lock the UI scale: no pinch-zoom (double-tap zoom is off via touch-action in CSS)
  ["gesturestart", "gesturechange", "gestureend"].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
  document.addEventListener("change", e => {
    if (e.target.classList && e.target.classList.contains("modelsel")) send("aimodel", { p: e.target.dataset.p, v: e.target.value });
    if (e.target.classList && e.target.classList.contains("cfgin")) {
      const dd = cfgItem(e.target.dataset.k);
      send("cfg", { k: dd.k, v: e.target.value });
    }
  });
  // Leaving the app pauses a lesson, so music never plays on with nobody watching
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && player && player.playing) { player.playing = false; clearInterval(playT); playT = null; musicOff(); render(); }
  });

  applyLook(); render(); renderBp();
}

const PALETTE_CSS = Object.entries(PALETTES).map(([k, p]) => `[data-theme=${k}]{--paper:${p.paper};--sheet:${p.sheet};--ink:${p.ink};--ink-2:${p.ink2};--muted:${p.muted};--rule:${p.rule};--signal:${p.signal};--signal-wash:${p.signalWash};--amber:${p.amber};--amber-wash:${p.amberWash};--danger:${p.danger};--blush:${p.blush};--gold:${p.gold};color-scheme:${p.scheme}}`).join("\n");
const CSS = `
:root{
  --ts:1; --serif: ui-serif, "New York", Georgia, serif; --sans: -apple-system, system-ui, "SF Pro Text", sans-serif; --display: var(--sans);
  --t:19px; --d:16px; --m:13.5px; --pad:16px;
}
html[data-font=serif]{--display:var(--serif)}
${PALETTE_CSS}
body.d-compact{--t:16.5px;--d:14.5px;--m:12.5px;--pad:11px}
body.d-tiny{--t:15.5px;--m:12px;--pad:9px}

*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{touch-action:pan-x pan-y;-webkit-user-select:none;user-select:none}
input,textarea,.tl,.story{-webkit-user-select:text;user-select:text}
html,body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:calc(16px * var(--ts));line-height:1.5;-webkit-text-size-adjust:100%}
body.locked{overflow:hidden}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit}
button:focus-visible{outline:2px solid var(--signal);outline-offset:2px;border-radius:6px}

#top{position:sticky;top:0;z-index:5;background:var(--paper);padding:calc(var(--sat) + 12px) 18px 0;border-bottom:1px solid var(--rule)}
.tb{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.brand{font:700 calc(28px * var(--ts))/1 var(--display);letter-spacing:-.02em;margin:0}
.status{color:var(--muted);font-size:calc(13.5px * var(--ts));margin-top:6px}
.tb-a{display:flex;gap:6px}
.icon{width:40px;height:40px;border-radius:20px;display:grid;place-items:center;background:var(--sheet);border:1px solid var(--rule);font:700 15px/1 var(--display);text-align:center}
.icon.on{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.icon svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#top.busy .rf-spin svg{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

.lk-row{margin-bottom:14px}
.lk-l{display:block;font-size:calc(13px * var(--ts));font-weight:600;color:var(--ink-2);margin-bottom:6px}
.sws{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding:3px 3px 2px}
.sws::-webkit-scrollbar{display:none}
.sw{display:flex;flex-direction:column;align-items:center;gap:5px;flex:none}
.sw .prev{position:relative;width:50px;height:50px;border-radius:13px;display:grid;place-items:center;border:1px solid rgba(127,127,127,.35);font:700 18px/1 var(--display)}
.sw .prev i{position:absolute;right:6px;bottom:6px;width:9px;height:9px;border-radius:5px}
.sw.on .prev{outline:2.5px solid var(--signal);outline-offset:2px}
.sw small{font-size:12px;color:var(--ink-2)}
.sw.on small{color:var(--ink);font-weight:600}
.seg{display:flex;border:1px solid var(--rule);border-radius:9px;overflow:hidden;flex:none;background:var(--sheet)}
.seg button{font-size:calc(12.5px * var(--ts));padding:6px 10px;color:var(--ink-2);white-space:nowrap}
.seg button.on{background:var(--ink);color:var(--paper);font-weight:600}
.seg.wide button{flex:1;text-align:center;padding:9px 4px;font-size:calc(13.5px * var(--ts))}
.more{display:block;margin:18px auto 40px;padding:10px 18px;border:1px solid var(--rule);border-radius:10px;background:var(--sheet);font-weight:600}
.empty{padding:70px 28px;text-align:center;color:var(--ink-2)}
.empty h2{font:700 calc(24px * var(--ts))/1.2 var(--display);color:var(--ink);margin:0 0 8px}
.empty p{max-width:34ch;margin:0 auto 20px}
.primary{background:var(--ink);color:var(--paper);font-weight:600;border-radius:10px;padding:10px 16px}
.sm{font-size:calc(13px * var(--ts));padding:6px 11px;border-radius:8px;border:1px solid var(--rule);background:var(--sheet);white-space:nowrap}
.primary.sm{border-color:var(--ink);background:var(--ink)}
.danger{color:var(--danger)}
.danger.armed{background:var(--danger);color:#fff;border-color:var(--danger)}
.ok{font-size:calc(13px * var(--ts));color:var(--signal);font-weight:600}
.muted{color:var(--muted)}
.err{color:var(--danger)}

.sheet{position:fixed;inset:0;z-index:10;background:var(--paper);transform:translateY(102%);transition:transform .28s ease;overflow-y:auto;-webkit-overflow-scrolling:touch}
.sheet.open{transform:none}
.sh-head{position:sticky;top:0;z-index:2;background:var(--paper);display:flex;justify-content:space-between;align-items:center;padding:calc(var(--sat) + 14px) 18px 12px;border-bottom:1px solid var(--rule)}
.sh-head h2{font:700 calc(24px * var(--ts))/1 var(--display);margin:0}
.link{color:var(--signal);font-weight:600;font-size:16px}
.sh-body{padding:16px 18px calc(var(--sab) + 40px)}
.field{display:flex;gap:8px}
.field input{flex:1;min-width:0;font:16px var(--sans);padding:11px 13px;border-radius:10px;border:1px solid var(--rule);background:var(--sheet);color:var(--ink)}
.field input:focus{outline:2px solid var(--signal);outline-offset:-1px}
.hint{font-size:calc(13px * var(--ts));color:var(--muted);margin:8px 2px 0}
.sec{font:700 calc(17px * var(--ts))/1.2 var(--display);margin:26px 0 6px}
.srow{display:flex;align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid var(--rule)}
button.srow.bp{width:100%;background:none;border:0;border-bottom:1px solid var(--rule);font:inherit;color:inherit;text-align:left;cursor:pointer}
.srow .go{color:var(--muted);font-size:calc(20px * var(--ts));line-height:1;padding:0 2px}
.grow{flex:1;min-width:0}
.grow b{display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.grow small{display:block;font-size:calc(13px * var(--ts));color:var(--ink-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pad{padding:8px 0}
.switch{width:46px;height:28px;border-radius:14px;background:var(--rule);position:relative;flex:none;transition:background .2s}
.switch::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:11px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .2s}
.switch.on{background:var(--signal)}
.switch.on::after{transform:translateX(18px)}
.ico{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px;margin-right:5px;flex:none}
.ico path:first-child{fill:currentColor;stroke:none}
#toast{position:fixed;left:50%;bottom:calc(var(--sab) + 22px);transform:translate(-50%,20px);opacity:0;pointer-events:none;z-index:20;
  background:var(--ink);color:var(--paper);padding:10px 16px;border-radius:12px;font-size:14px;font-weight:500;max-width:calc(88 * var(--pvw));text-align:center;transition:opacity .2s,transform .2s}
#toast.on{opacity:1;transform:translate(-50%,0)}
.booting{display:flex;align-items:center;justify-content:center;gap:10px;padding:80px 20px;color:var(--muted);font-size:calc(14px * var(--ts))}
.startlog{white-space:pre-wrap;font:12px/1.45 ui-monospace,Menlo,monospace;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px;margin:8px 0;color:var(--ink-2);-webkit-user-select:text;user-select:text;max-height:260px;overflow:auto}
.booting.note{flex-direction:column;text-align:center;color:var(--ink-2);padding:60px 24px}
.booting.note b{font-size:calc(18px * var(--ts));color:var(--ink)}
.booting.note pre{max-width:100%;overflow:auto;text-align:left;font:12px/1.45 ui-monospace,Menlo,monospace;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px;color:var(--muted);white-space:pre-wrap;-webkit-user-select:text;user-select:text}
.busy-dot{width:15px;height:15px;flex:none;border-radius:50%;border:2px solid var(--rule);border-top-color:var(--signal);animation:spin .8s linear infinite}
.badge-ai{display:inline-block;font-size:calc(12px * var(--ts));font-weight:700;color:var(--signal);background:var(--signal-wash);border-radius:6px;padding:2px 8px}
.badge-ex{display:inline-block;font-size:calc(12px * var(--ts));font-weight:600;color:var(--ink-2);border:1px dashed var(--muted);border-radius:6px;padding:1px 8px}
.note{font-size:calc(13.5px * var(--ts));color:var(--muted);margin:6px 0}
.small{font-size:calc(13.5px * var(--ts))}
.tl-actions{display:flex;align-items:center;gap:8px;margin:22px 0 12px;border-top:1px solid var(--rule);padding-top:10px}
.primary.block{display:block;width:100%;text-align:center;padding:13px 16px}
.link.small{font-size:calc(14px * var(--ts))}
#cfgsheet{z-index:13}
#upd{position:fixed;inset:0;z-index:48;background:rgba(0,0,0,.55);display:flex;align-items:flex-end}
.updtag.warn{background:var(--danger);color:#fff}
.danger-fill{background:var(--danger);color:#fff}
.updp{width:100%;background:var(--sheet);color:var(--ink);border-radius:22px 22px 0 0;padding:20px 18px calc(16px + var(--sab));display:flex;flex-direction:column;gap:8px;animation:updup .25s ease-out}
@keyframes updup{from{transform:translateY(40px);opacity:.4}}
.updtag{align-self:flex-start;background:var(--signal);color:var(--sheet);font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;letter-spacing:.02em}
.updt{margin:6px 0 0;font:700 calc(22px * var(--ts))/1.2 var(--display);letter-spacing:-.01em}
.upds{color:var(--muted);font-size:calc(14px * var(--ts))}
.updl{display:flex;flex-direction:column;gap:10px;margin:8px 0 6px}
.updi{display:flex;gap:12px;align-items:flex-start;background:var(--paper);border-radius:14px;padding:12px}
.updic{font:24px/1.1 "Apple Color Emoji","Noto Color Emoji",sans-serif;flex:none;width:30px;text-align:center}
.updi b{display:block;font-size:calc(15px * var(--ts))}
.updi span{display:block;color:var(--muted);font-size:calc(13px * var(--ts));line-height:1.35;margin-top:2px}
.updmsg{font-size:calc(14px * var(--ts))}
.updmsg:empty{display:none}
.updgo{padding:13px;font-size:16px;text-align:center}
.updgo[disabled]{opacity:.6}
.updlater{padding:11px;background:var(--paper);border-radius:10px;text-align:center;font-weight:600;color:var(--ink-2)}
.ver{text-align:center;color:var(--muted);font-size:12px;margin:0;padding:0 0 calc(var(--sab) + 24px)}
#aisheet{z-index:14}
#bpabout{position:fixed;inset:0;z-index:15;pointer-events:none}
#bpabout.open{pointer-events:auto}
.bp-dim{position:absolute;inset:0;background:rgba(0,0,0,.45);opacity:0;transition:opacity .2s}
#bpabout.open .bp-dim{opacity:1}
.bp-card{position:absolute;left:0;right:0;bottom:0;max-height:calc(86 * var(--pvh));overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--paper);color:var(--ink);border-top:1px solid var(--rule);border-radius:20px 20px 0 0;padding:18px 20px calc(var(--sab) + 28px);transform:translateY(102%);transition:transform .28s ease}
#bpabout.open .bp-card{transform:none}
.bp-top{display:flex;align-items:flex-start;gap:12px;margin-bottom:6px}
.bp-kick{display:block;font:700 calc(11.5px * var(--ts))/1.2 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--signal)}
.bp-card h2{font:700 calc(24px * var(--ts))/1.15 var(--display);margin:4px 0 4px}
.bp-l{font:700 calc(12.5px * var(--ts))/1.2 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:20px 0 6px}
.bp-p{margin:0;font-size:calc(16px * var(--ts));line-height:1.45}
@media (prefers-reduced-motion: reduce){.bp-card,.bp-dim{transition:none}}
.sec-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.sinfo{display:block;width:100%;text-align:left}
.sinfo b,.sinfo small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sinfo small{font-size:calc(13px * var(--ts));color:var(--ink-2)}
#cfgsheet .lk-row{margin:10px 0 14px}
.cfg{padding:12px 0;border-bottom:1px solid var(--rule)}
.cfg.ch .cfg-h b::after{content:"";display:inline-block;width:7px;height:7px;border-radius:4px;background:var(--signal);margin-left:7px;vertical-align:2px}
.cfg-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.cfg-h b{font-weight:600}
.cfg small{display:block;font-size:calc(13px * var(--ts));margin-top:2px}
.stepper{display:flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap}
.stepper button{width:38px;height:36px;border-radius:9px;border:1px solid var(--rule);background:var(--sheet);font-size:20px;font-weight:600;text-align:center}
.stepper button[disabled]{opacity:.35}
.stepper input{width:86px;text-align:center;font:600 16px var(--sans);padding:7px 6px;border-radius:9px;border:1px solid var(--rule);background:var(--paper);color:var(--ink);-webkit-user-select:text;user-select:text}
.stepper .unit{font-size:calc(14px * var(--ts));color:var(--ink-2);min-width:2.5em}
.stepper .range{flex-basis:100%;font-size:calc(12px * var(--ts));color:var(--muted)}
.cfgin.wide{display:block;width:100%;margin-top:8px;font:15px/1.45 var(--sans);padding:9px 11px;border-radius:9px;border:1px solid var(--rule);background:var(--paper);color:var(--ink);-webkit-user-select:text;user-select:text}
textarea.cfgin.wide{resize:vertical}
.cfgin:focus{outline:2px solid var(--signal);outline-offset:-1px}
.cfg-foot{margin-top:18px}
/* Settings blueprint 1.1.0: sections are cards under small muted capitals */
#cfgsheet h3.sec{font:700 calc(12.5px * var(--ts, 1))/1.2 var(--sans, -apple-system, system-ui, sans-serif);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:28px 4px 8px}
#cfgsheet .grp{background:var(--sheet);border:1px solid var(--rule);border-radius:16px;padding:0 16px;overflow:hidden}
#cfgsheet .grp>*:last-child{border-bottom:0}
#cfgsheet .grp .lk-row{margin:0;padding:12px 0;border-bottom:1px solid var(--rule)}
#cfgsheet .cfg-foot{margin:10px 4px 0}
.aicard,.ucard{background:var(--sheet);border:1px solid var(--rule);border-radius:14px;padding:14px;margin:14px 0}
.aicard.active{border-color:var(--signal);box-shadow:0 0 0 1px var(--signal)}
.aic-h{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:calc(17px * var(--ts))}
.aic-row{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:calc(14px * var(--ts))}
.aic-row.lbl,.aic-row .lbl{font-weight:600;color:var(--ink-2)}
.aicard code{font:calc(13px * var(--ts)) ui-monospace,Menlo,monospace;background:var(--paper);border:1px solid var(--rule);border-radius:6px;padding:2px 6px}
.aic-btns{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}
.aic-btns .note{margin:0}
.sm[disabled]{opacity:.5}
.modelsel{display:block;width:100%;margin-top:6px;font:16px var(--sans);color:var(--ink);background:var(--paper);border:1px solid var(--rule);border-radius:9px;padding:9px 10px}
.ustat{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 4px}
.ustat div{background:var(--paper);border-radius:10px;padding:8px 10px}
.ustat b{display:block;font:700 calc(20px * var(--ts))/1.2 var(--display)}
.ustat small{color:var(--muted);font-size:calc(12px * var(--ts))}
.ubars{display:flex;align-items:flex-end;gap:3px;height:56px;margin-top:10px}
.ubars span{flex:1;background:var(--signal);border-radius:3px 3px 0 0;min-height:2px}
.ubars span.zero{background:var(--rule)}
.ubars-l{display:flex;justify-content:space-between;font-size:calc(11.5px * var(--ts));color:var(--muted);margin-top:4px}
.utab{width:100%;border-collapse:collapse;margin-top:12px;font-size:calc(13px * var(--ts))}
.utab th{text-align:left;font-weight:600;color:var(--muted);padding:4px 4px 4px 0;border-bottom:1px solid var(--rule)}
.utab td{padding:6px 4px 6px 0;border-bottom:1px solid var(--rule);color:var(--ink-2);word-break:break-word}
.utab th:not(:first-child),.utab td:not(:first-child){text-align:right;white-space:nowrap}
/* Launch screen (app-blueprints · launch-screen 1.0.2) */
.splash{--sp-bg:#24183A;--sp-ink:#FFF7FB;--sp-accent:#FF8FB8;--sp-accent2:#F7C948;--sp-muted:#B9A9CC;--sp-font:var(--display);
  position:fixed;inset:0;z-index:90;background:var(--sp-bg);color:var(--sp-ink);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;cursor:pointer;
  animation:spOut .4s ease 2.4s forwards}
.splash.gone{display:none}
.spIcon{width:148px;height:148px;opacity:0;transform:scale(.86);animation:spIn .5s cubic-bezier(.2,.9,.3,1.2) .05s forwards}
.spIcon svg{width:100%;height:100%;display:block;overflow:visible}
.spFrame{fill:none;stroke:var(--sp-ink);stroke-opacity:.35;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;opacity:0;animation:spFade .4s ease .25s forwards}
.spDraw{fill:none;stroke:var(--sp-ink);stroke-width:13;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;animation:spDraw .8s ease-in-out .15s forwards}
.spPop{fill:var(--sp-accent);transform-box:fill-box;transform-origin:center;transform:scale(0);animation:spPop .45s cubic-bezier(.3,1.7,.5,1) .75s forwards}
.spDetail{fill:var(--sp-ink);opacity:0;animation:spFade .3s ease 1.05s forwards}
.spSweep{fill:none;stroke:var(--sp-accent2);stroke-width:7;stroke-linecap:round;opacity:0;transform:translateX(var(--sp-sweep-from,-120px));animation:spSweep 1s ease-in-out .95s forwards}
.spWord{font:800 40px/1 var(--sp-font,ui-rounded,-apple-system,system-ui,sans-serif);letter-spacing:-.02em;opacity:0;transform:translateY(10px);animation:spUp .45s ease 1.05s forwards}
.spWord span{color:var(--sp-accent)}
.spTag{font:600 15px/1.3 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:var(--sp-muted);opacity:0;transform:translateY(8px);animation:spUp .45s ease 1.4s forwards}
@keyframes spIn{to{opacity:1;transform:scale(1)}}
@keyframes spFade{to{opacity:1}}
@keyframes spDraw{to{stroke-dashoffset:0}}
@keyframes spPop{to{transform:scale(1)}}
@keyframes spSweep{0%{opacity:0}15%{opacity:1}100%{opacity:1;transform:translateX(0)}}
@keyframes spUp{to{opacity:1;transform:none}}
@keyframes spOut{to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion:reduce){
  .splash *{animation:none!important;opacity:1!important;transform:none!important;stroke-dashoffset:0!important}
  .splash{animation:spOut .3s ease 1.6s forwards!important}
}
/* Loading: three embers; after 8 s, Try again and the log (pure CSS, so it shows even if a script stalls) */
.loading{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:64px 22px 40px;color:var(--ink-2)}
.loading .ld-t{font-size:calc(15px * var(--ts));font-weight:600;color:var(--ink)}
.embers{display:flex;gap:7px;height:30px;align-items:flex-end}
.embers i{width:9px;border-radius:5px;background:var(--signal);animation:ember 1.1s ease-in-out infinite}
.embers i:nth-child(1){background:#FBBF24}.embers i:nth-child(2){background:#FB923C;animation-delay:.15s}.embers i:nth-child(3){background:#F97316;animation-delay:.3s}
@keyframes ember{0%,100%{height:8px;opacity:.55}50%{height:30px;opacity:1}}
.loading .slow{visibility:hidden;opacity:0;animation:ldSlow .35s ease 8s forwards}
.loading.stuck .slow{visibility:visible;opacity:1;animation:none}
.loading.stuck .embers i{animation-play-state:paused;opacity:.4}
@keyframes ldSlow{to{visibility:visible;opacity:1}}
.ld-m{margin:0 0 12px;color:var(--muted);font-size:calc(14px * var(--ts));max-width:30em}
.ld-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ld-log{width:100%;max-width:560px;margin-top:6px;text-align:left}
.ld-log pre,.console{white-space:pre-wrap;word-break:break-word;font:12px/1.5 ui-monospace,"SF Mono",Menlo,monospace;background:#0B0E12;color:#D7DEE7;border-radius:12px;padding:12px 14px;max-height:calc(46 * var(--pvh));overflow:auto;-webkit-user-select:text;user-select:text}
.ld-log .sm{margin-top:8px}
.console{max-height:calc(62 * var(--pvh));margin:12px 0 4px}
#logsheet{z-index:16}
@media (prefers-reduced-motion:reduce){.embers i{animation:none;height:18px;opacity:.9}}
.link.danger{color:var(--danger)}
.link.danger.armed{background:var(--danger);color:#fff;border-radius:6px;padding:0 6px}
/* Balletopia logo (a tutu with a sparkle, on a plum tile): header mark, launch screen, icon */
:root{--display:ui-rounded,"SF Pro Rounded",-apple-system,system-ui,sans-serif}
html[data-font=serif]{--display:var(--serif)}
.brand{display:flex;align-items:center;gap:10px;font-size:calc(24px * var(--ts))}
.brand .x{color:var(--blush)}
.brand-mark{width:calc(32px * var(--ts));height:calc(32px * var(--ts));border-radius:calc(8px * var(--ts));background:#24183A;flex:none;box-shadow:inset 0 0 0 1px rgba(255,247,251,.16)}
/* ── Balletopia's own screens ── */
#top{padding-bottom:12px}
#top[hidden]{display:none}
.tb{align-items:center}
.tb-l{min-width:0;flex:1;display:flex;align-items:center;gap:12px}
.backbtn{display:inline-flex;align-items:center;gap:4px;color:var(--signal);font-weight:600;font-size:calc(16px * var(--ts));max-width:100%}
.backbtn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.backbtn svg,.grownups svg,#tabs svg,.round svg,.ghost svg,.primary svg,.sm svg,.ask svg,.pt-lock svg,.sw-dot svg,.gate-ico svg,.card svg,.rule svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
svg .fill{fill:currentColor;stroke:none}
.grownups{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;border:1px solid var(--rule);background:var(--sheet);font-weight:700;font-size:calc(14px * var(--ts));color:var(--ink-2)}
.grownups svg{width:16px;height:16px}
#top.bs{background:var(--sheet)}
.bs-h{font:700 calc(22px * var(--ts))/1 var(--display);margin:0}
.bs-tabs{display:flex;gap:4px;margin:12px -6px 0;overflow-x:auto;scrollbar-width:none}
.bs-tabs::-webkit-scrollbar{display:none}
.bs-tabs button{flex:1;padding:8px 10px;border-radius:10px;font-weight:600;font-size:calc(14px * var(--ts));color:var(--ink-2);white-space:nowrap;text-align:center}
.bs-tabs button.on{background:var(--signal-wash);color:var(--signal)}
#view{max-width:720px;margin:0 auto;padding:0 0 calc(var(--sab) + 96px)}
body[data-screen=backstage] #view,body[data-screen=lesson] #view,body[data-screen=reward] #view{padding-bottom:calc(var(--sab) + 30px)}
#tabs{position:fixed;left:0;right:0;bottom:0;z-index:6;display:flex;justify-content:space-around;background:var(--sheet);border-top:1px solid var(--rule);padding:6px 6px calc(var(--sab) + 6px)}
#tabs[hidden]{display:none}
#tabs button{display:flex;flex-direction:column;align-items:center;gap:2px;flex:1;padding:4px 0;color:var(--muted);font-size:calc(11.5px * var(--ts));font-weight:700}
#tabs button svg{width:26px;height:26px}
#tabs button.on{color:var(--signal)}
.pad-x{padding:0 18px}
.center{text-align:center}
.h2{font:700 calc(24px * var(--ts))/1.2 var(--display);margin:18px 0 4px}
.kick{display:block;font-size:calc(12px * var(--ts));font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--signal)}
.lh{font:700 calc(13px * var(--ts))/1.2 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:22px 18px 10px}
.lh.flush{margin:18px 0 6px}
.list{display:flex;flex-direction:column;gap:10px;padding:0 14px}
.list.flush,.list.tight{padding:0;margin-top:14px}
.acts-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:12px 0 4px}
.bar{display:block;height:10px;border-radius:5px;background:var(--signal-wash);overflow:hidden;margin:8px 0 4px}
.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--blush),var(--signal));border-radius:5px}
.bar.thin{height:6px;margin:6px 0 0}
.primary svg{width:18px;height:18px}
.primary.big{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;font-size:calc(17px * var(--ts));background:var(--signal);color:var(--sheet)}
.ghost-b{padding:10px 16px;border-radius:10px;border:1.5px solid var(--rule);background:var(--sheet);font-weight:600}
/* Home */
.hello{display:flex;align-items:center;gap:12px;padding:16px 18px 4px}
.hello h2{font:700 calc(30px * var(--ts))/1.1 var(--display);margin:4px 0 8px}
.lvl{display:flex;align-items:baseline;gap:10px}
.lvl b{font:700 calc(17px * var(--ts)) var(--display);color:var(--ink)}
.lvl span{font-weight:700;color:var(--blush)}
.avatar{flex:none;width:104px;height:132px;border-radius:22px;background:var(--signal-wash);display:grid;place-items:center}
.avatar .dancer{width:92px;height:126px}
.today{margin:14px 14px 0;border-radius:22px;overflow:hidden;background:var(--sheet);border:1px solid var(--rule)}
.today-art{height:140px;overflow:hidden}
.today-art .art,.ph-art .art{width:100%;height:100%;display:block}
.today-b{padding:12px 16px 16px}
.today-b h3{font:700 calc(22px * var(--ts))/1.2 var(--display);margin:4px 0 2px}
.today-b p{margin:0 0 12px;font-size:calc(14px * var(--ts))}
.chips{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:2px 14px 4px}
.chips::-webkit-scrollbar{display:none}
.chips.flat{padding:0;margin-bottom:10px;flex-wrap:wrap}
.wchip{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;width:92px;font-size:calc(12.5px * var(--ts));font-weight:700;color:var(--ink-2);text-align:center}
.wchip .mini{width:84px;height:64px;border-radius:16px;display:block;border:3px solid transparent}
.wchip.on .mini{border-color:var(--blush)}
.wchip.on{color:var(--ink)}
.hscroll{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding:0 14px 6px}
.hscroll::-webkit-scrollbar{display:none}
.ptile{flex:none;width:150px;display:flex;flex-direction:column;gap:4px;text-align:left}
.pt-art{position:relative;display:block;height:96px;border-radius:16px;overflow:hidden}
.pt-art .mini{width:100%;height:100%;display:block}
.ptile.locked .pt-art .mini{filter:saturate(.35) brightness(.8)}
.pt-lock{position:absolute;inset:0;display:grid;place-items:center;color:#FFF7FB}
.pt-lock svg{width:30px;height:30px}
.ptile b{font-size:calc(15px * var(--ts));line-height:1.25}
.ptile small{font-size:calc(12.5px * var(--ts));color:var(--muted)}
/* Lessons and packs */
.pcard,.scard,.lrow{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--sheet);border:1px solid var(--rule);border-radius:18px;padding:10px 12px}
.pc-art{flex:none;width:78px;height:60px;border-radius:12px;overflow:hidden}
.pc-art .mini{width:100%;height:100%;display:block}
.pcard.locked .pc-art .mini{filter:saturate(.35) brightness(.8)}
.pcard b,.scard b{display:block;font:700 calc(16.5px * var(--ts))/1.25 var(--display)}
.pcard small,.scard small{display:block;font-size:calc(13px * var(--ts));color:var(--muted)}
.ask{display:inline-flex;align-items:center;gap:4px;margin-top:4px;font-size:calc(13px * var(--ts));font-weight:700;color:var(--blush)}
.ask svg{width:14px;height:14px}
.phead .ph-art,.ph-art.r{height:150px;overflow:hidden}
.ph-art.r{border-radius:18px;margin:10px 0 0}
.lrow b{display:block;font-weight:700}
.lrow small{display:block;font-size:calc(13px * var(--ts));color:var(--muted)}
.lr-star{flex:none;width:30px;height:30px;display:grid;place-items:center;color:var(--rule)}
.lr-star svg{width:26px;height:26px}
.lr-star.on{color:var(--gold)}
.lr-go{flex:none;color:var(--signal)}
.lr-go svg{width:22px;height:22px}
/* Worlds and wardrobe */
.wgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px}
.wtile{display:flex;flex-direction:column;gap:6px;text-align:left;font-size:calc(15px * var(--ts))}
.wtile .art{width:100%;height:110px;border-radius:18px;display:block;border:3px solid transparent}
.wtile.on .art{border-color:var(--blush)}
.stagebox{position:relative;height:250px;margin:14px;border-radius:22px;overflow:hidden;display:grid;place-items:end center}
.stagebox .bgart{position:absolute;inset:0;width:100%;height:100%}
.stagebox .dancer{position:relative;width:150px;height:206px;margin-bottom:6px}
.ogrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:0 14px}
.otile{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border-radius:16px;background:var(--sheet);border:1.5px solid var(--rule);text-align:center}
.otile.on{border-color:var(--signal);box-shadow:0 0 0 1px var(--signal)}
.otile b{font-size:calc(13px * var(--ts));line-height:1.2}
.otile small{font-size:calc(12px * var(--ts));color:var(--muted)}
.otile.on small{color:var(--signal);font-weight:700}
.sw-dot{width:40px;height:40px;border-radius:20px;display:grid;place-items:center;color:#241B33;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.otile.locked .sw-dot{opacity:.45}
/* The lesson player */
.lp{padding-bottom:20px}
.lp-stage{position:relative;height:min(calc(62 * var(--pvh)),440px);overflow:hidden;background:#1A1324}
.lp-stage>.art{position:absolute;inset:0;width:100%;height:100%}
.teacher{position:absolute;left:50%;bottom:8px;width:150px;height:225px;transform:translateX(-50%);filter:drop-shadow(0 0 8px rgba(255,255,255,.45));animation:sway 2.6s ease-in-out infinite}
@keyframes sway{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(-4px)}}
.lp-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(var(--sat) + 12px) 14px 0}
.lp-title{flex:1;text-align:center;color:#FFF7FB;font:700 calc(16px * var(--ts))/1.2 var(--display);text-shadow:0 1px 6px rgba(0,0,0,.5)}
.round{width:44px;height:44px;border-radius:22px;display:grid;place-items:center;background:rgba(20,12,32,.55);color:#FFF7FB;flex:none}
.round[disabled]{opacity:.35}
.round.big{width:72px;height:72px;border-radius:36px;background:var(--signal);color:var(--sheet)}
.round.big svg{width:34px;height:34px}
.lp-ctl .round:not(.big){background:var(--signal-wash);color:var(--signal)}
.pill{padding:8px 12px;border-radius:999px;background:rgba(20,12,32,.55);color:#FFF7FB;font-weight:800;font-size:calc(14px * var(--ts))}
.pill.on{background:var(--gold);color:#241B33}
.lp-bar{position:absolute;left:14px;right:14px;bottom:10px;height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}
.lp-bar i{display:block;height:100%;background:#FFF7FB;border-radius:3px}
.lp-cue{padding:14px 20px 4px;text-align:center}
.lp-cue small{color:var(--muted);font-weight:700;font-size:calc(12.5px * var(--ts))}
.lp-cue p{font:700 calc(22px * var(--ts))/1.25 var(--display);margin:4px 0 0;min-height:2.5em}
.lp-ctl{display:flex;align-items:center;justify-content:center;gap:22px;margin:8px 0 12px}
.lp-more{display:flex;justify-content:center;gap:10px;padding:0 14px;flex-wrap:wrap}
.ghost{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:1.5px solid var(--rule);font-weight:700;font-size:calc(14px * var(--ts));color:var(--ink-2)}
.ghost svg{width:18px;height:18px}
.ghost.on{border-color:var(--signal);color:var(--signal);background:var(--signal-wash)}
.lp-worlds{margin-top:12px;justify-content:center}
.tipbox{margin:12px 14px 0;padding:12px 14px;border-radius:16px;background:var(--amber-wash);color:var(--ink)}
.tipbox b{color:var(--amber)}
.tipbox p{margin:4px 0 0;font-size:calc(14.5px * var(--ts))}
/* Reward */
.reward{display:flex;flex-direction:column;align-items:center;text-align:center;padding:calc(var(--sat) + 34px) 22px 10px}
.rw-stars{display:flex;gap:8px;color:var(--gold)}
.rw-stars svg{width:38px;height:38px}
.rw-stars svg:nth-child(2){width:52px;height:52px;margin-top:-10px}
.reward h2{font:700 calc(34px * var(--ts))/1.1 var(--display);margin:14px 0 4px}
.rw-xp{font:800 calc(28px * var(--ts))/1 var(--display);color:var(--blush);margin:4px 0 6px}
.rw-new{display:flex;flex-direction:column;align-items:center;gap:6px;margin:18px 0 4px;padding:14px 22px 16px;border-radius:22px;background:var(--signal-wash)}
.rw-new .dancer{width:110px;height:150px}
.rw-acts{display:flex;flex-direction:column;gap:10px;width:100%;max-width:320px;margin-top:18px}
.rw-acts>*{text-align:center;padding:13px 16px}
/* The gate */
#gate{position:fixed;inset:0;z-index:12;background:rgba(20,12,32,.6);display:none;align-items:center;justify-content:center;padding:22px}
#gate.open{display:flex}
.gate-card{width:100%;max-width:380px;background:var(--sheet);color:var(--ink);border-radius:24px;padding:24px 20px 18px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.gate-ico{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:26px;background:var(--signal-wash);color:var(--signal)}
.gate-ico svg{width:26px;height:26px}
.gate-card h2{font:700 calc(24px * var(--ts))/1.2 var(--display);margin:10px 0 6px}
.gate-card p{margin:0 0 8px;color:var(--ink-2)}
.gate-pack{font-weight:700;color:var(--signal)!important}
.gate-q{font:700 calc(26px * var(--ts))/1.2 var(--display);color:var(--ink)!important;margin:14px 0 12px!important}
.gate-opts{display:flex;gap:10px;justify-content:center}
.gate-opts button{flex:1;max-width:96px;padding:14px 0;border-radius:14px;border:1.5px solid var(--rule);background:var(--paper);font:700 calc(22px * var(--ts)) var(--display);text-align:center}
.gate-err{color:var(--danger)!important;font-weight:600;margin-top:12px!important}
.gate-back{margin-top:16px;color:var(--muted);font-weight:600}
/* Backstage */
.bs-body{padding:6px 16px 10px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.stats div{background:var(--sheet);border:1px solid var(--rule);border-radius:14px;padding:10px 12px}
.stats b{display:block;font:700 calc(24px * var(--ts))/1.1 var(--display)}
.stats small{font-size:calc(12.5px * var(--ts));color:var(--muted)}
.card{background:var(--sheet);border:1px solid var(--rule);border-radius:18px;padding:14px 16px;margin:12px 0}
.card h3{font:700 calc(18px * var(--ts))/1.25 var(--display);margin:4px 0 6px}
.card p{margin:0 0 8px}
.card.center{text-align:center;margin-top:24px}
.card.center svg{width:30px;height:30px;color:var(--muted)}
.rule{display:flex;gap:10px;align-items:flex-start;background:var(--amber-wash);border-radius:12px;padding:10px 12px;margin-top:8px}
.rule svg{color:var(--amber);margin-top:2px}
.rule p{margin:0}
.nx{margin:6px 0 0;padding-left:20px}
.nx li{margin:4px 0}
.safe{margin:6px 0 0;padding-left:20px}
.safe li{margin:6px 0}
.row-h{display:flex;align-items:center;justify-content:space-between;gap:10px}
.tips{list-style:none;margin:10px 0 6px;padding:0;display:flex;flex-direction:column;gap:10px}
.tips li b{display:block}
.tips li span{display:block;color:var(--ink-2);font-size:calc(14.5px * var(--ts))}
.chip{padding:7px 12px;border-radius:999px;border:1.5px solid var(--rule);background:var(--sheet);font-weight:600;font-size:calc(13.5px * var(--ts))}
.chip.on{background:var(--signal);border-color:var(--signal);color:var(--sheet)}
.price{flex:none;font-weight:800;color:var(--signal)}
.price.own{color:var(--muted);font-weight:600}
.contents{margin:0;padding-left:20px}
.contents li{margin:3px 0}
.owned{color:var(--signal);font-weight:700}
.buy-dim{position:fixed;inset:0;z-index:11;background:rgba(20,12,32,.5)}
.buy{position:fixed;left:0;right:0;bottom:0;z-index:12;background:var(--sheet);border-radius:24px 24px 0 0;padding:22px 20px calc(var(--sab) + 26px)}
.buy h2{font:700 calc(23px * var(--ts))/1.2 var(--display);margin:0 0 8px}
.buy p{margin:0 0 8px}
.buy .acts-row>*{flex:1;text-align:center;padding:13px}
.in{display:block;width:100%;font:16px/1.45 var(--sans);padding:10px 12px;border-radius:12px;border:1px solid var(--rule);background:var(--sheet);color:var(--ink);resize:vertical;margin-top:10px}
.in:focus{outline:2px solid var(--signal);outline-offset:-1px}
.qcard{background:var(--sheet);border:1px solid var(--rule);border-radius:16px;padding:12px 14px}
.qcard .q{margin:6px 0 8px;font-weight:600}
.spill{display:inline-block;font-size:calc(12px * var(--ts));font-weight:700;padding:3px 9px;border-radius:999px;background:var(--amber-wash);color:var(--amber)}
.spill.done{background:var(--signal-wash);color:var(--signal)}
.reply{margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--paper)}
.reply p{margin:4px 0 0}
.note-row{margin:8px 0 0;font-size:calc(14.5px * var(--ts))}
.note-row b{color:var(--signal);margin-right:4px}
.plan{background:var(--sheet);border:1.5px solid var(--rule);border-radius:16px;padding:12px 14px;margin:12px 0}
.plan.on{border-color:var(--signal)}
.plan b{font:700 calc(18px * var(--ts)) var(--display)}
.plan ul{margin:8px 0 0;padding-left:20px;color:var(--ink-2)}
@media (prefers-reduced-motion:reduce){.teacher{animation:none}}
`;

// Balletopia logo (a tutu with a sparkle, over a little stage), drawn on its plum tile: header mark, launch screen, icon
const LOGO_SVG = '<path d="M70 186 H170 M92 200 H148" fill="none" stroke="#FFF7FB" stroke-opacity="0.35" stroke-width="7" stroke-linecap="round"/><path d="M96 66 Q120 56 144 66 L134 110 Q162 114 188 126 L173 142 L157 132 L140 146 L120 134 L100 146 L83 132 L67 142 L52 126 Q78 114 106 110 Z" fill="none" stroke="#FFF7FB" stroke-width="13" stroke-linejoin="round"/><path d="M106 110 Q78 114 52 126 L67 142 L83 132 L100 146 L120 134 L140 146 L157 132 L173 142 L188 126 Q162 114 134 110 Z" fill="#FF8FB8"/><path d="M176 50 L181 63 L194 68 L181 73 L176 86 L171 73 L158 68 L171 63 Z" fill="#FFF7FB"/><path d="M86 166 H154" fill="none" stroke="#F7C948" stroke-width="7" stroke-linecap="round"/>';
const SETTINGS_SVG = `<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>`;
const THEME_IDS = ["ink", "sepia", "mint", "contrast", "slate", "night"];
const initTheme = THEME_IDS.includes(settings.theme) ? settings.theme : (Device.isUsingDarkAppearance() ? "night" : "ink");

// Portrait only (app-blueprints · portrait-only 1.0.0), generated from portrait-head.html by tools/portrait-snippet.js.
// Paste above buildHTML() and put ${PORTRAIT_HEAD} in the <head> of every page the app builds, right after the viewport
// <meta> and before any other <style> or <script>. Never edit it by hand: change portrait-head.html and regenerate.
const PORTRAIT_HEAD = [
  "<style>",
  "/* Portrait only (app-blueprints · portrait-only): sideways, <html> turns the other way and stays upright on the phone,",
  "   and <body> becomes the page's scroller inside it, so position:fixed parts (sheets, bars, toasts) stay put while it scrolls.",
  "   --sat --sab --sal --sar: the safe-area insets on the page's own top, bottom, left and right; --pvh --pvw: 1% of the",
  "   page's own height and width. Use them in place of env(safe-area-inset-*) and vh/vw, which follow the glass. */",
  "html{--sat:env(safe-area-inset-top,0px);--sab:env(safe-area-inset-bottom,0px);--sal:env(safe-area-inset-left,0px);--sar:env(safe-area-inset-right,0px);--pvh:1vh;--pvw:1vw}",
  "html[data-rot]{width:100vh;height:100vw;overflow:hidden;transform-origin:0 0;--pvh:1vw;--pvw:1vh}",
  "html[data-rot=\"90\"]{transform:rotate(-90deg) translateX(-100%);--sat:env(safe-area-inset-left,0px);--sab:env(safe-area-inset-right,0px);--sal:env(safe-area-inset-bottom,0px);--sar:env(safe-area-inset-top,0px)}",
  "html[data-rot=\"-90\"]{transform:rotate(90deg) translateY(-100%);--sat:env(safe-area-inset-right,0px);--sab:env(safe-area-inset-left,0px);--sal:env(safe-area-inset-top,0px);--sar:env(safe-area-inset-bottom,0px)}",
  "html[data-rot] body{box-sizing:border-box;height:100%;min-height:0;margin:0;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch}",
  "</style>",
  "<script>",
  "// Portrait only (app-blueprints · portrait-only). Scriptable can't lock its window's orientation and iOS doesn't let a",
  "// page lock it, so when the phone turns sideways <html> turns the other way (data-rot on <html>, the CSS above) and",
  "// stays upright on the phone, as if rotation were locked. While it's turned, the page still sees a portrait world:",
  "// touch and mouse coordinates, getBoundingClientRect(), elementFromPoint(), innerWidth/innerHeight and the window's",
  "// scrolling (scrollY, scrollTo, scroll events, document.scrollingElement) are all in the upright page's terms, so the",
  "// app's own code needs no changes. Runs first in <head>; ES5, no backticks, no template placeholders.",
  "(function () {",
  "  var W = window, D = document, H = D.documentElement;",
  "  if (W.__portrait) return;",
  "  function desc(o, k) { for (var p = o; p; p = Object.getPrototypeOf(p)) { var d = Object.getOwnPropertyDescriptor(p, k); if (d) return d; } return null; }",
  "  function reader(o, k) { var d = desc(o, k); return !d ? function () { return 0; } : d.get ? function () { return d.get.call(o); } : function () { return d.value; }; }",
  "  function def(o, k, d) { try { d.configurable = true; Object.defineProperty(o, k, d); return true; } catch (e) { return false; } }",
  "  var real = {",
  "    w: reader(W, 'innerWidth'), h: reader(W, 'innerHeight'),",
  "    angle: function () {",
  "      var a = W.screen && screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle : (typeof W.orientation === 'number' ? W.orientation : 0);",
  "      return ((a % 360) + 360) % 360;",
  "    }",
  "  };",
  "  var rot = '', pos = 0, busy = false;",
  "  var seGet = (desc(D, 'scrollingElement') || {}).get, stD = desc(Element.prototype, 'scrollTop') || desc(H, 'scrollTop');",
  "  var sX = reader(W, 'scrollX'), sY = reader(W, 'scrollY'), wScrollTo = W.scrollTo, wScrollBy = W.scrollBy;",
  "  function docScroller() { return (seGet && seGet.call(D)) || H; }",
  "  function scroller() { return rot && D.body ? D.body : docScroller(); }",
  "  // a point on the glass → the same point on the upright page, and back",
  "  function pt(x, y) { var w = real.w(), h = real.h(); return rot === '90' ? { x: h - y, y: x } : rot === '-90' ? { x: y, y: w - x } : { x: x, y: y }; }",
  "  function glass(x, y) { var w = real.w(), h = real.h(); return rot === '90' ? { x: y, y: h - x } : rot === '-90' ? { x: w - y, y: x } : { x: x, y: y }; }",
  "  function rect(x, y, w, h) { return W.DOMRect ? new DOMRect(x, y, w, h) : { x: x, y: y, left: x, top: y, width: w, height: h, right: x + w, bottom: y + h }; }",
  "",
  "  // touches and clicks arrive in the page's terms",
  "  function turnEvents(proto) {",
  "    if (!proto) return;",
  "    var cx = desc(proto, 'clientX'), cy = desc(proto, 'clientY'), px = desc(proto, 'pageX'), py = desc(proto, 'pageY');",
  "    if (!cx || !cx.get || !cy || !cy.get) return;",
  "    var at = function (e) { return pt(cx.get.call(e), cy.get.call(e)); };",
  "    def(proto, 'clientX', { enumerable: true, get: function () { return rot ? at(this).x : cx.get.call(this); } });",
  "    def(proto, 'clientY', { enumerable: true, get: function () { return rot ? at(this).y : cy.get.call(this); } });",
  "    if (px && px.get) def(proto, 'pageX', { enumerable: true, get: function () { return rot ? at(this).x + D.body.scrollLeft : px.get.call(this); } });",
  "    if (py && py.get) def(proto, 'pageY', { enumerable: true, get: function () { return rot ? at(this).y + D.body.scrollTop : py.get.call(this); } });",
  "  }",
  "  turnEvents(W.MouseEvent && MouseEvent.prototype);",
  "  turnEvents(W.Touch && Touch.prototype);",
  "",
  "  // boxes and hit-testing in the page's terms",
  "  var gbr = Element.prototype.getBoundingClientRect;",
  "  Element.prototype.getBoundingClientRect = function () {",
  "    var r = gbr.apply(this, arguments);",
  "    if (!rot) return r;",
  "    var w = real.w(), h = real.h();",
  "    return rot === '90' ? rect(h - r.bottom, r.left, r.height, r.width) : rect(r.top, w - r.right, r.height, r.width);",
  "  };",
  "  var efp = D.elementFromPoint;",
  "  if (efp) D.elementFromPoint = function (x, y) { if (rot) { var g = glass(x, y); x = g.x; y = g.y; } return efp.call(D, x, y); };",
  "",
  "  // the window's size and scrolling are the page's",
  "  def(W, 'innerWidth', { get: function () { return rot ? real.h() : real.w(); } });",
  "  def(W, 'innerHeight', { get: function () { return rot ? real.w() : real.h(); } });",
  "  def(W, 'scrollY', { get: function () { return rot ? D.body.scrollTop : sY(); } });",
  "  def(W, 'pageYOffset', { get: function () { return rot ? D.body.scrollTop : sY(); } });",
  "  def(W, 'scrollX', { get: function () { return rot ? D.body.scrollLeft : sX(); } });",
  "  def(W, 'pageXOffset', { get: function () { return rot ? D.body.scrollLeft : sX(); } });",
  "  W.scrollTo = W.scroll = function () { return rot ? D.body.scrollTo.apply(D.body, arguments) : wScrollTo.apply(W, arguments); };",
  "  W.scrollBy = function () { return rot ? D.body.scrollBy.apply(D.body, arguments) : wScrollBy.apply(W, arguments); };",
  "  if (seGet) def(D, 'scrollingElement', { get: function () { return scroller(); } });",
  "  if (stD && stD.get) def(H, 'scrollTop', { get: function () { return rot ? D.body.scrollTop : stD.get.call(H); }, set: function (v) { if (rot) D.body.scrollTop = v; else stD.set.call(H, v); } });",
  "",
  "  // the body's scroll is the window's: relay it, and remember where the reader is so a turn keeps the place",
  "  D.addEventListener('scroll', function (e) {",
  "    if (busy) return;",
  "    var s = scroller();",
  "    if ((real.w() > real.h()) === !!rot && (e.target === D || e.target === s)) pos = s.scrollTop;   // not mid-turn",
  "    if (rot && e.target === D.body) { busy = true; try { D.dispatchEvent(new Event('scroll', { bubbles: true })); } catch (x) {} busy = false; }",
  "  }, true);",
  "",
  "  function apply() {",
  "    var a = real.angle(), side = real.w() > real.h() && (a === 90 || a === 270), r = side ? (a === 90 ? '90' : '-90') : '';",
  "    if (r === rot) return;",
  "    var keep = pos;",
  "    rot = r;",
  "    if (r) H.setAttribute('data-rot', r); else H.removeAttribute('data-rot');",
  "    // turned, the window itself must not stay scrolled (it would shift the whole turned page off the glass): the body scrolls",
  "    var put = function () { if (!D.body) return; busy = true; if (rot) { wScrollTo.call(W, 0, 0); D.body.scrollTop = keep; } else wScrollTo.call(W, 0, keep); busy = false; pos = keep; };",
  "    put();",
  "    if (W.requestAnimationFrame) requestAnimationFrame(put);",
  "  }",
  "  W.__portrait = { apply: apply, real: real, rot: function () { return rot; }, scroller: scroller, toPage: pt, toGlass: glass };",
  "  // shared names other blueprints read (pull to refresh): the page's scroll position and a touch's point on the page",
  "  W.__scrollTop = function () { return scroller().scrollTop; };",
  "  W.__touchPoint = function (t) { return { x: t.clientX, y: t.clientY }; };",
  "  apply();",
  "  W.addEventListener('resize', apply);",
  "  W.addEventListener('orientationchange', function () { apply(); setTimeout(apply, 120); });",
  "  if (W.screen && screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', apply);",
  "})();",
  "</script>",
].join('\n');

const buildHTML = () => `<!doctype html><html data-theme="${initTheme}" data-font="${settings.font === "serif" ? "serif" : "sans"}" style="--ts:${+settings.textSize || 1}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
${PORTRAIT_HEAD}
<script>
// What's happening: every line Scriptable logs (start-up, files, updates, AI) arrives here, for the console and Copy
window.__logs = [];
window.__log = function (line) { window.__logs.push(line); if (window.__logs.length > 400) window.__logs.shift(); if (window.__onLog) window.__onLog(line); };
window.__bridge = function (m) { var url = "balletopia://a?d=" + encodeURIComponent(JSON.stringify(m)); if (window.__hostBridge) window.__hostBridge(url); else location.href = url; };
</script>
<style>${CSS}</style></head><body class="d-${["compact", "tiny"].includes(settings.density) ? settings.density : "comfortable"}">
<div class="splash" id="splash" role="img" aria-label="Balletopia. Little dancers. Big dreams.">
  <div class="spIcon"><svg viewBox="0 0 240 240" aria-hidden="true">
    <path class="spFrame" d="M70 186 H170 M92 200 H148"></path>
    <path class="spDraw" pathLength="100" d="M96 66 Q120 56 144 66 L134 110 Q162 114 188 126 L173 142 L157 132 L140 146 L120 134 L100 146 L83 132 L67 142 L52 126 Q78 114 106 110 Z"></path>
    <path class="spPop" d="M106 110 Q78 114 52 126 L67 142 L83 132 L100 146 L120 134 L140 146 L157 132 L173 142 L188 126 Q162 114 134 110 Z"></path>
    <path class="spDetail" d="M176 50 L181 63 L194 68 L181 73 L176 86 L171 73 L158 68 L171 63 Z"></path>
    <path class="spSweep" d="M86 166 H154"></path>
  </svg></div>
  <div class="spWord">Ballet<span>opia</span></div>
  <div class="spTag">Little dancers. Big dreams.</div>
</div>
<header id="top"></header>
<main id="view"><div class="loading" id="bootload" role="status"><div class="embers" aria-hidden="true"><i></i><i></i><i></i></div><b class="ld-t">Getting the Studio ready…</b>
  <div class="slow"><p class="ld-m">This is taking longer than usual.</p><div class="ld-acts"><button class="sm primary" data-boot="retry">Try again</button><button class="sm" data-boot="log">Show what's happening</button></div></div>
  <div class="ld-log" hidden><pre></pre><button class="sm" data-boot="copy">Copy</button></div></div></main>
<nav id="tabs" aria-label="Studio" hidden></nav>
<div id="gate" aria-label="Grown-ups only"></div>
<div id="logsheet" class="sheet" aria-label="What's happening"></div>
<div id="aisheet" class="sheet" aria-label="AI settings"></div>
<div id="cfgsheet" class="sheet" aria-label="Settings"></div>
<div id="bpabout" aria-hidden="true"></div>
<div id="toast" role="status"></div>
<script>
// Launch screen (app-blueprints · launch-screen 1.0.2): first, self-contained
(function () {
  var sp = document.getElementById("splash");
  if (!sp) return;
  function gone() { sp.classList.add("gone"); sp.setAttribute("aria-hidden", "true"); }
  sp.addEventListener("click", gone);   // tap to skip
  setTimeout(gone, 2900);               // out of the page once the CSS fade is done
})();
window.__LOGO = ${JSON.stringify(LOGO_SVG)};
window.__SETTINGS = ${JSON.stringify(SETTINGS_SVG)};
// The page goes on screen first; Scriptable hands over the data once it has read it.
window.__parts = [];
window.__bootNote = function (title, detail) {   // start-up failed or stalled: say so, with Try again and the log open
  var b = document.getElementById("bootload"); if (!b) return;
  b.classList.add("stuck");
  b.querySelector(".ld-t").textContent = title;
  b.querySelector(".ld-m").textContent = detail ? "Try again, or copy what happened and send it on. If it keeps happening, run Balletopia Installer once more." : "This is taking longer than usual.";
  if (detail) showBootLog();
};
function showBootLog() {
  var box = document.querySelector("#bootload .ld-log"), pre = box.querySelector("pre");
  box.hidden = false; pre.textContent = window.__logs.join("\\n") || "Nothing logged yet."; pre.scrollTop = pre.scrollHeight;
  window.__onLog = function (line) { if (window.__booted) return; pre.textContent = window.__logs.join("\\n"); pre.scrollTop = pre.scrollHeight; };
  window.__bridge({ type: "startlog", req: "boot-log" });
}
window.__done = function (req, ok, txt) {   // until the app's own bridge takes over: the start-up log's earlier lines
  if (req !== "boot-log" || window.__booted) return;
  var pre = document.querySelector("#bootload .ld-log pre"); if (!pre) return;
  var now = window.__logs.join("\\n"); pre.textContent = (txt || "") + (now && txt.indexOf(now) < 0 ? "\\n" + now : ""); pre.scrollTop = pre.scrollHeight;
};
document.addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("[data-boot]") : null; if (!b || window.__booted) return;
  if (b.dataset.boot === "retry") { window.__bridge({ type: "reboot" }); b.textContent = "Trying…"; setTimeout(function () { b.textContent = "Try again"; }, 3000); }
  if (b.dataset.boot === "log") showBootLog();
  if (b.dataset.boot === "copy") window.__bridge({ type: "copy", text: document.querySelector("#bootload .ld-log pre").textContent });
});
setTimeout(function () { if (!window.__booted) window.__bootNote("Still loading…"); }, 25000);
document.addEventListener("visibilitychange", function () {   // coming back into view: redraw
  if (document.visibilityState !== "visible") return;
  var d = document.documentElement; d.style.transform = "translateZ(0)"; void d.offsetHeight; d.style.transform = "";
});
window.__boot = function (st) {
  if (window.__booted) return;
  if (!st.packs || !st.packs.length) st.packs = [].concat.apply([], window.__parts);
  window.__parts = [];
  window.__booted = true; window.__INIT = st;
  requestAnimationFrame(function () {   // make WebKit draw again once the data is in (helps if the window came up black)
    var d = document.documentElement; d.style.transform = "translateZ(0)"; void d.offsetHeight;
    requestAnimationFrame(function () { d.style.transform = ""; });
  });
  (${clientApp.toString()})();
};</script>
</body></html>`;

// ---------- home-screen widget: Balletopia's content for the shared frame below ----------
// The dancer's level and XP, today's lesson, the next outfit and lessons done. Never a price, a locked pack or a name.
function widgetSnapshot() {
  const t = todaysLesson(), nx = nextOutfit(data.xp);
  return { xp: data.xp, level: levelOf(data.xp), done: lessonsDone(), today: t ? { id: t.id, title: t.title, pack: (packById(t.pack) || {}).title || "" } : null,
    next: nx ? { label: nx.label, need: nx.cost - data.xp } : null, at: Date.now() };
}
async function widgetModel(param, family) {
  const d = dataLoaded ? widgetSnapshot() : (readWidget() || widgetSnapshot());
  const base = URLScheme.forRunningScript();
  const link = q => `${base}${base.includes("?") ? "&" : "?"}${q}`;
  const rows = [];
  if (d.today) rows.push({ icon: "▶︎", text: "Today: " + d.today.title, sub: `${LESSON_MIN} min · Teacher Ana`, url: link("lesson=today") });
  rows.push(d.next ? { icon: "✨", text: `${d.next.need} XP to the ${d.next.label.toLowerCase()}` } : { icon: "✨", text: "Every outfit unlocked" });
  rows.push({ icon: "★", text: d.done === 1 ? "1 lesson done" : `${d.done} lessons done` });
  return { kicker: "Level " + d.level, value: d.xp, caption: "XP", rows, url: d.today ? link("lesson=today") : "",
    footer: d.today ? "Tap to dance today’s lesson" : "", accessory: { glyph: "★", value: d.xp, inline: `Balletopia: Level ${d.level} · ${d.xp} XP` } };
}

// ───────── Widget ─────────
// Shared widget frame (github.com/gadominas/app-blueprints › blueprints/widgets.md).
// An app changes only WIDGET and widgetModel(); everything below WB is the same in every app.
const WIDGET = {
  name: ['Ballet', 'opia'],               // as on the launch screen: plain part, highlighted part, optional rest
  accent: '#FF8FB8',                      // the logo's focal colour (the launch screen's --sp-accent)
  icon: REPO_RAW + 'docs/icon-1024.png',  // the app icon, cached on the phone after the first fetch
  words: { open: 'Tap to open', nothing: 'Nothing to show yet.', updated: 'Updated', yesterday: 'yesterday' },   // in the app's language
}
// Brand colours, the same in every app and in light and dark mode: the logo tile's ground and lines.
const WB = { ground: '#0E1116', raised: '#171B22', ink: '#F6F7F9', ink2: '#C9CED6', muted: '#9AA3AE', good: '#2DD4BF', warn: '#FBBF24' };
const wfm = FileManager.local();
const wPath = (n) => wfm.joinPath(wfm.documentsDirectory(), APP_ID + '-' + n);

// What the widget shows is saved by the app and only read by the widget: fast, offline, no sign-in.
function saveWidget(data) {
  try { wfm.writeString(wPath('widget.json'), JSON.stringify(Object.assign({}, data, { at: Date.now() }))); }
  catch (e) { console.log('Widget: not saved: ' + e); }
}
function readWidget() {
  try { const p = wPath('widget.json'); return wfm.fileExists(p) ? JSON.parse(wfm.readString(p)) : null; }
  catch (e) { return null; }
}

// Tones: ink, soft, muted, accent, good, warn, or a hex colour.
const wColor = (c, a = 1) => {
  const k = c === 'soft' ? 'ink2' : c;
  return new Color(k === 'accent' ? WIDGET.accent : (WB[k] || k), a);
};
// Rounded system fonts, falling back to the plain system font on older Scriptable versions.
function wFont(weight, size) {
  const name = { bold: 'boldRoundedSystemFont', semi: 'semiboldRoundedSystemFont', med: 'mediumRoundedSystemFont' }[weight] || 'regularRoundedSystemFont';
  if (typeof Font[name] === 'function') return Font[name](size);
  return weight === 'bold' ? Font.boldSystemFont(size) : weight === 'semi' ? Font.semiboldSystemFont(size) : weight === 'med' ? Font.mediumSystemFont(size) : Font.systemFont(size);
}
function wText(stack, s, size, weight, tone, lines = 1) {
  const t = stack.addText(String(s));
  t.font = wFont(weight, size);
  t.textColor = wColor(tone);
  t.lineLimit = lines;
  if (lines === 1) t.minimumScaleFactor = 0.75;
  return t;
}
function wWhen(ts) {
  const d = new Date(ts), now = new Date(), f = new DateFormatter();
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const ago = Math.round((day(now) - day(d)) / 864e5);
  if (ago === 1) return WIDGET.words.yesterday;
  f.dateFormat = ago === 0 ? 'HH:mm' : 'd MMM';
  return f.string(d);
}

// The app's logo tile, from the repository's icon, cached per app version; a monogram until then.
async function widgetIcon() {
  const p = wPath('widget-icon-' + VERSION + '.png');
  try {
    if (wfm.fileExists(p)) return wfm.readImage(p);
    const r = new Request(WIDGET.icon);
    r.timeoutInterval = 8;
    const dc = new DrawContext();
    dc.size = new Size(96, 96); dc.opaque = false; dc.respectScreenScale = false;
    dc.drawImageInRect(await r.loadImage(), new Rect(0, 0, 96, 96));
    const img = dc.getImage();
    const dir = wfm.documentsDirectory();
    wfm.listContents(dir).filter((f) => f.startsWith(APP_ID + '-widget-icon-')).forEach((f) => { try { wfm.remove(wfm.joinPath(dir, f)); } catch (e) {} });
    wfm.writeImage(p, img);
    return img;
  } catch (e) {
    return widgetMonogram();
  }
}
function widgetMonogram() {
  const dc = new DrawContext();
  dc.size = new Size(96, 96); dc.opaque = false; dc.respectScreenScale = false;
  dc.setFillColor(wColor('raised')); dc.fillRect(new Rect(0, 0, 96, 96));
  dc.setFont(wFont('bold', 54)); dc.setTextColor(wColor('accent')); dc.setTextAlignedCenter();
  dc.drawTextInRect(WIDGET.name.join('').charAt(0), new Rect(0, 14, 96, 70));
  return dc.getImage();
}

// Rows that fit: a line counts 1, a sub line 0.8; medium holds 5.5 (3 rows at most), large 12 (6 at most).
function wFit(rows, budget, max) {
  const out = [];
  let used = 0;
  for (const r of rows || []) {
    const n = (r.lines || 1) + (r.sub ? 0.8 : 0);
    if (out.length >= max || used + n > budget + 1e-9) break;   // 1e-9: 3 + 5 × 1.8 must still fit in 12
    used += n;
    out.push(r);
  }
  return out;
}
function wRows(stack, rows) {
  rows.forEach((r, i) => {
    if (i) stack.addSpacer(5);
    const row = stack.addStack();
    row.topAlignContent(); row.spacing = 6;
    if (r.url) row.url = r.url;
    if (r.icon) { const ic = row.addStack(); ic.size = new Size(15, 0); wText(ic, r.icon, 11.5, 'reg', 'ink'); }
    const tx = row.addStack();
    tx.layoutVertically();
    wText(tx, r.text, 12.5, r.lines ? 'reg' : 'med', r.tone || (r.lines ? 'soft' : 'ink'), r.lines || 1);
    if (r.sub) wText(tx, r.sub, 11, 'reg', 'muted');
  });
}

async function renderWidget(m) {
  const fam = config.widgetFamily || 'medium';
  const w = new ListWidget();
  w.url = m.url || URLScheme.forRunningScript();
  w.refreshAfterDate = new Date(Date.now() + cfg('widgetRefreshMin') * 60e3);
  if (fam.startsWith('accessory')) return renderAccessory(w, fam, m);
  const small = fam === 'small', medium = fam === 'medium', large = !small && !medium;
  const g = new LinearGradient();
  g.colors = [wColor('raised'), wColor('ground')]; g.locations = [0, 1];
  g.startPoint = new Point(0, 0); g.endPoint = new Point(0, 1);
  w.backgroundGradient = g;
  w.setPadding(14, 14, 14, 14);

  // 1. Header: logo tile, name (highlighted part in the accent), badge
  const hd = w.addStack();
  hd.centerAlignContent();
  const icon = hd.addImage(await widgetIcon());
  const is = small ? 18 : 20;
  icon.imageSize = new Size(is, is); icon.cornerRadius = is * 0.225;
  hd.addSpacer(6);
  WIDGET.name.forEach((part, i) => {
    if (!part) return;
    const t = hd.addText(part);
    t.font = wFont('bold', small ? 13 : 14); t.textColor = wColor(i === 1 ? 'accent' : 'ink'); t.lineLimit = 1;
  });
  hd.addSpacer();
  if (m.badge && !small) {
    const b = hd.addStack();
    b.setPadding(2, 7, 2, 7); b.cornerRadius = 8;
    b.backgroundColor = wColor(m.badgeTone || 'accent', 0.16);
    wText(b, m.badge, 11.5, 'semi', m.badgeTone || 'accent');
  }
  w.addSpacer(small ? 8 : 10);

  // Empty state: what to do next, never an error
  if (m.empty) {
    wText(w, m.empty, 13, 'semi', 'soft', 3);
    w.addSpacer();
    wText(w, m.footer || WIDGET.words.open, 11, 'reg', 'muted');
    Script.setWidget(w);
    return;
  }

  // 2. Hero: kicker, then a big value with its caption, or a title with its caption
  const body = w.addStack();
  body.topAlignContent();
  const left = body.addStack();
  left.layoutVertically();
  if (medium) left.size = new Size(136, 0);
  if (m.kicker) wText(left, m.kicker, 11, 'semi', m.kickerTone || 'accent');
  if (m.value != null && m.value !== '') {
    wText(left, m.value, small ? 40 : 42, 'bold', m.valueTone || 'ink');
    if (m.caption) wText(left, m.caption, 13, 'semi', 'ink');
  } else {
    if (m.title) wText(left, m.title, small ? 16 : 18, 'bold', 'ink', 2);
    if (m.caption) { left.addSpacer(2); wText(left, m.caption, 12, 'reg', 'soft', 2); }
  }

  // 3. Rows: beside the hero on medium, under it on large, none on small
  const rows = m.rows || [];
  if (medium && wFit(rows, 5.5, 3).length) {
    body.addSpacer(12);
    const right = body.addStack();
    right.layoutVertically();
    wRows(right, wFit(rows, 5.5, 3));
  }
  body.addSpacer();
  if (large && wFit(rows, 12, 6).length) { w.addSpacer(14); wRows(w, wFit(rows, 12, 6)); }

  // 4. Footer: one muted line; amber when the data is stale. Small shows the badge here if there's no footer.
  w.addSpacer();
  const ft = small ? (m.footer || m.badge) : m.footer;
  if (ft) wText(w, (m.stale ? '⟳ ' : '') + ft, 11, 'reg', m.stale ? 'warn' : 'muted');
  Script.setWidget(w);
}

// Lock Screen: iOS tints these, so text only, no colours or logo.
function renderAccessory(w, fam, m) {
  const name = WIDGET.name.join('');
  const a = m.accessory || {};
  const hasValue = m.value != null && m.value !== '';
  const hero = m.empty || (hasValue ? (m.value + ' ' + (m.caption || '')).trim() : (m.title || ''));
  if (fam === 'accessoryInline') {
    w.addText(a.inline || (hero ? name + ': ' + hero : name));
  } else if (fam === 'accessoryCircular') {
    w.addAccessoryWidgetBackground = true;
    const c = w.addStack();
    c.layoutVertically(); c.centerAlignContent();
    const gl = c.addText(a.glyph || name.charAt(0)); gl.font = Font.systemFont(11); gl.centerAlignText();
    const v = c.addText(String(a.value != null ? a.value : hasValue ? m.value : '–'));
    v.font = wFont('bold', 20); v.minimumScaleFactor = 0.5; v.centerAlignText();
  } else {
    const lines = [
      [[name, m.badge || m.kicker].filter(Boolean).join(' · '), 'semi', 12],
      [hero, 'bold', 15],
      [m.empty ? '' : hasValue ? (m.footer || '') : (m.caption || m.footer || ''), 'reg', 12],
    ];
    lines.forEach(([s, wt, size]) => { if (!s) return; const t = w.addText(s); t.font = wFont(wt, size); t.lineLimit = 1; t.minimumScaleFactor = 0.7; });
  }
  Script.setWidget(w);
}

// Widget runs come here and only here: no WebView, Alert or QuickLook may be built or presented.
async function runWidget() {
  const name = WIDGET.name.join('');
  let m = null;
  try { m = await widgetModel(args.widgetParameter || '', config.widgetFamily || 'medium'); }
  catch (e) { console.error('Widget model: ' + e); }
  if (!m) m = { empty: WIDGET.words.nothing };
  if (config.runsInNativeShell) {   // 1.2.0: a native shell draws the frame itself; it takes the model (In a native shell)
    const W = WIDGET.words;
    Script.setWidget(JSON.parse(JSON.stringify({ frame: 1, name: WIDGET.name, accent: WIDGET.accent,
      words: { open: W.open, nothing: W.nothing, updated: W.updated, yesterday: W.yesterday },
      staleMin: cfg('widgetStaleMin'), refreshMin: cfg('widgetRefreshMin'), model: m })));
    return;
  }
  try {
    if (m.at && !m.empty && Date.now() - m.at > cfg('widgetStaleMin') * 60e3) {
      m.stale = true;
      m.footer = WIDGET.words.updated + ' ' + wWhen(m.at);
    }
    await renderWidget(m);
  } catch (e) {
    console.error('Widget render: ' + e);
    const w = new ListWidget();
    w.backgroundColor = wColor('ground');
    w.url = URLScheme.forRunningScript();
    wText(w, name, 14, 'bold', 'ink');
    w.addSpacer(4);
    wText(w, WIDGET.words.open, 12, 'reg', 'muted');
    Script.setWidget(w);
  }
}
// ───────── end of Widget ─────────


// ---------- run ----------
// A run marks itself as open while its window is on screen. A new run waits at most 1.5 s for an older
// window to close, then opens anyway: it must never refuse to open (safe-startup recipe).
const lockFm = FileManager.local();
const RUN_LOCK = lockFm.joinPath(lockFm.temporaryDirectory(), APP_ID + '-running');
let lockTimer = null;
const lockAge = () => { try { return lockFm.fileExists(RUN_LOCK) ? Date.now() - Number(lockFm.readString(RUN_LOCK)) : Infinity; } catch (e) { return Infinity; } };
const pause = (ms) => new Promise(r => Timer.schedule(ms, false, r));
async function waitForOtherWindow() {
  for (let waited = 0; lockAge() < 2500 && waited < 1500; waited += 300) await pause(300);
}
function holdLock() {
  const beat = () => { try { lockFm.writeString(RUN_LOCK, String(Date.now())); } catch (e) {} };
  beat(); lockTimer = Timer.schedule(1000, true, beat);
}
function releaseLock() {
  if (lockTimer) { lockTimer.invalidate(); lockTimer = null; }
  try { if (lockFm.fileExists(RUN_LOCK)) lockFm.remove(RUN_LOCK); } catch (e) {}
}
// Talks to the page with a time limit, so a stuck page can't stall the app.
const ev = (js, ms = 20000) => Promise.race([
  wv.evaluateJavaScript(js, false),
  pause(ms).then(() => { throw new Error("the page didn't respond in " + ms / 1000 + " s"); }),
]);

const boot = { running: false, done: false, isClosed: () => false };
async function bootApp(isClosed) {
  boot.running = true; boot.isClosed = isClosed;
  try { await bootSteps(isClosed); } finally { boot.running = false; }
}
async function bootSteps(isClosed) {
  const t0 = Date.now();
  startLog(`Balletopia ${VERSION}: reading data`);
  await loadData();
  startLog(`data read in ${((Date.now() - t0) / 1000).toFixed(1)} s: ${lessonsDone()} lessons danced, ${data.owned.length} packs, ages ${AGE_LABEL[data.child.age]}${loadIssues.length ? "; missing: " + loadIssues.join(", ") : ""}`);
  if (isClosed()) return;
  const st = clientState(), packs = st.packs;
  st.packs = [];
  for (let i = 0; i < packs.length; i += 3) await ev(`window.__parts.push(${safeJSON(packs.slice(i, i + 3))})`);   // in pieces: one huge message can stall WebKit
  startLog("data handed to the page");
  await ev(`window.__boot(${safeJSON(st)})`);
  boot.done = true;
  saveWidget(widgetSnapshot());   // widgets Step 5: after the app loads its data, so the widget is current from the first open
  let seen = "";
  try { seen = await ev(`document.visibilityState + ", " + innerWidth + "x" + innerHeight + ", splash " + (document.getElementById("splash") || {}).className`, 5000); } catch (e) { seen = String(e.message || e); }
  startLog(`screen ready in ${((Date.now() - t0) / 1000).toFixed(1)} s (page: ${seen})`);
  if (loadIssues.length) toast("Some of your data is still coming from iCloud. Nothing will be saved until you reopen Balletopia.");
  else if (loadRepaired.length) toast("Some of your data couldn't be read, so Balletopia kept a copy and started it fresh.");
  handleLinks().catch(e => toast(errText(e)));   // Shortcuts' "lesson", or the widget's lesson row
  // Deferred work, once the first screen is drawn: updates, then the widget's icon. No refresh of its own (no server).
  Timer.schedule(3500, false, () => {
    if (isClosed() || updateChecked) return;
    updateChecked = true;
    checkForUpdate().then(u => { pendingUpdate = u; offerUpdate(); }).catch(() => {});
  });
  Timer.schedule(6000, false, () => { widgetIcon(); });
}

async function main() {
  await waitForOtherWindow();
  buildWebView();
  // A page built before its window is on screen can stay black on some iPhones (the page runs, nothing is drawn).
  // So: show an empty window in the app's ground colour first, then build the real page inside it while it's visible.
  await wv.loadHTML('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:#24183A"></body></html>');
  const presented = wv.present(true);
  holdLock();
  await pause(300);                          // let the window finish appearing
  startLog("window on screen");
  await Promise.race([wv.loadHTML(buildHTML()), pause(15000)]);   // the launch screen, drawn on screen
  logHook = line => { if (wv) wv.evaluateJavaScript(`window.__log && window.__log(${safeJSON(line)})`, false).catch(() => {}); };
  let closed = false;
  presented.then(() => { closed = true; releaseLock(); });
  bootApp(() => closed).catch(e => {         // runs beside the window: closing it never waits on this
    startLog("start-up failed: " + (e.message || e));
    let log = "";
    try { log = FileManager.local().readString(LOG_PATH).split("\n").slice(-12).join("\n"); } catch (x) {}
    if (!closed) wv.evaluateJavaScript(`window.__bootNote("Balletopia couldn't open", ${safeJSON(log)})`, false).catch(() => {});
  });
  presented.then(() => { logHook = null; });
  await presented;
  closed = true;
  releaseLock();
  saveAll();                                 // skips data that was never read
  if (dataLoaded) saveWidget(widgetSnapshot());
}

// Settings are loaded at the top of the script (load("settings")), before every branch: app and widget runs both use the saved choices.
if (config.runsInWidget || config.runsInAccessoryWidget) {
  await loadData();
  await runWidget();             // never builds or presents a WebView, Alert or QuickLook
} else {
  await main();
}
Script.complete();
