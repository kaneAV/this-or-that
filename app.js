const $ = (s) => document.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

let answers = store.get("tot-answers", []);
const champions = store.get("tot-champions", []); // from the old bracket mode; only still listed in the report
let muted = store.get("tot-muted", false);
let mode = { deck: null };
let current = null, upcoming = null, flipped = false, busy = false, renderToken = 0, hoverSide = null, shownAt = 0;

// Content files may repeat an entry; keep the first so pairs never show the same thing twice.
const firstOnly = (arr, key) => { const seen = new Set(); return arr.filter((x) => { const k = key(x); return !seen.has(k) && seen.add(k); }); };
for (const P of Object.values(POOLS)) P.items = firstOnly(P.items, (i) => i[0]);
FIXED.splice(0, FIXED.length, ...firstOnly(FIXED, (f) => f[1] + "|" + f[2]));
TAKES.splice(0, TAKES.length, ...firstOnly(TAKES, (t) => t));

{ // answers saved before v1.4 lack the section of trait-less questions; recover it from the question text
  const secByPair = new Map(FIXED.filter((f) => !f[0]).map((f) => [f[1] + "|" + f[2], f[3] || "big"]));
  for (const a of answers) if (!a.axis && !a.pool && a.kind !== "take" && !a.sec) a.sec = secByPair.get(a.a + "|" + a.b);
}
const FIXED_SECS = Object.keys(SECTION);
const SPLIT_TITLE = new Set(["songs", "albums", "books", "lovesongs", "oliviasongs"]); // "Title – Artist/Author" shown on two lines
const SCENARIO_SECS = new Set(["lovescen", "everyday", "button", "friendscen", "leaderwi", "gametakes", "unpopular", "haveyouever"]);
const TIMED = { gut: 5000, lightning: 3000 }; // timed decks: no pick in time = skipped, it comes back later
let answerTimer;
const VINYL = new Set(["songs", "albums", "lovesongs", "oliviasongs"]); // shown as sleeve + vinyl; songs also play previews
const RANK_LABEL = { lovelang: "Love language ranking (share of head-to-heads won)", partner: "Partner priorities ranking (share of head-to-heads won)",
  redflags: "Dealbreaker ranking (which red flags weigh most)", greenflags: "Green-flag ranking (what wins them over most)",
  friendrole: "Friend-group role ranking", compliments: "Compliments that would mean most (how they want to be seen)", stings: "What would hurt most to hear (sore spots)",
  crushtexts: "Texts they'd most want from a crush", crushmoments: "Moments they'd most want with a crush", lovesigns: "What convinces them someone likes them",
  smalljoys: "Small joys that hit hardest", fears: "Small fears that hit hardest" };
function tagRanking(pool) { // [[tag, wins, appearances]] best first
  return Object.entries(poolStats(pool).tag).map(([t, [w, n]]) => [t, w, n]).sort((x, y) => y[1] / y[2] - x[1] / x[2] || y[2] - x[2]);
}
const secOf = (f) => (f[0] ? AX[f[0]][3] : f[3] || "big"); // FIXED entry: [axis, a, b, section for axis-less ones]
const keyOf = (q) => (q.kind === "take" ? "take|" + q.q : q.a + "|" + q.b);
const itemOf = (pool, name) => POOLS[pool] && POOLS[pool].items.find((i) => i[0] === name);
const deckOf = (q) => q.pool || (q.kind === "take" ? "takes" : q.axis ? AX[q.axis][3] : q.sec || "big");
const deckLabel = (id) => (id === "mix" ? "Mix everything" : POOLS[id] ? POOLS[id].label : SECTION[id]);

