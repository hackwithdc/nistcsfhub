/* nistcsfhub app: hash router, progress, notes, flashcards, quizzes, Core explorer, Profile builder, Tier check.
   Everything is stored in this browser's localStorage. No accounts, no tracking. */
(() => {
  "use strict";
  const D = window.NP_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Imported files are untrusted: keep only the fields and values the app writes itself. */
  const pageHref = p => /^#\/[\w\/#.-]*$/.test(p || "") ? p : "#/notes";
  const cleanProfile = o => {
    const m = (o && o.meta) || {}, tier = v => /^[1-4]$/.test(v) ? String(v) : "", rows = {};
    Object.entries((o && o.rows) || {}).forEach(([id, r]) => {
      if (!/^[A-Z]{2}\.[A-Z]{2}-\d{2}$/.test(id) || !r || typeof r !== "object") return;
      const x = {};
      ["c", "t"].forEach(k => { if ([0, 1, 2, 3].includes(r[k])) x[k] = r[k]; });
      if (["High", "Medium", "Low"].includes(r.p)) x.p = r.p;
      if (r.n) x.n = String(r.n);
      if (Object.keys(x).length) rows[id] = x;
    });
    return { meta: { scope: String(m.scope || ""), ct: tier(m.ct), tt: tier(m.tt) }, rows };
  };
  const cleanState = st => {
    st.profiles = Object.fromEntries(Object.entries(st.profiles || {}).map(([n, p]) => [n, cleanProfile(p)]));
    if (Array.isArray(st.jnl)) st.jnl = st.jnl.filter(n => n && typeof n === "object").map(n => ({ ...n, id: String(n.id), d: /^(earlier|\d{4}-\d{2}-\d{2})$/.test(n.d) ? n.d : "earlier", page: pageHref(n.page) }));
    return st;
  };
  const app = $("#app");
  const FN = Object.fromEntries(D.core.map(f => [f.id, f]));
  const CAT = {}, SUB = {};
  D.core.forEach(f => f.categories.forEach(c => { CAT[c.id] = { ...c, fn: f.id }; c.subcategories.forEach(s => SUB[s.id] = { ...s, cat: c.id, fn: f.id }); }));
  const SUBS = Object.values(SUB);
  const LEVELS = [
    ["foundations", "Level 1 · Foundations", "The prerequisites. Start here if GRC is new to you."],
    ["essentials", "Level 2 · CSF essentials", "The CSF's own vocabulary, and a guided read of the document."],
    ["core", "Level 3 · The CSF Core", "One Function at a time: all 22 Categories and 106 Subcategories."],
    ["applying", "Level 4 · Applying the CSF", "Profiles, Tiers, the online resources, and a capstone project."],
  ];

  /* ---------------- state ---------------- */
  const KEY = "nistcsfhub-v1";
  const blank = () => ({ done: {}, checks: {}, notes: {}, cards: {}, core: {}, profiles: { "ABC Technologies capstone": { meta: {}, rows: {} } }, active: "ABC Technologies capstone", quiz: {}, days: [], last: null });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
  let saveT, badgeT;
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 150);
    clearTimeout(badgeT); badgeT = setTimeout(() => { try { checkBadges(); } catch (e) {} }, 900); };
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => ymd(new Date());
  const weekStart = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
  const weekGoal = () => S.weekGoal || 3;
  const weekDone = () => { const ws = weekStart(); return Object.values(S.done).filter(v => typeof v === "number" && v >= ws).length; };
  const goalWeeks = () => { const g = weekGoal(), c = {}; Object.values(S.done).forEach(v => { if (typeof v === "number") { const w = weekStart(v); c[w] = (c[w] || 0) + 1; } }); return Object.values(c).filter(n => n >= g).length; };
  const touch = () => { const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); save(); } };
  const streak = () => { let n = 0; const set = new Set(S.days); const d = new Date(); for (;;) { const k = ymd(d); if (set.has(k)) { n++; d.setDate(d.getDate() - 1); } else break; } return n; };

  /* ---------------- helpers ---------------- */
  const mod = id => D.modules.find(m => m.id === id);
  const modProgress = m => { const n = m.lessons.length; const d = m.lessons.filter((_, i) => S.done[`${m.id}:${i}`]).length; return { n, d, pct: n ? Math.round(d / n * 100) : 0 }; };
  const hmin = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${r} min`; };
  const courseMin = () => D.modules.reduce((a, m) => a + m.lessons.reduce((b, l) => b + (l.min || 0), 0), 0);
  const leftMin = () => D.modules.reduce((a, m) => a + m.lessons.reduce((b, l, i) => b + (S.done[`${m.id}:${i}`] ? 0 : (l.min || 0)), 0), 0);
  const allLessons = () => D.modules.reduce((a, m) => a + m.lessons.length, 0);
  const doneLessons = () => Object.keys(S.done).filter(k => S.done[k]).length;
  const known = () => SUBS.filter(s => S.core[s.id] === "known").length;
  const gloss = {}; D.glossary.forEach(g => { gloss[g.term.toLowerCase()] = g; (g.aka || []).forEach(a => gloss[a.toLowerCase()] = g); });
  const srcLabel = g => g.source === "nist" ? "NIST CSF 2.0 · Appendix C" : g.source === "nist-core" ? "NIST CSF 2.0 · Appendix A" : "nistcsfhub plain-language definition";
  const gDeep = g => g.plain ? `<div class="tdeep">${g.source.startsWith("nist") ? `<div><span>In plain words</span><p>${esc(g.plain)}</p></div>` : ""}<div><span>Example</span><p>${esc(g.example)}</p></div><div><span>Why it matters</span><p>${esc(g.why)}</p></div><div><span>Don't confuse with</span><p>${esc(g.confuse)}</p></div></div>` : "";
  // One box for a term everywhere: name and meaning; tap to open the example, why it matters and what not to confuse it with.
  const termBox = (g, foot = "", id = "", open = false) => `<details class="tbox"${id ? ` id="${id}"` : ""}${open ? " open" : ""}><summary><span class="tb-h"><b>${esc(g.term)}</b>${g.source.startsWith("nist") ? '<span class="chip hot">NIST</span>' : ""}${g.aka ? `<span class="aka">${esc(g.aka.join(", "))}</span>` : ""}</span>${ic("chevr")}</summary><div class="tb-body"><p class="tb-d">${esc(g.def)}</p>${gDeep(g)}${foot ? `<p class="fine tb-f">${foot}</p>` : ""}</div></details>`;
  const download = (name, text, type = "text/plain") => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bar = pct => `<div class="bar-p" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`;
  const fnTag = id => `<span class="fn fn-${id}"><span class="tag-fn">${id}</span></span>`;

  /* ---------------- icons (line icons, Lucide-style, 24px grid) ---------------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H17a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h8.5"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2"/><path d="M4 19.5A2 2 0 0 0 6 21.5h14"/>',
    bookopen: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5M8 22h8"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    cards: '<rect x="2" y="6" width="15" height="15" rx="2"/><path d="M7 3h13a2 2 0 0 1 2 2v13"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>',
    gamepad: '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 10.5v4M5 12.5h4"/><path d="M15.5 12h.01M18 14h.01"/>',
    map: '<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    type: '<path d="M4 7V4h16v3"/><path d="M12 4v16M9 20h6"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>',
    news: '<path d="M4 4h13v16H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v10a2 2 0 0 1-2 2"/><path d="M8 8h5M8 12h5M8 16h3"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14a6 6 0 0 1 3.5 6"/>',
    play: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    quote: '<path d="M7 7h4v5c0 2.5-1.5 4-4 5"/><path d="M14 7h4v5c0 2.5-1.5 4-4 5"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01"/><path d="M10 21v-3h4v3"/>',
    volume: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7z"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15 6 12c2-5 6-9 14-9 0 8-4 12-9 14z"/><circle cx="15" cy="9" r="1.5"/>',
    blocks: '<rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/>',
    landmark: '<path d="M3 21h18M5 21V10M19 21V10M9.5 21V10M14.5 21V10"/><path d="m12 3 9 5H3z"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    wind: '<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
    siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M4 21h16M5 18h14"/><path d="M12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    chevl: '<path d="m15 18-6-6 6-6"/>', chevr: '<path d="m9 18 6-6-6-6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
  };
  const ic = (n, cls = "") => ICONS[n] ? `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>` : "";
  const fillIcons = (root = document) => root.querySelectorAll("[data-ic]").forEach(el => { if (!el.firstChild) el.innerHTML = ic(el.dataset.ic); });
  /* ---------------- theme + menu ---------------- */
  const themeBtnHtml = () => { const d = document.documentElement.dataset.theme === "dark"; return `<button type="button" class="icon pbtheme" data-theme-toggle title="${d ? "Switch to light mode" : "Switch to dark mode"}" aria-label="${d ? "Switch to light mode" : "Switch to dark mode"}">${ic(d ? "sun" : "moon")}</button>`; };
  const setThemeBtn = () => $$("[data-theme-toggle]").forEach(b => { b.outerHTML = themeBtnHtml(); });
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    const nx = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nx; try { localStorage.setItem("nistcsfhub-theme", nx); } catch (e) {}
    setThemeBtn();
  });
  fillIcons();
  const setSide = o => { $("#side").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); $("#menu").setAttribute("aria-expanded", o); };
  $("#menu").addEventListener("click", () => setSide(!$("#side").classList.contains("open")));
  $("#scrim").addEventListener("click", () => setSide(false));

  /* ---------------- glossary tooltip ---------------- */
  const tip = $("#tip");
  const showTip = (el) => {
    const g = gloss[(el.dataset.term || "").toLowerCase()]; if (!g) return;
    tip.innerHTML = `<b>${esc(g.term)}</b>${esc(g.def)}${g.example ? `<em class="tipx">e.g. ${esc(g.example)}</em>` : ""}<span class="src">${srcLabel(g)} · <a href="#/glossary">more in the glossary</a></span>`;
    tip.style.display = "block";
    const r = el.getBoundingClientRect(); const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = Math.min(Math.max(8, r.left), innerWidth - w - 8); let y = r.bottom + 8; if (y + h > innerHeight - 8) y = r.top - h - 8;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  };
  document.addEventListener("mouseover", e => { const a = e.target.closest("a.gl"); if (a) showTip(a); });
  document.addEventListener("mouseout", e => { if (e.target.closest("a.gl")) tip.style.display = "none"; });
  document.addEventListener("click", e => { const a = e.target.closest("a.gl"); if (a) { e.preventDefault(); showTip(a); } else if (!e.target.closest("#tip")) tip.style.display = "none"; });

  /* ---------------- inline checks ---------------- */
  function renderCheck(el, q, key, onAnswer) {
    const prev = key ? S.checks[key] : undefined;
    el.innerHTML = `<p class="q">${esc(q.q)}</p><div class="opts">${q.options.map((o, i) => `<button type="button" class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div><div class="why" hidden></div>`;
    const reveal = (pick) => {
      $$(".opt", el).forEach(b => { b.disabled = true; const i = +b.dataset.i; if (i === q.answer) b.classList.add("right"); else if (i === pick) b.classList.add("wrong"); });
      const w = $(".why", el); w.hidden = false;
      w.innerHTML = `<b style="color:var(${pick === q.answer ? "--ok" : "--bad"})">${pick === q.answer ? "Correct." : "Not quite."}</b> ${esc(q.why || "")}`;
    };
    if (prev && prev.pick !== undefined) reveal(prev.pick);
    $$(".opt", el).forEach(b => b.addEventListener("click", () => {
      const pick = +b.dataset.i; reveal(pick);
      if (key) { S.checks[key] = { pick, ok: pick === q.answer }; save(); }
      touch(); onAnswer && onAnswer(pick === q.answer);
    }));
  }

  /* ---------------- views ---------------- */
  function wheel() {
    const order = ["ID", "PR", "DE", "RS", "RC"]; const cx = 200, cy = 200, R = 190, r = 82;
    const pt = (a, rad) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
    let s = `<svg class="wheel" viewBox="0 0 400 400" role="img" aria-label="CSF 2.0 Functions wheel. GOVERN in the centre, surrounded by Identify, Protect, Detect, Respond, Recover. Select a Function to explore it.">`;
    order.forEach((id, i) => {
      const a0 = -Math.PI / 2 + i * 2 * Math.PI / 5 + 0.02, a1 = a0 + 2 * Math.PI / 5 - 0.04;
      const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), [x2, y2] = pt(a1, r + 8), [x3, y3] = pt(a0, r + 8);
      const [tx, ty] = pt((a0 + a1) / 2, (R + r) / 2 + 4);
      s += `<a href="#/core#fn-${id}"><path d="M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} L${x2},${y2} A${r + 8},${r + 8} 0 0 0 ${x3},${y3}Z" fill="var(--${id})"><title>${FN[id].name}: ${esc(FN[id].desc)}</title></path><text x="${tx}" y="${ty}" text-anchor="middle">${FN[id].name.toUpperCase()}</text></a>`;
    });
    s += `<a class="gv" href="#/core#fn-GV"><path d="M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0" fill="var(--GV)"><title>Govern: ${esc(FN.GV.desc)}</title></path><text x="${cx}" y="${cy + 5}" text-anchor="middle">GOVERN</text></a></svg>`;
    return s;
  }

  function nextLesson() {
    for (const m of D.modules) for (let i = 0; i < m.lessons.length; i++) if (!S.done[`${m.id}:${i}`]) return [m, i];
    return null;
  }

  function modCards(level) {
    const nx = nextLesson(); const curId = nx ? nx[0].id : "";
    return `<ol class="path">${D.modules.filter(m => m.level === level).map(m => {
      const p = modProgress(m); const done = p.pct === 100, cur = m.id === curId;
      const st = done ? "done" : cur ? "cur" : p.d ? "part" : "todo";
      const dot = done ? ic("check") : `<span>${m.id}</span>`;
      const meta = `${p.d} of ${p.n} lessons · about ${m.minutes} min`;
      if (cur) return `<li class="pm cur ${m.function ? "fn fn-" + m.function : ""}"><span class="pdot">${dot}</span><div class="pbody">
          <p class="pnow">Up next</p><a class="ptitle" href="#/m/${m.id}/0"><span class="pid">Module ${m.id}</span>${esc(m.title)}</a>
          <p class="psum">${esc(m.summary)}</p>
          ${p.d ? `<div class="pbar"><i style="width:${p.pct}%"></i></div>` : ""}<p class="pmeta">${meta}</p>
          <a class="btn pri sm" href="#/m/${m.id}/${nx[1]}">${p.d ? "Continue" : "Start"}: ${esc(m.lessons[nx[1]].title)} ${ic("chevr")}</a></div></li>`;
      return `<li class="pm ${st}"><span class="pdot">${dot}</span><a class="prow" href="#/m/${m.id}/0"><span class="ptitle"><span class="pid">Module ${m.id}</span>${esc(m.title)}</span>
          <span class="pmeta">${done ? "Done" : meta}</span>${st === "part" ? `<span class="pbar sm"><i style="width:${p.pct}%"></i></span>` : ""}</a></li>`;
    }).join("")}</ol>`;
  }

  const views = {};

  views.home = () => {
    const nx = nextLesson(); const due = dueCards("all").length;
    const pct = Math.round(doneLessons() / allLessons() * 100);
    app.innerHTML = `
    <section class="hero2" data-theme="dark">
      <div class="h2l">
        <p class="h2brand"><svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5 26 7.3v7.4c0 6.4-4.2 11.5-10 13.6-5.8-2.1-10-7.2-10-13.6V7.3z" fill="none" stroke="var(--hot)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="15" r="3.2" fill="none" stroke="var(--hot)" stroke-width="2"/><path d="M16 8.5v3.3M16 18.2v3.3M9.5 15h3.3M19.2 15h3.3" stroke="var(--hot)" stroke-width="2" stroke-linecap="round"/></svg><b>nistcsf<span>hub</span></b></p>
        <h1>Learn NIST CSF 2.0<br>from zero.</h1>
        <p class="h2sub">My personal learning library.<br>Free for you to use too.</p>
        <div class="row" style="margin-top:26px">
          ${nx ? `<a class="btn pri lg" href="#/m/${nx[0].id}/${nx[1]}">${doneLessons() ? "Continue where you stopped" : "Start the first lesson"} ${ic("chevr")}</a>` : `<a class="btn pri lg" href="#/profile">All lessons done · open the Profile builder ${ic("chevr")}</a>`}
          <a class="h2how" href="#/howto">New here? How to use this course</a>
        </div>
      </div>
      <a class="h2r" href="#/maps" aria-label="Open the CSF wheel">${csfWheel()}</a>
    </section>
    <section class="sect"><div class="spread"><h2 class="h2">Your learning path</h2><a href="#/learn" class="fine">Open the full path ›</a></div>
      <div class="grid g4 lvlsum">${LEVELS.map(([k, t, d]) => { const ms = D.modules.filter(m => m.level === k); const n = ms.reduce((a, m) => a + m.lessons.length, 0), dn = ms.reduce((a, m) => a + modProgress(m).d, 0); return `<a class="panel pad" href="#/learn"><span class="kicker">${esc(t.split(" · ")[0])}</span><b>${esc(t.split(" · ")[1] || t)}</b><span class="fine">${ms.length} modules · ${dn}/${n} lessons</span>${bar(n ? Math.round(dn / n * 100) : 0)}</a>`; }).join("")}</div>
    </section>
    <section class="sect grid g2">
      <div class="panel pad"><h2 class="h2">Latest CSF news</h2>${D.news.slice(0, 2).map(n => `<p><span class="chip">${n.date}</span><br><a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.title)}</b></a></p>`).join("")}<a class="btn sm" href="#/news">All news ›</a></div>
      <div class="panel pad"><h2 class="h2">Read the source</h2><p>Everything here is checked against the official document, <b>NIST CSWP 29, The NIST Cybersecurity Framework (CSF) 2.0</b> (February 26, 2024). Text quoted from NIST is labelled; explanations and ABC Technologies examples are ours.</p><div class="row"><a class="btn sm" href="https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf" target="_blank" rel="noopener">Official PDF ↗</a><a class="btn sm" href="#/docs">All official docs ›</a></div></div>
    </section>`;
  };

  views.learn = () => {
    app.innerHTML = `<p class="kicker">Learning path</p><h1 class="h1">Fundamentals → CSF → applying it</h1>
    <p class="lede">${D.modules.length} modules, ${allLessons()} lessons, about ${hmin(courseMin())} of study${doneLessons() ? `, ${hmin(leftMin())} left` : ""}. Do them in order the first time; each one builds on the last. A lesson completes by itself when you have answered all its questions. <a href="#/howto">How to use this course</a></p>
    ${LEVELS.map(([k, t, d]) => `<div class="level sect"><h3><b>${t}</b> ${esc(d)}</h3>${modCards(k)}${testCard(k)}</div>`).join("")}`;
  };

  views.module = (id, li) => {
    const m = mod(id); if (!m) return views.notfound();
    li = Math.max(0, Math.min(+li || 0, m.lessons.length - 1));
    const L = m.lessons[li]; const key = `${m.id}:${li}`;
    const idx = D.modules.indexOf(m);
    const prev = li > 0 ? `#/m/${m.id}/${li - 1}` : idx > 0 ? `#/m/${D.modules[idx - 1].id}/${D.modules[idx - 1].lessons.length - 1}` : null;
    const next = li < m.lessons.length - 1 ? `#/m/${m.id}/${li + 1}` : idx < D.modules.length - 1 ? `#/m/${D.modules[idx + 1].id}/0` : null;
    S.lastAt = `#/m/${m.id}/${li}`; save();
    const p = modProgress(m);
    const endTerms = (m.terms || []).map(t => gloss[t] || gloss[String(t).toLowerCase()]).filter((g, i, a) => g && a.indexOf(g) === i);
    const nav = where => `<div class="lbar ${where}">
        ${prev ? `<a class="btn sm" href="${prev}" aria-label="Previous lesson">${ic("chevl")}<span class="lbl">Previous</span></a>` : `<span></span>`}
        <details class="lpick"><summary><span>Lesson ${li + 1} of ${m.lessons.length}</span><small>Module ${m.id} · ${p.d}/${p.n} done</small>${ic("chevr")}</summary>
          <div class="lpick-in"><p class="kicker">Module ${m.id} · ${esc(m.title)}</p>${m.lessons.map((l, i) => `<a href="#/m/${m.id}/${i}" ${i === li ? 'aria-current="page"' : ""} class="${S.done[`${m.id}:${i}`] ? "ok" : ""}"><i>${S.done[`${m.id}:${i}`] ? ic("check") : i + 1}</i><span>${esc(l.title)}</span></a>`).join("")}
          <a class="lpmap" href="#/map/${m.id}">${ic("map")} Mind map and one-page summary</a></div></details>
        ${next ? `<a class="btn sm nextl ${S.done[key] ? "pri" : ""}" href="${next}" aria-label="Next lesson"><span class="lbl">Next</span>${ic("chevr")}</a>` : `<a class="btn sm" href="#/progress"><span class="lbl">My progress</span>${ic("chevr")}</a>`}
      </div>`;
    app.innerHTML = `<article class="panel lesson ${m.function ? "fn fn-" + m.function : ""}">
        ${nav("top")}
        <div class="lhead"><h2>${esc(L.title)}</h2><div class="lmeta">${hwToggle()}<button type="button" class="btn sm nistbtn" id="nistbtn" aria-expanded="false">${ic("bookopen")} In the NIST document</button></div></div>
        ${li === 0 && m.map ? `<details class="tg bigpic-t"><summary><span class="tg-t">The big picture: module mind map</span>${ic("chevr")}</summary><div class="tg-b">${m.map}<p class="fine"><a href="#/map/${m.id}">Open the mind map, one-page summary and key terms ›</a></p></div></details>` : ""}
        <div class="body">${L.html}</div>
        <div class="lend"><span class="lstatus" id="lstat"></span></div>
        ${li === m.lessons.length - 1 && endTerms.length ? `<section class="mterms"><h3>Key terms of this module</h3><p class="fine">You have reached the end of module ${m.id}. Can you explain each term in your own words? Click a term to check yourself.</p><div class="tgrid">${endTerms.map(g => termBox(g)).join("")}</div></section>` : ""}
        ${nav("bottom")}
      </article>`;
    markWords($(".lesson .body", app));
    /* topics as toggle headings */
    const body = $(".lesson .body", app); const topics = $$(":scope > section.topic", body);
    S.lastTopic = S.lastTopic || {};
    const tstat = (sec) => { const qs = $$(".check", sec).map(c => S.checks[`${key}:${c.dataset.i}`]); return { n: qs.length, a: qs.filter(Boolean).length }; };
    const firstOpen = (() => { const k = S.lastTopic[key]; if (k && topics[k - 1]) return k - 1; const u = topics.findIndex(t => { const s = tstat(t); return s.a < s.n; }); return u < 0 ? 0 : u; })();
    topics.forEach((sec, k) => {
      const h = $(".topic-h", sec); const title = $("h3", h).textContent;
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "tg-h"; btn.setAttribute("aria-expanded", "false");
      const mark = () => { const s = tstat(sec); btn.innerHTML = `<span class="tg-n ${s.n && s.a === s.n ? "ok" : ""}">${s.n && s.a === s.n ? ic("check") : k + 1}</span><span class="tg-t">${esc(title)}</span><span class="tg-s">${s.n ? (s.a === s.n ? "done" : `${s.n - s.a} question${s.n - s.a === 1 ? "" : "s"}`) : ""}</span>${ic("chevr")}`; };
      mark(); h.replaceWith(btn); sec.classList.add("tg");
      const setOpen = (o, scroll) => { sec.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); if (o) { S.lastTopic[key] = k + 1; save(); if (scroll) btn.scrollIntoView({ behavior: "smooth", block: "start" }); } };
      btn.addEventListener("click", () => setOpen(!sec.classList.contains("open"), false));
      sec._open = setOpen; sec._mark = mark;
      setOpen(k === firstOpen, false);
    });
    const lstat = () => { const n = L.checks.length, a = L.checks.filter((_, i) => S.checks[`${key}:${i}`]).length; const el = $("#lstat", app); if (!el) return;
      el.className = "lstatus" + (S.done[key] ? " ok" : ""); el.innerHTML = S.done[key] ? `${ic("check")} Lesson complete` : `${a} of ${n} questions answered. The lesson completes when all are answered.`;
      $$(".nextl", app).forEach(nb => nb.classList.toggle("pri", !!S.done[key])); };
    $$(".check", app).forEach(el => renderCheck(el, L.checks[+el.dataset.i], `${key}:${el.dataset.i}`, () => {
      if (!S.done[key] && L.checks.every((_, i) => S.checks[`${key}:${i}`])) { S.done[key] = Date.now(); if (L.cat) SUBS.filter(s => s.cat === L.cat && !S.core[s.id]).forEach(s => S.core[s.id] = "learning"); save(); }
      lstat(); const sec = el.closest("section.topic"); if (sec && sec._mark) { sec._mark(); const s = tstat(sec); const k = topics.indexOf(sec);
        if (s.a === s.n && topics[k + 1] && !topics[k + 1].classList.contains("open")) { const nb = document.createElement("button"); nb.type = "button"; nb.className = "btn sm tg-next"; nb.innerHTML = `Next topic: ${esc($(".tg-t", topics[k + 1]).textContent)} ${ic("chevr")}`; if (!$(".tg-next", sec)) { sec.appendChild(nb); nb.addEventListener("click", () => { nb.remove(); sec._open(false); topics[k + 1]._open(true, true); }); } } } }));
    $$("[data-jump]", app).forEach(b => b.addEventListener("click", () => { const t = document.getElementById(b.dataset.jump); if (t) { t.open = true; t.scrollIntoView({ behavior: "smooth", block: "start" }); } }));
    $$(".lpick", app).forEach(d => d.addEventListener("toggle", () => { if (d.open) $$(".lpick", app).forEach(x => x !== d && (x.open = false)); }));
    lstat();
    $("#nistbtn").addEventListener("click", () => { if (drawerKind === "nist") { S.nistOpen = false; save(); closeDrawer(); syncNistBtn(); } else { S.nistOpen = true; save(); showNist(m, li, L); } });
    if (S.nistOpen && innerWidth >= 1300) showNist(m, li, L);
    window.scrollTo(0, 0);
  };

  views.core = (focus) => {
    app.innerHTML = `<div class="core-top"><div><p class="kicker">Appendix A · CSF Core explorer</p><h1 class="h1">6 Functions · 22 Categories · 106 Subcategories</h1>
      <p class="lede">The full CSF 2.0 Core, word for word from NIST. Search it, open a Category for a plain-language explanation, and mark each outcome as <b>learning</b> or <b>known</b> as you go. Gaps in numbering are intentional: they mark CSF 1.1 Subcategories that moved.</p>
      <div class="row" style="margin-top:16px"><input type="search" id="q" placeholder="Search outcomes, e.g. backup, supplier, PR.AA-05" aria-label="Search the Core" style="max-width:420px">
      <select id="fil" aria-label="Filter by status"><option value="">All</option><option value="new">Not started</option><option value="learning">Learning</option><option value="known">Known</option></select></div>
      <p class="fine" id="count"></p></div><div>${wheel()}</div></div>
      <div id="fns"></div>`;
    const draw = () => {
      const q = $("#q").value.trim().toLowerCase(); const fil = $("#fil").value; let shown = 0;
      const hl = t => q ? esc(t).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), m => `<mark>${m}</mark>`) : esc(t);
      $("#fns").innerHTML = D.core.map(f => {
        const cats = f.categories.map(c => {
          const subs = c.subcategories.filter(s => {
            const st = S.core[s.id] || "new";
            return (!fil || st === fil) && (!q || (s.id + " " + s.text + " " + c.name + " " + c.id + " " + (D.guide[s.id] || []).flat().join(" ")).toLowerCase().includes(q));
          });
          if (!subs.length) return "";
          shown += subs.length;
          const kn = c.subcategories.filter(s => S.core[s.id] === "known").length;
          const note = (D.modules.find(m => m.function === f.id)?.lessons || []).findIndex(l => l.cat === c.id);
          const fm = D.modules.find(m => m.function === f.id);
          return `<details class="cat" id="${c.id}" ${q || fil || (focus && focus.startsWith(c.id)) ? "open" : ""}><summary><b>${c.id}</b><span class="nm">${hl(c.name)}</span><span class="chip">${kn}/${c.subcategories.length} known</span></summary>
            <div class="inner"><p>${hl(c.desc)}</p>${fm && note >= 0 ? `<p><a class="btn sm" href="#/m/${fm.id}/${note}">Plain-language lesson and ABC example ›</a></p>` : ""}
            ${subs.map(s => { const st = S.core[s.id] || "new"; return `<div class="sub ${focus === s.id ? "hit" : ""}" id="${s.id}"><code>${s.id}</code><span>${hl(s.text)}${D.guide[s.id] ? `<details class="exp"><summary>Explain it</summary><p><b>In plain words:</b> ${esc(D.guide[s.id][0])}</p><p><b>Ask:</b> <em>${esc(D.guide[s.id][1])}</em></p><p><b>Evidence:</b> ${D.guide[s.id][2].map(esc).join("; ")}</p></details>` : ""}</span><span class="st" data-id="${s.id}">${["learning", "known"].map(x => `<button type="button" data-s="${x}" class="${st === x ? "on" : ""}" aria-pressed="${st === x}">${x}</button>`).join("")}</span></div>`; }).join("")}</div></details>`;
        }).join("");
        if (!cats) return "";
        return `<section class="panel fnblock fn fn-${f.id}" id="fn-${f.id}"><header><h3><span class="tag-fn">${f.id}</span>${f.name.toUpperCase()}</h3><p>${esc(f.desc)}</p></header>${cats}</section>`;
      }).join("") || `<div class="empty">No outcomes match.</div>`;
      $("#count").textContent = `${shown} of 106 outcomes shown · ${known()} marked known`;
      $$(".st button").forEach(b => b.addEventListener("click", () => {
        const id = b.parentElement.dataset.id; S.core[id] = S.core[id] === b.dataset.s ? undefined : b.dataset.s;
        if (!S.core[id]) delete S.core[id]; touch(); save(); draw();
      }));
    };
    $("#q").addEventListener("input", draw); $("#fil").addEventListener("change", draw);
    draw();
    if (focus) setTimeout(() => { const el = document.getElementById(focus); el && el.scrollIntoView({ block: "center" }); }, 30);
  };

  /* ---------------- profile builder ---------------- */
  const LV = ["0 · Not achieved", "1 · Partially", "2 · Largely", "3 · Fully"];
  views.profile = (tab) => {
    tab = tab || "edit";
    const P = S.profiles[S.active] || (S.profiles[S.active] = { meta: {}, rows: {} });
    app.innerHTML = `<p class="kicker">Section 3.1 · Organizational Profiles</p><h1 class="h1">Profile builder</h1>
      <p class="lede">Rate where an organization is (Current) and where it needs to be (Target) for each outcome, set priorities, and get a gap analysis and action plan. Practise on ABC Technologies (module 20) or profile an organization you know.</p>
      <div class="panel pad sect"><div class="row">
        <label class="mono fine" for="pick">Profile</label><select id="pick">${Object.keys(S.profiles).map(n => `<option ${n === S.active ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>
        <button class="btn sm" id="new" type="button">+ New</button><button class="btn sm" id="ren" type="button">Rename</button><button class="btn sm" id="del" type="button">Delete</button>
        <span style="flex:1"></span>
        <button class="btn sm" id="csv" type="button">Export CSV</button><button class="btn sm" id="json" type="button">Export JSON</button><label class="btn sm" style="cursor:pointer">Import JSON<input type="file" id="imp" accept=".json" hidden></label>
      </div>
      <div class="grid g3" style="margin-top:14px">
        <label class="fine">Scope (step 1)<input type="text" id="scope" value="${esc(P.meta.scope || "")}" placeholder="e.g. Payment platform and supporting systems"></label>
        <label class="fine">Current Tier (optional)<select id="ct" style="width:100%"><option value="">—</option>${D.tiers.map(t => `<option value="${t.n}" ${P.meta.ct == t.n ? "selected" : ""}>Tier ${t.n} · ${t.name}</option>`).join("")}</select></label>
        <label class="fine">Target Tier (optional)<select id="tt" style="width:100%"><option value="">—</option>${D.tiers.map(t => `<option value="${t.n}" ${P.meta.tt == t.n ? "selected" : ""}>Tier ${t.n} · ${t.name}</option>`).join("")}</select></label>
      </div></div>
      <div class="row sect" role="tablist"><a class="btn ${tab === "edit" ? "pri" : ""}" href="#/profile/edit">1 · Rate outcomes</a><a class="btn ${tab === "gaps" ? "pri" : ""}" href="#/profile/gaps">2 · Gaps and action plan</a></div>
      <div id="pv" class="sect"></div>
      <p class="fine">The 0–3 scale is a practice convention. NIST does not prescribe a Profile scoring scale; each organization decides what its Profiles record.</p>`;
    const meta = () => { P.meta.scope = $("#scope").value; P.meta.ct = $("#ct").value; P.meta.tt = $("#tt").value; save(); };
    ["scope", "ct", "tt"].forEach(i => $("#" + i).addEventListener("change", meta));
    $("#pick").addEventListener("change", e => { S.active = e.target.value; save(); route(); });
    $("#new").addEventListener("click", () => { const n = prompt("Name for the new Profile (e.g. My company · current state)"); if (n && !S.profiles[n]) { S.profiles[n] = { meta: {}, rows: {} }; S.active = n; save(); route(); } });
    $("#ren").addEventListener("click", () => { const n = prompt("New name", S.active); if (n && n !== S.active && !S.profiles[n]) { S.profiles[n] = P; delete S.profiles[S.active]; S.active = n; save(); route(); } });
    $("#del").addEventListener("click", () => { if (Object.keys(S.profiles).length > 1 && confirm(`Delete the Profile "${S.active}"? This cannot be undone.`)) { delete S.profiles[S.active]; S.active = Object.keys(S.profiles)[0]; save(); route(); } });
    $("#json").addEventListener("click", () => download(`${S.active}.profile.json`, JSON.stringify({ name: S.active, ...P }, null, 2), "application/json"));
    $("#csv").addEventListener("click", () => {
      const q = v => `"${String(v ?? "").replace(/^(?=[=+\-@\t\r])/, "'").replace(/"/g, '""')}"`;
      const lines = [["Function", "Category", "Subcategory", "Outcome (NIST CSF 2.0)", "Current", "Target", "Gap", "Priority", "Notes / evidence"].map(q).join(",")];
      SUBS.forEach(s => { const r = P.rows[s.id] || {}; const gap = r.c !== undefined && r.t !== undefined ? Math.max(0, r.t - r.c) : ""; lines.push([s.fn, s.cat, s.id, s.text, r.c ?? "", r.t ?? "", gap, r.p || "", r.n || ""].map(q).join(",")); });
      download(`${S.active}.profile.csv`, lines.join("\n"), "text/csv");
    });
    $("#imp").addEventListener("change", e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); const n = (o.name || "Imported") + (S.profiles[o.name] ? " (imported)" : ""); S.profiles[n] = cleanProfile(o); S.active = n; save(); route(); } catch (err) { alert("That file is not a nistcsfhub Profile JSON."); } }); });

    const pv = $("#pv");
    if (tab === "edit") {
      const sel = (id, k, val) => `<select data-id="${id}" data-k="${k}" aria-label="${k === "c" ? "Current" : "Target"} for ${id}"><option value="">—</option>${LV.map((l, i) => `<option value="${i}" ${val === i ? "selected" : ""}>${l}</option>`).join("")}</select>`;
      const rated = SUBS.filter(s => P.rows[s.id]?.c !== undefined).length;
      pv.innerHTML = `<p class="fine">${rated}/106 outcomes rated. Tip: you do not need to rate everything; a scoped Profile can focus on the outcomes that matter for your scope.</p>
      <div class="panel tbl"><table class="ptable"><thead><tr><th>ID</th><th>Outcome</th><th>Current</th><th>Target</th><th>Priority</th><th>Notes / evidence</th></tr></thead><tbody>
      ${D.core.map(f => `<tr class="fnrow fn fn-${f.id}"><td colspan="6">${f.id} · ${f.name.toUpperCase()}</td></tr>` + f.categories.map(c => `<tr class="catrow"><td colspan="6">${c.id} · ${esc(c.name)}</td></tr>` + c.subcategories.map(s => { const r = P.rows[s.id] || {}; return `<tr><td><a class="cid" href="#/core/${s.id}">${s.id}</a></td><td>${esc(s.text)}</td><td>${sel(s.id, "c", r.c)}</td><td>${sel(s.id, "t", r.t)}</td><td><select data-id="${s.id}" data-k="p"><option value="">—</option>${["High", "Medium", "Low"].map(x => `<option ${r.p === x ? "selected" : ""}>${x}</option>`).join("")}</select></td><td><input type="text" data-id="${s.id}" data-k="n" value="${esc(r.n || "")}" placeholder="evidence, owner…"></td></tr>`; }).join("")).join("")).join("")}
      </tbody></table></div>`;
      $$("[data-k]", pv).forEach(el => el.addEventListener("change", () => {
        const r = P.rows[el.dataset.id] || (P.rows[el.dataset.id] = {}); const k = el.dataset.k;
        if (el.value === "") delete r[k]; else r[k] = (k === "c" || k === "t") ? +el.value : el.value;
        if (!Object.keys(r).length) delete P.rows[el.dataset.id]; touch(); save();
      }));
    } else {
      const gaps = SUBS.map(s => ({ s, r: P.rows[s.id] || {} })).filter(x => x.r.t !== undefined && (x.r.c ?? 0) < x.r.t)
        .map(x => ({ ...x, gap: x.r.t - (x.r.c ?? 0), pr: { High: 0, Medium: 1, Low: 2 }[x.r.p] ?? 3 }))
        .sort((a, b) => a.pr - b.pr || b.gap - a.gap);
      const avg = (fid, k) => { const rs = SUBS.filter(s => s.fn === fid).map(s => P.rows[s.id]?.[k]).filter(v => v !== undefined); return rs.length ? rs.reduce((a, b) => a + b, 0) / rs.length : null; };
      pv.innerHTML = `<div class="grid g2"><div class="panel pad"><h2 class="h2">Current vs Target by Function</h2><div class="gapbars">${D.core.map(f => { const c = avg(f.id, "c"), t = avg(f.id, "t"); return `<div class="gb fn fn-${f.id}"><span>${f.id} ${f.name}</span><div class="track">${t !== null ? `<i class="t" style="width:${t / 3 * 100}%"></i>` : ""}${c !== null ? `<i class="c" style="width:${c / 3 * 100}%"></i>` : ""}</div><span>${c !== null ? c.toFixed(1) : "–"} → ${t !== null ? t.toFixed(1) : "–"}</span></div>`; }).join("")}</div>
        <div class="legend"><span><i style="background:var(--hot)"></i>Current (avg of rated)</span><span><i style="border:1px dashed var(--hot)"></i>Target</span></div></div>
        <div class="panel pad"><h2 class="h2">Summary</h2><p><b>${gaps.length}</b> outcomes below target. <b>${gaps.filter(g => g.r.p === "High").length}</b> are high priority.</p>${P.meta.ct || P.meta.tt ? `<p>Tier: ${P.meta.ct ? "Tier " + esc(P.meta.ct) : "—"} now → ${P.meta.tt ? "Tier " + esc(P.meta.tt) : "—"} target.</p>` : ""}<p class="fine">Step 4 of Section 3.1: analyze the gaps and create a prioritized action plan (for example a risk register or POA&amp;M). Export the CSV to turn this list into one.</p></div></div>
        <div class="panel sect tbl"><table><thead><tr><th>#</th><th>ID</th><th>Outcome</th><th>Now → Target</th><th>Priority</th><th>Notes / evidence</th></tr></thead><tbody>
        ${gaps.map((g, i) => `<tr><td class="mono">${i + 1}</td><td><a class="cid" href="#/core/${g.s.id}">${g.s.id}</a></td><td>${esc(g.s.text)}</td><td class="mono">${esc(g.r.c ?? 0)} → ${esc(g.r.t)}</td><td>${esc(g.r.p || "—")}</td><td>${esc(g.r.n || "")}</td></tr>`).join("") || `<tr><td colspan="6" class="soft">No gaps yet. Set Target ratings in step 1.</td></tr>`}
        </tbody></table></div>`;
    }
  };

  /* ---------------- tier check ---------------- */
  views.tiers = () => {
    const pick = S.tierPick || (S.tierPick = {});
    const hide = S.tierHide ?? true;
    const order = S.tierOrder || (S.tierOrder = { governance: shuffle([0, 1, 2, 3]), management: shuffle([0, 1, 2, 3]) });
    app.innerHTML = `<p class="kicker">Section 3.2 · Appendix B</p><h1 class="h1">Tier check</h1>
      <p class="lede">For each column, choose the description that best fits the organization you are assessing. The statements are quoted from NIST's notional illustration of the Tiers. Hide the Tier names to test yourself.</p>
      <label class="row fine sect"><input type="checkbox" id="hide" ${hide ? "checked" : ""}> Hide Tier names until I choose</label>
      ${["governance", "management"].map(dim => `<section class="sect"><h2 class="h2">Cybersecurity risk ${dim} <span class="fine">(${dim === "governance" ? "GOVERN" : "IDENTIFY, PROTECT, DETECT, RESPOND, RECOVER"})</span></h2>
        <div class="tiercards">${(hide ? order[dim].map(k => D.tiers[k]) : D.tiers).map((t, pos) => `<button type="button" class="panel tc ${pick[dim] === t.n ? "on" : ""}" data-dim="${dim}" data-n="${t.n}"><h4>${hide && !pick[dim] ? "Option " + "ABCD"[pos] : `Tier ${t.n} · ${t.name}`}</h4><ul>${t[dim].map(x => `<li>${esc(x)}</li>`).join("")}</ul></button>`).join("")}</div></section>`).join("")}
      <div class="panel pad sect" id="res"></div>
      <p class="fine">Source: NIST CSWP 29, Appendix B, Table 2. Tiers "should complement an organization's cybersecurity risk management methodology rather than replace it."</p>`;
    $("#hide").addEventListener("change", e => { S.tierHide = e.target.checked; save(); route(); });
    $$(".tc").forEach(b => b.addEventListener("click", () => { pick[b.dataset.dim] = +b.dataset.n; touch(); save(); route(); }));
    const g = pick.governance, m = pick.management;
    $("#res").innerHTML = g || m ? `<h2 class="h2">Result</h2><p>Governance looks like <b>${g ? `Tier ${g} · ${D.tiers[g - 1].name}` : "—"}</b>. Management looks like <b>${m ? `Tier ${m} · ${D.tiers[m - 1].name}` : "—"}</b>.</p>
      ${g && m && g !== m ? `<p class="soft">The two differ. That is common: an organization can have formal policy (governance) that is not yet practised consistently (management), or the other way round.</p>` : ""}
      <div class="row"><button class="btn sm" id="tp" type="button">Save as Current Tier in "${esc(S.active)}"</button><button class="btn sm" id="reset" type="button">Start over</button></div>` : `<p class="soft">Choose a card in each row to see the result.</p>`;
    $("#tp") && $("#tp").addEventListener("click", () => { const P = S.profiles[S.active]; P.meta.ct = Math.min(g || m, m || g); save(); $("#tp").textContent = "Saved ✓"; });
    $("#reset") && $("#reset").addEventListener("click", () => { S.tierPick = {}; delete S.tierOrder; save(); route(); });
  };

  /* ---------------- flashcards (Leitner) ---------------- */
  const DECKS = {
    glossary: { name: "Glossary", desc: "Key terms, NIST and plain-language", cards: () => D.glossary.map(g => ({ id: "g:" + g.term, f: g.term, b: g.def, src: srcLabel(g) })) },
    functions: { name: "Functions and Categories", desc: "6 Functions + 22 Categories by ID", cards: () => [...D.core.map(f => ({ id: "f:" + f.id, f: `${f.id}`, b: `${f.name.toUpperCase()}: ${f.desc}`, src: "NIST CSF 2.0 · Appendix A" })), ...Object.values(CAT).map(c => ({ id: "c:" + c.id, f: c.id, b: `${c.name}: ${c.desc}`, src: "NIST CSF 2.0 · Appendix A" }))] },
    subs: { name: "All 106 Subcategories", desc: "ID → official outcome text", cards: () => SUBS.map(s => ({ id: "s:" + s.id, f: s.id, b: s.text, src: `NIST CSF 2.0 · ${CAT[s.cat].name}` })) },
    reverse: { name: "Outcome → Category", desc: "Read an outcome, name its Category", cards: () => SUBS.map(s => ({ id: "r:" + s.id, f: s.text, b: `${s.cat} · ${CAT[s.cat].name} (${s.id})`, src: "NIST CSF 2.0 · Appendix A", small: true })) },
    tiers: { name: "Tiers", desc: "Appendix B statements → Tier", cards: () => D.tiers.flatMap(t => [...t.governance, ...t.management].map((x, i) => ({ id: `t:${t.n}:${i}`, f: x, b: `Tier ${t.n} · ${t.name}`, src: "NIST CSF 2.0 · Appendix B", small: true }))) },
  };
  const DAYS = [0, 1, 3, 7, 16, 35];
  function dueCards(deck) {
    const ids = deck === "all" ? Object.values(DECKS).flatMap(d => d.cards()) : DECKS[deck].cards();
    const now = Date.now();
    return ids.filter(c => S.cards[c.id] && S.cards[c.id].due <= now);
  }
  views.cards = (deck) => {
    if (!deck || !DECKS[deck]) {
      app.innerHTML = `<p class="kicker">Spaced repetition</p><h1 class="h1">Flashcards</h1><p class="lede">Cards you get right come back less often (1, 3, 7, 16, 35 days). Cards you miss come back today. A few minutes a day beats an hour once a week.</p>
        <div class="deckpick sect">${Object.entries(DECKS).map(([k, d]) => { const all = d.cards(); const seen = all.filter(c => S.cards[c.id]).length; const due = dueCards(k).length; return `<button type="button" class="panel" data-d="${k}"><b>${d.name}</b><span class="fine">${esc(d.desc)}</span><br><span class="chip ${due ? "hot" : ""}">${due} due</span> <span class="chip">${seen}/${all.length} seen</span></button>`; }).join("")}</div>`;
      $$(".deckpick button").forEach(b => b.addEventListener("click", () => location.hash = "#/cards/" + b.dataset.d));
      return;
    }
    const d = DECKS[deck]; const all = d.cards(); const now = Date.now();
    let queue = [...shuffle(all.filter(c => S.cards[c.id] && S.cards[c.id].due <= now)), ...shuffle(all.filter(c => !S.cards[c.id])).slice(0, 15)];
    let i = 0, flipped = false, right = 0;
    const draw = () => {
      if (i >= queue.length) {
        app.innerHTML = `<p class="kicker">${esc(d.name)}</p><h1 class="h1">Session done</h1><p class="lede">${right}/${queue.length} remembered. ${queue.length ? "Come back tomorrow for the cards that are due." : "Nothing is due in this deck right now."}</p><div class="row sect"><a class="btn pri" href="#/cards">All decks</a><button class="btn" id="more" type="button">Study 15 new cards</button></div>`;
        $("#more").addEventListener("click", () => { queue = shuffle(all.filter(c => !S.cards[c.id])).slice(0, 15); if (!queue.length) queue = shuffle(all).slice(0, 15); i = 0; right = 0; draw(); });
        return;
      }
      const c = queue[i]; flipped = false;
      const box = S.cards[c.id]?.box ?? 0;
      app.innerHTML = `<div class="spread"><div><p class="kicker">${esc(d.name)}</p><h1 class="h2">Card ${i + 1} of ${queue.length}</h1></div><a class="btn sm" href="#/cards">‹ Decks</a></div>
        <div class="stage"><div class="card3d" id="c3" tabindex="0" role="button" aria-label="Flip card"><div class="face panel"><span class="lbl">front · tap or press space</span><span class="cnt">box ${box}</span><div class="${c.small ? "back-t" : "front-t"}">${esc(c.f)}</div></div>
        <div class="face back panel"><span class="lbl">${esc(c.src)}</span><div class="back-t">${esc(c.b)}</div></div></div></div>
        <div class="grade" id="gr" hidden><button class="btn" data-g="0" type="button">Again <span class="fine">(1)</span></button><button class="btn" data-g="1" type="button">Hard <span class="fine">(2)</span></button><button class="btn pri" data-g="2" type="button">✓ Got it <span class="fine">(3)</span></button></div>
        <div class="boxes">${DAYS.map((x, k) => `<span>box ${k}: ${all.filter(cc => (S.cards[cc.id]?.box ?? -1) === k).length}</span>`).join("")}</div>`;
      const flip = () => { flipped = !flipped; $("#c3").classList.toggle("flip", flipped); $("#gr").hidden = !flipped; };
      $("#c3").addEventListener("click", flip);
      $$("#gr button").forEach(b => b.addEventListener("click", () => grade(+b.dataset.g)));
    };
    const grade = g => {
      const c = queue[i]; const cur = S.cards[c.id] || { box: 0 };
      const box = g === 0 ? 0 : g === 1 ? Math.max(1, cur.box) : Math.min(DAYS.length - 1, cur.box + 1);
      S.cards[c.id] = { box, due: Date.now() + (g === 0 ? 0 : DAYS[box] * 864e5) };
      if (g > 0) right++; else queue.push(c);
      touch(); save(); i++; draw();
    };
    keyHandler = e => {
      if (e.target.matches("input,textarea,select")) return;
      if (e.code === "Space") { e.preventDefault(); $("#c3") && $("#c3").click(); }
      if (flipped && ["Digit1", "Digit2", "Digit3"].includes(e.code)) grade(+e.code.slice(-1) - 1);
    };
    draw();
  };
  let keyHandler = null;
  document.addEventListener("keydown", e => keyHandler && keyHandler(e));

  /* ---------------- quiz ---------------- */
  views.quiz = () => location.replace("#/test/1");

  /* ---------------- glossary ---------------- */
  views.glossary = () => {
    const items = [...D.glossary].sort((a, b) => a.term.localeCompare(b.term));
    app.innerHTML = `<p class="kicker">Definitions and keywords</p><h1 class="h1">Glossary</h1><p class="lede">${items.length} terms. <span class="chip hot">NIST</span> means the definition is quoted from the CSF 2.0 document; the rest are nistcsfhub plain-language definitions. Underlined terms in lessons show these on hover.</p>
      <div class="row sect"><input type="search" id="gq" placeholder="Search terms and definitions" style="max-width:420px" aria-label="Search glossary"><select id="gs" aria-label="Source"><option value="">All sources</option><option value="nist">NIST only</option><option value="np">Plain-language only</option></select></div>
      <div class="az">${[...new Set(items.map(g => g.term[0].toUpperCase()))].map(l => `<a href="#/glossary" data-l="${l}">${l}</a>`).join("")}</div><div class="tgrid sect" id="gl"></div>`;
    const draw = () => {
      const q = $("#gq").value.toLowerCase(), s = $("#gs").value;
      $("#gl").innerHTML = items.filter(g => (!q || (g.term + " " + g.def + " " + (g.aka || []).join(" ")).toLowerCase().includes(q)) && (!s || (s === "nist" ? g.source.startsWith("nist") : g.source === "np")))
        .map((g, i, arr) => { const m = mod(g.module); const L0 = g.term[0].toUpperCase(); return termBox(g, `${srcLabel(g)}${m ? ` · learn it in <a href="#/m/${m.id}/0">module ${m.id}</a>` : ""}`, i === arr.findIndex(x => x.term[0].toUpperCase() === L0) ? "g-" + L0 : "", !!q && arr.length <= 8); }).join("") || `<div class="empty">No terms match.</div>`;
    };
    $("#gq").addEventListener("input", draw); $("#gs").addEventListener("change", draw);
    $$(".az a").forEach(a => a.addEventListener("click", e => { e.preventDefault(); const el = document.getElementById("g-" + a.dataset.l); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); }));
    draw();
  };

  /* ---------------- notes ---------------- */
  views.notes = () => {
    S.jnl = S.jnl || [];
    const notes = S.jnl.filter(n => (n.text || "").trim());
    const days = [...new Set(notes.map(n => n.d))].sort((a, b) => a === "earlier" ? 1 : b === "earlier" ? -1 : b.localeCompare(a));
    app.innerHTML = `<p class="kicker">Your notebook</p><h1 class="h1">My notes</h1><p class="lede">Every note you write with the <b>Notes</b> button, day by day. Each note remembers the page you wrote it on.</p>
      <div class="row sect"><button class="btn pri" id="nwrite" type="button">${ic("pen")} Write a note for today</button><button class="btn" id="md" type="button">Export notes (Markdown)</button></div>
      ${days.length ? days.map(d => `<section class="sect jday"><h2 class="h2">${fmtDay(d)}<span class="fine"> · ${notes.filter(n => n.d === d).length} note${notes.filter(n => n.d === d).length === 1 ? "" : "s"}</span></h2>
        ${notes.filter(n => n.d === d).sort((a, b) => b.at - a.at).map(n => `<article class="panel pad jnote"><div class="spread"><b>${esc(n.title)}</b>${n.page ? `<a class="fine" href="${esc(pageHref(n.page))}">open page ›</a>` : ""}</div><textarea data-id="${esc(n.id)}" aria-label="Note: ${esc(n.title)}">${esc(n.text)}</textarea></article>`).join("")}</section>`).join("")
        : `<div class="empty sect">No notes yet. Press the <b>Notes</b> button at the bottom right of any page to write one.</div>`}`;
    $$("textarea[data-id]", app).forEach(t => { const fit = () => { t.style.height = "auto"; t.style.height = t.scrollHeight + 4 + "px"; }; fit();
      t.addEventListener("input", () => { const n = S.jnl.find(x => x.id === t.dataset.id); if (n) { n.text = t.value; save(); } fit(); }); });
    $("#nwrite").addEventListener("click", showNotes);
    $("#md").addEventListener("click", () => {
      let md = `# My NIST CSF 2.0 notes (nistcsfhub)\n\n_Exported ${new Date().toLocaleString()}_\n\n`;
      days.forEach(d => { md += `## ${fmtDay(d)}${d !== "earlier" ? ` (${d})` : ""}\n\n`; notes.filter(n => n.d === d).forEach(n => md += `### ${n.title}\n\n${n.text}\n\n`); });
      download("nistcsfhub-notes.md", md, "text/markdown");
    });
  };

  /* ---------------- news + docs ---------------- */
  views.news = () => {
    app.innerHTML = `<p class="kicker">What's changing</p><h1 class="h1">CSF news and history</h1><p class="lede">Official CSF updates, checked against NIST's own announcements. For daily cyber security news with the GRC lesson behind each story, see the sister project <a href="https://hackwithdc.github.io/newsploit/" target="_blank" rel="noopener">newsploit</a>.</p>
      <div class="grid g2 sect" style="align-items:start"><div><h2 class="h2">Recent updates</h2><div class="grid news">${D.news.map(n => `<a class="panel" href="${esc(n.url)}" target="_blank" rel="noopener"><span class="chip">${n.date}</span> ${n.tags.map(t => `<span class="chip hot">${esc(t)}</span>`).join(" ")}<h4>${esc(n.title)} ↗</h4><p>${esc(n.summary)}</p></a>`).join("")}</div>
        <p class="fine" style="margin-top:14px">News list last updated ${esc(D.news[0].date)}. For everything since, check the <a href="https://nist.gov/cyberframework/updates-archive" target="_blank" rel="noopener">NIST CSF updates archive</a> and <a href="https://csrc.nist.gov/News" target="_blank" rel="noopener">CSRC news</a>. Spotted something new? <a href="https://github.com/hackwithdc/nistcsfhub/issues" target="_blank" rel="noopener">Open an issue</a>.</p></div>
        <div class="panel pad"><h2 class="h2">Timeline</h2><ol class="tl">${D.timeline.map(t => `<li><b>${esc(t.date)}</b> · <strong>${esc(t.title)}</strong><br>${esc(t.text)}</li>`).join("")}</ol></div></div>`;
  };
  views.docs = () => {
    const groups = [...new Set(D.resources.map(r => r.group))];
    app.innerHTML = `<p class="kicker">Official documents and tools</p><h1 class="h1">Docs</h1><p class="lede">Go to the source. These are the official NIST pages and PDFs this course is built on, plus where to find Implementation Examples and Informative References.</p>
      ${groups.map(g => `<section class="sect"><h2 class="h2">${esc(g)}</h2><div class="grid g2">${D.resources.filter(r => r.group === g).map(r => `<a class="panel pad" style="text-decoration:none;display:block" href="${esc(r.url)}" target="_blank" rel="noopener"><b>${esc(r.title)} ↗</b><p class="fine" style="margin:6px 0 0">${esc(r.note)}</p></a>`).join("")}</div></section>`).join("")}
      <section class="sect panel pad"><h2 class="h2">How to cite the CSF</h2><p class="mono" style="font-size:14px">National Institute of Standards and Technology (2024) The NIST Cybersecurity Framework (CSF) 2.0. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Cybersecurity White Paper (CSWP) NIST CSWP 29. https://doi.org/10.6028/NIST.CSWP.29</p></section>`;
  };
  /* ---------------- community: people, papers, videos ---------------- */
  const COM = D.community || { people: [], papers: [], videos: [] };
  const comLesson = ref => {
    if (!ref) return "";
    const [mid, li] = ref.split("/"); const m = D.modules.find(x => x.id === mid); const l = m && m.lessons[+li];
    return l ? `<a class="chip" href="#/m/${mid}/${li}">Module ${esc(mid)} · ${esc(l.title)}</a>` : "";
  };
  const comHead = (kicker, title, lede) => `<p class="kicker">${kicker}</p><h1 class="h1">${title}</h1><p class="lede">${lede}</p>
    <div class="row comtabs" role="navigation" aria-label="Learn from others">
      <a class="btn ${location.hash.startsWith("#/people") ? "pri" : ""}" href="#/people">GRC people</a>
      <a class="btn ${location.hash.startsWith("#/papers") ? "pri" : ""}" href="#/papers">Free papers</a>
      <a class="btn ${location.hash.startsWith("#/videos") ? "pri" : ""}" href="#/videos">▶ Videos</a></div>`;
  const comFoot = () => `<p class="fine sect">Links checked ${esc(COM.checked || "")}. Not affiliated with anyone listed; they're here for their public work. Spotted a broken link or know someone great? <a href="https://github.com/hackwithdc/nistcsfhub/issues" target="_blank" rel="noopener">Open an issue</a>.</p>`;
  const initials = n => n.replace(/,.*$/, "").split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  views.people = () => {
    app.innerHTML = comHead("Learn from others", "GRC people to follow", "Practitioners whose public work teaches GRC well. Each card says what they're known for and which part of this course their work helps with.")
      + `<div class="grid g2 sect people">${COM.people.map(p => `<article class="panel pad person">
          <div class="ph"><span class="av">${esc(initials(p.name))}</span><div><h3>${esc(p.name)}</h3><div>${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join(" ")}</div></div></div>
          <p>${esc(p.known_for)}</p>
          <p class="fine"><b>Learn from them:</b> ${esc(p.learn)}</p>
          <div class="row">${p.links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>
        </article>`).join("")}</div>` + comFoot();
  };
  views.papers = () => {
    const groups = [...new Set(COM.papers.map(p => p.group))];
    app.innerHTML = comHead("Learn from others", "Free GRC research papers", "Reports, papers and laws that are free to read. Each one says why it's worth your time and links to the lesson it goes with.")
      + groups.map(g => `<section class="sect"><h2 class="h2">${esc(g)}</h2><div class="grid g2">${COM.papers.filter(p => p.group === g).map(p => `<article class="panel pad paper">
          <span class="chip hot">${esc(p.year)}</span> <span class="fine">${esc(p.by)}</span>
          <h3><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)} ↗</a></h3>
          <p>${esc(p.why)}</p>${comLesson(p.lesson)}</article>`).join("")}</div></section>`).join("") + comFoot();
  };
  views.videos = () => {
    const groups = [...new Set(COM.videos.map(v => v.group))];
    app.innerHTML = comHead("Learn from others", "GRC videos", "Hand-picked videos on YouTube. Click a picture to watch it on YouTube.")
      + groups.map(g => `<section class="sect"><h2 class="h2">${esc(g)}</h2><div class="grid g3 vids">${COM.videos.filter(v => v.group === g).map(v => `<a class="panel vid" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener">
          <span class="thumb"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg"><span class="play" aria-hidden="true">▶</span></span>
          <span class="vb"><b>${esc(v.title)}</b>${v.channel ? `<span class="fine">${esc(v.channel)}</span>` : ""}<span class="fine">${esc(v.why)}</span><span class="chip">Watch on YouTube ↗</span></span></a>`).join("")}</div></section>`).join("") + comFoot();
    $$(".vid img").forEach(img => img.addEventListener("error", () => img.closest(".thumb").classList.add("noimg")));
  };
  /* ---------------- hard-word helper ---------------- */
  const WORDS = D.words || [];
  const WFORM = {};
  WORDS.forEach((w, i) => w.forms.forEach(f => { WFORM[f.toLowerCase()] = i; }));
  const WRE = WORDS.length ? new RegExp("\\b(" + Object.keys(WFORM).sort((a, b) => b.length - a.length).map(f => f.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&").replace(/ /g, "\\s+")).join("|") + ")\\b", "gi") : null;
  const WSKIP = "a,button,code,pre,h1,h2,h3,h4,input,textarea,select,script,style,.hw,.gl,.chip,.kicker,.nl,.ns-k,figcaption,.cid,svg,.mm,.dg,.no-hw";
  const WBLOCK = "p,li,td,th,blockquote,dd,figcaption,.topic-b,.lead-in";
  function markWords(root) {
    if (!WRE || !root) return;
    const seen = new WeakMap();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && !n.parentElement.closest(WSKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const text = node.nodeValue; WRE.lastIndex = 0;
      const block = node.parentElement.closest(WBLOCK) || root;
      let used = seen.get(block); if (!used) { used = new Set(); seen.set(block, used); }
      let m, last = 0, frag = null;
      while ((m = WRE.exec(text))) {
        const k = WFORM[m[1].toLowerCase().replace(/\s+/g, " ")]; if (k === undefined || used.has(k)) continue;
        used.add(k); frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const b = document.createElement("button"); b.type = "button"; b.className = "hw"; b.dataset.w = k; b.textContent = m[1]; b.title = "Tap for a simple meaning";
        frag.appendChild(b); last = m.index + m[1].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
    });
  }
  const hwpop = document.createElement("div"); hwpop.id = "hwpop"; hwpop.setAttribute("role", "dialog"); hwpop.hidden = true; document.body.appendChild(hwpop);
  const sentenceOf = el => {
    const block = el.closest(WBLOCK) || el.parentElement; const full = (block.textContent || "").replace(/\s+/g, " ").trim();
    const parts = full.match(/[^.!?]+[.!?]?["”')]*\s*/g) || [full]; const w = el.textContent;
    const s = (parts.find(p => p.includes(w)) || full).trim();
    return s.length > 320 ? s.slice(0, 320) + "…" : s;
  };
  function showWord(el) {
    const w = WORDS[+el.dataset.w]; if (!w) return;
    const s = sentenceOf(el); const said = el.textContent;
    const hl = esc(s).replace(new RegExp("\\b(" + said.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&") + ")\\b", "i"), "<mark>$1</mark>");
    hwpop.innerHTML = `<div class="hw-h"><b>${esc(said)}</b><span>${said.toLowerCase() !== w.w ? `from “${esc(w.w)}”` : ""}</span><button type="button" class="hw-say" aria-label="Hear the word"></button><button type="button" class="hw-x" aria-label="Close">✕</button></div>
      <p class="hw-m"><span>Meaning</span>${esc(w.simple)}</p>
      ${w.csf ? `<p class="hw-c"><span>In the CSF</span>${esc(w.csf)}</p>` : ""}
      <p class="hw-s"><span>In this sentence</span>${hl}</p>`;
    hwpop.hidden = false;
    const r = el.getBoundingClientRect(); const pw = hwpop.offsetWidth, ph = hwpop.offsetHeight;
    let x = Math.min(Math.max(8, r.left - 20), innerWidth - pw - 8); let y = r.bottom + 8; if (y + ph > innerHeight - 8) y = Math.max(8, r.top - ph - 8);
    hwpop.style.left = x + "px"; hwpop.style.top = y + "px";
    $(".hw-x", hwpop).addEventListener("click", () => { hwpop.hidden = true; el.focus(); });
    $(".hw-say", hwpop).addEventListener("click", () => { if ("speechSynthesis" in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(said); u.lang = "en-US"; u.rate = .8; speechSynthesis.speak(u); } });
  }
  document.addEventListener("click", e => { const b = e.target.closest(".hw"); if (b && !document.body.classList.contains("hw-off")) { e.preventDefault(); e.stopPropagation(); showWord(b); } else if (!e.target.closest("#hwpop")) hwpop.hidden = true; }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape") hwpop.hidden = true; });
  addEventListener("scroll", () => { hwpop.hidden = true; }, { passive: true });
  const applyHw = () => document.body.classList.toggle("hw-off", S.hw === false);
  const hwToggle = () => `<button type="button" class="btn sm hwt" aria-pressed="${S.hw !== false}" title="Underline hard English words and tap them for a simple meaning">Aa Word help: ${S.hw !== false ? "on" : "off"}</button>`;
  document.addEventListener("click", e => { const t = e.target.closest(".hwt"); if (!t) return; S.hw = S.hw === false; save(); applyHw(); $$(".hwt").forEach(x => { x.setAttribute("aria-pressed", S.hw !== false); x.textContent = "Aa Word help: " + (S.hw !== false ? "on" : "off"); }); });
  applyHw();

  /* ---------------- the official document, section by section ---------------- */
  const DOCSECS = [
    { k: "Preface", t: "Front matter", sub: "Cover, abstract, contents, preface", pages: [1, 2, 3, 4, 5] },
    { k: "1", t: "1 · CSF Overview", sub: "What the CSF is and who it is for", pages: [6, 7] },
    { k: "2", t: "2 · The CSF Core", sub: "Functions, and Figs. 1 and 2", pages: [8, 9, 10] },
    { k: "3", t: "3 · Profiles and Tiers", sub: "Figs. 3 and 4", pages: [11, 12, 13] },
    { k: "4", t: "4 · Online resources", sub: "References, examples, guides", pages: [14] },
    { k: "5", t: "5 · Communication and integration", sub: "Figs. 5 and 6", pages: [15, 16, 17, 18, 19] },
    { k: "A", t: "Appendix A · CSF Core", sub: "All 106 outcomes", pages: [20, 21, 22, 23, 24, 25, 26, 27, 28] },
    { k: "B", t: "Appendix B · CSF Tiers", sub: "The Tier table", pages: [29, 30] },
    { k: "C", t: "Appendix C · Glossary", sub: "12 official terms", pages: [31] }
  ];
  const FIGCAP = { 1: "CSF Core structure", 2: "CSF Functions", 3: "Steps for creating and using a CSF Organizational Profile", 4: "CSF Tiers for cybersecurity risk governance and management", 5: "Using the CSF to improve risk management communication", 6: "Cybersecurity and privacy risk relationship" };
  const docPara = t => {
    t = t.replace(/^o (?=[A-Z]{2}\.[A-Z]{2}-\d\d:)/, "");
    const fig = t.match(/^Fig\. (\d)\. /);
    if (fig) return `<figure class="nistfig docfig"><button class="figzoom" type="button" data-fig="${fig[1]}" aria-label="Enlarge Fig. ${fig[1]}"><img src="assets/fig/fig${fig[1]}.jpg" alt="Fig. ${fig[1]}. ${esc(FIGCAP[fig[1]])}" loading="lazy"></button><figcaption>${esc(t)}</figcaption></figure>`;
    if (isHead(t)) return `<h3 class="dh">${esc(t)}</h3>`;
    const sub = t.match(/^([A-Z]{2}\.[A-Z]{2}-\d\d):\s*(.*)$/);
    if (sub) return `<p class="dsub"><a class="cid" href="#/core/${sub[1]}">${sub[1]}</a> ${esc(sub[2])}</p>`;
    const cat = t.match(/^(.{3,80}?) \(([A-Z]{2}(?:\.[A-Z]{2})?)\):\s*(.*)$/);
    if (cat) return `<p class="dcat ${cat[2].includes(".") ? "" : "dfn"}"><b>${esc(cat[1])} (${cat[2]})</b>: ${esc(cat[3])}</p>`;
    if (/^\d{1,2}$|^[ivx]+$/.test(t.trim())) return "";
    return `<p>${esc(t)}</p>`;
  };
  /* PDF-style pages: built from content/nist-doc.json (extracted from the official PDF) */
  const NDOC = D.nistdoc || [];
  const linkIds = h => h.replace(/<b>((?:[A-Z]{2}\.[A-Z]{2})(?:-\d\d)?):<\/b>/g, (m, id) => `<b><a class="cid" href="#/core/${id}">${id}</a>:</b>`);
  const pdfHref = pg => { const sec = DOCSECS.find(x => x.pages.includes(pg)); return sec ? `#/csf/${sec.k}#p${pg}` : ""; };
  const blockHtml = (b, pg) => {
    switch (b.t) {
      case "h": return `<h${b.lv === 3 ? 4 : 3} class="ph${b.lv}">${b.html}</h${b.lv === 3 ? 4 : 3}>`;
      case "li": return `<div class="pli l${b.lv} in${b.in || 0} ${pg >= 20 && pg <= 28 && b.lv === 1 ? "pcat" : ""}"><span class="pmk">${b.mk === "o" ? "o" : esc(b.mk)}</span><div>${linkIds(b.html)}</div></div>`;
      case "box": return `<div class="pbox">${b.html}</div>`;
      case "fig": return `<figure class="pfig"><button class="figzoom" type="button" data-fig="${b.n}" aria-label="Enlarge Fig. ${b.n}"><img src="assets/fig/fig${b.n}.jpg" alt="Fig. ${b.n}. ${esc(FIGCAP[b.n])}" loading="lazy"></button><figcaption>${b.html}</figcaption></figure>`;
      case "cap": return `<p class="pcap">${b.html}</p>`;
      case "fn": return `<p class="pfn">${b.html}</p>`;
      case "term": return `<p class="pterm">${b.html}</p>`;
      case "toc": { const h = b.pdf ? pdfHref(b.pdf) : ""; return `<p class="ptoc ${b.bold ? "b" : ""} t${b.lv}">${h ? `<a href="${h}">` : "<span>"}<span class="tt">${esc(b.title)}</span><span class="dots"></span><span class="tp">${esc(b.label)}</span>${h ? "</a>" : "</span>"}</p>`; }
      case "table": { const head = b.rows[0], body = b.rows.slice(1);
        const cell = (c, tag) => c === null ? "" : `<${tag}${c.rs ? ` rowspan="${c.rs}"` : ""}>${(c.p || []).map(x => `<p>${linkIds(x)}</p>`).join("")}</${tag}>`;
        return `<div class="ptbl"><table><thead><tr>${head.map(c => cell(c, "th")).join("")}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => cell(c, "td")).join("")}</tr>`).join("")}</tbody></table></div>`; }
      default: return `<p class="pp ${b.size === 10 ? "small" : ""} ${pg >= 20 && pg <= 28 && /^<b>[A-Z]{4,}/.test(b.html) ? "pfun" : ""}">${linkIds(b.html)}</p>`;
    }
  };
  const docPage = pg => {
    const P = NDOC.find(p => p.pdf === pg); if (!P) return "";
    if (pg === 1) { const big = P.blocks.filter(b => b.size === 40).map(b => b.html).join(" "); const rest = P.blocks.filter(b => b.size !== 40);
      return `<div class="pcover"><p class="pct">${big}</p>${rest.map(b => `<p class="${b.size === 14 ? "pco" : "pcs"}">${b.html}</p>`).join("")}</div>`; }
    return P.blocks.map(b => blockHtml(b, pg)).join("");
  };
  const paperPage = pg => { const P = NDOC.find(p => p.pdf === pg) || {};
    return `<section class="paper ${pg === 1 ? "cover" : ""}" id="p${pg}" aria-label="PDF page ${pg}">
      ${pg === 1 ? "" : `<header class="prun"><span>NIST CSWP 29<br>February 26, 2024</span><span>The NIST Cybersecurity Framework (CSF) 2.0</span></header>`}
      <div class="pbody">${docPage(pg)}</div>
      <footer class="pfoot"><span>${esc(P.label || "")}</span><a href="${PDF}#page=${pg}" target="_blank" rel="noopener" title="Open this page in the PDF">PDF p.${pg}</a></footer></section>`; };

  /* ---------------- hide and recall (on the official text) ---------------- */
  const RC_STOP = new Set("about above after again against also among another because been before being below between both cannot could does doing during each either every from further have having here into itself just like more most much must only other ought over same should since some such than that their them then there these they this those through under until upon very want were what when where which while whom whose will with within without would your yours".split(" "));
  const RC_PCT = [0, 0.12, 0.25, 0.42];
  const RC_KEY = new Set((D.glossary || []).flatMap(g => g.term.toLowerCase().split(/[^a-z]+/)).filter(w => w.length > 4).concat(["govern","identify","protect","detect","respond","recover","outcomes","profile","profiles","tiers","categories","subcategories","functions","risks","governance","management","taxonomy","organizational","current","target","partial","informed","repeatable","adaptive"]));
  const RC_START = [2, 6, 8, 11, 12];
  const rcHash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
  const rcNorm = w => w.toLowerCase().normalize("NFKD").replace(/[’']/g, "'").replace(/[^a-z0-9']/g, "");
  const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9; let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; };
  const rcOk = (typed, word) => { const a = rcNorm(typed), b = rcNorm(word); if (!a) return false; if (a === b) return true; const d = lev(a, b); return b.length >= 9 ? d <= 2 : b.length >= 5 ? d <= 1 : false; };
  const rcState = pg => { S.recall = S.recall || {}; return S.recall[pg] = S.recall[pg] || { lvl: 1, best: 0, missed: [], tries: 0 }; };
  function applyRecall(root) {
    $$(".paper", root).forEach(sheet => {
      const pg = +sheet.id.slice(1); if (pg === 1 || pg === 4) return;
      const st = rcState(pg); const missed = new Set(st.missed || []);
      const walker = document.createTreeWalker($(".pbody", sheet), NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && n.parentElement.closest(".pp,.pli>div,.pbox,.ptbl td") && !n.parentElement.closest("a,h3,h4,.pcap,figcaption,.pfn,.pterm,sup,.sc") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
      const cands = []; let idx = 0;
      nodes.forEach((node, ni) => { const re = /[A-Za-z][A-Za-z’'-]{3,}[A-Za-z]/g; let m;
        while ((m = re.exec(node.nodeValue))) { const w = m[0]; if (RC_STOP.has(w.toLowerCase())) { idx++; continue; }
          const key = idx++; const strong = (node.parentElement.closest("b,i,strong,em") ? 0.35 : 0) + (RC_KEY.has(w.toLowerCase()) ? 0.3 : 0);
          cands.push({ ni, at: m.index, w, key, score: rcHash(pg + ":" + key) - strong - Math.min(w.length, 12) / 40 }); } });
      const want = Math.round(cands.length * RC_PCT[st.lvl]);
      const pick = new Set(cands.slice().sort((a, b) => a.score - b.score).slice(0, want).map(c => c.key));
      missed.forEach(k => pick.add(k));
      const byNode = {}; cands.filter(c => pick.has(c.key)).forEach(c => (byNode[c.ni] = byNode[c.ni] || []).push(c));
      Object.entries(byNode).forEach(([ni, list]) => { const node = nodes[ni], text = node.nodeValue; let last = 0; const frag = document.createDocumentFragment();
        list.sort((a, b) => a.at - b.at).forEach(c => { frag.appendChild(document.createTextNode(text.slice(last, c.at)));
          const inp = document.createElement("input"); inp.className = "rcb" + (missed.has(c.key) ? " again" : ""); inp.dataset.w = c.w; inp.dataset.k = c.key; inp.style.width = (Math.max(4, c.w.length) * 0.62 + 0.8) + "em";
          inp.setAttribute("aria-label", "Hidden word, " + c.w.length + " letters"); inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("autocapitalize", "off");
          frag.appendChild(inp); last = c.at + c.w.length; });
        frag.appendChild(document.createTextNode(text.slice(last))); node.replaceWith(frag); });
      const total = $$(".rcb", sheet).length; if (!total) return;
      const bar = document.createElement("div"); bar.className = "rcbar";
      bar.innerHTML = `<span><b>Recall</b> · level ${st.lvl} of 3 · <span class="rcn">0</span> of ${total} done</span><span><button type="button" class="btn sm" data-rcall>Show all</button></span>`;
      $(".prun", sheet).after(bar);
    });
  }
  function rcFinishCheck(sheet) {
    const all = _rcAll(sheet), done = all.filter(i => i.dataset.res && !i.classList.contains("judge")); const n = $(".rcn", sheet); if (n) n.textContent = done.length;
    if (done.length < all.length || sheet.dataset.rcdone) return; sheet.dataset.rcdone = 1;
    const pg = +sheet.id.slice(1), st = rcState(pg), right = done.filter(i => i.dataset.res === "ok").length, pct = Math.round(right / all.length * 100);
    st.missed = done.filter(i => i.dataset.res !== "ok").map(i => +i.dataset.k); st.tries++; st.best = Math.max(st.best || 0, st.lvl * 100 + pct); st.last = Date.now();
    let msg = `${right} of ${all.length} right (${pct}%).`;
    if (pct >= 90 && st.lvl < 3) { st.lvl++; st.missed = []; msg += ` Level ${st.lvl} next time: more words will be hidden.`; }
    else if (pct >= 90) msg += " Top level. You know this page well.";
    else if (st.missed.length) msg += ` The ${st.missed.length} you missed will be hidden again next time.`;
    S.recallDays = S.recallDays || {}; S.recallDays[today()] = 1; touch(); save();
    const bar = $(".rcbar", sheet); if (bar) bar.innerHTML = `<span><b>Recall</b> · ${esc(msg)}</span><span><button type="button" class="btn sm" data-rcagain>Try this page again</button></span>`;
  }
  const rcReveal = (inp, ok) => { if (inp.dataset.res) return; inp.dataset.res = ok ? "ok" : "miss"; const sp = document.createElement("span"); sp.className = "rcw " + (ok ? "ok" : "miss"); sp.textContent = inp.dataset.w; sp.dataset.k = inp.dataset.k; sp.dataset.res = inp.dataset.res; inp.replaceWith(sp); return sp; };
  document.addEventListener("keydown", e => { const inp = e.target.closest && e.target.closest(".rcb"); if (!inp || e.key !== "Enter") return; e.preventDefault();
    const sheet = inp.closest(".paper"); const v = inp.value.trim();
    if (!v) { // reveal, then let them judge themselves
      const sp = rcReveal(inp, false); sp.classList.add("judge"); sp.insertAdjacentHTML("afterend", `<span class="rcj"><button type="button" data-rcj="ok" title="I knew it">Knew it</button><button type="button" data-rcj="miss" title="I did not know it">Missed</button></span>`);
    } else rcReveal(inp, rcOk(v, inp.dataset.w));
    const next = $$(".rcb", document).find(x => !x.dataset.res); if (next && sheet.contains(next)) next.focus();
    rcFinishCheck(sheet); });
  document.addEventListener("click", e => {
    const j = e.target.closest("[data-rcj]"); if (j) { const wrap = j.parentElement, sp = wrap.previousElementSibling; sp.dataset.res = j.dataset.rcj; sp.className = "rcw " + (j.dataset.rcj === "ok" ? "ok" : "miss"); wrap.remove(); rcFinishCheck(sp.closest(".paper")); return; }
    const all = e.target.closest("[data-rcall]"); if (all) { const sheet = all.closest(".paper"); $$(".rcb", sheet).forEach(i => rcReveal(i, false)); rcFinishCheck(sheet); return; }
    if (e.target.closest("[data-rcagain]")) route();
  });
  // the result of a typed or revealed blank is stored on the span; count spans too
  const _rcAll = sheet => $$(".rcb, .rcw", sheet);
  /* ---------------- reading timer for the document page ---------------- */
  let docTimer = null, lastAct = Date.now(), tickN = 0;
  const fmtT = s => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h} h ${m} min` : m ? `${m} min ${String(x).padStart(2, "0")} s` : `${x} s`; };
  const docTotal = () => Object.values(S.docTime || {}).reduce((a, b) => a + b, 0);
  ["scroll", "mousemove", "keydown", "touchstart", "click", "wheel"].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
  function stopDocTimer() { if (docTimer) { clearInterval(docTimer); docTimer = null; save(); } }
  function startDocTimer(k) {
    stopDocTimer(); S.docTime = S.docTime || {}; lastAct = Date.now();
    docTimer = setInterval(() => {
      if (!location.hash.startsWith("#/csf")) return stopDocTimer();
      const active = !document.hidden && document.hasFocus() && Date.now() - lastAct < 90000;
      const st = $("#rtstate");
      if (active) { S.docTime[k] = (S.docTime[k] || 0) + 1; if (++tickN % 5 === 0) save(); }
      if (st) { st.textContent = active ? "reading" : "paused"; st.className = active ? "on" : ""; }
      const a = $("#rtsec"), b = $("#rttot"), c = $(`.doctoc a[href="#/csf/${k}"] .tsec`);
      if (a) a.textContent = fmtT(S.docTime[k]); if (b) b.textContent = fmtT(docTotal()); if (c) c.textContent = "" + fmtT(S.docTime[k]);
    }, 1000);
  }
  addEventListener("visibilitychange", () => { if (document.hidden) save(); });
  addEventListener("pagehide", save);
  views.csf = (k) => {
    const i = Math.max(0, DOCSECS.findIndex(s => s.k === k)); const sec = DOCSECS[i];
    S.docRead = S.docRead || {}; const nRead = DOCSECS.filter(s => S.docRead[s.k]).length;
    const size = S.docSize || 17;
    app.innerHTML = `<p class="kicker">The official document · NIST CSWP 29 · February 26, 2024</p><h1 class="h1">NIST CSF 2.0</h1>
      <p class="lede">NIST's exact words, section by section. Tap an underlined word for a simple meaning.</p>
      <div class="docwrap">
        <nav class="panel doctoc" aria-label="Sections of the document"><p class="kicker">${nRead}/${DOCSECS.length} sections read</p>${bar(Math.round(nRead / DOCSECS.length * 100))}
          ${DOCSECS.map((s, j) => `<a href="#/csf/${s.k}" ${j === i ? 'aria-current="page"' : ""} class="${S.docRead[s.k] ? "ok" : ""}"><i>${S.docRead[s.k] ? "✓" : ""}</i><span><b>${esc(s.t)}</b><small>${esc(s.sub)}</small></span></a>`).join("")}
          <p class="fine" style="margin:12px 0 0"><a href="#/m/08/2">Abstract, Preface or Section 1: which answers what? ›</a></p><p class="fine" style="margin:6px 0 0"><a href="${PDF}" target="_blank" rel="noopener">Open the original PDF ↗</a></p></nav>
        <article class="panel docread">
          <div class="doctools"><button type="button" class="btn sm ${S.rcOn ? "pri" : ""}" data-rcmode aria-pressed="${!!S.rcOn}" title="Hide key words and fill them in from memory">${S.rcOn ? "Recall: on" : "Hide and recall"}</button>${hwToggle()}<button type="button" class="btn sm" data-fs="-1" aria-label="Smaller text">A−</button><button type="button" class="btn sm" data-fs="1" aria-label="Bigger text">A+</button><a class="btn sm" href="${PDF}#page=${sec.pages[0]}" target="_blank" rel="noopener">PDF p.${sec.pages[0]} ↗</a></div>
          <p class="kicker">Section ${i + 1} of ${DOCSECS.length}</p><h2 class="h2" style="margin-top:4px">${esc(sec.t)}</h2>
          <div class="docbody paperstack" style="--fs:${size}px">${sec.pages.map(paperPage).join("")}</div>
          <p class="fine">Laid out page by page like the official PDF, with NIST's exact words. The numbers at the foot of each page are NIST's own page numbers.</p>
          <div class="lnav">${i > 0 ? `<a class="btn" href="#/csf/${DOCSECS[i - 1].k}">‹ ${esc(DOCSECS[i - 1].t)}</a>` : "<span></span>"}
            <span class="lstatus ${S.docRead[sec.k] ? "ok" : ""}" id="docstat">${S.docRead[sec.k] ? `${ic("check")} Section read` : "Read to the end and it is marked as read"}</span>
            ${i < DOCSECS.length - 1 ? `<a class="btn" href="#/csf/${DOCSECS[i + 1].k}">${esc(DOCSECS[i + 1].t)} ›</a>` : "<span></span>"}</div>
        </article></div>`;
    if (S.rcOn) applyRecall($(".docbody", app)); else markWords($(".docbody", app)); startDocTimer(sec.k);
    $("[data-rcmode]", app)?.addEventListener("click", () => { S.rcOn = !S.rcOn; save(); route(); });
    if (S.rcOn) { const tip = document.createElement("div"); tip.className = "rctip"; const st = RC_START.filter(pg => sec.pages.includes(pg));
      tip.innerHTML = `<b>Hide and recall.</b> Type the hidden word and press Enter. Small spelling mistakes are fine. Not sure? Press Enter on an empty box to see the word, then say if you knew it. Get 90% right and the page hides more words next time. ${st.length ? "" : `Good pages to start with: ${RC_START.map(pg => `<a href="${pdfHref(pg)}">PDF p.${pg}</a>`).join(", ")}.`}`;
      $(".docbody", app).before(tip); }
    $$("[data-fs]", app).forEach(b => b.addEventListener("click", () => { S.docSize = Math.max(14, Math.min(22, (S.docSize || 17) + +b.dataset.fs)); save(); $(".docbody", app).style.setProperty("--fs", S.docSize + "px"); }));
    if (!S.docRead[sec.k] && "IntersectionObserver" in window) { let tk = null; const endEl = $(".docread .lnav", app);
      const mark = () => { if ((S.docTime || {})[sec.k] >= 45 && !S.docRead[sec.k]) { S.docRead[sec.k] = Date.now(); touch(); save(); clearInterval(tk); io.disconnect(); const st = $("#docstat", app); if (st) { st.className = "lstatus ok"; st.innerHTML = `${ic("check")} Section read`; } const a = $(`.doctoc a[href="#/csf/${sec.k}"]`, app); if (a) { a.classList.add("ok"); a.querySelector("i").textContent = "✓"; } } };
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { mark(); clearInterval(tk); tk = setInterval(() => { if (!document.body.contains(endEl)) { clearInterval(tk); io.disconnect(); return; } mark(); }, 3000); } else clearInterval(tk); });
      io.observe(endEl); }
    const anchor = (location.hash.split("#")[2] || ""); if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }), 40);
  };
  const secOfPage = pg => (DOCSECS.find(s => s.pages.includes(pg)) || DOCSECS[0]).k;

  /* ---------------- figure zoom ---------------- */
  document.addEventListener("click", e => { const b = e.target.closest(".figzoom"); if (!b) return; const n = b.dataset.fig;
    openModal(`<h2 class="h2" id="mtitle">Fig. ${n}. ${esc(FIGCAP[n])}</h2><img class="figbig" src="assets/fig/fig${n}.jpg" alt="Fig. ${n}. ${esc(FIGCAP[n])}"><p class="fine">Official figure from NIST CSWP 29 (CSF 2.0).</p>`); });
  /* ---------------- interview questions ---------------- */
  const IV = D.interview || { groups: [] };
  const ivKey = l => /^Section (\d)/.test(l) ? l.slice(8) : "Preface";
  views.interview = () => {
    S.iv = S.iv || {}; const all = IV.groups.flatMap(g => g.qs); const known = all.filter(q => S.iv[q.q]).length; const hide = !!S.ivHide;
    let n = 0;
    app.innerHTML = `<p class="kicker">Interview prep · start of the document</p><h1 class="h1">Interview questions</h1>
      <p class="lede">${esc(IV.intro)}</p><p class="soft">Each answer is built like a real interview answer: <b>start with</b> one clear line, <b>then add detail</b>, <b>give an example</b>, and be ready for the <b>follow-up</b>. Spoken aloud, that is about one minute.</p>
      <section class="panel pad ivparts"><h2 class="h3">First: three parts, three jobs</h2>
        <p class="soft">The Abstract, Preface and Section 1 all seem to define the CSF. They are not three definitions to learn. Each part answers a different question:</p>
        <div class="ivjobs">
          <a href="#/csf/Preface#p2"><b>Abstract</b><span>What is it?</span><small>Your one-sentence definition · page 2</small></a>
          <a href="#/csf/Preface#p5"><b>Preface</b><span>How should we think about it?</span><small>Flexible, fits anyone, never finished · page 5</small></a>
          <a href="#/csf/1"><b>Section 1</b><span>What is inside, and how is it used?</span><small>Core, Profiles, Tiers and the uses · pages 6–7</small></a>
        </div>
        <aside class="call key"><b>If someone asks "What is NIST CSF 2.0?", say:</b><p>NIST CSF 2.0 is guidance that helps any organization manage its cybersecurity risks. It gives a taxonomy (an organized list) of high-level cybersecurity outcomes, but it does not say how to achieve them. It has three components: the Core, Organizational Profiles and Tiers.</p><p class="fine">Sentences 1 and 2 come from the Abstract. Sentence 3 comes from Section 1. Add a Preface idea only if they ask for more.</p></aside>
      </section>
      <div class="ivbar"><span class="ivcount">✓ I can answer <b>${known}</b> of ${all.length}</span>${bar(Math.round(known / all.length * 100))}
        <button type="button" class="btn ${hide ? "pri" : ""}" id="ivhide">${hide ? "Practice mode on: answers hidden" : "Practice mode: hide answers"}</button>${hwToggle()}</div>
      <div class="ivlist">${IV.groups.map(g => `<h2 class="h2 ivg">${esc(g.title)}</h2>${g.note ? `<p class="soft">${esc(g.note)}</p>` : ""}
        ${g.qs.map(q => { n++; const ok = !!S.iv[q.q]; const pg = q.nist[0]; return `<article class="panel ivq ${ok ? "done" : ""}" data-q="${esc(q.q)}">
          <h3><span class="ivn">Q${n}</span>${esc(q.q)}</h3>
          <p class="ivlook">Look in: ${q.look.map(l => `<a class="chip hot" href="#/csf/${ivKey(l)}">${esc(l)}</a>`).join(" ")}</p>
          <div class="ivans" ${hide ? "hidden" : ""}>
            <p class="ivsay"><b>Start with:</b> ${esc(q.say)}</p>
            ${q.tip ? `<p class="fine">${esc(q.tip)}</p>` : ""}
            ${q.more ? `<div class="ivpart"><b>Then add detail</b><p>${esc(q.more)}</p></div>` : ""}
            ${q.example ? `<div class="ivpart ivex"><b>Give an example</b><p>${esc(q.example)}</p></div>` : ""}
            ${q.warn ? `<p class="ivwarn">${esc(q.warn)}</p>` : ""}
            ${q.follow ? `<details class="ivfol"><summary>↪ Likely follow-up: <b>${esc(q.follow[0])}</b></summary><p>${esc(q.follow[1])}</p></details>` : ""}
            <blockquote class="nistq"><span class="nl">NIST's exact words · PDF page ${pg}</span><p>${esc(q.nist[1])}</p><a class="nread" href="#/csf/${secOfPage(pg)}#p${pg}">Read it in the full document →</a></blockquote>
          </div>
          <div class="row">${hide ? `<button type="button" class="btn sm ivshow">Show answer</button>` : ""}<button type="button" class="btn sm ivok ${ok ? "pri" : ""}">${ok ? "✓ I can answer this" : "I can answer this"}</button></div>
        </article>`; }).join("")}`).join("")}</div>
      <section class="panel pad sect"><h2 class="h3">Keep going</h2><p>Lesson: <a href="#/m/08/2">Which part answers which question?</a> explains the three parts with practice questions. For longer model answers and scenario questions, see <a href="#/m/19">module 19, Interview prep</a>.</p></section>`;
    markWords($(".ivlist", app)); markWords($(".ivparts", app));
    $("#ivhide").addEventListener("click", () => { S.ivHide = !S.ivHide; save(); views.interview(); });
    $$(".ivshow", app).forEach(b => b.addEventListener("click", () => { const a = b.closest(".ivq"); $(".ivans", a).hidden = false; b.hidden = true; }));
    $$(".ivok", app).forEach(b => b.addEventListener("click", () => { const k = b.closest(".ivq").dataset.q; if (S.iv[k]) delete S.iv[k]; else S.iv[k] = 1; save(); const y = scrollY; views.interview(); scrollTo(0, y); }));
  };
  /* ---------------- level practice tests ---------------- */
  const TESTS = D.tests || {};
  const testOfLevel = lv => Object.keys(TESTS).find(k => TESTS[k].level === lv);
  const testCard = lv => {
    const k = testOfLevel(lv); if (!k) return "";
    const t = TESTS[k]; const r = (S.tests || {})[k];
    return `<a class="panel testcard" href="#/test/${k}"><span class="tc-ic">${ic("clipboard")}</span><span><b>${esc(t.title)}</b><small>${r ? `Last score ${r.last}% · best ${r.best}%${r.missed.length ? ` · ${r.missed.length} to retry` : " · all correct"}` : `Finished the level? Check what you really know: ${t.qs.length} questions, about 20 minutes.`}</small></span><span class="tc-go">${r ? "Open ›" : "Start ›"}</span></a>`;
  };
  let TS = null; // the run in progress: { k, order, i, picked, right: [], wrong: [] }
  const modName = id => (D.modules.find(m => m.id === id) || {}).title || id;
  const lessonName = (m, l) => ((D.modules.find(x => x.id === m) || { lessons: [] }).lessons[l] || {}).title || "";
  /* ---------------- desk task (GRC work practice) ---------------- */
  const DESK = {
    id: "lotus-vendor",
    title: "The vendor account nobody switched off",
    company: "Lotus Lane Logistics",
    about: "Lotus Lane Logistics is a made-up delivery company in Pune with 400 staff and 12 warehouses. It is not a real company. You are a junior GRC analyst. Your manager hands you three pieces of evidence and asks: which CSF outcomes failed, and what is your finding?",
    minutes: 10,
    evidence: [
      { k: "Evidence 1", t: "Contract summary: FrostLine Cooling", body: "<p>FrostLine Cooling looked after the fridges and temperature sensors in all 12 warehouses. To do this, FrostLine engineers had <b>remote access</b> to the warehouse network.</p><p>The contract <b>ended on 31 March 2026</b>. Lotus Lane moved to a new cooling vendor.</p><p>The contract says nothing about what happens to FrostLine's access when the contract ends.</p>" },
      { k: "Evidence 2", t: "Access review export, 14 August 2026", body: "<table class=\"dtab\"><tr><th>Account</th><th>Owner</th><th>Status</th><th>Last login</th><th>Groups</th></tr><tr><td>frostline_support</td><td>FrostLine Cooling (vendor)</td><td><b>Active</b></td><td><b>11 Aug 2026, 02:14</b></td><td>Warehouse-Ops</td></tr><tr><td>p.mehta</td><td>Warehouse staff</td><td>Active</td><td>13 Aug 2026, 09:40</td><td>Warehouse-Ops</td></tr></table><p>Note from IT: the <b>Warehouse-Ops</b> group can also reach the <b>billing server</b>. The vendor account was put in this group in 2023 \"to make support easier\". The review was signed off as \"no changes needed\".</p>" },
      { k: "Evidence 3", t: "Security alert ticket #4471", body: "<p><b>11 Aug 2026, 02:16.</b> Alert: login to the warehouse network from an external vendor account at an unusual hour.</p><p><b>Action taken:</b> closed after 4 minutes. Comment: \"Known vendor account, expected.\" Nobody checked whether the vendor still had a contract.</p><p><b>13 Aug 2026.</b> The finance team reports that customer billing records were copied to an unknown server.</p>" }
    ],
    options: [
      { id: "GV.SC-10", v: "fail", why: "Failed. The contract had no plan for what happens after it ends, so FrostLine's access was never removed (Evidence 1 and 2)." },
      { id: "PR.AA-05", v: "fail", why: "Failed. A vendor account could reach the billing server it never needed (no least privilege), and the access review approved it anyway (Evidence 2)." },
      { id: "DE.CM-06", v: "fail", why: "Failed. The vendor's activity was not really monitored: a login from a vendor with no contract was treated as normal (Evidence 3)." },
      { id: "RS.MA-02", v: "fail", why: "Failed. The alert was closed in 4 minutes without being checked. Incident reports must be triaged and validated (Evidence 3)." },
      { id: "PR.AA-01", v: "extra", why: "A fair extra pick. The organization did not really manage this vendor identity. But PR.AA-05 and GV.SC-10 describe the main problem more exactly." },
      { id: "GV.SC-04", v: "no", why: "Not the main failure. Lotus Lane knew who FrostLine was. The problem was what happened after the contract ended, not knowing the supplier." },
      { id: "ID.AM-01", v: "no", why: "No evidence. Nothing here says the hardware inventory was wrong." },
      { id: "PR.AT-01", v: "no", why: "Possible in real life, but there is no evidence about training here. A good finding sticks to the evidence." }
    ],
    model: "<p><b>Condition (what we found):</b> The FrostLine Cooling vendor account stayed active for more than four months after the contract ended on 31 March 2026. It was in a group that can reach the billing server. On 11 August it was used at 02:14, and the alert was closed without checking.</p><p><b>Criteria (what should happen):</b> Access ends when a supplier relationship ends (GV.SC-10). Access follows least privilege and reviews catch problems (PR.AA-05). Vendor activity is monitored (DE.CM-06). Alerts are triaged and validated (RS.MA-02).</p><p><b>Cause:</b> No offboarding step in vendor contracts, and an access review that approved accounts without asking whether they were still needed.</p><p><b>Effect:</b> Customer billing records were copied. This brings legal, money and trust risk.</p><p><b>Recommendation:</b> Disable all accounts of ended vendors now. Add an access removal clause and checklist to every vendor contract. Remove vendor accounts from staff groups. Make the SOC check the contract status before closing a vendor alert. Owner: IT Head, within 30 days.</p>",
    tips: ["Condition: what did you find? Use facts and dates from the evidence.", "Criteria: what should have happened? Name the CSF outcomes.", "Cause: why did it happen?", "Effect: why does it matter to the business?", "Recommendation: what should be done, by whom, by when?"]
  };
  views.desk = () => {
    S.desk = S.desk || {}; const st = S.desk[DESK.id] = S.desk[DESK.id] || { picks: [], text: "", shown: false };
    const subText = id => (SUBS.find(s => s.id === id) || {}).text || "";
    const draw = () => {
      app.innerHTML = `<p class="kicker">Desk task · about ${DESK.minutes} minutes</p><h1 class="h1">${esc(DESK.title)}</h1>
      <p class="lede">${esc(DESK.about)}</p>
      <section class="sect"><h2 class="h2">Step 1 · Read the evidence</h2><div class="dev">${DESK.evidence.map(e => `<article class="panel pad devi"><p class="kicker">${esc(e.k)}</p><h3 class="h3">${esc(e.t)}</h3>${e.body}</article>`).join("")}</div></section>
      <section class="sect"><h2 class="h2">Step 2 · Pick the outcomes that failed</h2><p class="soft">Tick every CSF outcome that the evidence shows has failed. There can be more than one.</p>
        <div class="dopts">${DESK.options.map(o => { const on = st.picks.includes(o.id); const cls = st.shown ? (o.v === "fail" ? (on ? "good" : "miss") : o.v === "extra" ? (on ? "ok" : "") : (on ? "bad" : "")) : ""; return `<label class="dopt ${cls}"><input type="checkbox" value="${o.id}" ${on ? "checked" : ""} ${st.shown ? "disabled" : ""}><span><code>${o.id}</code> ${esc(subText(o.id))}${st.shown ? `<small class="dwhy">${esc(o.why)}</small>` : ""}</span></label>`; }).join("")}</div></section>
      <section class="sect"><h2 class="h2">Step 3 · Write your finding</h2><p class="soft">A GRC finding has five short parts. Write one or two sentences for each.</p>
        <ul class="dtips">${DESK.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <textarea id="dtext" rows="9" placeholder="Condition: ...&#10;Criteria: ...&#10;Cause: ...&#10;Effect: ...&#10;Recommendation: ..." ${st.shown ? "readonly" : ""}>${esc(st.text)}</textarea>
        <p class="fine">Saved in your browser as you type.</p></section>
      <section class="sect">${st.shown ? `<h2 class="h2">Step 4 · Compare with a model answer</h2>
        <p class="soft">You found <b>${DESK.options.filter(o => o.v === "fail" && st.picks.includes(o.id)).length} of ${DESK.options.filter(o => o.v === "fail").length}</b> main failures${st.picks.filter(id => DESK.options.find(o => o.id === id).v === "no").length ? `, and ticked <b>${st.picks.filter(id => DESK.options.find(o => o.id === id).v === "no").length}</b> that the evidence does not support` : ""}. Each outcome above now says why.</p>
        <div class="panel pad dmodel">${DESK.model}</div>
        <p class="soft">Compare your finding with this one. Did you use facts and dates? Did you name an owner and a deadline? A site cannot mark free writing, so be honest with yourself.</p>
        <div class="row"><button class="btn" id="dreset" type="button">Try again from the start</button><a class="btn" href="#/m/18/0">Read the case studies</a></div>`
        : `<button class="btn pri" id="dcheck" type="button">Check my answer</button><p class="fine">Pick your outcomes and write your finding first. The model answer shows after you press this.</p>`}</section>`;
      $$(".dopt input", app).forEach(x => x.addEventListener("change", () => { st.picks = $$(".dopt input:checked", app).map(y => y.value); save(); }));
      $("#dtext").addEventListener("input", e => { st.text = e.target.value; save(); });
      $("#dcheck")?.addEventListener("click", () => { st.shown = true; st.date = today(); save(); draw(); $("#dcheck") || window.scrollTo(0, $(".dmodel").offsetTop - 120); });
      $("#dreset")?.addEventListener("click", () => { S.desk[DESK.id] = { picks: [], text: "", shown: false }; save(); views.desk(); window.scrollTo(0, 0); });
    };
    draw();
  };
  views.test = (k) => {
    k = k || "1"; const t = TESTS[k]; if (!t) return views.notfound();
    S.tests = S.tests || {}; const r = S.tests[k];
    if (TS && TS.k === k && TS.i < TS.order.length) return testQuestion();
    if (TS && TS.k === k && TS.i >= TS.order.length) return testResult();
    const mods = [...new Set(t.qs.map(q => q.m))];
    app.innerHTML = `<p class="kicker">Practice test</p><h1 class="h1">${esc(t.title)}</h1>
      <p class="lede">${esc(t.intro)}</p>
      <section class="panel pad sect"><h2 class="h3">How it works</h2>
        <ul><li>One question at a time. Answer from memory first; if you really don't know, press <b>Not sure</b>. That is more honest than guessing, and it shows you what to reread.</li>
        <li>After each answer you see <b>why the right answer is right and why each wrong one is wrong</b>.</li>
        <li>At the end you get your score <b>for each module</b>, with links to the exact lessons to reread, and you can retry only the ones you missed.</li></ul>
        <p class="fine">Covers: ${mods.map(m => `<span class="chip">${m} ${esc(modName(m))}</span>`).join(" ")}</p></section>
      <section class="panel pad sect deskad"><p class="kicker">New · desk task</p><h2 class="h3">Try real GRC work: ${esc(DESK.title)}</h2><p class="soft">Read three pieces of evidence, pick the CSF outcomes that failed, write a finding, then compare it with a model answer. About 10 minutes.</p><a class="btn" href="#/desk">Open the desk task ${ic("chevr")}</a></section>
      ${r ? `<section class="panel pad sect"><h2 class="h3">Your last try</h2><p>Last score <b>${r.last}%</b> · best <b>${r.best}%</b> · ${esc(r.date)}</p></section>` : ""}
      <div class="row">${r && r.missed.length ? `<button class="btn pri" id="tretry">Retry the ${r.missed.length} I got wrong</button>` : ""}<button class="btn ${r && r.missed.length ? "" : "pri"}" id="tall">${r ? "Take the whole test again" : `Start: ${t.qs.length} questions`}</button></div>`;
    const start = idx => { TS = { k, order: shuffle(idx), i: 0, picked: null, right: [], wrong: [], partial: idx.length < t.qs.length }; testQuestion(); window.scrollTo(0, 0); };
    $("#tall").addEventListener("click", () => start(t.qs.map((_, i) => i)));
    $("#tretry")?.addEventListener("click", () => start(r.missed.slice()));
  };
  function testQuestion() {
    const t = TESTS[TS.k]; const qi = TS.order[TS.i]; const q = t.qs[qi];
    if (!TS.opts || TS.opts.qi !== qi) TS.opts = { qi, list: shuffle(q.opts.map((_, i) => i)) };
    const done = TS.picked !== null; const pct = Math.round(TS.i / TS.order.length * 100);
    app.innerHTML = `<p class="kicker">${esc(t.title)}${TS.partial ? " · retrying missed questions" : ""}</p>
      <div class="tprog"><span>Question <b>${TS.i + 1}</b> of ${TS.order.length}</span>${bar(pct)}<span>✓ ${TS.right.length} · × ${TS.wrong.length}</span></div>
      <article class="panel pad tq">
        <p class="tmeta"><span class="chip hot">${esc(q.kind)}</span> <span class="chip">Module ${q.m} · ${esc(modName(q.m))}</span></p>
        <h2 class="h2 tqq">${esc(q.q)}</h2>
        <div class="topts">${TS.opts.list.map(oi => { const o = q.opts[oi]; const cls = !done ? "" : o.ok ? "ok" : (TS.picked === oi ? "bad" : "dim");
          return `<button type="button" class="topt ${cls}" data-o="${oi}" ${done ? "disabled" : ""}><span class="tt">${done ? (o.ok ? "✓ " : TS.picked === oi ? "× " : "") : ""}${esc(o.t)}</span>${done ? `<span class="twhy">${esc(o.why)}</span>` : ""}</button>`; }).join("")}</div>
        ${done ? `<p class="tverdict ${q.opts[TS.picked]?.ok ? "ok" : "bad"}">${TS.picked === -1 ? "Not sure: that's fine. Read the explanations, then reread the lesson." : q.opts[TS.picked].ok ? "Right! Read why the others are wrong too." : "Not quite. Read why below."} <a href="#/m/${q.m}/${q.l}">Lesson: ${esc(lessonName(q.m, q.l))} ›</a></p>` : ""}
        <div class="row">${done ? `<button type="button" class="btn pri" id="tnext">${TS.i + 1 < TS.order.length ? "Next question ›" : "See my results ›"}</button>` : `<button type="button" class="btn" id="tunsure">Not sure</button>`}<button type="button" class="btn sm" id="tquit">Stop test</button></div>
      </article>`;
    markWords($(".tq", app));
    const answer = oi => { TS.picked = oi; const ok = oi >= 0 && q.opts[oi].ok; (ok ? TS.right : TS.wrong).push(qi); testQuestion(); };
    if (!done) { $$(".topt", app).forEach(b => b.addEventListener("click", () => answer(+b.dataset.o))); $("#tunsure").addEventListener("click", () => answer(-1)); }
    else $("#tnext").addEventListener("click", () => { TS.i++; TS.picked = null; if (TS.i >= TS.order.length) finishTest(); else testQuestion(); window.scrollTo(0, 0); });
    $("#tquit").addEventListener("click", () => { TS = null; views.test(location.hash.split("/")[2]); });
  }
  function finishTest() {
    const t = TESTS[TS.k]; S.tests = S.tests || {}; const prev = S.tests[TS.k];
    let missed;
    if (TS.partial && prev) { missed = prev.missed.filter(i => !TS.right.includes(i)); }
    else missed = TS.wrong.slice();
    const score = Math.round((t.qs.length - missed.length) / t.qs.length * 100);
    S.tests[TS.k] = { last: score, best: Math.max(score, prev ? prev.best : 0), missed, date: ymd(new Date()) };
    save(); testResult();
  }
  function testResult() {
    const t = TESTS[TS.k]; const r = S.tests[TS.k]; const run = TS;
    const mods = [...new Set(t.qs.map(q => q.m))];
    const rows = mods.map(m => { const all = t.qs.map((q, i) => [q, i]).filter(([q]) => q.m === m); const miss = all.filter(([, i]) => r.missed.includes(i)); const ok = all.length - miss.length; const p = Math.round(ok / all.length * 100);
      const lessons = [...new Set(miss.map(([q]) => q.l))].sort((a, b) => a - b);
      return `<div class="trow ${p === 100 ? "good" : p >= 60 ? "mid" : "low"}"><div class="trh"><b>Module ${m} · ${esc(modName(m))}</b><span>${ok}/${all.length}</span></div>${bar(p)}
        ${lessons.length ? `<p class="fine">Reread: ${lessons.map(l => `<a href="#/m/${m}/${l}">${esc(lessonName(m, l))}</a>`).join(" · ")}</p>` : `<p class="fine">✓ Solid. Nothing to reread here.</p>`}</div>`; }).join("");
    const msg = r.last >= 90 ? "Excellent. You really know the foundations, so you're ready for Level 2." : r.last >= 70 ? "Good. You know most of it. Reread the lessons below, then retry the ones you missed." : "This shows you exactly where to focus. Reread the lessons below, then retry only the ones you missed. Most people need two or three rounds.";
    app.innerHTML = `<p class="kicker">${esc(t.title)} · results</p><h1 class="h1">You scored ${r.last}%</h1>
      <p class="lede">${msg}</p>
      ${run.partial ? `<p class="soft">This round: ${run.right.length} of ${run.order.length} retried questions right. Your score counts the whole test.</p>` : ""}
      <section class="panel pad sect"><h2 class="h3">By module</h2><div class="trows">${rows}</div></section>
      ${r.missed.length ? `<section class="panel pad sect"><h2 class="h3">Questions to retry (${r.missed.length})</h2><ol class="tmiss">${r.missed.map(i => { const q = t.qs[i]; const right = q.opts.find(o => o.ok); return `<li><b>${esc(q.q)}</b><span>Answer: ${esc(right.t)}</span><a href="#/m/${q.m}/${q.l}">Lesson ›</a></li>`; }).join("")}</ol></section>` : ""}
      <div class="row">${r.missed.length ? `<button class="btn pri" id="tretry2">Retry the ${r.missed.length} I got wrong</button>` : ""}<button class="btn" id="tall2">Take the whole test again</button><a class="btn" href="#/learn">Back to the learning path</a></div>`;
    markWords($(".tmiss", app) || app);
    const k = TS.k;
    const start = idx => { TS = { k, order: shuffle(idx), i: 0, picked: null, right: [], wrong: [], partial: idx.length < t.qs.length }; testQuestion(); window.scrollTo(0, 0); };
    $("#tretry2")?.addEventListener("click", () => start(r.missed.slice()));
    $("#tall2").addEventListener("click", () => start(t.qs.map((_, i) => i)));
  }
  /* ---------------- mastery badges ---------------- */
  // A badge needs proof of understanding: finished lessons AND a quiz/test score, or a Profile actually built.
  const FN_ICON = { GV: "landmark", ID: "search", PR: "shield", DE: "eye", RS: "siren", RC: "route" };
  const FN_COL = { GV: "#c99a17", ID: "#2f7fe0", PR: "#7c5cdb", DE: "#e07a1f", RS: "#d6384f", RC: "#169b74" };
  const modOf = id => D.modules.find(m => m.id === id);
  const lessonsReq = id => { const m = modOf(id); const p = modProgress(m); return { t: `Finish all ${p.n} lessons of module ${id} (${m.title.replace(/ \([A-Z]{2}\)$/, "")})`, have: p.d, need: p.n, href: `#/m/${id}/0` }; };
  const quizReq = (id, min = 80) => { const m = modOf(id); const sc = modScore(m); const old = S.quiz?.[id]; const best = Math.max(sc.a === sc.n ? Math.round(sc.ok / sc.n * 100) : 0, old ?? 0);
    return { t: `Get ${min}% or more of module ${id}'s lesson questions right`, have: Math.min(best, min), need: min, unit: "%", shown: sc.a < sc.n && old === undefined ? `${sc.a} of ${sc.n} answered` : `${best}% right`, href: `#/m/${id}/0` }; };
  const profStats = () => {
    let best = { both: 0, fns: 0, prio: 0, name: "" };
    for (const [name, P] of Object.entries(S.profiles || {})) {
      const rows = Object.entries(P.rows || {}).filter(([, r]) => r.c !== undefined && r.t !== undefined);
      const fns = new Set(rows.map(([id]) => id.slice(0, 2))).size;
      const prio = rows.filter(([, r]) => r.t > r.c && r.p).length;
      if (rows.length + fns + prio > best.both + best.fns + best.prio) best = { both: rows.length, fns, prio, name };
    }
    return best;
  };
  const levelReq = (lvl, label) => { const ms = D.modules.filter(m => m.level === lvl); const n = ms.reduce((a, m) => a + m.lessons.length, 0), d = ms.reduce((a, m) => a + modProgress(m).d, 0); return { t: `Finish every lesson in ${label}`, have: d, need: n, href: "#/learn" }; };
  const cnt = (t, have, need, href, unit) => ({ t, have: Math.min(have, need), need, href, unit });
  const ivKnown = () => Object.keys(S.iv || {}).length;
  const docSecs = () => Object.keys(S.docRead || {}).filter(k => S.docRead[k]).length;
  const docMins = () => Math.floor(Object.values(S.docTime || {}).reduce((a, v) => a + v, 0) / 60);
  const lessonNotes = () => new Set((S.jnl || []).filter(n => (n.text || "").trim() && (n.page || "").startsWith("#/m/")).map(n => n.page)).size;
  const checksOk = () => Object.values(S.checks || {}).filter(c => c.ok).length;
  const MASTERY = [
    // Milestones: the original set, ids kept so earned ones stay earned
    { id: "m:First step", group: "start", title: "First step", kind: "Milestone", icon: "rocket", col: "#2952cc", proof: "Completed a first lesson", reqs: () => [cnt("Complete any lesson", doneLessons(), 1, "#/learn")] },
    { id: "m:Foundations", group: "start", title: "Foundations", kind: "Milestone", icon: "blocks", col: "#475467", proof: "Finished Level 1", reqs: () => [levelReq("foundations", "Level 1 (Foundations)")] },
    { id: "m:Read the source", group: "start", title: "Read the source", kind: "Milestone", icon: "book", col: "#0e7490", proof: "Finished Level 2", reqs: () => [levelReq("essentials", "Level 2 (CSF essentials)")] },
    { id: "m:Governor", group: "start", title: "Governor", kind: "Milestone", icon: "landmark", col: "#b7791f", proof: "Marked every GOVERN outcome as known", reqs: () => { const s = SUBS.filter(x => x.fn === "GV"); return [cnt("Mark every GOVERN outcome as known in the Core explorer", s.filter(x => S.core[x.id] === "known").length, s.length, "#/core")]; } },
    { id: "m:Core master", group: "start", title: "Core master", kind: "Milestone", icon: "target", col: "#344054", proof: "Marked all 106 outcomes as known", reqs: () => [cnt("Mark all 106 outcomes as known in the Core explorer", known(), 106, "#/core")] },
    { id: "m:Profiler", group: "start", title: "Profiler", kind: "Milestone", icon: "map", col: "#2952cc", proof: "Rated 20 outcomes in a Profile", reqs: () => [cnt("Rate at least 20 outcomes in the Profile builder", Object.keys((S.profiles[S.active] || { rows: {} }).rows).length, 20, "#/profile")] },
    { id: "m:On a roll", group: "start", title: "On a roll", kind: "Milestone", icon: "flame", col: "#d4572a", proof: "Reached the weekly lesson goal in two different weeks", reqs: () => [cnt("Reach your weekly goal in two different weeks", goalWeeks(), 2, "#/progress")] },
    { id: "m:Card shark", group: "start", title: "Card shark", kind: "Milestone", icon: "cards", col: "#7c5cdb", proof: "Reviewed 100 flashcards", reqs: () => [cnt("Review 100 flashcards", Object.keys(S.cards || {}).length, 100, "#/cards")] },
    { id: "m:Sharp", group: "start", title: "Sharp", kind: "Milestone", icon: "check", col: "#169b74", proof: "Answered 50 lesson questions correctly", reqs: () => [cnt("Answer 50 lesson questions correctly", checksOk(), 50, "#/learn")] },
    { id: "m:Mindful player", group: "start", title: "Mindful player", kind: "Milestone", icon: "gamepad", col: "#0f766e", proof: "Played ten practice games", reqs: () => [cnt("Play ten practice games", (S.game || {}).played || 0, 10, "#/games")] },
    { id: "m:Graduate", group: "start", title: "Graduate", kind: "Milestone", icon: "award", col: "#9a6b00", proof: "Finished every module", reqs: () => [cnt("Finish every lesson in all 20 modules", doneLessons(), allLessons(), "#/learn")] },
    // Study habits
    { id: "doc-reader", group: "start", title: "Document reader", kind: "Milestone", icon: "bookopen", col: "#1d4ed8", proof: "Read every section of the CSF 2.0 document", reqs: () => [cnt("Mark all 9 sections of the CSF 2.0 document as read", docSecs(), DOCSECS.length, "#/csf")] },
    { id: "deep-reader", group: "start", title: "Deep reader", kind: "Milestone", icon: "clock", col: "#155e75", proof: "Spent two hours reading the official document", reqs: () => [cnt("Spend 120 minutes reading the CSF 2.0 document", docMins(), 120, "#/csf", " min")] },
    { id: "note-taker", group: "start", title: "Note taker", kind: "Milestone", icon: "pen", col: "#6941c6", proof: "Wrote notes for ten lessons", reqs: () => [cnt("Write your own notes in ten lessons", lessonNotes(), 10, "#/notes")] },
    // The six Functions
    ...D.core.map((f, i) => { const mid = String(9 + i).padStart(2, "0"); return { id: "fn-" + f.id, group: "fn", title: f.name.charAt(0) + f.name.slice(1).toLowerCase(), kind: "Function badge", fn: f.id, icon: FN_ICON[f.id], col: FN_COL[f.id],
      proof: `Finished every ${f.name} lesson and got 80%+ of its questions right`, reqs: () => [lessonsReq(mid), quizReq(mid)] }; }),
    // Skills
    { id: "profiles", group: "skill", title: "Organizational Profiles", kind: "Skill badge", icon: "grid", col: "#2952cc",
      proof: "Built a Current and Target Profile across all six Functions and prioritized its gaps",
      reqs: () => { const p = profStats(); return [lessonsReq("15"),
        { t: "In the Profile builder, rate both Current and Target for at least 20 outcomes", have: Math.min(p.both, 20), need: 20, href: "#/profile" },
        { t: "Cover all 6 Functions in that Profile", have: p.fns, need: 6, href: "#/profile" },
        { t: "Give a priority to at least 5 gaps (Target higher than Current)", have: Math.min(p.prio, 5), need: 5, href: "#/profile" }]; } },
    { id: "tiers", group: "skill", title: "CSF Tiers", kind: "Skill badge", icon: "layers", col: "#0e7490",
      proof: "Finished the Tiers lessons, got 80%+ of its questions right and assessed an organization's Tier",
      reqs: () => [lessonsReq("16"), quizReq("16"), { t: "Use the Tier check to choose a Tier for both governance and management", have: ["governance", "management"].filter(k => (S.tierPick || {})[k]).length, need: 2, href: "#/tiers" }] },
    { id: "case-solver", group: "skill", title: "Case solver", kind: "Skill badge", icon: "alert", col: "#c4320a", proof: "Worked through every real incident case study", reqs: () => [lessonsReq("18")] },
    { id: "interview-ready", group: "skill", title: "Interview ready", kind: "Skill badge", icon: "mic", col: "#7a2e8e", proof: "Can answer 20 interview questions on CSF 2.0", reqs: () => [cnt("On the Interview questions page, mark 20 questions as \"I can answer this\"", ivKnown(), 20, "#/interview")] },
    // Levels and mastery
    { id: "foundations", group: "top", title: "GRC Foundations", kind: "Level badge", icon: "blocks", col: "#475467",
      proof: "Scored 80%+ on the Level 1 practice test",
      reqs: () => [{ t: "Score 80% or more on the Level 1 practice test", have: Math.min((S.tests?.["1"]?.best) ?? 0, 80), need: 80, unit: "%", shown: S.tests?.["1"] ? `best ${S.tests["1"].best}%` : "not taken yet", href: "#/test/1" }] },
    { id: "core", group: "top", title: "CSF Core", kind: "Master badge", icon: "target", col: "#101828",
      proof: "Earned all six Function badges",
      reqs: () => [{ t: "Earn all six Function badges", have: D.core.filter(f => (S.badges || {})["fn-" + f.id]).length, need: 6, href: "#/progress" }] },
  ];
  const BGROUPS = [["start", "Milestones"], ["fn", "The six Functions"], ["skill", "Skills"], ["top", "Levels and mastery"]];
  const reqDone = r => r.have >= r.need;
  const badgeState = b => { const rs = b.reqs(); const got = !!(S.badges || {})[b.id]; const pct = Math.round(rs.reduce((a, r) => a + Math.min(1, r.have / r.need), 0) / rs.length * 100); return { rs, got, pct: got ? 100 : pct, ready: rs.every(reqDone) }; };
  const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const m = v => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); return "#" + [m(r), m(g), m(b)].map(v => v.toString(16).padStart(2, "0")).join(""); };
  // One badge family: a faceted hexagon medal. Earned = full colour; locked = quiet outline.
  const medal = (b, locked, uid) => { const c = b.col, lt = shade(c, .28), dk = shade(c, -.32);
    const icon = `<g transform="translate(36 37) scale(2)" fill="none" stroke="${locked ? "currentColor" : "#fff"}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[b.icon] || ""}</g>`;
    if (locked) return `<path d="M60 8 105 34v52L60 112 15 86V34z" fill="var(--panel2)" stroke="var(--line)" stroke-width="2.5"/><path d="M60 19 95 39.5v41L60 101 25 80.5v-41z" fill="none" stroke="var(--line)" stroke-width="1.5"/><g style="color:var(--soft);opacity:.75">${icon}</g>`;
    return `<defs><linearGradient id="g${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset="1" stop-color="${dk}"/></linearGradient><linearGradient id="r${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="${shade(c, .55)}"/><stop offset="1" stop-color="${shade(c, -.15)}"/></linearGradient></defs>
      <path d="M60 4 109 32v56L60 116 11 88V32z" fill="url(#r${uid})"/><path d="M60 11 102.5 35.5v49L60 109 17.5 84.5v-49z" fill="url(#g${uid})"/>
      <path d="M60 11 102.5 35.5 60 60 17.5 35.5z" fill="#fff" opacity=".10"/><path d="M60 21 93.5 40.5v39L60 99 26.5 79.5v-39z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>${icon}`; };
  let medalN = 0;
  const emblem = (b, size = 96, dim = false) => `<svg class="emblem" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">${medal(b, dim, "e" + (++medalN))}</svg>`;
  const ring = (pct, size = 116) => { const r = size / 2 - 3, C = 2 * Math.PI * r;
    return `<svg class="bring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--hot)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${C * pct / 100} ${C}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`; };
  // Shareable 1080x1080 image. Not styled like a certificate and carries no NIST logo.
  const badgeCard = b => { const d = (S.badges || {})[b.id] || today(); const nm = (S.badgeName || "").trim();
    const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); const F = 'font-family="Inter,Segoe UI,Arial,sans-serif"';
    const dk = shade(b.col, -.55), dk2 = shade(b.col, -.75);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><defs><radialGradient id="bg" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="${dk}"/><stop offset="1" stop-color="${dk2}"/></radialGradient><radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${shade(b.col, .2)}" stop-opacity=".45"/><stop offset="1" stop-color="${b.col}" stop-opacity="0"/></radialGradient></defs>
      <rect width="1080" height="1080" fill="url(#bg)"/><circle cx="540" cy="390" r="330" fill="url(#glow)"/>
      <rect x="40" y="40" width="1000" height="1000" rx="36" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
      <text x="540" y="128" text-anchor="middle" ${F} font-size="26" font-weight="600" letter-spacing="8" fill="#fff" fill-opacity=".6">NIST CSF 2.0 · ${e(b.kind.toUpperCase())}</text>
      <g transform="translate(330 170) scale(3.5)">${medal(b, false, "dl")}</g>
      <text x="540" y="715" text-anchor="middle" ${F} font-size="82" font-weight="700" fill="#fff">${e(b.title)}</text>
      ${nm ? `<text x="540" y="790" text-anchor="middle" ${F} font-size="36" font-weight="500" fill="#fff" fill-opacity=".85">${e(nm)}</text>` : ""}
      <line x1="440" x2="640" y1="${nm ? 840 : 790}" y2="${nm ? 840 : 790}" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
      <text x="540" y="${nm ? 890 : 840}" text-anchor="middle" ${F} font-size="26" fill="#fff" fill-opacity=".7">Earned ${e(d)}</text>
      <text x="540" y="962" text-anchor="middle" ${F} font-size="30" font-weight="600" fill="#fff" fill-opacity=".85">hackwithdc.github.io/nistcsfhub</text><text x="540" y="1002" text-anchor="middle" ${F} font-size="21" fill="#fff" fill-opacity=".5">Self-study badge, not an official NIST credential</text></svg>`; };
  const downloadBadge = b => {
    const svg = badgeCard(b); const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 1080; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
      try { c.toBlob(bl => { const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = `nistcsfhub-badge-${b.id}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, "image/png"); }
      catch (err) { const a = document.createElement("a"); a.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); a.download = `nistcsfhub-badge-${b.id}.svg`; a.click(); } };
    img.onerror = () => { const a = document.createElement("a"); a.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); a.download = `nistcsfhub-badge-${b.id}.svg`; a.click(); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  function showBadge(b, fresh, more = 0) {
    const st = badgeState(b); const got = st.got;
    openModal(`<div class="bmodal"><div class="bhero" style="--bc:${b.col}">${emblem(b, 148, !got)}</div>
      <p class="kicker">${fresh ? "New badge earned" : esc(b.kind)}</p><h2 class="h2" id="mtitle">${esc(b.title)}</h2>
      ${got ? `<p class="soft">${esc(b.proof)}.</p><p class="fine">Earned ${esc(S.badges[b.id])}</p>
        <div class="bdl"><label class="bname"><span>Name on the image (optional)</span><input type="text" id="bname" value="${esc(S.badgeName || "")}" placeholder="Your name" maxlength="40"></label>
        <button class="btn pri" type="button" id="bdl">${ic("file")} Download badge</button></div>
        ${more ? `<p class="fine">You also earned ${more} more badge${more === 1 ? "" : "s"}. See them in <a href="#/progress">My progress</a>.</p>` : ""}`
      : `<p class="soft">${st.pct}% of the way there. Here is what this badge needs:</p>
        <ol class="breqs">${st.rs.map(r => `<li class="${reqDone(r) ? "ok" : ""}"><span class="bk">${reqDone(r) ? ic("check") : ""}</span><span><a href="${r.href}">${esc(r.t)}</a><small>${r.shown || `${r.have}${r.unit || ""} of ${r.need}${r.unit || ""}`}</small></span></li>`).join("")}</ol>`}
      <p class="fine bnote">Self-study badge from this site, not an official NIST credential.</p></div>`);
    $$(".breqs a", mbody).forEach(a => a.addEventListener("click", () => closeModal()));
    if (got) { $("#bname").addEventListener("input", e => { S.badgeName = e.target.value; save(); }); $("#bdl").addEventListener("click", () => downloadBadge(b)); }
  }
  let badgeQ = [];
  function checkBadges() {
    S.badges = S.badges || {};
    const fresh = [];
    // the master badge depends on the others, so check twice
    for (let pass = 0; pass < 2; pass++) MASTERY.forEach(b => { if (!S.badges[b.id] && b.reqs().every(reqDone)) { S.badges[b.id] = today(); fresh.push(b); } });
    if (fresh.length) { save(); badgeQ.push(fresh); }
    if (badgeQ.length && modal.hidden) { const g = badgeQ.shift(); showBadge(g[0], true, g.length - 1); }
  }
  const badgeShelf = () => {
    const got = MASTERY.filter(b => S.badges[b.id]).length;
    const tile = b => { const st = badgeState(b);
      return `<button type="button" class="btile ${st.got ? "got" : ""}" data-show="${b.id}" aria-label="${esc(b.title)}: ${st.got ? "earned" : st.pct + "% done"}. Open details">
        <span class="bmed">${st.got || !st.pct ? "" : ring(st.pct, 104)}${emblem(b, st.got ? 96 : 76, !st.got)}</span><b>${esc(b.title)}</b><small>${st.got ? "Earned" : st.pct ? st.pct + "%" : "Not started"}</small></button>`; };
    return `<section class="panel pad sect" id="badges"><div class="spread"><h2 class="h2">Badges</h2><span class="fine">${got} of ${MASTERY.length} earned · tap a badge for details</span></div>
      ${BGROUPS.map(([g, t]) => `<h3 class="bgh">${t}</h3><div class="bshelf">${MASTERY.filter(b => b.group === g).map(tile).join("")}</div>`).join("")}</section>`;
  };
  views.badges = () => { views.progress(); requestAnimationFrame(() => $("#badges")?.scrollIntoView({ block: "start" })); };
  document.addEventListener("click", e => { const a = e.target.closest('a[href="#/badges"]'); if (a && location.hash === "#/badges") { e.preventDefault(); $("#badges")?.scrollIntoView({ behavior: "smooth", block: "start" }); } });

  /* ---------------- history + welcome back ---------------- */
  const ago = t => { const s = (Date.now() - t) / 1000; if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`; if (s < 86400) return `${Math.round(s / 3600)} h ago`; const d = Math.round(s / 86400); return d === 1 ? "yesterday" : `${d} days ago`; };
  function logVisit(v, a, b) {
    let item = null;
    if (v === "m") { const m = mod(a); if (m) { const li = Math.max(0, Math.min(+b || 0, m.lessons.length - 1)); item = { href: `#/m/${m.id}/${li}`, label: m.lessons[li].title, sub: `Module ${m.id} · ${m.title}`, kind: "Lesson" }; } }
    else if (v === "csf") { const s = DOCSECS.find(x => x.k === a) || DOCSECS[0]; item = { href: `#/csf/${s.k}`, label: s.t, sub: "Reading the CSF 2.0 document", kind: "Document" }; }
    else if (v === "test" && TESTS[a]) item = { href: `#/test/${a}`, label: TESTS[a].title, sub: S.tests?.[a] ? `Best score ${S.tests[a].best}%` : "Practice test", kind: "Test" };
    else if (v === "interview") item = { href: "#/interview", label: "Interview questions", sub: "Practice answers", kind: "Practice" };
    else if (v === "map" && mod(a)) item = { href: `#/map/${a}`, label: `${mod(a).title}: overview`, sub: "Mind map and summary", kind: "Overview" };
    S.lastSeen = Date.now();
    if (!item) return;
    S.hist = (S.hist || []).filter(h => h.href !== item.href); S.hist.unshift({ ...item, at: Date.now() }); S.hist = S.hist.slice(0, 30);
    save();
  }
  addEventListener("pagehide", () => { S.lastSeen = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} });
  function welcomeBack(prevSeen) {
    let shown = false; try { shown = sessionStorage.getItem("nistcsfhub-welcomed"); sessionStorage.setItem("nistcsfhub-welcomed", "1"); } catch (e) {}
    const H = S.hist || [];
    if (shown || S.noWelcome || !H.length || !prevSeen || Date.now() - prevSeen < 20 * 60 * 1000) return;
    const last = H.find(h => h.kind === "Lesson") || H[0];
    let where = "";
    if (last.kind === "Lesson") { const [, , mid, li] = last.href.split("/"); const m = mod(mid); const L = m?.lessons[+li]; const k = `${mid}:${li}`; const st = (S.lastTopic || {})[k] || (S.step || {})[k] || 0; const nT = (L?.topics || []).length;
      where = nT && st >= 1 && st <= nT ? `on topic ${st}: ${L.topics[st - 1]}` : ""; }
    const lvl1 = S.tests?.["1"];
    const earned = Object.keys(S.badges || {}).length;
    openModal(`<div class="wback"><p class="kicker">Welcome back</p><h2 class="h2" id="mtitle">Pick up where you left off</h2>
      <a class="panel wlast" href="${last.href}"><span class="wk">${esc(last.kind)} · ${ago(last.at)}</span><b>${esc(last.label)}</b><span class="soft">${esc(last.sub)}${where ? ` · ${esc(where)}` : ""}</span></a>
      <div class="row"><a class="btn pri" href="${last.href}" id="wgo">Continue ${ic("chevr")}</a><button class="btn" type="button" id="wclose">Not now</button></div>
      ${H.length > 1 ? `<h3 class="wh">Your recent activity</h3><ol class="whist">${H.filter(h => h !== last).slice(0, 5).map(h => `<li><a href="${h.href}"><b>${esc(h.label)}</b><span>${esc(h.sub)}</span></a><small>${ago(h.at)}</small></li>`).join("")}</ol>` : ""}
      <p class="fine wstats">${doneLessons()} of ${allLessons()} lessons done${lvl1 ? ` · Level 1 test best ${lvl1.best}%` : ""} · ${earned} badge${earned === 1 ? "" : "s"}</p>
      <label class="fine wno"><input type="checkbox" id="wno"> Don't show this when I come back</label></div>`);
    $$(".wback a", mbody).forEach(a => a.addEventListener("click", () => closeModal()));
    $("#wclose").addEventListener("click", closeModal);
    $("#wno").addEventListener("change", e => { S.noWelcome = e.target.checked; save(); });
  }
  views.notfound = () => { app.innerHTML = `<div class="empty"><h1 class="h2">404 · page not found</h1><p><a href="#/">Go home</a></p></div>`; };

  /* ---------------- modal (search + games) ---------------- */
  const modal = $("#modal"), mbody = $("#mbody");
  let lastFocus = null;
  const openModal = html => { lastFocus = document.activeElement; mbody.innerHTML = html; modal.hidden = false; document.body.style.overflow = "hidden"; };
  const closeModal = () => { modal.hidden = true; mbody.innerHTML = ""; document.body.style.overflow = ""; keyHandler = null; lastFocus && lastFocus.focus && lastFocus.focus(); if (badgeQ.length) setTimeout(checkBadges, 400); };
  $("#mclose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    if (e.key === "/" && !e.target.matches("input,textarea,select") && modal.hidden) { e.preventDefault(); openSearch(); }
  });

  /* ---------------- search ---------------- */
  const strip = h => h.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").replace(/\s+/g, " ");
  let INDEX = null;
  const buildIndex = () => INDEX || (INDEX = [
    ...D.modules.flatMap(m => m.lessons.map((l, i) => ({ k: "Lesson · module " + m.id, t: l.title, d: m.title, body: strip(l.html), href: `#/m/${m.id}/${i}` }))),
    ...SUBS.map(s => ({ k: "Outcome · " + s.id, t: s.text, d: D.guide[s.id] ? D.guide[s.id][0] : CAT[s.cat].name, body: s.id + " " + (D.guide[s.id] || []).flat().join(" "), href: `#/core/${s.id}` })),
    ...Object.values(CAT).map(c => ({ k: "Category · " + c.id, t: c.name, d: c.desc, body: c.id, href: `#/core/${c.id}` })),
    ...D.glossary.map(g => ({ k: "Glossary", t: g.term, d: g.def, body: (g.aka || []).join(" "), href: `#/glossary` })),
    ...((D.interview || { groups: [] }).groups.flatMap(g => g.qs).map(q => ({ k: "Interview", t: q.q, d: q.say, body: q.look.join(" ") + " " + (q.more || "") + " " + (q.example || ""), href: `#/interview` }))),
  ]);
  function openSearch() {
    openModal(`<h2 class="h2" id="mtitle">Search</h2><div class="sbox"><input type="search" id="sq" placeholder="Try: backup, risk appetite, supplier, GV.SC, MFA…" aria-label="Search lessons, outcomes and glossary" autocomplete="off"></div><div class="sres" id="sres" role="listbox"></div><p class="fine">↑ ↓ to move · Enter to open · Esc to close</p>`);
    const q = $("#sq"), out = $("#sres"); let sel = 0, hits = [];
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      if (!t) { out.innerHTML = `<p class="soft">Search ${D.modules.length} modules, all 106 outcomes and ${D.glossary.length} glossary terms.</p>`; hits = []; return; }
      const words = t.split(/\s+/);
      hits = buildIndex().map(x => { const hay = (x.t + " " + x.d + " " + x.body + " " + x.k).toLowerCase(); if (!words.every(w => hay.includes(w))) return null; let sc = 0; words.forEach(w => { if (x.t.toLowerCase().includes(w)) sc += 3; if (x.k.toLowerCase().includes(w)) sc += 2; }); return [sc, x]; })
        .filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 30).map(x => x[1]);
      sel = 0;
      out.innerHTML = hits.map((h, i) => `<a href="${h.href}" class="${i === 0 ? "sel" : ""}" role="option"><small>${esc(h.k)}</small><span>${esc(h.t)}</span><em>${esc(h.d.slice(0, 140))}${h.d.length > 140 ? "…" : ""}</em></a>`).join("") || `<p class="soft">No results. Try a simpler word.</p>`;
      $$("a", out).forEach(a => a.addEventListener("click", closeModal));
    };
    q.addEventListener("input", draw);
    q.addEventListener("keydown", e => {
      const as = $$("a", out); if (!as.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + as.length) % as.length; as.forEach((a, i) => a.classList.toggle("sel", i === sel)); as[sel].scrollIntoView({ block: "nearest" }); }
      if (e.key === "Enter") { e.preventDefault(); location.hash = as[sel].getAttribute("href"); closeModal(); }
    });
    draw(); setTimeout(() => q.focus(), 20);
  }
  $("#searchbtn").addEventListener("click", openSearch);
  $("#searchbtn2").addEventListener("click", openSearch);

  /* ---------------- games ---------------- */
  S.game = S.game || { zen: 0, zenBest: 0, mem: null, flow: 0, played: 0 };
  const GAMES = [
    ["zen", "wind", "Zen sort", "No timer. Breathe, read an outcome, place it in its Function."],
    ["mem", "brain", "Memory match", "Flip tiles to pair Category IDs with their names."],
    ["flow", "siren", "Incident flow", "Put an incident's outcomes in the right order, from detect to recover."],
  ];
  const pickerHTML = () => `<p class="kicker">Mindful practice</p><h2 class="h2" id="mtitle">Take a short break, keep learning</h2><p class="soft">Small, calm games built on the real CSF 2.0 Core. No ads, no rush.</p><div class="games">${GAMES.map(g => `<button type="button" class="panel" data-g="${g[0]}"><span class="em">${ic(g[1])}</span><b>${g[2]}</b><span class="fine">${g[3]}</span></button>`).join("")}</div>`;
  function gamePicker(host) {
    host.innerHTML = pickerHTML();
    $$(".games button", host).forEach(b => b.addEventListener("click", () => ({ zen: zenGame, mem: memGame, flow: flowGame })[b.dataset.g](host)));
  }
  const backBtn = host => `<div class="row" style="justify-content:center;margin-top:16px"><button class="btn sm" type="button" data-back>‹ All games</button></div>`;
  const wireBack = host => $("[data-back]", host).addEventListener("click", () => gamePicker(host));
  function zenGame(host) {
    let streak = 0, n = 0, right = 0;
    const next = () => {
      const s = SUBS[Math.floor(Math.random() * SUBS.length)];
      host.innerHTML = `<p class="kicker">Zen sort</p><div class="breath" aria-hidden="true"></div><p class="fine" style="text-align:center">Breathe in as the circle grows, out as it shrinks. Then choose.</p>
        <div class="zcard">“${esc(s.text)}”</div><div class="fnbtns">${D.core.map(f => `<button type="button" class="fn fn-${f.id}" data-f="${f.id}">${f.name.toUpperCase()}</button>`).join("")}</div>
        <div class="gmsg" id="gm"></div><div class="gstat"><span>streak <b>${streak}</b></span><span>best <b>${S.game.zenBest}</b></span><span>${right}/${n} calm answers</span></div>${backBtn()}`;
      wireBack(host);
      $$(".fnbtns button", host).forEach(b => b.addEventListener("click", () => {
        const ok = b.dataset.f === s.fn; n++;
        $$(".fnbtns button", host).forEach(x => { x.disabled = true; if (x.dataset.f !== s.fn) x.classList.add("dim"); });
        if (ok) { right++; streak++; S.game.zen++; S.game.zenBest = Math.max(S.game.zenBest, streak); } else streak = 0;
        S.game.played++; touch(); save();
        $("#gm", host).innerHTML = `${ok ? "Nicely done." : "That's okay, now you know."} <span class="soft">${s.id} · ${esc(CAT[s.cat].name)}</span><br><button class="btn sm" type="button" id="zn" style="margin-top:8px">Next ›</button>`;
        $("#zn", host).addEventListener("click", next); $("#zn", host).focus();
      }));
    };
    next();
  }
  function memGame(host) {
    const cats = shuffle(Object.values(CAT)).slice(0, 6);
    const tiles = shuffle(cats.flatMap(c => [{ c: c.id, t: c.id }, { c: c.id, t: c.name }]));
    let open = [], moves = 0, done = 0, lock = false;
    host.innerHTML = `<p class="kicker">Memory match</p><h2 class="h2" id="mtitle">Pair each Category ID with its name</h2><div class="mem">${tiles.map((x, i) => `<button type="button" class="tile" data-i="${i}" aria-label="Hidden tile">${esc(x.t)}</button>`).join("")}</div><div class="gstat"><span>moves <b id="mv">0</b></span><span>best <b>${S.game.mem ?? "–"}</b></span></div><div class="gmsg" id="gm"></div>${backBtn()}`;
    wireBack(host);
    $$(".tile", host).forEach(b => b.addEventListener("click", () => {
      if (lock || b.classList.contains("up") || b.classList.contains("done")) return;
      b.classList.add("up"); b.setAttribute("aria-label", tiles[+b.dataset.i].t); open.push(b);
      if (open.length === 2) {
        moves++; $("#mv", host).textContent = moves;
        const [a, c] = open.map(x => tiles[+x.dataset.i]);
        if (a.c === c.c) { open.forEach(x => { x.classList.remove("up"); x.classList.add("done"); }); open = []; done++;
          if (done === cats.length) { S.game.mem = Math.min(S.game.mem ?? 99, moves); S.game.played++; touch(); save(); $("#gm", host).innerHTML = `All pairs found in ${moves} moves. <button class="btn sm" type="button" id="again">Play again</button>`; $("#again", host).addEventListener("click", () => memGame(host)); }
        } else { lock = true; setTimeout(() => { open.forEach(x => { x.classList.remove("up"); x.setAttribute("aria-label", "Hidden tile"); }); open = []; lock = false; }, 900); }
      }
    }));
  }
  const FLOWS = [
    { name: "Ransomware at ABC Technologies", steps: ["DE.CM-09", "DE.AE-02", "DE.AE-08", "RS.MA-01", "RS.MI-01", "RS.MI-02", "RC.RP-03", "RC.RP-06"] },
    { name: "Phished credentials", steps: ["DE.CM-03", "DE.AE-03", "DE.AE-08", "RS.MA-02", "RS.MA-04", "RS.MI-01", "RS.CO-02", "RC.RP-05"] },
    { name: "Supplier breach", steps: ["DE.CM-06", "DE.AE-07", "DE.AE-08", "RS.MA-01", "RS.AN-03", "RS.CO-03", "RC.RP-02", "RC.CO-03"] },
  ];
  function flowGame(host) {
    const f = FLOWS[Math.floor(Math.random() * FLOWS.length)]; let k = 0, miss = 0;
    host.innerHTML = `<p class="kicker">Incident flow</p><h2 class="h2" id="mtitle">${esc(f.name)}</h2><p class="soft">Tap the outcomes in the order they would happen, from the first sign to the end of recovery.</p><div class="flow">${shuffle(f.steps).map(id => `<button type="button" data-id="${id}"><b>${id}</b>${esc(SUB[id].text)}</button>`).join("")}</div><div class="gmsg" id="gm"></div>${backBtn()}`;
    wireBack(host);
    $$(".flow button", host).forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("ok")) return;
      if (b.dataset.id === f.steps[k]) { b.classList.add("ok"); b.querySelector("b").textContent = `${k + 1} · ${b.dataset.id}`; b.parentElement.insertBefore(b, $$(".flow button:not(.ok)", host)[0] || null); k++;
        if (k === f.steps.length) { S.game.flow++; S.game.played++; touch(); save(); $("#gm", host).innerHTML = `Incident handled${miss ? ` with ${miss} wrong tap${miss > 1 ? "s" : ""}` : " perfectly"}. Detect → Respond → Recover. <button class="btn sm" type="button" id="again">Another incident</button>`; $("#again", host).addEventListener("click", () => flowGame(host)); }
      } else { miss++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); $("#gm", host).textContent = `Not yet. What has to happen before "${SUB[b.dataset.id].text.slice(0, 50)}…"?`; }
    }));
  }
  $("#fab").addEventListener("click", () => { openModal(""); gamePicker(mbody); });
  views.play = () => { app.innerHTML = `<div class="panel pad" style="max-width:820px;margin:0 auto" id="playhost"></div>`; gamePicker($("#playhost")); };

  /* ---------------- progress tracker ---------------- */
  /* ---------------- study time (counted only while you are active) ---------------- */
  setInterval(() => { if (document.hidden || Date.now() - lastAct > 90000) return; S.studyT = S.studyT || {}; const d = today(); S.studyT[d] = (S.studyT[d] || 0) + 15; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 15000);
  const hm = s => { s = Math.round((s || 0) / 60); const h = Math.floor(s / 60), m = s % 60; return h ? `${h} h ${m} min` : `${m} min`; };
  const modScore = m => { let n = 0, a = 0, ok = 0; m.lessons.forEach((l, li) => l.checks.forEach((_, i) => { n++; const c = S.checks[`${m.id}:${li}:${i}`]; if (c) { a++; if (c.ok) ok++; } })); return { n, a, ok, pct: a ? Math.round(ok / a * 100) : null }; };
  const wrongList = () => { const out = []; D.modules.forEach(m => m.lessons.forEach((l, li) => l.checks.forEach((q, i) => { const k = `${m.id}:${li}:${i}`; const c = S.checks[k]; if (c && !c.ok) out.push({ k, q, m, li, l }); }))); return out; };

  views.progress = () => {
    const pct = Math.round(doneLessons() / allLessons() * 100);
    const C = 2 * Math.PI * 62;
    const T = S.studyT || {}; const d7 = new Date(); d7.setDate(d7.getDate() - 6); const wk = ymd(d7);
    const tToday = T[today()] || 0, tWeek = Object.entries(T).filter(([d]) => d >= wk).reduce((a, [, v]) => a + v, 0), tAll = Object.values(T).reduce((a, v) => a + v, 0);
    const tDoc = Object.values(S.docTime || {}).reduce((a, v) => a + v, 0);
    const days14 = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); const k = ymd(d); return [k, T[k] || 0]; });
    const maxD = Math.max(1800, ...days14.map(x => x[1]));
    const days = new Set(S.days);
    const cal = []; const d0 = new Date(); d0.setDate(d0.getDate() - 7 * 16 + 1 - d0.getDay());
    for (let i = 0; i < 7 * 17; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); if (d > new Date()) break; const k = ymd(d); cal.push(`<i class="${days.has(k) ? "on" : ""}" title="${k}${days.has(k) ? " · studied" : ""}"></i>`); }
    const scored = D.modules.map(m => ({ m, s: modScore(m) })).filter(x => x.s.a >= 3);
    const strong = scored.filter(x => x.s.pct >= 80).sort((a, b) => b.s.pct - a.s.pct);
    const weak = scored.filter(x => x.s.pct < 80).sort((a, b) => a.s.pct - b.s.pct);
    const wrong = wrongList(); const nx = nextLesson(); const t1 = (S.tests || {})["1"];
    S.badges = S.badges || {};
    const kp2 = x => { const lv = x.s.pct >= 80 ? ["good", "Solid"] : x.s.pct >= 60 ? ["mid", "Getting there"] : ["todo", "Review"]; return `<li><a href="#/m/${x.m.id}/0"><span class="kmod">Module ${x.m.id}</span><b>${esc(x.m.title)}</b></a><span class="kright"><span class="kfrac">${x.s.ok} of ${x.s.a} right</span><span class="kpill ${lv[0]}">${lv[1]}</span></span></li>`; };
    const kp = x => `<li><a href="#/m/${x.m.id}/0">${x.m.id} · ${esc(x.m.title)}</a><span class="${x.s.pct >= 80 ? "good" : x.s.pct >= 60 ? "mid" : "todo"}">${x.s.pct}%</span></li>`;
    app.innerHTML = `<p class="kicker">Tracker</p><h1 class="h1">My progress</h1><p class="lede">What you have done, what you really know, and what to do next.</p>
    <div class="grid g3 sect pgtop">
      <div class="panel pad pgring"><svg class="ring" viewBox="0 0 150 150" role="img" aria-label="${pct}% of lessons complete"><circle class="bg" cx="75" cy="75" r="62"/><circle class="fg" cx="75" cy="75" r="62" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" transform="rotate(-90 75 75)"/><text x="75" y="85" text-anchor="middle">${pct}%</text></svg>
        <p class="fine">${doneLessons()} of ${allLessons()} lessons · ${known()}/106 outcomes known</p>
        <p class="fine">Course time: about ${hmin(courseMin())} in total, <b>${hmin(leftMin())} left</b>. At 1 hour a day, that is about ${Math.ceil(leftMin() / 60)} days.</p>
        <div class="wgoal"><div class="spread"><b>This week</b><span>${Math.min(weekDone(), weekGoal())} of ${weekGoal()} lessons</span></div><div class="wdots">${[...Array(weekGoal())].map((_, i) => `<i class="${i < weekDone() ? "on" : ""}"></i>`).join("")}</div>
        <label class="fine">Weekly goal <select id="wg" aria-label="Weekly lesson goal">${[1, 2, 3, 4, 5, 7, 10].map(n => `<option ${n === weekGoal() ? "selected" : ""}>${n}</option>`).join("")}</select> lessons a week. A new week starts on Monday.</label></div></div>
      <div class="panel pad"><h2 class="h2">Study time</h2><div class="tstats"><div><strong>${hm(tToday)}</strong><span>today</span></div><div><strong>${hm(tWeek)}</strong><span>last 7 days</span></div><div><strong>${hm(tAll)}</strong><span>in total</span></div></div>
        <div class="tbars" aria-label="Study time, last 14 days">${days14.map(([k, v]) => `<i title="${k}: ${hm(v)}" style="height:${Math.max(3, Math.round(v / maxD * 100))}%" class="${v ? "on" : ""}"></i>`).join("")}</div>
        <p class="fine">Counts only time you are active on the site. Of this, reading the official document: ${hm(tDoc)}.</p>${(() => { const r = Object.entries(S.recall || {}).filter(([, v]) => v.tries); if (!r.length) return `<p class="fine">Hide and recall: not started. <a href="#/csf/1">Try it on Section 1</a>.</p>`; const top = r.filter(([, v]) => v.lvl === 3 && (v.missed || []).length === 0).length; return `<p class="fine">Hide and recall: ${r.length} page${r.length === 1 ? "" : "s"} practised, ${top} at the top level. <a href="#/csf/1">Keep practising</a>.</p>`; })()}</div>
      <div class="panel pad"><h2 class="h2">Next step</h2>${nx ? `<p class="soft" style="margin:0 0 4px">Module ${nx[0].id} · ${esc(nx[0].title)}</p><p style="margin:0 0 12px"><b>${esc(nx[0].lessons[nx[1]].title)}</b></p><a class="btn pri" href="#/m/${nx[0].id}/${nx[1]}">Continue ${ic("chevr")}</a>` : `<p>Every lesson is done. Build your Profile next.</p><a class="btn pri" href="#/profile">Profile builder</a>`}
        ${wrong.length ? `<p class="fine" style="margin-top:14px">${wrong.length} question${wrong.length === 1 ? "" : "s"} to retry · <a href="#/retry">retry them now</a></p>` : ""}
        ${!t1 && doneLessons() >= 10 ? `<p class="fine">Ready to check Level 1? <a href="#/test/1">Take the practice test</a></p>` : ""}</div>
    </div>
    <section class="grid g2 sect" style="align-items:start">
      <div class="panel pad"><h2 class="h2">What you know</h2>
        <p class="soft" style="margin-top:0">How many lesson questions you got right in each module, in course order. It is a rough guide, not proof that you know a topic.</p>
        ${scored.length ? `<p class="ksum">${weak.length ? `<b>Review first:</b> ${weak.map(x => `<a href="#/m/${x.m.id}/0">${esc(x.m.title)}</a>`).join(", ")}.` : `<b>Your answers look solid in every module you have studied.</b>`} ${t1 ? `Your best Level 1 test score is <b>${t1.best}%</b>.` : `The <a href="#/test/1">Level 1 practice test</a> is a better check, because its questions are new.`}</p>
        <ul class="klist2">${scored.slice().sort((a, b) => a.m.id.localeCompare(b.m.id)).map(kp2).join("")}</ul>
        <p class="fine"><b>Solid</b> = 80% or more right · <b>Getting there</b> = 60 to 79% · <b>Review</b> = under 60%. A module shows here after you answer 3 of its questions.</p>` : `<div class="empty">Answer a few lesson questions and this shows what you know well and what to review.</div>`}</div>
      <div class="panel pad"><h2 class="h2">Recent activity</h2>${(S.hist || []).length ? `<ol class="whist">${S.hist.slice(0, 7).map(h => `<li><a href="${h.href}"><b>${esc(h.label)}</b><span>${esc(h.sub)}</span></a><small>${ago(h.at)}</small></li>`).join("")}</ol>` : `<p class="soft">Nothing yet.</p>`}
        <h3 class="bgh" style="margin-top:20px">Study calendar</h3><div class="cal" aria-label="Days studied in the last 16 weeks">${cal.join("")}</div><p class="fine">Last 16 weeks. Each filled square is a day you studied.</p></div>
    </section>
    <section class="panel pad sect"><div class="spread"><h2 class="h2">Core map · 106 outcomes</h2><a class="fine" href="#/core">Change a status in the Core explorer ›</a></div>
      ${D.core.map(f => { const k = SUBS.filter(s => s.fn === f.id && S.core[s.id] === "known").length, n = SUBS.filter(s => s.fn === f.id).length; return `<div class="hrow fn fn-${f.id}"><span>${f.id} ${f.name}</span><div class="heat">${SUBS.filter(s => s.fn === f.id).map(s => `<a href="#/core/${s.cat}" class="${S.core[s.id] || ""}" title="${s.id}: ${esc(s.text)} (${S.core[s.id] || "not started"})" aria-label="${s.id} ${S.core[s.id] || "not started"}"></a>`).join("")}</div><span>${k}/${n}</span></div>`; }).join("")}
      <p class="fine">Empty = not started · half = learning · full = known. Finishing a Function lesson marks its outcomes as learning.</p>
    </section>
    <section class="panel pad sect mlist"><h2 class="h2">Modules</h2>${D.modules.map(m => { const p = modProgress(m); return `<div class="hrow"><a href="#/m/${m.id}/0">${m.id} · ${esc(m.title)}</a>${bar(p.pct)}<span>${p.d}/${p.n}</span></div>`; }).join("")}</section>
    ${badgeShelf()}
    <section class="panel pad sect"><h2 class="h2">Your data</h2><p class="fine" style="margin-top:0">Everything is saved only in this browser. Download a backup now and then, and restore it on another device.</p>${localStorage.getItem(KEY + "-before-reset") ? `<p class="fine">You reset your progress${S.resetAt ? ` on ${new Date(S.resetAt).toLocaleDateString()}` : ""}. <button class="btn sm" id="undoreset" type="button">Undo the reset</button></p>` : ""}
      <div class="row"><button class="btn pri" id="bk" type="button">${ic("file")} Download backup</button><label class="btn" style="cursor:pointer">Restore backup<input type="file" id="rs" accept=".json" hidden></label><button class="btn" id="tcsv" type="button">Study log (CSV)</button><button class="btn" id="reset" type="button">Reset my progress</button><button class="btn" id="wipe" type="button">Delete everything</button></div>
      <p class="fine">The study log lists minutes and lessons per day, ready to paste into Notion or a spreadsheet.</p></section>`;
    $$("[data-show]", app).forEach(x => x.addEventListener("click", () => showBadge(MASTERY.find(b => b.id === x.dataset.show), false)));
    $("#bk").addEventListener("click", () => download(`nistcsfhub-backup-${today()}.json`, JSON.stringify(S, null, 1), "application/json"));
    $("#rs").addEventListener("change", e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!o.done) throw 0; if (confirm("Replace your current progress with this backup?")) { S = cleanState(Object.assign(blank(), o)); save(); route(); } } catch (err) { alert("That file is not a nistcsfhub backup."); } }); });
    $("#reset").addEventListener("click", () => {
      openModal(`<h2 class="h2" id="mtitle">Reset my progress?</h2>
        <p>This lets you study the course again from the start. It clears finished lessons, your answers, test and quiz scores, read marks on the document, recall levels, flashcard history and the desk task.</p>
        <p><b>It keeps</b> your notes, your Profiles, your study time and your settings.</p>
        <label class="row" style="gap:8px;margin:10px 0"><input type="checkbox" id="rsb"> Also reset my badges</label>
        <p class="fine">A copy of your progress is kept in this browser, so you can undo the reset from this page.</p>
        <div class="row" style="margin-top:14px"><button class="btn pri" id="rsgo" type="button">Reset and start again</button><button class="btn" type="button" id="rscancel">Cancel</button></div>`);
      $("#rscancel").addEventListener("click", closeModal);
      $("#rsgo").addEventListener("click", () => {
        localStorage.setItem(KEY + "-before-reset", JSON.stringify(S));
        const keep = blank();
        ["done", "checks", "quiz", "tests", "core", "cards", "iv", "docRead", "recall", "recallDays", "desk", "tierPick", "tierOrder", "wrong", "right", "lastTopic", "partial", "picked", "game", "map"].forEach(k => { if (k in keep) S[k] = keep[k]; else delete S[k]; });
        if ($("#rsb").checked) delete S.badges;
        S.resetAt = Date.now(); save(); closeModal(); location.hash = "#/learn"; route();
      });
    });
    $("#undoreset")?.addEventListener("click", () => { const o = localStorage.getItem(KEY + "-before-reset"); if (!o) return; S = Object.assign(blank(), JSON.parse(o)); localStorage.removeItem(KEY + "-before-reset"); save(); route(); });
    $("#wipe").addEventListener("click", () => { if (confirm("Delete ALL progress, notes, flashcard history and Profiles in this browser? Download a backup first if unsure.")) { S = blank(); save(); route(); } });
    $("#wg")?.addEventListener("change", e => { S.weekGoal = +e.target.value; save(); views.progress(); });
    $("#tcsv").addEventListener("click", () => { const per = {}; Object.values(S.done).forEach(v => { if (typeof v === "number") { const d = ymd(new Date(v)); per[d] = (per[d] || 0) + 1; } });
      const ds = [...new Set([...Object.keys(T), ...Object.keys(per), ...S.days])].sort();
      download(`nistcsfhub-study-log-${today()}.csv`, "date,minutes,lessons_completed\n" + ds.map(d => `${d},${Math.round((T[d] || 0) / 60)},${per[d] || 0}`).join("\n"), "text/csv"); });
  };

  views.retry = () => {
    const list = wrongList();
    if (!list.length) { app.innerHTML = `<p class="kicker">Retry</p><h1 class="h1">Questions to retry</h1><div class="empty sect">No wrong answers to retry. <a href="#/progress">Back to My progress</a></div>`; return; }
    let i = 0, fixed = 0;
    const draw = () => {
      if (i >= list.length) { app.innerHTML = `<div class="qwrap"><p class="kicker">Retry</p><div class="score">${fixed}/${list.length}</div><p style="text-align:center">You fixed ${fixed} of ${list.length}. Fixed answers now count as correct in My progress.</p><div class="row sect" style="justify-content:center"><a class="btn pri" href="#/progress">Back to My progress</a></div></div>`; return; }
      const it = list[i];
      app.innerHTML = `<div class="qwrap"><div class="qhead"><span>Retry · from <a href="#/m/${it.m.id}/${it.li}">Module ${it.m.id}: ${esc(it.l.title)}</a></span><span>${i + 1}/${list.length}</span></div>${bar(Math.round(i / list.length * 100))}<div class="check" id="qc"></div><div class="row" style="justify-content:flex-end"><button class="btn pri" id="nx" type="button" disabled>Next ${ic("chevr")}</button></div></div>`;
      renderCheck($("#qc"), it.q, null, ok => { if (ok) { fixed++; S.checks[it.k] = { pick: it.q.answer, ok: true }; save(); } $("#nx").disabled = false; $("#nx").focus(); });
      $("#nx").addEventListener("click", () => { i++; draw(); });
    };
    draw();
  };

  /* ---------------- whoami ---------------- */
  views.howto = () => {
    const steps = [
      ["route", "Follow the learning path in order", "Start at module 01. Level 1 teaches the basics the CSF expects you to know: organizations, governance, risk and GRC. Then you read the CSF itself.", "#/learn", "Open the learning path"],
      ["list", "Open one topic at a time", "Each lesson has short topics. Click a topic to open it, read it, then answer its 1 to 3 questions. A lesson completes by itself when every question is answered.", "", ""],
      ["type", "Click underlined words", "A dotted underline means a hard word. Click it for a simple meaning. The Glossary has every term.", "#/glossary", "Open the Glossary"],
      ["bookopen", "Check NIST's own words", "In a lesson, press In the NIST document to see where the topic sits in the official text. Read the CSF 2.0 has the whole document.", "#/csf", "Read the CSF 2.0"],
      ["clipboard", "Test yourself after each level", "Reading is not the same as knowing. The practice tests use new questions and show what to reread. The desk task and interview questions let you practise real GRC work.", "#/test/1", "Practice tests"],
      ["pen", "Keep notes and watch your progress", "The Notes button is on every page. My progress shows your weekly goal, study time, what to review and your badges.", "#/progress", "My progress"]
    ];
    app.innerHTML = `<p class="kicker">Start here</p><h1 class="h1">How to use this course</h1>
      <p class="lede">Six steps. It takes one minute to read. Everything is free, and your progress stays in your own browser.</p>
      <ol class="howto sect">${steps.map(([icn, t, d, h, l], i) => `<li class="panel pad"><span class="hn">${i + 1}</span><div><h2 class="h3">${ic(icn)} ${t}</h2><p>${d}</p>${h ? `<a class="btn sm" href="${h}">${l} ${ic("chevr")}</a>` : ""}</div></li>`).join("")}</ol>
      <p class="soft">Your progress is saved in this browser only. To move it to another device, use <b>Backup</b> on <a href="#/progress">My progress</a>.</p>
      <div class="panel pad aibox"><h2 class="h3">How this course was made</h2><p>AI (Claude) helped write the lessons, explanations and examples on this site. They were checked against the official NIST document, but they have not yet been reviewed by a GRC expert. If anything here differs from NIST's own text, trust NIST. Real incidents in the case studies link to their sources. Found a mistake? <a href="https://github.com/hackwithdc/nistcsfhub/issues" target="_blank" rel="noopener">Tell us on GitHub</a>.</p></div>
      <div class="row">${nextLesson() ? `<a class="btn pri" href="#/m/${nextLesson()[0].id}/${nextLesson()[1]}">${doneLessons() ? "Continue where you stopped" : "Start the first lesson"} ${ic("chevr")}</a>` : ""}</div>`;
  };
  views.whoami = () => {
    app.innerHTML = `<div class="comic" aria-label="About me, as a comic">
      <header class="c-cover">
        <div class="c-mast"><span class="c-issue">Issue #01 · Dec 2026</span><span class="c-price">Free</span></div>
        <h1 class="c-title">whoami</h1>
        <p class="c-sub">The true story of a hacker who opened a 32-page PDF</p>
        <div class="c-hero">
          <div class="c-av" aria-hidden="true">DC</div>
          <div class="c-bubble c-b-right"><p>Hi! I'm <b>Diya Chaudhary</b>, DC for short. Online I'm <b>@hackwithdc</b>.</p></div>
        </div>
        <span class="c-burst c-burst-1" aria-hidden="true">GRC!</span>
      </header>

      <div class="c-grid">
        <section class="c-panel c-p1">
          <p class="c-cap">Meet the hero</p>
          <ul class="c-facts">
            <li>eJPT-certified Python programmer</li>
            <li>Aspiring penetration tester</li>
            <li>CTF player</li>
            <li>KRMU alumna, based in New Delhi</li>
            <li>Now studying GRC and the NIST Cybersecurity Framework</li>
          </ul>
        </section>

        <section class="c-panel c-p2">
          <p class="c-cap">Chapter 1 · The PDF</p>
          <div class="c-bubble"><p>I opened the CSF 2.0 PDF and kept hitting words I didn't really understand. Governance? Risk appetite? Organizational Profile?</p></div>
          <span class="c-sfx" aria-hidden="true">HUH?!</span>
        </section>

        <section class="c-panel c-p3">
          <p class="c-cap">Chapter 2 · Back to basics</p>
          <div class="c-bubble c-b-think"><p>So I stepped back and learned the basics first: organizations, governance, risk and GRC.</p></div>
        </section>

        <section class="c-panel c-p4">
          <p class="c-cap">Chapter 3 · The hub is born</p>
          <div class="c-bubble"><p>Then I turned my notes into <b>nistcsfhub</b>, so you don't hit the same walls I did.</p></div>
          <span class="c-sfx c-sfx-2" aria-hidden="true">BUILD!</span>
        </section>
      </div>

      <section class="c-panel c-feature">
        <p class="c-cap c-cap-hot">Also by DC</p>
        <div class="c-feat-in">
          <div>
            <h2 class="c-h">newsploit</h2>
            <p class="c-lead">Daily cyber security news, explained.</p>
            <p>My other project. Every story comes with the GRC lesson behind it, so the news teaches you something. It's the perfect partner for this course: learn the CSF here, then see it in real incidents there.</p>
            <div class="c-row"><a class="c-btn" href="https://hackwithdc.github.io/newsploit/" target="_blank" rel="noopener">Read newsploit</a><a class="c-btn c-btn-2" href="https://github.com/hackwithdc/newsploit" target="_blank" rel="noopener">Code on GitHub</a></div>
          </div>
          <div class="c-paper" aria-hidden="true"><b>NEWSPLOIT</b><i></i><i></i><i class="s"></i><i></i><i class="s"></i></div>
        </div>
      </section>

      <div class="c-grid c-grid-2">
        <section class="c-panel c-note">
          <p class="c-cap">A note from DC</p>
          <p><b>This is my personal learning library.</b> It's free: use it for your own learning, share it with friends, or fork it on GitHub.</p>
          <p class="c-small">It's study material, not legal or professional advice, and it isn't affiliated with NIST. New here? Start at module 01 and go in order, or read <a href="#/howto">how to use this course</a>. Found something unclear or wrong? <a href="https://github.com/hackwithdc/nistcsfhub/issues" target="_blank" rel="noopener">Open an issue</a>.</p>
        </section>
        <section class="c-panel c-find">
          <p class="c-cap">Find me</p>
          <div class="c-stickers">
            <a href="https://github.com/hackwithdc" target="_blank" rel="noopener"><b>GitHub</b><small>@hackwithdc</small></a>
            <a href="https://www.instagram.com/hackwithdc/" target="_blank" rel="noopener"><b>Instagram</b><small>@hackwithdc · CTF notes and Python snippets</small></a>
            <a href="https://www.linkedin.com/in/diya-chaudhary/" target="_blank" rel="noopener"><b>LinkedIn</b><small>Diya Chaudhary</small></a>
          </div>
        </section>
      </div>
      <p class="c-end">To be continued…</p>
    </div>`;
  };

  /* ---------------- router ---------------- */
  /* ---------------- diagrams: mind map interaction ---------------- */
  document.addEventListener("click", e => {
    const n = e.target.closest(".mm-n.has");
    if (n && !e.target.closest("a")) { n.classList.toggle("shut"); return; }
    const b = e.target.closest(".dg-x");
    if (b) $$(".mm-n.has", b.closest("figure")).forEach(x => x.classList.toggle("shut", b.dataset.a === "shut"));
  });
  document.addEventListener("keydown", e => { const n = e.target.closest?.(".mm-n.has"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); n.classList.toggle("shut"); } });

  /* ---------------- module overview: mind map + one-page summary ---------------- */
  views.map = (id) => {
    const m = mod(id); if (!m) return views.notfound();
    const terms = (m.terms || []).map(t => gloss[t]).filter((g, i, a) => g && a.indexOf(g) === i);
    const figs = m.lessons.flatMap((l, i) => [...l.html.matchAll(/<figure class="dg dg-(\w+)"><figcaption><span>[^<]*<\/span>(.*?)<\/figcaption>/g)].map(x => ({ i, kind: x[1], title: x[2].replace(/<[^>]+>/g, "") })));
    app.innerHTML = `<div class="ovw">
      <p class="kicker">Module ${m.id} · overview</p><h1 class="h1">${esc(m.title)}</h1><p class="lede">${esc(m.summary)}</p>
      <div class="row noprint" style="margin:6px 0 22px"><a class="btn pri" href="#/m/${m.id}/0">Start the lessons ›</a><button class="btn" id="prt" type="button">Print or save as PDF</button><a class="btn" href="#/maps">All mind maps</a></div>
      ${m.map ? `<section class="sect"><h2 class="h2">The big picture</h2>${m.map}</section>` : ""}
      ${m.sheet ? `<section class="sect"><h2 class="h2">One-page summary</h2><div class="panel pad sheet body">${m.sheet}</div></section>` : ""}
      ${terms.length ? `<section class="sect"><h2 class="h2">Key terms in this module</h2><div class="tgrid">${terms.map(g => termBox(g)).join("")}</div></section>` : ""}
      ${figs.length ? `<section class="sect noprint"><h2 class="h2">Diagrams inside the lessons</h2><div class="grid g2">${figs.map(f => `<a class="panel pad figlink" href="#/m/${m.id}/${f.i}"><span class="chip">${esc(f.kind)}</span> <b>${esc(f.title)}</b><span class="fine">Lesson ${f.i + 1}: ${esc(m.lessons[f.i].title)}</span></a>`).join("")}</div></section>` : ""}
      <section class="sect"><h2 class="h2">Lessons</h2><ol class="ovl">${m.lessons.map((l, i) => `<li><a href="#/m/${m.id}/${i}">${S.done[`${m.id}:${i}`] ? "✓ " : ""}${esc(l.title)}</a></li>`).join("")}</ol></section>
    </div>`;
    $("#prt").addEventListener("click", () => { $$(".mm-n.has", app).forEach(x => x.classList.remove("shut")); try { print(); } catch (e) {} });
  };

  /* ---------------- all mind maps + interactive CSF wheel ---------------- */
  const arc = (cx, cy, r0, r1, a0, a1) => {
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    const big = a1 - a0 > Math.PI ? 1 : 0;
    return `M${p(r1, a0)} A${r1},${r1} 0 ${big} 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 ${big} 0 ${p(r0, a0)} Z`;
  };
  function csfWheel() {
    const C = 330, out = [], cats = [];
    const lab = (r, a, t, cls) => `<text class="${cls}" x="${(C + r * Math.cos(a)).toFixed(1)}" y="${(C + r * Math.sin(a)).toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${t}</text>`;
    const known = cid => { const s = CAT[cid].subcategories; return s.filter(x => S.core[x.id] === "known").length / s.length; };
    const gv = FN.GV, rest = D.core.filter(f => f.id !== "GV");
    out.push(`<circle cx="${C}" cy="${C}" r="62" class="w-hub"/>`, `<text class="w-hubt" x="${C}" y="${C - 8}" text-anchor="middle">CSF 2.0</text>`, `<text class="w-hubs" x="${C}" y="${C + 12}" text-anchor="middle">GOVERN ring inside</text>`);
    gv.categories.forEach((c, k) => {
      const a0 = -Math.PI / 2 + k * 2 * Math.PI / gv.categories.length, a1 = a0 + 2 * Math.PI / gv.categories.length;
      cats.push({ c, fn: "GV", path: arc(C, C, 64, 140, a0 + .01, a1 - .01), mid: (a0 + a1) / 2, r: 102 });
    });
    rest.forEach((f, k) => {
      const a0 = -Math.PI / 2 + k * 2 * Math.PI / rest.length, a1 = a0 + 2 * Math.PI / rest.length;
      out.push(`<path d="${arc(C, C, 144, 196, a0 + .008, a1 - .008)}" class="w-fn fn-${f.id}" data-fn="${f.id}"/>`, lab(170, (a0 + a1) / 2, f.name.toUpperCase(), "w-fnt"));
      f.categories.forEach((c, j) => {
        const s = (a1 - a0) / f.categories.length, b0 = a0 + j * s, b1 = b0 + s;
        cats.push({ c, fn: f.id, path: arc(C, C, 200, 300, b0 + .006, b1 - .006), mid: (b0 + b1) / 2, r: 250, b0, b1 });
      });
    });
    cats.forEach(o => {
      const kn = known(o.c.id);
      out.push(`<g class="w-cat fn-${o.fn}" data-cat="${o.c.id}" tabindex="0" role="button" aria-label="${esc(o.c.id + " " + o.c.name)}"><path d="${o.path}"/>${lab(o.r, o.mid, o.c.id, "w-catt")}</g>`);
      if (o.b0 !== undefined && kn > 0) out.push(`<path class="w-prog" d="${arc(C, C, 303, 309, o.b0 + .006, o.b0 + .006 + (o.b1 - o.b0 - .012) * kn)}"/>`);
    });
    return `<svg class="csfw" viewBox="0 0 ${C * 2} ${C * 2}" role="img" aria-label="Interactive CSF 2.0 wheel: GOVERN in the centre ring, the other five Functions around it, 22 Categories in the outer ring">${out.join("")}</svg>`;
  }
  function wheelPanel(cid) {
    const c = CAT[cid], f = FN[c.fn], m = D.modules.find(x => x.function === c.fn);
    const li = m ? m.lessons.findIndex(l => l.cat === cid) : -1;
    return `<p class="kicker">${esc(f.name.toUpperCase())} · ${c.subcategories.length} outcomes</p><h3 class="h2" style="margin:2px 0 6px">${esc(c.id)} · ${esc(c.name)}</h3>
      <blockquote class="nist"><span class="src">NIST CSF 2.0</span>${esc(c.desc)}</blockquote>
      <ul class="wsubs">${c.subcategories.map(s => `<li class="st-${S.core[s.id] || "new"}"><a class="cid" href="#/core/${s.id}">${s.id}</a> ${esc((D.guide[s.id] || [s.text])[0].split(/(?<=[.!?])\s/)[0])}</li>`).join("")}</ul>
      <div class="row">${li >= 0 ? `<a class="btn sm pri" href="#/m/${m.id}/${li}">Open the lesson ›</a>` : ""}<a class="btn sm" href="#/core/${c.id}">Core explorer</a></div>`;
  }
  views.maps = () => {
    const by = LEVELS.map(([lv, name]) => [name, D.modules.filter(m => m.level === lv)]);
    const nd = D.modules.reduce((a, m) => a + m.lessons.reduce((b, l) => b + (l.html.match(/<figure class="dg /g) || []).length, 0) + (m.map ? 1 : 0), 0);
    app.innerHTML = `<p class="kicker">See it, then read it</p><h1 class="h1">Mind maps and diagrams</h1>
      <p class="lede">Start with the picture. The wheel shows the whole CSF 2.0 Core: GOVERN in the middle, because it steers everything, and the other five Functions around it. Tap any slice to see its outcomes in plain words. The thin outer arc fills up as you mark outcomes "known". There are ${nd} diagrams across the course.</p>
      <div class="wheelwrap"><div class="panel pad">${csfWheel()}</div><div class="panel pad" id="wp"><p class="kicker">How to read the wheel</p><h3 class="h2" style="margin:2px 0 8px">Function → Category → outcome</h3><p>Each <b>inner coloured band</b> is a Function. Each <b>outer slice</b> is one of the 22 Categories. Inside each Category are the Subcategories (the 106 outcomes).</p><p>GOVERN sits in the centre ring because in CSF 2.0 it informs how the other five are carried out.</p><p class="fine">Tip: use Tab and Enter to move around the wheel with a keyboard.</p></div></div>
      ${by.map(([name, ms]) => `<section class="sect"><h2 class="h2">${esc(name)}</h2><div class="grid g3">${ms.map(m => `<a class="panel pad mapcard" href="#/map/${m.id}"><span class="kicker">Module ${m.id}</span><b>${esc(m.title)}</b><span class="fine">${m.map ? "mind map · " : ""}${m.sheet ? "one-page summary · " : ""}${m.lessons.reduce((b, l) => b + (l.html.match(/<figure class="dg /g) || []).length, 0)} diagrams</span></a>`).join("")}</div></section>`).join("")}`;
    const pick = g => { $$(".w-cat", app).forEach(x => x.classList.toggle("on", x === g)); $("#wp").innerHTML = wheelPanel(g.dataset.cat); if (innerWidth < 900) $("#wp").scrollIntoView({ behavior: "smooth", block: "start" }); };
    $$(".w-cat", app).forEach(g => { g.addEventListener("click", () => pick(g)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g); } }); });
  };

  /* ---------------- official NIST document: where you are + reader ---------------- */
  const PDF = "assets/nist-csf-2.0.pdf";
  const DOCSTRIP = [["Preface", "Preface"], ["1", "1 · Overview"], ["2", "2 · Core"], ["3", "3 · Profiles & Tiers"], ["4", "4 · Resources"], ["5", "5 · Integration"], ["A", "App. A · Core"], ["B", "App. B · Tiers"], ["C", "App. C · Glossary"]];
  const levelName = lv => (LEVELS.find(l => l[0] === lv) || [, lv])[1];
  const hlText = (text, hl) => { const t = esc(text); if (!hl) return t; const h = esc(hl); const i = t.indexOf(h); return i < 0 ? t : t.slice(0, i) + "<mark>" + h + "</mark>" + t.slice(i + h.length); };
  function nistQuotes(L) {
    if (!L.nist || !L.nist.length) return "";
    return `<section class="nistpanel" aria-label="In the official NIST document">
      <div class="np-h"><span>Read it in the official NIST document</span><span class="fine">NIST CSWP 29 · CSF 2.0 · Feb 26, 2024</span></div>
      <p class="fine">Exact wording from NIST. Read it after the lesson and check that it now makes sense to you.</p>
      ${L.nist.map(r => `<figure class="npq"><figcaption><span class="chip">${esc(r.sec)}</span> <span class="fine">PDF page ${r.page}</span></figcaption>
        <blockquote>${r.core ? `<a class="cid" href="#/core/${r.core}">${esc(r.core)}</a> ${esc(r.text.slice(r.core.length + 1))}` : hlText(r.text, r.hl)}</blockquote>
        <div class="row"><button class="btn sm" type="button" data-read="${r.page}" data-para="${r.para}">Read the whole page here</button><a class="btn sm" href="${PDF}#page=${r.page}" target="_blank" rel="noopener">Open the PDF at page ${r.page} ↗</a></div></figure>`).join("")}
    </section>`;
  }
  const isHead = t => t.length < 120 && /^(\d\.(\d\.)? [A-Z]|Appendix [A-C]\.|Preface$|Abstract$)/.test(t);
  function openReader(page, para) {
    const P = D.nist.find(p => p.page === page); if (!P) return;
    const maxP = D.nist[D.nist.length - 1].page;
    openModal(`<div class="reader-doc"><p class="kicker">NIST CSWP 29 · The NIST Cybersecurity Framework (CSF) 2.0</p>
      <div class="rd-top"><h3 class="h2" style="margin:0">PDF page ${page} of ${maxP}</h3>
      <div class="row"><button class="btn sm" type="button" data-pg="${page - 1}" ${page <= 1 ? "disabled" : ""}>‹ Prev</button><button class="btn sm" type="button" data-pg="${page + 1}" ${page >= maxP ? "disabled" : ""}>Next ›</button><a class="btn sm" href="${PDF}#page=${page}" target="_blank" rel="noopener">PDF ↗</a></div></div>
      <div class="pgtext">${P.paras.map((t, i) => `<p class="${i === para ? "hit" : ""} ${isHead(t) ? "ph" : ""}">${esc(t)}</p>`).join("")}</div>
      <p class="fine">Text extracted from the official PDF for easy reading. Tables and figures are simplified, so the PDF is the authoritative version.</p></div>`);
    $$("[data-pg]", mbody).forEach(b => b.addEventListener("click", () => openReader(+b.dataset.pg, -1)));
    markWords($(".pgtext", mbody));
    const hit = $(".pgtext .hit", mbody); if (hit) setTimeout(() => hit.scrollIntoView({ block: "center" }), 40);
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-read]"); if (b) openReader(+b.dataset.read, +b.dataset.para); });

  /* ---------------- podcast ---------------- */
  const POD = D.podcast || { series: [], episodes: [] };
  const lessonLink = ref => { const [mid, li] = ref.split("/"); const m = mod(mid); return m ? `<a class="panel pad figlink" href="#/m/${mid}/${li}"><span class="kicker">Module ${mid}</span><b>${esc(m.lessons[+li].title)}</b><span class="fine">${esc(m.title)}</span></a>` : ""; };
  let speaking = null;
  const stopVoice = () => { try { speechSynthesis.cancel(); } catch (e) {} speaking = null; };
  views.podcast = (id) => {
    stopVoice();
    if (id) {
      const ep = POD.episodes.find(e => e.id === id); if (!ep) return views.notfound();
      const ser = POD.series.find(x => x.id === ep.series) || {};
      const canVoice = "speechSynthesis" in window && ep.transcript_html;
      app.innerHTML = `<div class="ovw"><p class="kicker"><a href="#/podcast">Podcast</a> › ${esc(ser.name || "")}</p><h1 class="h1">${esc(ep.title)}</h1><p class="lede">${esc(ep.summary)}</p>
        <div class="panel pad player">
          ${ep.audio ? `<audio controls preload="none" src="${esc(ep.audio)}" style="width:100%"></audio>`
            : canVoice ? `<p class="fine" style="margin-top:0">The recording isn't out yet. Until then, your browser can read the script aloud.</p>
              <div class="row"><button class="btn pri" type="button" id="vplay">▶ Listen now</button><button class="btn" type="button" id="vpause" disabled>Pause</button><button class="btn" type="button" id="vstop" disabled>Stop</button>
              <label class="fine">Speed <select id="vrate"><option value="0.9">0.9×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option></select></label></div>`
            : `<p class="fine" style="margin:0">Coming soon. The episode is planned; the show notes below are ready to study from.</p>`}
          <p class="fine" style="margin-bottom:0">${ep.minutes} min · ${esc(ser.name || "")}</p>
        </div>
        ${ep.notes_html ? `<section class="sect"><h2 class="h2">Show notes</h2><div class="panel pad body">${ep.notes_html}</div></section>` : ""}
        ${ep.lessons?.length ? `<section class="sect"><h2 class="h2">Study it in the course</h2><div class="grid g3">${ep.lessons.map(lessonLink).join("")}</div></section>` : ""}
        ${ep.nist?.length ? nistQuotes({ nist: ep.nist }) : ""}
        ${ep.transcript_html ? `<section class="sect"><h2 class="h2">Transcript</h2><div class="panel pad body transcript" id="tr">${ep.transcript_html}</div></section>` : ""}
      </div>`;
      if (!ep.audio && canVoice) {
        const paras = $$("#tr p", app);
        const btn = s => ["vplay", "vpause", "vstop"].forEach((b, i) => $("#" + b).disabled = !s[i]);
        const speak = i => {
          paras.forEach(p => p.classList.remove("on"));
          if (i >= paras.length) { speaking = null; btn([1, 0, 0]); $("#vplay").textContent = "▶ Listen again"; return; }
          paras[i].classList.add("on"); paras[i].scrollIntoView({ block: "center", behavior: "smooth" });
          const u = new SpeechSynthesisUtterance(paras[i].textContent);
          u.rate = +$("#vrate").value; u.lang = "en-IN";
          u.onend = () => { if (speaking === ep.id) speak(i + 1); };
          speechSynthesis.speak(u);
        };
        $("#vplay").addEventListener("click", () => {
          if (speaking === ep.id && speechSynthesis.paused) { speechSynthesis.resume(); btn([0, 1, 1]); return; }
          stopVoice(); speaking = ep.id; btn([0, 1, 1]); speak(0);
        });
        $("#vpause").addEventListener("click", () => { speechSynthesis.pause(); btn([1, 0, 1]); $("#vplay").textContent = "▶ Resume"; });
        $("#vstop").addEventListener("click", () => { stopVoice(); paras.forEach(p => p.classList.remove("on")); btn([1, 0, 0]); $("#vplay").textContent = "▶ Listen now"; });
      }
      return;
    }
    app.innerHTML = `<p class="kicker">Listen and learn</p><h1 class="h1">Podcast</h1>
      <p class="lede">Short episodes that explain one CSF concept, or walk through one real breach, in plain language. Each episode links to the lessons and the official NIST text it covers.</p>
      ${POD.series.map(ser => { const eps = POD.episodes.filter(e => e.series === ser.id); return `<section class="sect"><h2 class="h2">${esc(ser.name)}</h2><p class="fine" style="margin-top:-6px">${esc(ser.about)}</p>
        <div class="grid g2">${eps.map((e, i) => `<a class="panel pad epcard" href="#/podcast/${e.id}"><span class="epn">${String(i + 1).padStart(2, "0")}</span><div><b>${esc(e.title)}</b><p>${esc(e.summary)}</p><span class="chip ${e.audio ? "hot" : ""}">${e.audio ? "▶ Listen" : e.transcript_html ? "Read aloud available" : "Coming soon"}</span> <span class="fine">${e.minutes} min</span></div></a>`).join("")}</div></section>`; }).join("")}
      <p class="fine sect">Want to record an episode? Each one lives in <code>content/podcast.json</code>; add an mp3 and the player switches to it.</p>`;
  };
  addEventListener("hashchange", stopVoice);

  /* ---------------- side drawer (one at a time: NIST panel or notes) ---------------- */
  const drawer = $("#drawer"), dbody = $("#dbody"), dtitle = $("#dtitle");
  let drawerKind = null;
  function openDrawer(kind, title, html) {
    drawerKind = kind; dtitle.textContent = title; dbody.innerHTML = html; drawer.hidden = false; document.body.classList.add("has-drawer");
    requestAnimationFrame(() => drawer.classList.add("on"));
  }
  function closeDrawer() { if (drawer.hidden) return; drawer.classList.remove("on"); document.body.classList.remove("has-drawer"); drawerKind = null; setTimeout(() => { if (!drawer.classList.contains("on")) drawer.hidden = true; }, 200); }
  $("#dclose").addEventListener("click", () => { if (drawerKind === "nist") { S.nistOpen = false; save(); syncNistBtn(); } closeDrawer(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !drawer.hidden && modal.hidden) $("#dclose").click(); });
  const syncNistBtn = () => { const b = $("#nistbtn"); if (b) b.setAttribute("aria-expanded", drawerKind === "nist"); };

  /* NIST panel: three plain steps, nothing else */
  const plainCodes = html => String(html).replace(/<code[^>]*>([^<]*)<\/code>/g, "$1");
  function nistDrawerHtml(m, li, L) {
    const refs = L.nist || []; const first = refs[0];
    const si = first ? DOCSECS.findIndex(s => s.k === secOfPage(first.page)) : -1;
    return `<ol class="np">
      <li><h4>Where this is in the document</h4>${first ? `<p>${esc(first.sec)}, on page ${first.page} of the official document.${si >= 0 ? ` That is part ${si + 1} of ${DOCSECS.length}.` : ""}</p>
        <a class="btn sm" href="#/csf/${secOfPage(first.page)}#p${first.page}">${ic("bookopen")} Open that page</a>` : `<p>This lesson is background knowledge. The CSF expects you to know it, so it is not in one place in the document.</p>`}</li>
      ${L.relate || L.why ? `<li><h4>Why it matters for the CSF</h4><p>${plainCodes(L.relate || L.why)}</p></li>` : ""}
      ${refs.length ? `<li><h4>NIST's exact words</h4>${refs.map(r => `<blockquote class="npq">${r.core ? `<b>${esc(r.core)}</b> ${esc(r.text.slice(r.core.length + 1))}` : hlText(r.text, r.hl).replace("<mark>", '<mark class="key">')}<cite>${esc(r.sec)} · page ${r.page} · <a href="#/csf/${secOfPage(r.page)}#p${r.page}">read around it</a></cite></blockquote>`).join("")}</li>` : ""}
    </ol>`;
  }
  function showNist(m, li, L) {
    openDrawer("nist", "In the NIST document", nistDrawerHtml(m, li, L)); markWords(dbody); syncNistBtn();
    $$("a", dbody).forEach(a => a.addEventListener("click", () => { if (innerWidth < 1300) closeDrawer(); }));
  }

  /* ---------------- notes: one button on every page, kept day by day ---------------- */
  const dayKey = t => ymd(new Date(t));
  function migrateNotes() {
    if (S.jnlMig) return; S.jnl = S.jnl || [];
    Object.entries(S.notes || {}).forEach(([k, n]) => { if (!n || !(n.text || "").trim()) return;
      const page = k === "scratch" ? "" : `#/m/${k.split(":")[0]}/${k.split(":")[1]}`;
      S.jnl.push({ id: "old-" + k, d: n.at ? dayKey(n.at) : "earlier", at: n.at || 0, page, title: n.title || (k === "scratch" ? "Scratchpad" : k), text: n.text }); });
    S.jnlMig = 1; save();
  }
  migrateNotes();
  const pageTitle = () => { const last = $$("#pagebar .crumbs > span:not(.sep):not(.pg), #pagebar .crumbs > a").pop(); const h = $("#app h2, #app .h1"); return ($(".lesson .lhead h2")?.textContent || last?.textContent || h?.textContent || "nistcsfhub").trim(); };
  const fmtDay = d => { if (d === "earlier") return "Earlier"; const t = today(); const y = new Date(); y.setDate(y.getDate() - 1);
    if (d === t) return "Today"; if (d === ymd(y)) return "Yesterday"; return new Date(d + "T12:00:00").toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  function showNotes() {
    S.jnl = S.jnl || []; const page = location.hash || "#/"; const d = today();
    let cur = S.jnl.find(n => n.d === d && n.page === page);
    const todays = S.jnl.filter(n => n.d === d && n !== cur && (n.text || "").trim());
    openDrawer("notes", "My notes", `<p class="fine" style="margin-top:0">${fmtDay(d)} · this page: <b>${esc(pageTitle())}</b></p>
      <textarea id="jtxt" placeholder="Write what you learned here, in your own words, and one question you still have.">${esc(cur?.text || "")}</textarea>
      <p class="fine" id="jsaved">${cur?.at ? "Saved " + new Date(cur.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Saved automatically, by day and page."}</p>
      ${todays.length ? `<h4 class="jh">Your other notes today</h4><ul class="jlist">${todays.map(n => `<li><a href="${esc(pageHref(n.page))}">${esc(n.title)}</a><p>${esc(n.text.slice(0, 140))}${n.text.length > 140 ? "…" : ""}</p></li>`).join("")}</ul>` : ""}
      <a class="btn sm" href="#/notes">${ic("pen")} All notes, day by day</a>`);
    const ta = $("#jtxt"); ta.focus();
    ta.addEventListener("input", () => {
      if (!cur) { cur = { id: "n" + Date.now(), d, at: Date.now(), page, title: pageTitle(), text: "" }; S.jnl.push(cur); }
      cur.text = ta.value; cur.at = Date.now(); if (!ta.value.trim()) { S.jnl = S.jnl.filter(n => n !== cur); cur = null; }
      touch(); save(); $("#jsaved").textContent = "Saved " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    });
    $$(".jlist a, #dbody > a.btn", dbody).forEach(a => a.addEventListener("click", closeDrawer));
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-notes]")) drawerKind === "notes" ? closeDrawer() : showNotes(); });

  /* ---------------- page header bar ---------------- */
  const pagebar = $("#pagebar");
  function renderPagebar(v, a, b) {
    if (!pagebar) return;
    const cur = $("nav.site a[aria-current]");
    let group = "", label = "";
    if (cur) { const dg = cur.closest("details.ng"); group = dg ? dg.querySelector("summary").textContent.trim() : ""; label = cur.textContent.trim(); }
    const crumbs = [`<a href="#/">Home</a>`];
    if (v === "m" || v === "map") { const m = mod(a); crumbs.push(`<a href="#/learn">Learning path</a>`); if (m) crumbs.push(`<span>Module ${m.id} · ${esc(m.title)}</span>`); }
    else if (v === "whoami") crumbs.push(`<span>About me</span>`);
    else if (v === "howto") crumbs.push(`<span>How to use this course</span>`);
    else if (v && label) { if (group) crumbs.push(`<span class="pg">${esc(group)}</span>`); crumbs.push(`<span>${esc(label)}</span>`); }
    else if (v) crumbs.push(`<span>${esc(v.charAt(0).toUpperCase() + v.slice(1))}</span>`);
    let right;
    if (v === "m" && mod(a)) { const p = modProgress(mod(a)); right = `<span class="pbstat"><span class="pbbar"><i style="width:${p.pct}%"></i></span>${p.d} of ${p.n} lessons in this module</span>`; }
    else { const pct = Math.round(doneLessons() / allLessons() * 100); const nx = nextLesson(); const wd = weekDone(), wg = weekGoal(); const nb = Object.keys(S.badges || {}).length;
      right = `<span class="pbstat"><span class="pbbar"><i style="width:${pct}%"></i></span>${pct}% of the course</span><a class="pbstat" href="#/progress" title="Your weekly goal">${ic("target")}${Math.min(wd, wg)}/${wg} this week</a><a class="pbstat" href="#/badges">${ic("award")}${nb} badge${nb === 1 ? "" : "s"}</a>${nx && v && !["learn", "progress"].includes(v) ? `<a class="btn sm pri" href="#/m/${nx[0].id}/${nx[1]}">Continue ${ic("chevr")}</a>` : ""}`; }
    pagebar.innerHTML = `<nav class="crumbs" aria-label="You are here">${crumbs.join(`<span class="sep" aria-hidden="true">/</span>`)}</nav><div class="pbright">${right}<button type="button" class="btn sm pbnotes" data-notes>${ic("pen")} Notes</button>${themeBtnHtml()}</div>`;
  }
  function route() {
    keyHandler = null; tip.style.display = "none";
    const h = location.hash.replace(/^#\/?/, ""); const [path, anchor] = h.split("#"); const parts = path.split("/").filter(Boolean);
    const [v, a, b] = parts;
    $$("nav.site a, a.who").forEach(x => x.toggleAttribute("aria-current", x.getAttribute("href") === "#/" + (v === "m" ? "learn" : v === "map" ? "maps" : v === "test" ? "test/" + (a || "1") : v === "badges" ? "progress" : (v || ""))));
    $$("nav.site details.ng").forEach(d => { if (d.querySelector("a[aria-current]")) d.open = true; });
    setSide(false); if (!modal.hidden) closeModal(); closeDrawer();
    app.classList.remove("view-in"); void app.offsetWidth; app.classList.add("view-in");
    if (!v) views.home();
    else if (v === "m") views.module(a, b);
    else if (v === "map") views.map(a);
    else if (v === "core") { views.core(a || anchor); if (anchor && !a) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }), 30); }
    else if (views[v]) views[v](a);
    else views.notfound();
    try { renderPagebar(v, a, b); } catch (e) {}
    if (v !== "m" && v !== "badges" && !(v === "core" && (a || anchor))) window.scrollTo(0, 0);
    try { const L = v === "m" && mod(a) ? mod(a).lessons[+b] : null; const t = !v ? "" : L ? `${L.title} · Module ${a}` : v === "m" && mod(a) ? `Module ${a} · ${mod(a).title}` : pageTitle();
      document.title = t && t !== "nistcsfhub" ? `${t} · nistcsfhub` : "nistcsfhub · learn NIST CSF 2.0 from zero"; } catch (e) { document.title = "nistcsfhub"; }
    try { logVisit(v, a, b); } catch (e) {}
    setTimeout(() => { try { checkBadges(); } catch (e) {} }, 400);
  }
  addEventListener("hashchange", route);
  const prevSeen = S.lastSeen;
  route();
  try { welcomeBack(prevSeen); } catch (e) {}
})();
