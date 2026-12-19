/* Small line drawings for the home and listing pages.
   Every card gets the drawing for its chapter ("sec2-4" = Sec 2, chapter 4).
   A few activities have their own drawing (BY_ID). New chapters with no
   drawing yet fall back to a plain shape for their type (BY_TYPE).
   All drawings use a 320 × 128 box; keep the top-left corner clear for the
   section number. Colours come from CSS: .s = ink line, .s-k = card colour,
   .f-k = card colour fill, .tx = italic maths letter, .tn = upright maths, .tm = small mono text. */
(function () {
  const A = "var(--art-a)", B = "var(--art-b)", C = "var(--art-c)";

  const BY_CHAPTER = {
    /* ---------- Sec 2 ---------- */
    "sec2-1": `<path class="s" d="M80 106 L160 24 L240 106 Z"/>
      <path d="M80 106 L106 106 A26 26 0 0 0 98.2 87.4 Z" fill="${A}"/>
      <path d="M160 24 L141.8 42.6 A26 26 0 0 0 178.2 42.6 Z" fill="${B}"/>
      <path d="M240 106 L221.8 87.4 A26 26 0 0 0 214 106 Z" fill="${C}"/>`,
    "sec2-2": `<circle cx="112" cy="56" r="15" class="f-k"/><circle cx="150" cy="56" r="15" class="f-k"/>
      <circle cx="186" cy="56" r="9" class="s-k"/><circle cx="210" cy="56" r="9" class="s-k"/><circle cx="234" cy="56" r="9" class="s-k"/>
      <text class="tx" x="106" y="62" font-size="17" style="fill:var(--card)">x</text><text class="tx" x="144" y="62" font-size="17" style="fill:var(--card)">x</text>
      <text class="tn" x="170" y="104" font-size="19" text-anchor="middle"><tspan font-style="italic">2x</tspan> + 3</text>`,
    "sec2-3": `<path class="s" d="M100 108 L220 108 M160 108 L160 40 M96 40 L224 40"/>
      <path class="s-k" d="M96 40 L80 72 L112 72 Z M224 40 L208 72 L240 72 Z"/>
      <circle cx="160" cy="36" r="5" class="f-k"/>
      <circle cx="89" cy="64" r="6" class="f-k"/><circle cx="103" cy="64" r="6" class="f-k" opacity=".55"/>
      <circle cx="217" cy="64" r="6" class="f-k" opacity=".55"/><circle cx="231" cy="64" r="6" class="f-k" opacity=".55"/>`,
    "sec2-4": `<path class="s thin" d="M90 112 L90 20 M70 92 L250 92"/>
      <path class="s-k" d="M80 112 L240 28"/>
      <circle cx="137" cy="82" r="5" class="f-k"/><circle cx="194" cy="52" r="5" class="f-k"/>
      <text class="tx" x="248" y="40" font-size="17">y</text><text class="tx" x="252" y="108" font-size="17">x</text>`,
    "sec2-5": `<path class="s thin" d="M90 112 L90 20 M70 104 L250 104"/>
      <path class="s-k" d="M90 104 L240 30"/>
      <circle cx="140" cy="79" r="5" class="f-k"/><circle cx="190" cy="55" r="5" class="f-k"/>
      <path class="s thin dash" d="M140 79 V104 M190 55 V104"/>
      <text class="tn" x="236" y="64" font-size="17"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">kx</tspan></text>`,
    "sec2-6": `<path class="s" d="M100 98 A60 60 0 0 1 220 98"/>
      <path class="s thin" d="M110 98 L118 98 M160 38 L160 46 M202 98 L210 98 M118 56 L124 62 M202 56 L196 62"/>
      <path class="s-k" d="M160 98 L196 62" style="stroke-width:3.5"/><circle cx="160" cy="98" r="6" class="f-k"/>
      <text class="tm" x="160" y="122" font-size="13" text-anchor="middle">km/h</text>`,
    "sec2-7": `<path class="s" d="M120 20 H200 V108 L190 100 L180 108 L170 100 L160 108 L150 100 L140 108 L130 100 L120 108 Z"/>
      <path class="s thin" d="M132 40 H188 M132 56 H176 M132 72 H184"/>
      <path class="s-k" d="M132 88 H188"/>
      <text class="tm" x="214" y="52" font-size="15">S$</text><text class="tm" x="214" y="80" font-size="15">%</text>`,
    "sec2-8": `<path class="s" d="M70 104 L110 104 L84 72 Z"/>
      <path class="s-k" d="M150 108 L250 108 L185 28 Z"/>
      <path class="s thin dash" d="M84 72 L185 28 M70 104 L150 108"/>`,
    "sec2-9": `<path class="s" d="M110 76 L158 76 L110 40 Z"/>
      <rect x="110" y="76" width="48" height="48" class="f-k" opacity=".25"/><rect x="110" y="76" width="48" height="48" class="s-k"/>
      <rect x="74" y="40" width="36" height="36" class="f-k" opacity=".25"/><rect x="74" y="40" width="36" height="36" class="s-k"/>
      <path class="s thin" d="M110 68 H118 V76"/>
      <text class="tn" x="186" y="68" font-size="17"><tspan font-style="italic">a</tspan>² + <tspan font-style="italic">b</tspan>² = <tspan font-style="italic">c</tspan>²</text>`,
    "sec2-10": `<path class="s thin" d="M80 108 H250"/>
      <rect x="96" y="70" width="22" height="38" class="f-k" opacity=".55"/>
      <rect x="128" y="40" width="22" height="68" class="f-k"/>
      <rect x="160" y="56" width="22" height="52" class="f-k" opacity=".75"/>
      <rect x="192" y="84" width="22" height="24" class="f-k" opacity=".45"/>
      <path class="s thin dash" d="M88 60 H226"/><text class="tm" x="230" y="64" font-size="12">mean</text>`,
    "sec2-11": `<circle cx="128" cy="62" r="28" class="s"/><circle cx="128" cy="62" r="21" class="s thin"/>
      <circle cx="196" cy="62" r="28" class="s-k"/><circle cx="196" cy="62" r="21" class="s-k thin"/>
      <text class="tm" x="128" y="68" font-size="17" text-anchor="middle" style="fill:var(--ink)">H</text>
      <text class="tm" x="196" y="68" font-size="17" text-anchor="middle" style="fill:var(--ink)">T</text>
      <text class="tn" x="162" y="118" font-size="16" text-anchor="middle">P = ½</text>`,
    "sec2-12": `<ellipse cx="120" cy="34" rx="34" ry="11" class="s"/><path class="s" d="M86 34 V96 M154 34 V96"/>
      <path class="s" d="M86 96 A34 11 0 0 0 154 96"/><path class="s thin dash" d="M86 96 A34 11 0 0 1 154 96"/>
      <path class="s-k" d="M190 50 L220 30 L250 50 V100 L220 116 L190 100 Z M190 50 L220 66 L250 50 M220 66 V116"/>`,

    /* ---------- Sec 3 ---------- */
    "sec3-1": `<path class="s thin" d="M90 110 H130 V86 H170 V62 H210 V38 H250"/>
      <text class="tn" x="104" y="104" font-size="16">10</text><text class="tn" x="144" y="80" font-size="16">10²</text>
      <text class="tn" x="184" y="56" font-size="16">10³</text><text class="tn" x="224" y="32" font-size="16">10⁴</text>
      <circle cx="250" cy="38" r="5" class="f-k"/>`,
    "sec3-2": `<path class="s" d="M80 26 L130 16 L190 26 L240 16 V96 L190 106 L130 96 L80 106 Z"/>
      <path class="s thin" d="M130 16 V96 M190 26 V106"/>
      <path class="s-k" d="M112 70 C 140 40, 170 84, 206 52"/><circle cx="206" cy="52" r="5" class="f-k"/>
      <path class="s" d="M100 120 H180 M100 116 V124 M140 116 V124 M180 116 V124"/>
      <text class="tm" x="190" y="124" font-size="11">1 : 50 000</text>`,
    "sec3-3": `<rect x="110" y="22" width="120" height="86" class="s"/>
      <path class="s" d="M178 22 V108 M110 72 H230"/>
      <rect x="110" y="22" width="68" height="50" class="f-k" opacity=".22"/>
      <text class="tx" x="136" y="52" font-size="17">x²</text><text class="tn" x="196" y="52" font-size="16">3<tspan font-style="italic">x</tspan></text>
      <text class="tn" x="132" y="96" font-size="16">2<tspan font-style="italic">x</tspan></text><text class="tn" x="200" y="96" font-size="16">6</text>`,
    "sec3-4": `<rect x="70" y="26" width="90" height="70" class="s"/>
      <path class="s" d="M120 26 V96 M70 66 H160"/>
      <rect x="70" y="26" width="50" height="40" class="f-k" opacity=".22"/>
      <text class="tn" x="236" y="58" font-size="17" text-anchor="middle">(<tspan font-style="italic">x</tspan> + 2)(<tspan font-style="italic">x</tspan> + 3)</text>
      <path class="s-k" d="M180 72 H290"/>`,
    "sec3-5": `<circle cx="160" cy="66" r="46" class="s"/>
      <path d="M160 66 L206 66 A46 46 0 0 0 183 26.2 Z" class="f-k" opacity=".85"/>
      <path class="s-k" d="M206 66 A46 46 0 0 0 183 26.2" style="stroke-width:4"/>
      <text class="tx" x="178" y="58" font-size="15" style="fill:var(--card)">θ</text>`,
    "sec3-6": `<path class="s" d="M80 100 L116 22 L152 100"/><ellipse cx="116" cy="100" rx="36" ry="10" class="s"/>
      <circle cx="220" cy="66" r="40" class="s-k"/><ellipse cx="220" cy="66" rx="40" ry="12" class="s-k thin dash"/>`,
    "sec3-7": `<path class="s thin" d="M80 112 V20 M80 112 H260"/>
      <path class="s-k" d="M80 108 C 150 106, 160 30, 250 26"/>
      <path class="s thin dash" d="M80 66 H162 V112"/>
      <text class="tm" x="170" y="108" font-size="12">median</text>`,
    "sec3-8": `<path class="s thin" d="M90 112 V18 M70 96 H260"/>
      <path class="s-k" d="M80 116 L250 30"/>
      <path class="s thin dash" d="M150 81.6 H210 V51.4"/>
      <text class="tm" x="214" y="72" font-size="12">rise</text><text class="tm" x="164" y="98" font-size="12">run</text>`,
    "sec3-9": `<path class="s thin" d="M90 112 V18 M70 100 H260"/>
      <path class="s" d="M80 30 L250 104"/><path class="s-k" d="M80 112 L250 34"/>
      <circle cx="172" cy="70" r="6" fill="${A}"/>`,
  };

  const BY_ID = {
    "s2g1-triangle-explorer": `<path class="s" d="M60 106 L130 34 L200 106 Z"/>
      <path d="M60 106 L84 106 A24 24 0 0 0 76.7 88.8 Z" fill="${A}"/>
      <path d="M130 34 L113.3 51.2 A24 24 0 0 0 146.7 51.2 Z" fill="${B}"/>
      <path d="M200 106 L183.3 88.8 A24 24 0 0 0 176 106 Z" fill="${C}"/>
      <path class="s thin dash" d="M214 70 H290"/>
      <path d="M252 70 L228 70 A24 24 0 0 1 238 50.6 Z" fill="${A}"/>
      <path d="M252 70 L238 50.6 A24 24 0 0 1 266 50.6 Z" fill="${B}"/>
      <path d="M252 70 L266 50.6 A24 24 0 0 1 276 70 Z" fill="${C}"/>
      <text class="tm" x="252" y="90" font-size="12" text-anchor="middle">180°</text>`,
    "s2g1-quad-explorer": `<path class="s" d="M80 100 L116 30 L236 38 L258 104 Z"/><path class="s-k dash" d="M116 30 L258 104"/>`,
    "s2g1-angle-blitz": `<circle cx="160" cy="66" r="36" class="s"/><path class="s-k" d="M160 30 A36 36 0 0 1 194 78" style="stroke-width:6"/>
      <path class="s" d="M160 66 L160 46"/><text class="tx" x="214" y="44" font-size="22">x</text><text class="tm" x="210" y="64" font-size="13">= ?</text>`,
    "s2g1-shape-impostor": `<path class="s" d="M60 92 L90 42 L120 92 Z"/><rect x="140" y="46" width="44" height="44" class="s"/>
      <path class="s-k" d="M204 92 L218 46 L262 46 L248 92 Z"/><text class="tm" x="226" y="114" font-size="12">odd one?</text>`,
    "s2g1-term-trail": `<path class="s thin" d="M80 116 L140 20 M160 116 L160 20 M240 116 L180 20"/><circle cx="160" cy="84" r="9" class="f-k"/>
      <text class="tx" x="106" y="62" font-size="16">3x</text><text class="tx" x="198" y="62" font-size="16">x²</text>`,
    "s2g1-algebra-racers": `<path class="s thin dash" d="M40 92 C 110 92, 110 22, 180 22 S 270 60, 285 30"/>
      <path class="s-k" d="M40 104 C 110 104, 110 34, 180 34 S 270 72, 285 42"/><circle cx="180" cy="34" r="8" class="f-k"/>
      <text class="tm" x="236" y="112" font-size="13">lap 2/3</text>`,
    "s2g1-algebra-racers-eq": `<path class="s thin dash" d="M40 92 C 110 92, 110 22, 180 22 S 270 60, 285 30"/>
      <path class="s-k" d="M40 104 C 110 104, 110 34, 180 34 S 270 72, 285 42"/><circle cx="180" cy="34" r="8" class="f-k"/>
      <text class="tn" x="232" y="112" font-size="15"><tspan font-style="italic">x</tspan> = ?</text>`,
    "s2g1-similar-shape-hunt": `<path class="s" d="M70 104 L106 104 L70 76 Z"/><path class="s-k" d="M140 108 L212 108 L140 52 Z"/>
      <path class="s thin dash" d="M226 108 H290"/><text class="tm" x="238" y="96" font-size="13">× 2</text>
      <text class="tm" x="232" y="60" font-size="12">same shape?</text>`,
    "s2g1-chance-builder": `<circle cx="120" cy="60" r="40" class="s"/><path d="M120 60 L120 20 A40 40 0 0 1 160 60 Z" class="f-k" opacity=".85"/>
      <path class="s" d="M120 20 V100 M80 60 H160"/><path class="s" d="M120 60 L146 36" style="stroke-width:4"/>
      <path class="s thin" d="M190 100 H290 M190 94 V106 M240 94 V106 M290 94 V106"/><path d="M215 84 L221 94 L209 94 Z" class="f-k"/>
      <text class="tm" x="186" y="122" font-size="11">0</text><text class="tm" x="236" y="122" font-size="11">½</text><text class="tm" x="286" y="122" font-size="11">1</text>`,
    "s2g1-drone-drop": `<path class="s thin dash" d="M70 104 H230 V34"/><path class="s" d="M216 104 V90 H230"/>
      <path class="s-k" d="M70 104 L230 34"/><circle cx="70" cy="104" r="6" class="f-k"/>
      <path class="s" d="M218 26 H242 M214 20 H222 M238 20 H246"/><rect x="224" y="26" width="12" height="8" rx="2" class="f-k"/>
      <text class="tm" x="136" y="58" font-size="14">?</text>`,
    "s2g1-weather-watch": `<path class="s" d="M60 108 H196"/><rect x="68" y="72" width="30" height="36" class="s"/><rect x="98" y="46" width="30" height="62" class="s-k"/>
      <rect x="128" y="62" width="30" height="46" class="s"/><rect x="158" y="88" width="30" height="20" class="s"/>
      <circle cx="252" cy="38" r="22" class="s"/><path class="s thin" d="M252 60 V88"/><rect x="244" y="88" width="16" height="12" rx="2" class="f-k"/>`,
    "s2g1-colour-catcher": `<circle cx="126" cy="24" r="9" class="f-k"/><circle cx="176" cy="48" r="9" class="s"/><circle cx="214" cy="20" r="9" class="s"/><circle cx="150" cy="64" r="9" class="f-k"/>
      <path class="s" d="M112 86 L126 112 H194 L208 86 Z"/><path class="s-k" d="M112 86 H208"/>
      <text class="tm" x="226" y="106" font-size="12">P = ?</text>`,
    "s2g1-gift-wrap-factory": `<path class="s" d="M110 54 H190 V106 H110 Z M110 54 L134 34 H214 L190 54 M214 34 V86 L190 106"/>
      <path class="s-k" d="M150 54 V106 M150 54 L174 34"/><ellipse cx="166" cy="30" rx="11" ry="6" class="s-k"/><ellipse cx="186" cy="30" rx="11" ry="6" class="s-k"/>
      <text class="tm" x="128" y="122" font-size="12">8 cm</text><text class="tm" x="222" y="72" font-size="12">5 cm</text>`,
    "s2g1-escape-the-lab":`<rect x="110" y="20" width="100" height="88" rx="8" class="s"/><circle cx="160" cy="70" r="18" class="s-k"/>
      <path class="s-k" d="M160 70 L171 61"/><text class="tm" x="160" y="42" font-size="12" text-anchor="middle">4 · 1 · 7</text>`,
  };

  const BY_TYPE = {
    manipulative: `<path class="s" d="M110 104 L160 24 L210 104 Z"/><circle cx="160" cy="24" r="7" class="f-k"/>`,
    game: `<circle cx="160" cy="64" r="40" class="s"/><circle cx="160" cy="64" r="22" class="s-k"/><circle cx="160" cy="64" r="6" class="f-k"/>`,
    notes: `<rect x="124" y="16" width="72" height="96" rx="5" class="s"/><path class="s thin" d="M138 40 H182 M138 56 H182 M138 72 H168"/><path class="s-k" d="M138 92 H166"/>`
  };

  /* Big icons for the listing page heading */
  const ICON = {
    manipulative: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 32 L20 8 L34 32 Z"/><circle cx="20" cy="8" r="3" fill="currentColor"/></svg>`,
    game: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="7"/><circle cx="20" cy="20" r="2" fill="currentColor"/></svg>`,
    notes: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="5" width="24" height="30" rx="2"/><path d="M13 13h14M13 19h14M13 25h9"/></svg>`
  };

  /* Drawings for the three doors on the home page */
  const DOOR = {
    manipulative: BY_CHAPTER["sec2-3"],
    game: BY_ID["s2g1-algebra-racers"],
    notes: `<rect x="56" y="16" width="100" height="100" rx="6" class="s"/>
      <path class="s thin" d="M72 40 H140 M72 58 H140 M72 76 H122"/><path class="s-k" d="M72 98 H110"/>
      <text class="tn" x="176" y="56" font-size="20">2<tspan font-style="italic">x</tspan> + 3 = 11</text>
      <text class="tn" x="190" y="90" font-size="20"><tspan font-style="italic">x</tspan> = 4</text>
      <path class="s-k" d="M248 80 l6 6 l12 -14"/>`
  };

  /* Large drawing beside the home page heading */
  const HERO = `<svg viewBox="0 0 500 400" aria-hidden="true">
    <path class="s" d="M70 320 L250 80 L430 320 Z"/>
    <path d="M70 320 L112 320 A42 42 0 0 0 95.2 286.4 Z" fill="${A}" opacity=".9"/>
    <path d="M250 80 L224.8 113.6 A42 42 0 0 0 275.2 113.6 Z" fill="${B}" opacity=".9"/>
    <path d="M430 320 L404.8 286.4 A42 42 0 0 0 388 320 Z" fill="${C}" opacity=".9"/>
    <g transform="translate(330 70)">
      <path class="s thin dash" d="M0 40 L120 40"/>
      <path d="M60 40 L20 40 A40 40 0 0 1 36 8 Z" fill="${A}" opacity=".9"/>
      <path d="M60 40 L36 8 A40 40 0 0 1 84 8 Z" fill="${B}" opacity=".9"/>
      <path d="M60 40 L84 8 A40 40 0 0 1 100 40 Z" fill="${C}" opacity=".9"/>
      <text class="tm" x="60" y="62" font-size="14" text-anchor="middle">= 180°</text>
    </g>
    <text class="tx" x="46" y="346" font-size="24">A</text>
    <text class="tx" x="242" y="66" font-size="24">B</text>
    <text class="tx" x="438" y="346" font-size="24">C</text>
    <text class="tn" x="250" y="378" font-size="22" text-anchor="middle">∠<tspan font-style="italic">A</tspan> + ∠<tspan font-style="italic">B</tspan> + ∠<tspan font-style="italic">C</tspan> = 180°</text>
  </svg>`;

  const wrap = (inner) => `<svg viewBox="0 0 320 128" aria-hidden="true">${inner}</svg>`;

  /* Notes: a page showing the section number, with the chapter drawing beside it,
     so notes in the same chapter don't all look identical. */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const notePage = (i) => {
    const motif = BY_CHAPTER[`${i.level}-${i.chapter}`];
    return `<rect x="72" y="14" width="76" height="100" rx="5" class="s" style="fill:var(--card)"/>
      <path class="s thin" d="M84 32 H136"/><path class="s-k" d="M84 96 H120"/>
      <text x="110" y="76" font-size="30" text-anchor="middle" style="font-family:var(--serif);fill:var(--ink)">${esc(i.section)}</text>
      ${motif ? `<g class="art-mini" transform="translate(146 22) scale(.55)">${motif}</g>` : ""}`;
  };

  window.ART = {
    forItem: (i) => wrap(BY_ID[i.id] || (i.type === "notes" ? notePage(i) : BY_CHAPTER[`${i.level}-${i.chapter}`]) || BY_TYPE[i.type] || ""),
    door: (type) => wrap(DOOR[type] || BY_TYPE[type]),
    icon: (type) => ICON[type] || "",
    hero: HERO
  };
})();