// ---------- questions ----------
function fixedCandidates(secs, asked) {
  const out = [];
  for (const f of FIXED) {
    const [axis, a, b] = f, sec = secOf(f);
    if (!secs.includes(sec) || asked.has(a + "|" + b)) continue;
    const cut = SCENARIO_SECS.has(sec) ? a.indexOf(": ") : -1; // "Situation: choice A|choice B" puts the situation in the prompt
    out.push(cut > 0
      ? { cat: PROMPT[sec], prompt: a.slice(0, cut), show: { [a]: a[cut + 2].toUpperCase() + a.slice(cut + 3) }, a, b, axis, sec, pool: null }
      : { cat: SECTION[sec], prompt: PROMPT[sec] || "Would you rather…", a, b, axis, sec, pool: null });
  }
  if (secs.includes("takes")) for (const s of TAKES) if (!asked.has("take|" + s)) out.push({ kind: "take", cat: SECTION.takes, prompt: s, q: s, a: "Agree", b: "Disagree", axis: null, pool: null });
  return out;
}
// Each option category has a fixed, finite set of pairs: pairs you already answered come first (so earlier
// progress counts), then a seeded list that is the same on every launch, with every option appearing about equally.
function seeded(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h += 0x6d2b79f5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pairKey = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
const PAIR_SETS = {};
function pairSet(pool) {
  if (PAIR_SETS[pool]) return PAIR_SETS[pool];
  const items = POOLS[pool].items, byName = new Map(items.map((i) => [i[0], i])), rnd = seeded(pool), places = POOLS.places.items;
  const seen = new Set(), out = [];
  const add = (a, b, base) => {
    const k = pairKey(a, b);
    if (a === b || seen.has(k)) return;
    seen.add(k);
    out.push({ a, b, ta: (byName.get(a) || [])[1], tb: (byName.get(b) || [])[1], base });
  };
  for (const x of answers) if (x.pool === pool) add(x.a, x.b, x.base);
  const size = Math.max(30, Math.ceil(items.length / 2), out.length); // ~every option once, at least 30 questions
  for (let round = 0; out.length < size && round < 50; round++) {
    const order = items.map((i) => i[0]);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (let i = 0; i + 1 < order.length && out.length < size; i += 2) add(order[i], order[i + 1], pool === "grades" ? places[Math.floor(rnd() * places.length)][0] : undefined);
  }
  return (PAIR_SETS[pool] = out);
}
function makeQuestion(exclude) {
  const asked = new Set(answers.map(keyOf));
  if (exclude) asked.add(keyOf(exclude));
  const d = mode.deck;
  const secs = d === "mix" ? FIXED_SECS : FIXED_SECS.includes(d) ? [d] : [];
  const pools = d === "mix" ? Object.keys(POOLS).filter((p) => !HIDDEN.has(p)) : POOLS[d] ? [d] : [];
  const cands = fixedCandidates(secs, asked);
  for (const pool of pools) for (const p of pairSet(pool)) {
    if (!asked.has(p.a + "|" + p.b) && !asked.has(p.b + "|" + p.a)) cands.push({ cat: POOLS[pool].label, prompt: POOLS[pool].prompt, ...p, axis: null, pool });
  }
  return cands.length ? rand(cands) : null;
}

// ---------- covers, fonts ----------
const mediaCache = new Map();
function media(pool, name) {
  if (!window.api || !pool || NO_MEDIA.has(pool)) return Promise.resolve(null);
  const k = pool + "|" + name;
  if (!mediaCache.has(k)) {
    const it = itemOf(pool, name);
    const query = (it && it[2]) || (SPLIT_TITLE.has(pool) ? name.replace(" – ", " ") : name);
    mediaCache.set(k, window.api.lookup(pool, query).catch(() => null).then((m) => {
      if (m && m.img) new Image().src = m.img; // warm the image cache before it's shown
      return m;
    }));
  }
  return mediaCache.get(k);
}
const loadedFonts = new Set();
function loadFont(family) {
  if (loadedFonts.has(family)) return;
  loadedFonts.add(family);
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}&display=swap`;
  document.head.append(l);
}
function preload(pool, name) { if (pool === "fonts") loadFont(name); else media(pool, name); }
function prefetch(q) {
  if (!q || !q.pool) return;
  if (q.pool === "grades") media("places", q.base);
  else { preload(q.pool, q.a); preload(q.pool, q.b); }
}
const cssUrl = (u) => `url("${u.replace(/"/g, "%22")}")`;
const lightness = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
function gradedImg(src, grade) {
  const wrap = document.createElement("div");
  wrap.className = "graded";
  const img = new Image();
  img.alt = "";
  img.src = src;
  img.style.filter = grade[2];
  const tint = document.createElement("i");
  tint.style.background = grade[3] || "transparent";
  wrap.append(img, tint);
  return wrap;
}

// ---------- views ----------
function showView(v) {
  document.body.dataset.view = v;
  if (v === "home") renderHome();
}
function goHome() {
  stopAudio();
  mode = { deck: null };
  current = upcoming = null;
  showView("home");
}
function startDeck(id) {
  mode = { deck: id };
  upcoming = null;
  showView("play");
  advance();
}

