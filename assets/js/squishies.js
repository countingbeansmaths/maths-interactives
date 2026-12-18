/* Squishy collections that students unlock with stars from solo games.
   Each level has its own collection and its own stars: Sec 2 = food and space (localStorage "mi-stars"),
   Sec 3 = critters ("mi-stars-s3"). Each store keeps a backup copy: { gameId: { levelId: bestStars } }.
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

  const FOOD = [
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

  /* Sec 3 collection: cute critters (separate stars, separate unlocks) */
  const hedgeSpikes = () => { let d = ""; for (let i = 0; i <= 16; i++) { const a = (165 + i * 13.125) * Math.PI / 180, r = i % 2 ? 36 : 50; d += (i ? "L" : "M") + (60 + Math.cos(a) * r * 1.15).toFixed(1) + " " + (76 + Math.sin(a) * r).toFixed(1); } return d + "z"; };
  const CRITTERS = [
    { id: "capybara", name: "Capybara", at: 1, svg: () => `<rect x="18" y="40" width="84" height="64" rx="30" fill="#b07a4f" ${ol}/><circle cx="32" cy="44" r="7" fill="#8f5f3c"/><circle cx="88" cy="44" r="7" fill="#8f5f3c"/><ellipse cx="60" cy="86" rx="24" ry="14" fill="#c99569"/><circle cx="60" cy="30" r="11" fill="#ffa53b" ${ol}/><path d="M60 19 q6-6 10-2 q-5 4-10 2z" fill="#6cc04a"/>${face(60, 66, .85)}` },
    { id: "axolotl", name: "Axolotl", at: 3, svg: () => `${[[22, 50, -35], [16, 66, 0], [22, 82, 35]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="5.5" fill="#ff7fa8" transform="rotate(${r} ${x} ${y})"/><ellipse cx="${120 - x}" cy="${y}" rx="13" ry="5.5" fill="#ff7fa8" transform="rotate(${-r} ${120 - x} ${y})"/>`).join("")}<ellipse cx="60" cy="68" rx="40" ry="32" fill="#ffc4d6" ${ol}/>${face(60, 70)}` },
    { id: "redpanda", name: "Red Panda", at: 5, svg: () => `<path d="M24 50 L28 22 L48 38z M96 50 L92 22 L72 38z" fill="#b84a1c"/><path d="M29 44 L31 29 L42 38z M91 44 L89 29 L78 38z" fill="#fff4ea"/><ellipse cx="60" cy="68" rx="42" ry="34" fill="#d9622b" ${ol}/><ellipse cx="44" cy="64" rx="11" ry="9" fill="#fff4ea"/><ellipse cx="76" cy="64" rx="11" ry="9" fill="#fff4ea"/><ellipse cx="60" cy="82" rx="15" ry="11" fill="#fff4ea"/>${face(60, 66, .9)}` },
    { id: "penguin", name: "Penguin", at: 7, svg: () => `<ellipse cx="46" cy="104" rx="9" ry="4" fill="#ffb347"/><ellipse cx="74" cy="104" rx="9" ry="4" fill="#ffb347"/><ellipse cx="60" cy="64" rx="36" ry="40" fill="#2f3a4d" ${ol}/><ellipse cx="60" cy="72" rx="27" ry="31" fill="#fff"/>${face(60, 62, .9)}<path d="M54 68 L66 68 L60 76z" fill="#ffb347"/>` },
    { id: "otter", name: "Otter", at: 9, svg: () => `<circle cx="28" cy="40" r="8" fill="#7d5233"/><circle cx="92" cy="40" r="8" fill="#7d5233"/><ellipse cx="60" cy="64" rx="38" ry="34" fill="#9b6b43" ${ol}/><ellipse cx="60" cy="78" rx="19" ry="12" fill="#e8cfae"/>${face(60, 62, .85)}<path d="M48 100 q12-22 24 0z" fill="#ffd6e0" ${ol}/><path d="M60 86 v13 M54 89 l3 10 M66 89 l-3 10" stroke="#f3a9bd" stroke-width="1.5"/><circle cx="46" cy="96" r="7" fill="#8a5c38"/><circle cx="74" cy="96" r="7" fill="#8a5c38"/>` },
    { id: "corgi", name: "Corgi", at: 12, svg: () => `<path d="M26 54 L20 16 L50 40z M94 54 L100 16 L70 40z" fill="#e8913f"/><path d="M29 46 L26 26 L43 40z M91 46 L94 26 L77 40z" fill="#ffd3a8"/><ellipse cx="60" cy="70" rx="40" ry="32" fill="#f2a65a" ${ol}/><rect x="56" y="40" width="8" height="34" rx="4" fill="#fff"/><ellipse cx="60" cy="84" rx="21" ry="15" fill="#fff"/>${face(60, 68, .9)}<ellipse cx="60" cy="80" rx="4" ry="3" fill="#2b2233"/>` },
    { id: "froggy", name: "Froggy", at: 15, svg: () => `<circle cx="41" cy="46" r="15" fill="#7bc96f" ${ol}/><circle cx="79" cy="46" r="15" fill="#7bc96f" ${ol}/><ellipse cx="60" cy="76" rx="46" ry="30" fill="#7bc96f" ${ol}/><circle cx="41" cy="46" r="10" fill="#fff"/><circle cx="79" cy="46" r="10" fill="#fff"/><ellipse cx="60" cy="88" rx="26" ry="14" fill="#b5e6a5"/>${face(60, 46, 1.45)}` },
    { id: "hamster", name: "Hamster", at: 18, svg: () => `<circle cx="32" cy="40" r="10" fill="#f6c48f"/><circle cx="88" cy="40" r="10" fill="#f6c48f"/><circle cx="32" cy="40" r="5" fill="#ffb3c1"/><circle cx="88" cy="40" r="5" fill="#ffb3c1"/><ellipse cx="60" cy="70" rx="44" ry="36" fill="#f6c48f" ${ol}/><ellipse cx="60" cy="84" rx="32" ry="22" fill="#fff3e3"/>${face(60, 68, .9)}<circle cx="60" cy="74" r="2.5" fill="#ff8fa3"/>` },
    { id: "bunny", name: "Bunny", at: 21, svg: () => `<ellipse cx="44" cy="32" rx="10" ry="27" fill="#fff" ${ol} transform="rotate(-10 44 32)"/><ellipse cx="76" cy="32" rx="10" ry="27" fill="#fff" ${ol} transform="rotate(10 76 32)"/><ellipse cx="44" cy="34" rx="4.5" ry="18" fill="#ffc2d1" transform="rotate(-10 44 34)"/><ellipse cx="76" cy="34" rx="4.5" ry="18" fill="#ffc2d1" transform="rotate(10 76 34)"/><ellipse cx="60" cy="76" rx="38" ry="30" fill="#fff" ${ol}/>${face(60, 76, .9)}` },
    { id: "duckling", name: "Duckling", at: 24, svg: () => `<path d="M56 36 q0-12 8-10 q-3 4-2 10z" fill="#ffd43b"/><circle cx="60" cy="70" r="36" fill="#ffe066" ${ol}/><ellipse cx="92" cy="78" rx="8" ry="13" fill="#ffd43b" transform="rotate(-20 92 78)"/><ellipse cx="28" cy="78" rx="8" ry="13" fill="#ffd43b" transform="rotate(20 28 78)"/>${face(60, 64, .9)}<ellipse cx="60" cy="78" rx="11" ry="5.5" fill="#ff9f43"/>` },
    { id: "seal", name: "Seal Pup", at: 27, svg: () => `<ellipse cx="20" cy="92" rx="12" ry="6" fill="#b8c4d2" transform="rotate(-30 20 92)"/><ellipse cx="100" cy="92" rx="12" ry="6" fill="#b8c4d2" transform="rotate(30 100 92)"/><ellipse cx="60" cy="72" rx="44" ry="32" fill="#dfe6ee" ${ol}/>${face(60, 64, .9)}<ellipse cx="53" cy="80" rx="8" ry="6" fill="#f6f8fb"/><ellipse cx="67" cy="80" rx="8" ry="6" fill="#f6f8fb"/><ellipse cx="60" cy="76" rx="4" ry="3" fill="#2b2233"/>` },
    { id: "hedgehog", name: "Hedgehog", at: 30, svg: () => `<path d="${hedgeSpikes()}" fill="#6e5039"/><ellipse cx="60" cy="76" rx="42" ry="30" fill="#8b6b4f" ${ol}/><ellipse cx="60" cy="82" rx="30" ry="21" fill="#f1d7b8"/>${face(60, 78, .85)}<circle cx="60" cy="85" r="2.5" fill="#2b2233"/>` },
    { id: "koala", name: "Koala", at: 34, svg: () => `<circle cx="24" cy="48" r="18" fill="#a7b0ba" ${ol}/><circle cx="96" cy="48" r="18" fill="#a7b0ba" ${ol}/><circle cx="24" cy="48" r="10" fill="#f3d6de"/><circle cx="96" cy="48" r="10" fill="#f3d6de"/><ellipse cx="60" cy="68" rx="40" ry="34" fill="#b8c1cb" ${ol}/>${face(60, 64, .85)}<ellipse cx="60" cy="78" rx="8" ry="11" fill="#4a4552"/>` },
    { id: "panda", name: "Panda", at: 38, svg: () => `<circle cx="30" cy="40" r="12" fill="#2b2233"/><circle cx="90" cy="40" r="12" fill="#2b2233"/><ellipse cx="60" cy="68" rx="42" ry="34" fill="#fff" ${ol}/><ellipse cx="47" cy="66" rx="10" ry="12" fill="#2b2233" transform="rotate(25 47 66)"/><ellipse cx="73" cy="66" rx="10" ry="12" fill="#2b2233" transform="rotate(-25 73 66)"/>${face(60, 66, .9)}<ellipse cx="60" cy="78" rx="4" ry="3" fill="#2b2233"/>` },
    { id: "sloth", name: "Sloth", at: 42, svg: () => `<path d="M44 38 q6-12 10-2 q4-10 8 0 q6-10 10 2z" fill="#9c846b"/><ellipse cx="60" cy="68" rx="40" ry="34" fill="#b39b82" ${ol}/><ellipse cx="60" cy="72" rx="31" ry="25" fill="#ecdcc6"/><ellipse cx="47" cy="66" rx="12" ry="6.5" fill="#6b5544" transform="rotate(18 47 66)"/><ellipse cx="73" cy="66" rx="12" ry="6.5" fill="#6b5544" transform="rotate(-18 73 66)"/>${face(60, 66, .85)}<ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#4a3a30"/>` },
    { id: "jellyfish", name: "Jellyfish", at: 46, svg: () => `${[36, 48, 60, 72, 84].map((x, i) => `<path d="M${x} 66 q${i % 2 ? 6 : -6} 10 0 20 q${i % 2 ? -6 : 6} 10 0 18" fill="none" stroke="#b39dff" stroke-width="4" stroke-linecap="round"/>`).join("")}<path d="M20 68 q0-46 40-46 q40 0 40 46 q-10 6-20 0 q-10 6-20 0 q-10 6-20 0 q-10 6-20 0z" fill="#d4c4ff" ${ol}/><ellipse cx="44" cy="38" rx="10" ry="5" fill="#fff" opacity=".6"/>${face(60, 52, .85)}` },
    { id: "octopus", name: "Octopus", at: 50, svg: () => `${[[28, -25], [42, -10], [60, 0], [78, 10], [92, 25]].map(([x, r]) => `<ellipse cx="${x}" cy="86" rx="8" ry="20" fill="#ff8fbd" transform="rotate(${r} ${x} 70)"/>`).join("")}<ellipse cx="60" cy="56" rx="36" ry="32" fill="#ffa6cc" ${ol}/><ellipse cx="46" cy="38" rx="9" ry="5" fill="#fff" opacity=".55"/>${face(60, 60, .85)}` },
    { id: "whale", name: "Whale", at: 55, svg: () => `<path d="M92 68 q12-22 22-12 q-8 6-10 14 q12 2 8 12 q-10-2-18-8z" fill="#5fa8e8"/><ellipse cx="54" cy="72" rx="44" ry="31" fill="#6fb6f0" ${ol}/><ellipse cx="50" cy="88" rx="30" ry="12" fill="#d6ecff"/>${face(46, 68, .85)}` },
    { id: "turtle", name: "Turtle", at: 60, svg: () => `<ellipse cx="34" cy="98" rx="9" ry="6" fill="#a6d98a"/><ellipse cx="74" cy="98" rx="9" ry="6" fill="#a6d98a"/><path d="M14 84 q0-48 42-48 q42 0 42 48z" fill="#6fbf73" ${ol}/>${[[40, 62], [58, 52], [76, 62], [56, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#57a35c"/>`).join("")}<rect x="12" y="80" width="88" height="10" rx="5" fill="#4f9653"/><circle cx="100" cy="74" r="18" fill="#a6d98a" ${ol}/>${face(100, 72, .55)}` },
    { id: "owl", name: "Owl", at: 65, svg: () => `<path d="M28 42 L28 14 L46 32z M92 42 L92 14 L74 32z" fill="#8a6447"/><ellipse cx="60" cy="68" rx="38" ry="40" fill="#a0785a" ${ol}/><circle cx="46" cy="58" r="15" fill="#f5e6d0"/><circle cx="74" cy="58" r="15" fill="#f5e6d0"/><ellipse cx="60" cy="90" rx="22" ry="15" fill="#c9a27e"/><path d="M52 86 l3 3 l3-3 M62 86 l3 3 l3-3 M57 94 l3 3 l3-3" fill="none" stroke="#a0785a" stroke-width="2"/>${face(60, 58, 1.08)}<path d="M55 64 L65 64 L60 71z" fill="#ffb347"/>` },
    { id: "fox", name: "Fox", at: 70, svg: () => `<path d="M18 54 L28 18 L50 42 Q60 38 70 42 L92 18 L102 54 Q104 94 60 100 Q16 94 18 54z" fill="#f08a3c" ${ol}/><path d="M30 42 L32 28 L42 38z M90 42 L88 28 L78 38z" fill="#7a3d18"/><path d="M20 64 Q42 70 60 98 Q22 94 20 64z M100 64 Q78 70 60 98 Q98 94 100 64z" fill="#fff"/>${face(60, 62, .9)}<ellipse cx="60" cy="88" rx="4.5" ry="3.5" fill="#2b2233"/>` },
    { id: "bee", name: "Bumblebee", at: 75, svg: () => `<path d="M50 40 q-6-14-14-16 M70 40 q6-14 14-16" fill="none" stroke="#2b2233" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="24" r="4" fill="#2b2233"/><circle cx="84" cy="24" r="4" fill="#2b2233"/><ellipse cx="34" cy="44" rx="16" ry="11" fill="#e8f6ff" opacity=".9" transform="rotate(-30 34 44)" ${ol}/><ellipse cx="86" cy="44" rx="16" ry="11" fill="#e8f6ff" opacity=".9" transform="rotate(30 86 44)" ${ol}/><ellipse cx="60" cy="72" rx="40" ry="32" fill="#ffd43b" ${ol}/><path d="M26 56 q-6 16 0 32 l10 4 q-6-20 0-40z M94 56 q6 16 0 32 l-10 4 q6-20 0-40z" fill="#2b2233"/>${face(60, 72, .9)}` },
    { id: "kitty", name: "Kitty", at: 80, svg: () => `<path d="M24 56 L26 20 L52 42z M96 56 L94 20 L68 42z" fill="#c9c3d6"/><path d="M29 48 L30 30 L44 42z M91 48 L90 30 L76 42z" fill="#ffc2d1"/><ellipse cx="60" cy="72" rx="42" ry="32" fill="#d6d0e2" ${ol}/><path d="M52 44 v8 M60 42 v9 M68 44 v8" stroke="#a79fb8" stroke-width="3" stroke-linecap="round"/><path d="M14 76 l18 2 M14 86 l18-2 M106 76 l-18 2 M106 86 l-18-2" stroke="#a79fb8" stroke-width="2" stroke-linecap="round"/>${face(60, 72, .9)}` },
    { id: "dragon", name: "Baby Dragon", at: 90, svg: () => `<path d="M24 60 q-20-16-14-34 q10 10 22 10z M96 60 q20-16 14-34 q-10 10-22 10z" fill="#6cc49a"/><path d="M42 40 l-4-14 l12 8z M78 40 l4-14 l-12 8z" fill="#ffe28a"/><path d="M52 36 l4-8 l4 8 l4-8 l4 8z" fill="#6cc49a"/><ellipse cx="60" cy="70" rx="38" ry="34" fill="#8fd6b0" ${ol}/><ellipse cx="60" cy="90" rx="21" ry="12" fill="#d8f5e4"/>${face(60, 66, .9)}` }
  ];

  /* ---------- saving ----------
     Progress lives in this browser's localStorage, so it survives closing the tab or the browser.
     To make it hard to lose:
     - every save writes two copies ("mi-stars" and "mi-stars-backup"); loading merges both;
     - merging keeps the best stars per level, so a save can never lower anything;
     - a broken or missing copy is ignored instead of wiping the other one;
     - a copy is kept in memory too, so the current visit still works if storage is blocked;
     - the browser is asked to keep the site's data permanently (where it supports that). */
  /* ---------- which collection ----------
     A game belongs to the collection of its level (from the catalogue, or the list below).
     A page uses ?set=s2|s3, else the level in its address (/sec3/...), else the class chosen on the home page. */
  const SETS = {
    s2: { id: "s2", label: "Sec 2", list: FOOD, key: "mi-stars", backup: "mi-stars-backup" },
    s3: { id: "s3", label: "Sec 3", list: CRITTERS, key: "mi-stars-s3", backup: "mi-stars-s3-backup" }
  };
  const SEC3_GAMES = ["tiny-to-titanic", "map-quest", "pattern-garden", "factor-cafe", "slice-right", "scoop-showdown", "curve-detective", "firefly-lines", "hawker-hunt"];
  function setOf(game) {
    if (SEC3_GAMES.includes(game)) return "s3";
    const it = window.SITE && SITE.items && SITE.items.find((i) => i.type === "game" && i.id.replace(/^s\dg\d-/, "") === game);
    return it && it.level === "sec3" ? "s3" : "s2";
  }
  function pageSet() {
    const q = new URLSearchParams(location.search).get("set");
    if (SETS[q]) return q;
    const m = location.pathname.match(/\/sec(\d)\//);
    if (m) return SETS["s" + m[1]] ? "s" + m[1] : "s2";
    try { const c = JSON.parse(localStorage.getItem("mi-class") || "null"); if (c && SETS["s" + String(c.level).replace("sec", "")]) return "s" + String(c.level).replace("sec", ""); } catch (e) { /* ignore */ }
    return "s2";
  }
  const SET = pageSet(), LIST = SETS[SET].list;

  const mem = { s2: {}, s3: {} };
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
  const load = (set = SET) => merge(read(SETS[set].key), read(SETS[set].backup), mem[set]);
  function write(set, data) {
    const s = JSON.stringify(data);
    [SETS[set].key, SETS[set].backup].forEach((k) => { try { localStorage.setItem(k, s); } catch (e) { /* full or blocked */ } });
    try { return localStorage.getItem(SETS[set].key) === s || localStorage.getItem(SETS[set].backup) === s; } catch (e) { return false; }
  }
  function save(set, data) { mem[set] = merge(mem[set], data); return write(set, data); }
  function keep() {
    try { navigator.storage && navigator.storage.persist && navigator.storage.persisted().then((p) => p || navigator.storage.persist()).catch(() => {}); } catch (e) { /* not supported */ }
  }
  // move stars that Sec 3 games saved into the shared store (before the split) over to the Sec 3 store
  (function () {
    const old = load("s2"), moved = {};
    Object.keys(old).forEach((g) => { if (setOf(g) === "s3") { moved[g] = old[g]; delete old[g]; } });
    if (!Object.keys(moved).length) return;
    if (write("s3", merge(load("s3"), moved))) write("s2", old);
  })();
  // repair: if only one copy survived, write it back to both
  Object.keys(SETS).forEach((set) => { const a = read(SETS[set].key), b = read(SETS[set].backup); if ((a || b) && JSON.stringify(a) !== JSON.stringify(b)) save(set, load(set)); });

  const total = (data = load()) => Object.values(data).reduce((s, g) => s + Object.values(g).reduce((a, b) => a + b, 0), 0);
  const unlocked = (t = total(), list = LIST) => list.filter((q) => t >= q.at);
  const next = (t = total(), list = LIST) => list.find((q) => t < q.at) || null;

  /* save a result in the game's own collection; returns what changed so the end screen can celebrate */
  function award(game, level, stars) {
    const set = setOf(game), list = SETS[set].list, data = load(set), before = total(data);
    data[game] = data[game] || {};
    const old = data[game][level] || 0;
    if (stars > old) data[game][level] = stars;
    const saved = save(set, data);
    if (total(data) > 0) keep();
    const after = total(data);
    return { old, stars, gained: after - before, total: after, saved, newOnes: list.filter((q) => before < q.at && after >= q.at), next: next(after, list) };
  }
  /* iPad / iPhone Safari (not opened from a home-screen icon): Safari may clear a site's saved data after 7 days away */
  const iosTip = () => navigator.standalone === false
    ? `<div class="ios-tip"><svg class='ic' aria-hidden='true'><use href='#ic-warn'/></svg> <b>On an iPad?</b> Safari can forget your stars if you don't open this site for a week. Tap <b>Share</b> then <b>Add to Home Screen</b>, and always play from that icon. Do it before you start collecting, because stars don't move across.</div>` : "";
  const best = (game, level) => (load(setOf(game))[game] || {})[level] || 0;
  const svg = (q, locked) => `<svg viewBox="0 0 120 120" class="squishy-svg${locked ? " locked" : ""}">${shadow}${q.svg()}</svg>`;

  window.SQUISH = { LIST, SET, SETS, setOf, award, best, total, unlocked, next, svg, iosTip, _merge: merge };
})();
