/* Squishy collection: cute food and space characters that students unlock with stars from solo games.
   Stars are saved in this browser on this device (localStorage "mi-stars" plus a backup copy: { gameId: { levelId: bestStars } }).
   Unlocking is fixed by total stars (no random draws). */
(function () {
  const EYE = "#2b2233";
  /* kawaii face centred at (x, y); s scales it */
  function face(x, y, s = 1, mood = "smile") {
    const ex = 13 * s, ey = 0, r = 4.6 * s;
    const eye = (cx) => `<ellipse cx="${cx}" cy="${y + ey}" rx="${r}" ry="${r * 1.15}" fill="${EYE}"/><circle cx="${cx + 1.6 * s}" cy="${y + ey - 1.8 * s}" r="${1.5 * s}" fill="#fff"/>`;
    const mouth = mood === "o"
      ? `<ellipse cx="${x}" cy="${y + 9 * s}" rx="${3 * s}" ry="${3.6 * s}" fill="${EYE}"/>`
      : `<path d="M${x - 5 * s} ${y + 7 * s} q${2.5 * s} ${4 * s} ${5 * s} 0 q${2.5 * s} ${4 * s} ${5 * s} 0" fill="none" stroke="${EYE}" stroke-width="${2 * s}" stroke-linecap="round"/>`;
    return eye(x - ex) + eye(x + ex) + mouth +
      `<ellipse cx="${x - 21 * s}" cy="${y + 8 * s}" rx="${5 * s}" ry="${3 * s}" fill="#ff8fa3" opacity=".55"/>` +
      `<ellipse cx="${x + 21 * s}" cy="${y + 8 * s}" rx="${5 * s}" ry="${3 * s}" fill="#ff8fa3" opacity=".55"/>`;
  }
  const shadow = `<ellipse cx="60" cy="108" rx="34" ry="6" fill="#000" opacity=".08"/>`;
  const ol = 'stroke="#00000022" stroke-width="2"';

  const LIST = [
    { id: "mochi", name: "Mochi", at: 1, svg: () => `<ellipse cx="60" cy="72" rx="42" ry="34" fill="#ffd9e2" ${ol}/><ellipse cx="46" cy="52" rx="12" ry="6" fill="#fff" opacity=".6"/>${face(60, 72)}` },
    { id: "ondeh", name: "Ondeh-Ondeh", at: 3, svg: () => `<circle cx="60" cy="68" r="38" fill="#5cb85c" ${ol}/>${[[40, 40], [58, 34], [76, 40], [86, 54], [34, 56]].map(([x, y]) => `<path d="M${x} ${y} l6 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join("")}${face(60, 72)}` },
    { id: "kaya", name: "Kaya Toast", at: 5, svg: () => `<path d="M24 50 q0-26 36-26 q36 0 36 26 v44 q0 8-8 8 h-56 q-8 0-8-8z" fill="#c98a4b" ${ol}/><path d="M32 54 q0-18 28-18 q28 0 28 18 v38 h-56z" fill="#f7deb0"/><rect x="32" y="60" width="56" height="7" fill="#8fbf5a" opacity=".8"/>${face(60, 80, .9)}` },
    { id: "bao", name: "Bao", at: 7, svg: () => `<path d="M18 92 q0-60 42-60 q42 0 42 60z" fill="#fffaf0" ${ol}/><path d="M60 32 l-8 12 M60 32 l0 13 M60 32 l8 12" stroke="#e5d5bb" stroke-width="3" stroke-linecap="round"/>${face(60, 72)}` },
    { id: "boba", name: "Boba Tea", at: 9, svg: () => `<rect x="70" y="10" width="7" height="34" rx="3" fill="#ff7aa2" transform="rotate(12 73 27)"/><path d="M30 36 h60 l-7 66 q-1 6-7 6 h-32 q-6 0-7-6z" fill="#e9c9a3" ${ol}/><rect x="28" y="32" width="64" height="8" rx="4" fill="#fff"/>${[[44, 94], [56, 97], [68, 94], [50, 86], [63, 87], [76, 89]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#3a2a2a"/>`).join("")}${face(60, 62, .85)}` },
    { id: "angkukueh", name: "Ang Ku Kueh", at: 12, svg: () => `<ellipse cx="60" cy="68" rx="44" ry="34" fill="#e8475f" ${ol}/><ellipse cx="60" cy="68" rx="32" ry="23" fill="none" stroke="#ff8a9b" stroke-width="3"/><path d="M60 46 v-6 M38 54 l-5-4 M82 54 l5-4" stroke="#ff8a9b" stroke-width="3" stroke-linecap="round"/>${face(60, 70)}` },
    { id: "currypuff", name: "Curry Puff", at: 15, svg: () => `<path d="M14 88 q46-86 92 0z" fill="#f2b84b" ${ol}/><path d="M14 88 q46-86 92 0" fill="none" stroke="#d48a1e" stroke-width="5" stroke-dasharray="4 6" stroke-linecap="round"/>${face(60, 72, .9)}` },
    { id: "eggtart", name: "Egg Tart", at: 18, svg: () => `<ellipse cx="60" cy="74" rx="46" ry="28" fill="#d9a05b" ${ol}/><ellipse cx="60" cy="70" rx="36" ry="20" fill="#ffd84d"/>${face(60, 70, .85)}` },
    { id: "dumpling", name: "Dumpling", at: 21, svg: () => `<path d="M14 84 q4-52 46-52 q42 0 46 52 q-46 14-92 0z" fill="#fbf6ea" ${ol}/><path d="M36 42 q4 8 0 14 M50 36 q4 8 0 14 M64 35 q4 8 0 14 M78 40 q4 8 0 14" fill="none" stroke="#e3d6bd" stroke-width="3"/>${face(60, 70)}` },
    { id: "watermelon", name: "Watermelon", at: 24, svg: () => `<path d="M14 46 a46 46 0 0 0 92 0z" fill="#3fa34d"/><path d="M20 46 a40 40 0 0 0 80 0z" fill="#ff5d6c"/>${[[38, 70], [82, 70], [60, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.5" ry="4" fill="#3a2a2a"/>`).join("")}${face(60, 56, .85)}` },
    { id: "cloud", name: "Cloud", at: 27, svg: () => `<path d="M30 92 a20 20 0 0 1 2-40 a26 26 0 0 1 50-6 a20 20 0 0 1 10 46z" fill="#dff1ff" ${ol}/>${face(60, 70)}` },
    { id: "star", name: "Star", at: 30, svg: () => `<path d="M60 12 l13 30 32 3-24 21 7 32-28-17-28 17 7-32-24-21 32-3z" fill="#ffd43b" stroke="#e7b400" stroke-width="3" stroke-linejoin="round"/>${face(60, 62, .8)}` },
    { id: "moon", name: "Moon", at: 34, svg: () => `<path d="M76 14 a46 46 0 1 0 22 80 a38 38 0 1 1-22-80z" fill="#ffe27a" ${ol}/>${face(50, 64, .75)}` },
    { id: "peach", name: "Peach", at: 38, svg: () => `<path d="M60 28 q-8-14 8-18 q4 10-8 18z" fill="#6cbf4b"/><path d="M60 30 q-48-6-42 40 q6 34 42 34 q36 0 42-34 q6-46-42-40z" fill="#ffb3a7" ${ol}/><path d="M60 32 q-8 30 0 70" fill="none" stroke="#f08f80" stroke-width="2"/>${face(60, 70)}` },
    { id: "mango", name: "Mango", at: 42, svg: () => `<path d="M64 22 q10-10 20-4 q-10 8-20 4z" fill="#58a83f"/><ellipse cx="60" cy="66" rx="40" ry="38" fill="#ffb12b" ${ol} transform="rotate(-18 60 66)"/>${face(58, 68)}` },
    { id: "cupcake", name: "Cupcake", at: 46, svg: () => `<path d="M28 64 h64 l-8 40 h-48z" fill="#7ec8e3" ${ol}/><path d="M24 66 q-6-26 20-28 q6-20 32-10 q22 0 20 20 q10 10-2 18z" fill="#ffd1e8" ${ol}/><circle cx="60" cy="22" r="6" fill="#ff4d6d"/>${face(60, 50, .8)}` },
    { id: "pineappletart", name: "Pineapple Tart", at: 50, svg: () => `<circle cx="60" cy="70" r="40" fill="#f0c37a" ${ol}/><circle cx="60" cy="68" r="24" fill="#f59f1a"/><path d="M48 58 l24 20 M72 58 l-24 20" stroke="#f0c37a" stroke-width="3"/>${face(60, 98, .55)}` },
    { id: "onigiri", name: "Onigiri", at: 55, svg: () => `<path d="M60 18 q8 0 14 10 l30 56 q6 16-12 18 h-64 q-18-2-12-18 l30-56 q6-10 14-10z" fill="#fff" ${ol}/><rect x="40" y="78" width="40" height="24" rx="4" fill="#2f4f3a"/>${face(60, 60, .85)}` },
    { id: "durian", name: "Durian", at: 60, svg: () => `<ellipse cx="60" cy="68" rx="42" ry="38" fill="#a7c957" ${ol}/>${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, x = 60 + 42 * Math.cos(a), y = 68 + 38 * Math.sin(a); return `<path d="M${x} ${y} l${7 * Math.cos(a)} ${7 * Math.sin(a)}" stroke="#6a994e" stroke-width="5" stroke-linecap="round"/>`; }).join("")}${face(60, 70)}` },
    { id: "icekachang", name: "Ice Kachang", at: 65, svg: () => `<path d="M22 66 q0-50 38-50 q38 0 38 50z" fill="#fff" ${ol}/><path d="M28 50 q14-30 32-32 v48 h-36z" fill="#ff6b9a" opacity=".85"/><path d="M60 18 q22 4 32 32 l4 16 h-36z" fill="#59c3ff" opacity=".85"/><path d="M20 66 h80 l-10 36 h-60z" fill="#b5838d" ${ol}/>${face(60, 46, .7)}` },
    { id: "kuehlapis", name: "Kueh Lapis", at: 70, svg: () => `<rect x="26" y="26" width="68" height="78" rx="10" fill="#ff6f91" ${ol}/>${[38, 54, 70, 86].map((y) => `<rect x="26" y="${y}" width="68" height="8" fill="#fff3c4"/>`).join("")}${face(60, 64, .8)}` },
    { id: "chendol", name: "Chendol", at: 75, svg: () => `<path d="M16 58 h88 q-4 46-44 46 q-40 0-44-46z" fill="#e9dcc9" ${ol}/><ellipse cx="60" cy="58" rx="44" ry="10" fill="#7a5230"/>${[36, 48, 60, 72, 84].map((x) => `<path d="M${x} 52 q4 4 8 0" stroke="#43aa5b" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}${face(60, 80, .8)}` },
    { id: "avocado", name: "Avocado", at: 80, svg: () => `<path d="M60 12 q30 0 38 52 q6 42-38 44 q-44-2-38-44 q8-52 38-52z" fill="#4f772d" ${ol}/><path d="M60 22 q22 0 28 44 q4 32-28 34 q-32-2-28-34 q6-44 28-44z" fill="#d9ed92"/><circle cx="60" cy="74" r="13" fill="#99582a"/>${face(60, 48, .65)}` },
    { id: "planet", name: "Little Planet", at: 90, svg: () => `<circle cx="60" cy="62" r="34" fill="#9d8df1" ${ol}/><ellipse cx="60" cy="66" rx="54" ry="12" fill="none" stroke="#ffd166" stroke-width="6" transform="rotate(-12 60 66)"/>${face(60, 60, .85)}` }
  ];

  /* ---------- saving ----------
     Progress lives in this browser's localStorage, so it survives closing the tab or the browser.
     To make it hard to lose:
     - every save writes two copies ("mi-stars" and "mi-stars-backup"); loading merges both;
     - merging keeps the best stars per level, so a save can never lower anything;
     - a broken or missing copy is ignored instead of wiping the other one;
     - a copy is kept in memory too, so the current visit still works if storage is blocked;
     - the browser is asked to keep the site's data permanently (where it supports that). */
  const KEY = "mi-stars", BACKUP = "mi-stars-backup";
  let mem = {};
  const read = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : null; } catch (e) { return null; } };
  function merge(...all) {
    const out = {};
    all.forEach((d) => d && Object.keys(d).forEach((g) => {
      if (!d[g] || typeof d[g] !== "object") return;
      Object.keys(d[g]).forEach((l) => {
        const v = Math.max(0, Math.min(3, Math.round(+d[g][l] || 0)));
        if (v > ((out[g] || {})[l] || 0)) (out[g] = out[g] || {})[l] = v;
      });
    }));
    return out;
  }
  const load = () => merge(read(KEY), read(BACKUP), mem);
  function save(data) {
    mem = merge(mem, data);
    const s = JSON.stringify(data);
    [KEY, BACKUP].forEach((k) => { try { localStorage.setItem(k, s); } catch (e) { /* full or blocked */ } });
    try { return localStorage.getItem(KEY) === s || localStorage.getItem(BACKUP) === s; } catch (e) { return false; }
  }
  function keep() {
    try { navigator.storage && navigator.storage.persist && navigator.storage.persisted().then((p) => p || navigator.storage.persist()).catch(() => {}); } catch (e) { /* not supported */ }
  }
  // repair: if only one copy survived, write it back to both
  (function () { const a = read(KEY), b = read(BACKUP); if ((a || b) && JSON.stringify(a) !== JSON.stringify(b)) save(load()); })();

  const total = (data = load()) => Object.values(data).reduce((s, g) => s + Object.values(g).reduce((a, b) => a + b, 0), 0);
  const unlocked = (t = total()) => LIST.filter((q) => t >= q.at);
  const next = (t = total()) => LIST.find((q) => t < q.at) || null;

  /* save a result; returns what changed so the end screen can celebrate */
  function award(game, level, stars) {
    const data = load(), before = total(data);
    data[game] = data[game] || {};
    const old = data[game][level] || 0;
    if (stars > old) data[game][level] = stars;
    const saved = save(data);
    if (total(data) > 0) keep();
    const after = total(data);
    return { old, stars, gained: after - before, total: after, saved, newOnes: LIST.filter((q) => before < q.at && after >= q.at), next: next(after) };
  }
  /* iPad / iPhone Safari (not opened from a home-screen icon): Safari may clear a site's saved data after 7 days away */
  const iosTip = () => navigator.standalone === false
    ? `<div class="ios-tip">📱 <b>On an iPad?</b> Safari can forget your stars if you don't open this site for a week. Tap <b>Share</b> then <b>Add to Home Screen</b>, and always play from that icon. Do it before you start collecting, because stars don't move across.</div>` : "";
  const best = (game, level) => (load()[game] || {})[level] || 0;
  const svg = (q, locked) => `<svg viewBox="0 0 120 120" class="squishy-svg${locked ? " locked" : ""}">${shadow}${q.svg()}</svg>`;

  window.SQUISH = { LIST, award, best, total, unlocked, next, svg, iosTip, _merge: merge };
})();