const deckCount = (id) => (id === "mix" ? answers.length : answers.filter((a) => deckOf(a) === id).length);
function deckTotal(id) {
  if (id === "mix") return FIXED.length + TAKES.length + Object.keys(POOLS).filter((p) => !HIDDEN.has(p)).reduce((s, p) => s + pairSet(p).length, 0);
  if (POOLS[id]) return pairSet(id).length;
  return id === "takes" ? TAKES.length : FIXED.filter((f) => secOf(f) === id).length;
}
const PAINTED = new Set(["colours", "fonts", "powers", "grades"]); // tiles with their own art instead of a cover
function tileHtml(id, i) {
  const pool = POOLS[id], n = deckCount(id), total = deckTotal(id);
  const count = n >= total ? `Done, all ${total} answered` : `${n} of ${total} answered`;
  const text = !pool || (NO_MEDIA.has(id) && !PAINTED.has(id));
  const cls = id === "mix" ? "mix wide" : text ? (i % 2 ? "text-red" : "text-teal") : "";
  const teaser = TEASER[id] || (pool && text ? pool.prompt : "");
  return `<div class="tile ${cls}" data-deck="${id}"><div class="tile-bg"></div>${id === "fonts" ? '<div class="tile-aa">Aa</div>' : ""}
    <button class="tile-main" data-play="${id}"><span class="tile-name">${esc(deckLabel(id))}</span>
    ${teaser ? `<span class="tile-teaser">${esc(teaser)}</span>` : ""}<span class="tile-count">${count}</span></button></div>`;
}
function renderHome() {
  const all = [...FIXED_SECS, ...Object.keys(POOLS)], grouped = new Set(DECK_GROUPS.flatMap((g) => g[1]));
  const groups = [...DECK_GROUPS, ["More", all.filter((id) => !grouped.has(id) && !HIDDEN.has(id))]];
  $("#decks").innerHTML = `<div class="deck-grid">${tileHtml("mix", 0)}</div>` + groups
    .map(([title, ids]) => [title, ids.filter((id) => all.includes(id))])
    .filter(([, ids]) => ids.length)
    .map(([title, ids]) => `<h2 class="deck-group">${esc(title)}</h2><div class="deck-grid">${ids.map(tileHtml).join("")}</div>`).join("");
  for (const id of Object.keys(POOLS)) {
    const bg = document.querySelector(`.tile[data-deck="${id}"] .tile-bg`);
    if (!bg || (NO_MEDIA.has(id) && !PAINTED.has(id))) continue; // hidden decks have no tile; text pools keep their gradient
    if (id === "colours") bg.style.background = `linear-gradient(90deg,${shuffle([...POOLS.colours.items]).slice(0, 5).map((c, i) => `${c[2]} ${i * 20}% ${(i + 1) * 20}%`).join(",")})`;
    else if (id === "fonts") { loadFont("Abril Fatface"); bg.style.background = "#1b2a49"; document.querySelector('.tile[data-deck="fonts"] .tile-aa').style.fontFamily = '"Abril Fatface"'; }
    else if (id === "powers") bg.style.background = "radial-gradient(120% 90% at 50% 0%,#5a2a82,#120a1c 70%)";
    else {
      const src = id === "grades" ? "places" : id;
      (async () => { // try a few random items until one has a picture
        for (const it of shuffle([...POOLS[src].items]).slice(0, 4)) {
          const m = await media(src, it[0]);
          if (m && m.img) return (bg.style.backgroundImage = cssUrl(m.img));
        }
      })();
      if (id === "grades") bg.style.filter = POOLS.grades.items[0][2] + " hue-rotate(-10deg)";
    }
  }
}

// ---------- play view ----------
function advance(q) {
  current = q || upcoming || makeQuestion();
  upcoming = current && makeQuestion(current);
  prefetch(upcoming);
  flipped = !!current && current.kind !== "take" && Math.random() < 0.5; // random sides so a left/right habit doesn't bias the data
  render();
}

function render() {
  const token = ++renderToken;
  stopAudio();
  const done = deckCount(mode.deck), total = deckTotal(mode.deck);
  $("#count").textContent = `${Math.min(done + (current ? 1 : 0), total)} of ${total}`; // question number in this category
  $("#undo").disabled = !answers.length;
  $("#stage").classList.toggle("empty", !current);
  $("#promptBox").classList.toggle("take", !!current && (current.kind === "take" || !!current.show));
  if (!current) {
    $("#cat").textContent = deckLabel(mode.deck);
    $("#prompt").textContent = "You've answered everything here. Pick another category.";
    return;
  }
  $("#cat").textContent = current.kind === "take" ? "Hot take: agree or disagree?" : current.cat;
  $("#prompt").textContent = current.prompt;
  (flipped ? [current.b, current.a] : [current.a, current.b]).forEach((name, side) => fillHalf(side, name, token));
  const stage = $("#stage");
  stage.classList.remove("enter"); void stage.offsetWidth; stage.classList.add("enter");
  shownAt = performance.now();
  startTimer(token);
}

// Countdown bar for timed decks (only when that deck itself is being played, not in Mix everything)
function startTimer(token) {
  clearTimeout(answerTimer);
  const bar = $("#timer"), ms = current && current.sec === mode.deck && TIMED[mode.deck];
  bar.classList.remove("run");
  bar.hidden = !ms;
  if (!ms) return;
  bar.style.setProperty("--ms", ms + "ms");
  void bar.offsetWidth;
  bar.classList.add("run");
  answerTimer = setTimeout(() => {
    if (token !== renderToken || busy || document.body.dataset.view !== "play") return;
    toast("Too slow! Trust your gut.");
    advance();
  }, ms);
}

function fillHalf(side, name, token) {
  const h = $("#h" + side), pool = current.pool, art = h.querySelector(".art"), back = h.querySelector(".backdrop");
  const title = h.querySelector(".title"), tag = h.querySelector(".tag"), it = pool ? itemOf(pool, name) : null;
  const isSong = VINYL.has(pool);
  const [t, sub] = SPLIT_TITLE.has(pool) ? name.split(" – ") : [name, it && pool !== "powers" ? it[1] : ""];
  title.textContent = (current.show && current.show[name]) || t;
  tag.textContent = sub || "";
  title.style.fontFamily = tag.style.fontFamily = "";
  h.setAttribute("aria-label", name);
  h.className = "half";
  h.style.removeProperty("--swatch");
  art.innerHTML = ""; art.className = "art"; art.style.cssText = "";
  back.style.backgroundImage = ""; back.style.filter = "";
  delete h.dataset.deezer;

  if (!pool || pool === "powers") return h.classList.add("textual");
  if (pool === "colours") {
    h.classList.add("textual", "swatch");
    h.classList.toggle("light", lightness(it[2]) > 0.6);
    h.style.setProperty("--swatch", it[2]);
    return;
  }
  if (pool === "fonts") {
    loadFont(name);
    h.classList.add("textual", "specimen");
    title.style.fontFamily = tag.style.fontFamily = `"${name}", serif`;
    tag.textContent = "Sphinx of black quartz, judge my vow";
    return;
  }

  h.classList.add("loading");
  const src = pool === "grades" ? media("places", current.base) : media(pool, name);
  src.then((m) => {
    if (token !== renderToken) return;
    h.classList.remove("loading");
    if (!m || !m.img) return h.classList.add("textual");
    let img;
    if (pool === "grades") {
      const g = gradedImg(m.img, it);
      img = g.querySelector("img");
      art.append(g);
      back.style.filter = `blur(46px) saturate(1.5) brightness(.62) ${it[2]}`;
    } else {
      img = new Image();
      img.alt = "";
      img.src = m.img;
      if (isSong) {
        const rec = document.createElement("div");
        rec.className = "record";
        rec.innerHTML = '<div class="vinyl-slide"><div class="vinyl"></div></div>';
        rec.querySelector(".vinyl").style.setProperty("--label", cssUrl(m.img));
        rec.prepend(img);
        art.append(rec);
        if (m.deezerId) h.dataset.deezer = m.deezerId;
        if (hoverSide === side) schedulePreview(side);
      } else art.append(img);
    }
    img.onload = () => art.classList.add("in");
    if (img.complete && img.naturalWidth) art.classList.add("in");
    img.onerror = () => { art.innerHTML = ""; back.style.backgroundImage = ""; h.classList.add("textual"); };
    back.style.backgroundImage = cssUrl(m.img);
  });
}

// ---------- song previews ----------
const audio = new Audio();
let fadeTimer, previewTimer;
function fadeTo(v, done) {
  clearInterval(fadeTimer);
  fadeTimer = setInterval(() => {
    const d = v - audio.volume;
    if (Math.abs(d) <= 0.06) { audio.volume = v; clearInterval(fadeTimer); if (done) done(); return; }
    audio.volume = Math.min(1, Math.max(0, audio.volume + Math.sign(d) * 0.06));
  }, 30);
}
function schedulePreview(side) {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => playPreview(side), 220);
}
async function playPreview(side) {
  const h = $("#h" + side), id = Number(h.dataset.deezer), token = renderToken;
  if (muted || !id || !window.api) return;
  const url = await window.api.preview(id);
  if (!url || token !== renderToken || hoverSide !== side) return;
  audio.src = url;
  audio.volume = 0;
  audio.play().then(() => { fadeTo(0.8); h.classList.add("playing"); }).catch(() => {});
}
function stopAudio() {
  clearTimeout(previewTimer);
  document.querySelectorAll(".half.playing").forEach((h) => h.classList.remove("playing"));
  if (!audio.paused) fadeTo(0, () => audio.pause());
}

// ---------- answering ----------
async function choose(side) {
  if (busy || !current || document.body.dataset.view !== "play") return;
  busy = true;
  stopAudio();
  const pick = flipped ? 1 - side : side;
  const { kind, q, cat, prompt, a, b, ta, tb, axis, pool, base } = current;
  const { sec } = current;
  answers.push({ kind, q, cat, prompt, a, b, ta, tb, axis, sec, pool, base, pick, ms: Math.round(performance.now() - shownAt), t: Date.now() });
  store.set("tot-answers", answers);
  $("#stage").classList.add("pick-" + side);
  await wait(520);
  $("#stage").classList.remove("pick-0", "pick-1");
  advance();
  if (answers.length % 25 === 0) toast(`${answers.length} answers. Open your profile and save it to Claude's memory.`);
  busy = false;
}

function undo() {
  if (busy || !answers.length) return;
  const { pick, t, ms, bracket, ...q } = answers.pop();
  store.set("tot-answers", answers);
  upcoming = current;
  current = q;
  flipped = q.kind !== "take" && Math.random() < 0.5;
  render();
  toast("Took back your last answer.");
}

// ---------- report ----------
function lean(c0, c1, p0, p1) {
  const n = c0 + c1;
  if (!n) return null;
  if (c0 === c1) return `split between ${p0} and ${p1} (${c0}–${c1})`;
  const hi = Math.max(c0, c1), share = hi / n;
  const [win, lose] = c0 > c1 ? [p0, p1] : [p1, p0];
  const word = n < 3 ? "tentatively" : share >= 0.8 ? "strongly" : share >= 0.65 ? "clearly" : "slightly";
  return `${word} prefers **${win}** over ${lose} (${hi}/${n})`;
}
const axisCounts = (k) => {
  const rs = answers.filter((a) => a.axis === k);
  return [rs.filter((a) => a.pick === 0).length, rs.filter((a) => a.pick === 1).length];
};
function standouts() { // strongest leans with at least 3 answers
  return Object.entries(AX).map(([k, [label, p0, p1]]) => {
    const [c0, c1] = axisCounts(k), n = c0 + c1;
    return { label, n, share: Math.max(c0, c1) / (n || 1), win: c0 >= c1 ? p0 : p1, lose: c0 >= c1 ? p1 : p0, hi: Math.max(c0, c1) };
  }).filter((s) => s.n >= 3 && s.share > 0.5).sort((x, y) => y.share - x.share || y.n - x.n).slice(0, 3);
}
function axisDir(pairs) { // combined lean over [[axis, ±1]]: s in -1..1 (+ = pole A of the first axis), null under 3 answers
  let s = 0, n = 0;
  for (const [k, sg] of pairs) { const [c0, c1] = axisCounts(k); s += sg * (c0 - c1); n += c0 + c1; }
  return n >= 3 ? { s: s / n, n } : null;
}
function insights() { // feedback lines in second person: self-image vs real choices first, then cross-category patterns
  const h = { dir: (k) => axisDir([[k, 1]]), rank: (p) => tagRanking(p).filter((r) => r[2] >= 2),
    chose: (t) => answers.some((a) => a.kind !== "take" && !a.pool && (a.pick ? a.b : a.a) === t), answers, deckOf, deckLabel };
  const out = [];
  let checked = 0, matched = 0;
  for (const [sv, behaviour, blind] of MIRRORS) {
    const me = h.dir(sv), act = axisDir(behaviour);
    if (!me || !act || Math.abs(me.s) < 0.3 || Math.abs(act.s) < 0.2) continue;
    checked++;
    if (me.s * act.s > 0) matched++; else out.push(blind[me.s > 0 ? 0 : 1]);
  }
  if (checked >= 3) out.unshift(`Your self-image matched your actual choices on ${matched} of ${checked} traits.`);
  for (const rule of INSIGHTS) { try { const t = rule(h); if (t) out.push(t); } catch (e) { console.error("[insight]", e); } }
  return out;
}
function poolStats(key) {
  const rs = answers.filter((a) => a.pool === key), tag = {}, item = {};
  for (const a of rs) {
    const [w, l, tw, tl] = a.pick ? [a.b, a.a, a.tb, a.ta] : [a.a, a.b, a.ta, a.tb];
    for (const [name, won] of [[w, 1], [l, 0]]) { item[name] = item[name] || [0, 0]; item[name][0] += won; item[name][1]++; }
    if (tw && tl && tw !== tl) for (const [tg, won] of [[tw, 1], [tl, 0]]) { tag[tg] = tag[tg] || [0, 0]; tag[tg][0] += won; tag[tg][1]++; }
  }
  return { rs, tag, item };
}
const picked = (a) => (a.kind === "take" ? `${a.pick ? "disagrees" : "agrees"}: "${a.q}"` : `"${a.pick ? a.b : a.a}" over "${a.pick ? a.a : a.b}"`);

function buildReport() {
  const date = new Date().toISOString().slice(0, 10);
  const L = ["---", "name: user-taste-profile",
    `description: The user's preferences from ${answers.length} This or That answers (${date}) — how to talk to them, values, aesthetic taste, favourite media`,
    "metadata:", "  type: user", "---", "",
    `# Taste profile (${answers.length} answers, ${date})`, "",
    "Collected with the This or That app. Use it to set defaults: where a lean is strong, follow it without asking; where it is slight or tentative, treat it as a hint.", ""];
  if (!answers.length) { L.push("_No answers yet._"); return L.join("\n"); }
  const top = standouts();
  if (top.length) L.push("## What stands out", ...top.map((s) => `- ${s.label}: **${s.win}** over ${s.lose} (${s.hi}/${s.n})`), "");
  const ins = insights();
  if (ins.length) L.push("## Personality insights (patterns across answers, written to the user as \"you\")", ...ins.map((t) => "- " + t), "");
  const heads = { talk: "How Claude should talk to me", values: "Values & how I decide", taste: "Aesthetic taste",
    politics: "Politics & society (context only: Claude stays neutral and balanced on political topics)" };
  for (const sec of FIXED_SECS) {
    const lines = [];
    for (const [k, [label, p0, p1, s]] of Object.entries(AX)) {
      if (s !== sec) continue;
      const t = lean(...axisCounts(k), p0, p1);
      if (t) lines.push(`- ${label}: ${t}`);
    }
    if (lines.length) L.push(`## ${heads[sec] || SECTION[sec]}`, ...lines, "");
  }
  const takes = answers.filter((a) => a.kind === "take");
  if (takes.length) {
    L.push("## Hot takes");
    const ag = takes.filter((a) => a.pick === 0).map((a) => a.q), dis = takes.filter((a) => a.pick === 1).map((a) => a.q);
    if (ag.length) L.push("- Agrees: " + ag.join("; "));
    if (dis.length) L.push("- Disagrees: " + dis.join("; "));
    L.push("");
  }
  for (const sec of FIXED_SECS) { // axis-less questions are listed as raw choices
    const raw = answers.filter((a) => !a.axis && !a.pool && a.kind !== "take" && (a.sec || "big") === sec);
    if (raw.length) L.push(`## ${SECTION[sec]}`, ...raw.map((a) => "- Chose " + picked(a)), "");
  }
  if (champions.length) L.push("## Bracket champions (won 3 head-to-heads in a row)", ...champions.map((c) => `- ${POOLS[c.pool].label}: ${c.name}`), "");
  if (answers.some((a) => a.pool)) L.push("## Picks & favourites", "");
  for (const [key, P] of Object.entries(POOLS)) {
    const { rs, tag, item } = poolStats(key);
    if (!rs.length) continue;
    L.push(`### ${P.label}`);
    const tags = Object.entries(tag).filter(([, v]) => v[1] >= 2).sort((x, y) => y[1][0] / y[1][1] - x[1][0] / x[1][1]);
    if (tags.length) L.push(`- ${RANK_LABEL[key] || "Style win rates"}: ` + tags.map(([t, [w, n]]) => `${t} ${Math.round((100 * w) / n)}% (${n})`).join(", "));
    const favs = Object.entries(item).filter(([, v]) => v[0] >= 2).sort((x, y) => y[1][0] - x[1][0]).map(([n, [w, t]]) => `${n} (${w}/${t})`);
    if (favs.length) L.push("- Repeated winners: " + favs.join(", "));
    L.push("- Picks: " + rs.slice(-40).map((a) => (a.pick ? `${a.b} > ${a.a}` : `${a.a} > ${a.b}`)).join("; "), "");
  }
  const timed = answers.filter((a) => typeof a.ms === "number" && a.ms < 60000); // older answers have no time; over a minute means they walked away
  if (timed.length >= 10) {
    const fast = timed.filter((a) => a.ms < 1500).slice(-15);
    const slow = [...timed].sort((x, y) => y.ms - x.ms).slice(0, 8);
    L.push("## Decision speed", "Fast picks usually mean a strong, settled preference; slow ones mean a real conflict.");
    if (fast.length) L.push("- Instant (under 1.5 s): " + fast.map(picked).join("; "));
    L.push("- Hardest (took longest): " + slow.map((a) => `${picked(a)} after ${(a.ms / 1000).toFixed(1)} s`).join("; "), "");
  }
  return L.join("\n");
}

// ---------- profile drawer ----------
function thumbRow(pool, name, right) {
  const row = document.createElement("div");
  row.className = "fav";
  row.innerHTML = `<i></i><b>${esc(name)}</b><span>${esc(right)}</span>`;
  const it = itemOf(pool, name);
  if (pool === "colours" && it) row.querySelector("i").style.background = it[2];
  else media(pool, name).then((m) => { if (m && m.img) { const img = new Image(); img.alt = ""; img.src = m.img; row.querySelector("i").replaceWith(img); } });
  return row;
}
function fillDrawer() {
  $("#pcount").textContent = answers.length
    ? `Built from ${answers.length} answers. The more you answer, the sharper it gets.`
    : "Answer a few questions and your profile starts filling in here.";
  const top = standouts();
  $("#standout").innerHTML = top.length
    ? top.map((s) => `<p class="standout"><b>${esc(s.win[0].toUpperCase() + s.win.slice(1))}</b> over ${esc(s.lose)} <span class="muted">(${s.hi} of ${s.n})</span></p>`).join("")
    : '<p class="muted">Needs at least 3 answers on one trait. Dilemmas and Taste fill this fastest.</p>';
  const ins = insights();
  $("#insights").innerHTML = ins.length
    ? ins.map((t) => `<p class="insight">${esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>`).join("")
    : '<p class="muted">Play the Personality categories and these fill in, including where your self-image and your choices disagree.</p>';
  const ranks = tagRanking("lovelang");
  $("#lovelang").innerHTML = ranks.length
    ? ranks.map(([t, w, n]) => `<div class="tug"><div class="tug-head">${esc(t[0].toUpperCase() + t.slice(1))}<span>won ${w} of ${n}</span></div><div class="track won" style="--p:${(w / n).toFixed(3)}"></div></div>`).join("")
    : '<p class="muted">Play the Love languages category to see which one is yours.</p>';
  const barsBox = $("#bars");
  barsBox.innerHTML = "";
  for (const sec of FIXED_SECS) {
    if (!Object.values(AX).some((v) => v[3] === sec)) continue;
    const rows = Object.entries(AX).filter(([, v]) => v[3] === sec).map(([k, [label, p0, p1]]) => {
      const [c0, c1] = axisCounts(k), n = c0 + c1;
      if (!n) return "";
      return `<div class="tug"><div class="tug-head">${esc(label)}<span>${n} answer${n > 1 ? "s" : ""}</span></div>
        <div class="track" style="--p:${(c0 / n).toFixed(3)};opacity:${Math.min(1, 0.35 + n * 0.13).toFixed(2)}"></div>
        <div class="poles"><span>${esc(p0)}</span><span>${esc(p1)}</span></div></div>`;
    }).join("");
    barsBox.insertAdjacentHTML("beforeend", `<section><h3>${esc(SECTION[sec])}</h3>${rows || '<p class="muted">Nothing here yet.</p>'}</section>`);
  }
  const favBox = $("#favs");
  favBox.innerHTML = "";
  for (const [key, P] of Object.entries(POOLS)) {
    const top3 = Object.entries(poolStats(key).item).filter(([, v]) => v[0] > 0).sort((x, y) => y[1][0] - x[1][0] || y[1][0] / y[1][1] - x[1][0] / x[1][1]).slice(0, 3);
    if (!top3.length) continue;
    favBox.insertAdjacentHTML("beforeend", `<div class="fav-pool">${esc(P.label)}</div>`);
    for (const [name, [w, t]] of top3) favBox.append(thumbRow(key, name, `${w}/${t}`));
  }
  if (!favBox.children.length) favBox.innerHTML = '<p class="muted">Pick a few movies, songs or outfits first.</p>';
}

function toggleDrawer(open = !document.body.classList.contains("drawer-open")) {
  if (open) { stopAudio(); fillDrawer(); }
  document.body.classList.toggle("drawer-open", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

// ---------- self-check ----------
console.assert(lean(0, 0, "x", "y") === null, "lean empty");
console.assert(lean(4, 1, "x", "y").startsWith("strongly prefers **x**"), "lean strong");
console.assert(lean(0, 2, "x", "y").startsWith("tentatively prefers **y**"), "lean few answers");
console.assert(lean(2, 2, "x", "y").startsWith("split"), "lean split");
console.assert(FIXED.every((f) => f[0] === null || AX[f[0]]), "every fixed question has a known axis");
console.assert(MIRRORS.every(([sv, b]) => AX[sv] && b.every(([k]) => AX[k])), "mirror axes exist");
console.assert(FIXED.filter((f) => SCENARIO_SECS.has(secOf(f))).every((f) => f[1].indexOf(": ") > 0), "scenario questions have a situation");
console.assert(POOLS.colours.items.every((c) => /^#[0-9a-f]{6}$/i.test(c[2])), "colours have hex values");
console.assert(POOLS.grades.items.every((g) => g[2]), "grades have filters");
for (const p of Object.keys(POOLS)) { // fixed sets: unique pairs, no option against itself, same list every launch
  const set = pairSet(p), keys = new Set(set.map((x) => pairKey(x.a, x.b)));
  console.assert(keys.size === set.length && set.every((x) => x.a !== x.b), "pair set unique: " + p);
}

// ---------- wiring ----------
for (const side of [0, 1]) {
  const h = $("#h" + side), art = h.querySelector(".art");
  h.addEventListener("click", () => choose(side));
  h.addEventListener("pointerenter", () => { hoverSide = side; schedulePreview(side); });
  h.addEventListener("pointerleave", () => { hoverSide = null; stopAudio(); art.style.cssText = ""; });
  h.addEventListener("pointermove", (e) => {
    if (reduced) return;
    const r = art.getBoundingClientRect();
    if (!r.width) return;
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    art.style.setProperty("--ry", (Math.max(-1, Math.min(1, x)) * 14).toFixed(1) + "deg");
    art.style.setProperty("--rx", (Math.max(-1, Math.min(1, -y)) * 10).toFixed(1) + "deg");
  });
}
$("#decks").addEventListener("click", (e) => {
  const play = e.target.closest("[data-play]");
  if (play) startDeck(play.dataset.play);
});
$("#homeBtn").onclick = goHome;
$("#skip").onclick = () => advance();
$("#undo").onclick = undo;
$("#profileBtn").onclick = () => toggleDrawer(true);
$("#closeDrawer").onclick = $("#scrim").onclick = () => toggleDrawer(false);
const muteLabel = () => { $("#mute").textContent = muted ? "Sound off" : "Sound on"; $("#mute").setAttribute("aria-pressed", String(muted)); };
$("#mute").onclick = () => { muted = !muted; store.set("tot-muted", muted); if (muted) stopAudio(); muteLabel(); };
muteLabel();

$("#saveMem").onclick = async () => {
  const text = buildReport();
  if (!window.api || !window.api.saveProfile) {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type: "text/markdown" })), download: "user-taste-profile.md" });
    a.click();
    return toast("Downloaded user-taste-profile.md.");
  }
  const res = await window.api.saveProfile(text);
  toast(res.ok ? "Saved to Claude's memory. Claude uses it from your next conversation on." : res.error);
};
// ---------- export / import: moves answers between the PC app and the phone app ----------
const answerKey = (x) => `${x.t}|${keyOf(x)}`;
$("#exportAns").onclick = async () => {
  const name = `this-or-that-answers-${new Date().toISOString().slice(0, 10)}.json`;
  const file = new File([JSON.stringify({ app: "this-or-that", version: 1, exported: new Date().toISOString(), answers })], name, { type: "application/json" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { // iPhone: share sheet (Save to Files, AirDrop, Mail)
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: name });
  a.click();
  toast(`Exported ${answers.length} answers.`);
};
$("#importAns").onclick = () => $("#importFile").click();
$("#importFile").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  let incoming;
  try { const d = JSON.parse(await f.text()); incoming = Array.isArray(d) ? d : d && d.answers; } catch { incoming = null; }
  if (!Array.isArray(incoming)) return toast("That file isn't a This or That export.");
  const valid = incoming.filter((x) => x && typeof x === "object" && Number.isFinite(x.t) && typeof x.a === "string" && typeof x.b === "string" && (x.kind !== "take" || typeof x.q === "string"));
  const have = new Set(answers.map(answerKey));
  const fresh = valid.filter((x) => !have.has(answerKey(x)) && have.add(answerKey(x)));
  answers = answers.concat(fresh).sort((x, y) => x.t - y.t);
  store.set("tot-answers", answers);
  for (const k in PAIR_SETS) delete PAIR_SETS[k]; // pair sets include answered pairs, so rebuild them
  fillDrawer();
  if (document.body.dataset.view === "home") renderHome();
  toast(fresh.length ? `Imported ${fresh.length} new answers (${answers.length} total).` : "Nothing new in that file.");
};
$("#copyRep").onclick = async () => {
  try { await navigator.clipboard.writeText(buildReport()); toast("Report copied."); }
  catch { toast("Couldn't copy. Use Save to Claude's memory instead."); }
};
$("#reset").onclick = () => {
  if (!confirm(`Delete all ${answers.length} answers? This can't be undone.`)) return;
  answers = [];
  store.set("tot-answers", answers);
  store.set("tot-champions", []);
  fillDrawer();
  if (document.body.dataset.view === "home") renderHome();
  toast("All answers deleted.");
};

document.addEventListener("keydown", (e) => {
  const open = document.body.classList.contains("drawer-open"), k = e.key.toLowerCase();
  if (k === "escape") return open ? toggleDrawer(false) : document.body.dataset.view === "play" ? goHome() : null;
  if (k === "p") return toggleDrawer();
  if (open || e.ctrlKey || e.metaKey || e.altKey || document.body.dataset.view !== "play") return;
  if (k === "arrowleft" || k === "a") choose(0);
  else if (k === "arrowright" || k === "d") choose(1);
  else if (k === "arrowdown" || k === "s") $("#skip").click();
  else if (k === "z" || k === "backspace") undo();
  else if (k === "m") $("#mute").click();
  else return;
  e.preventDefault();
});

showView("home");
