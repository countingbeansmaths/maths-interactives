/* Game-piece drawings (food, animals, places, scene props, squishy effects).
   Flat warm colours with a soft dark outline, drawn on a 48 × 48 grid.
     PIECE.svg("kopi")            → inline <svg> sized 1.25em (follows font-size)
     PIECE.inner("sun", x, y, 40) → shapes to place inside an existing <svg> scene, centred on x, y
     PIECE.img("magnet")          → an Image for drawing on a <canvas>
     PIECE.has("kopi")            → true if the drawing exists                            */
(function () {
  const INK = "#3b2f25";
  const C = {
    terra: "#d9734a", ochre: "#e8b04a", sage: "#7fb08f", cream: "#f6ead3", paper: "#fffaf0",
    brown: "#8a5a3b", dark: "#5a3a26", red: "#d9534a", pink: "#e89aa8", blue: "#5d8fb8",
    sky: "#a9cde3", green: "#6fa35d", yellow: "#f2cf5b", grey: "#9a8f85", orange: "#ec9a3c",
    purple: "#9a7cc0", sand: "#f2d9a4", tan: "#c98b4f", leaf: "#8fbf6a"
  };
  const dots = (pts, r = 2, fill = INK) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`).join("");
  const eyes = (y = 25, dx = 5.5, r = 2) => dots([[24 - dx, y], [24 + dx, y]], r);
  const heart = (fill) => `<path d="M24 41C10 31 5 24 5 17.5A8.5 8.5 0 0 1 24 13a8.5 8.5 0 0 1 19 4.5C43 24 38 31 24 41z" fill="${fill}"/>`;

  const D = {
    /* ---------- hawker food ---------- */
    bubbletea: `<path d="M26 14 30.5 3" stroke="${C.terra}" stroke-width="4"/><path d="M12 13h24l-1.4 5H13.4z" fill="${C.paper}"/>
      <path d="M13.4 18h21.2l-3 24H16.4z" fill="#e2b98a"/>${dots([[20, 37], [25, 38.5], [29.5, 35.5], [22, 32.5], [27, 31]], 2.1)}`,
    kopi: `<path d="M19 13c-2-2 2-4 0-7M26 13c-2-2 2-4 0-7" stroke="${C.grey}"/><ellipse cx="24" cy="40" rx="16" ry="3.6" fill="${C.cream}"/>
      <path d="M33 22h2.5a4 4 0 0 1 0 8H33" /><path d="M12 18h22v11a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" fill="${C.paper}"/>
      <ellipse cx="23" cy="18" rx="11" ry="2.6" fill="${C.brown}"/>`,
    kayatoast: `<path d="M8 22a7 7 0 0 1 7-9h18a7 7 0 0 1 7 9v18H8z" fill="${C.ochre}"/><path d="M11.5 24h25v13h-25z" fill="${C.sand}" stroke="none"/>
      <path d="M11 30.5h26" stroke="${C.green}" stroke-width="3.5"/>`,
    curryPuff: `<path d="M5 34a19 18 0 0 1 38 0z" fill="${C.ochre}"/><path d="M8.5 32a15.5 14 0 0 1 31 0" stroke="#b07a2a" stroke-dasharray="2.5 3"/>`,
    kueh: `<rect x="9" y="13" width="30" height="24" rx="4" fill="${C.pink}"/><path d="M9.5 21h29M9.5 29h29" stroke="${C.paper}" stroke-width="3.5"/>
      <rect x="9" y="13" width="30" height="24" rx="4"/>`,
    iceKachang: `<path d="M10 28c0-11 6-18 14-18s14 7 14 18z" fill="${C.paper}"/><path d="M14 20c3 2 6-1 9 1s6-1 10 1" stroke="${C.red}" stroke-width="3"/>
      <path d="M12 25c4 1 7-2 11 0s8-1 13 0" stroke="${C.green}" stroke-width="3"/><path d="M7 28h34l-4 10H11z" fill="${C.blue}"/><path d="M18 38v3h12v-3"/>`,
    egg: `<ellipse cx="24" cy="21" rx="10.5" ry="13" fill="${C.paper}"/><path d="M15 15.5l3-2 3 2 3-2 3 2 3-2 3 2" />
      <path d="M13 27h22l-3.5 9h-15z" fill="${C.terra}"/><path d="M19 36v5h10v-5"/>`,
    satay: `<path d="M7 43 41 7" stroke="#b07a2a" stroke-width="3"/>
      ${[[17, 33], [24, 26], [31, 19]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 4.5}" width="10" height="9" rx="3" transform="rotate(-45 ${x} ${y})" fill="#b8642f"/>`).join("")}`,
    mangoJuice: `<path d="M28 12 33 3" stroke="${C.sage}" stroke-width="3.5"/><path d="M13 11h22l-3.2 31H16.2z" fill="${C.paper}"/>
      <path d="M14 19.5h20l-2.3 21.5H16.3z" fill="${C.orange}" stroke="none"/><path d="M13 11h22l-3.2 31H16.2z"/>`,
    doughnut: `<circle cx="24" cy="24" r="17" fill="${C.ochre}"/>
      <path d="M24 9.5A14.5 14.5 0 0 1 38.5 24c0 3-2.5 2-3.5 4.5s-3.5 1-5.5 3.5-4 0-5.5 1.5-4-1-6-2-3.5-2-4.5-4.5-3.5-1-3.5-4.5A14.5 14.5 0 0 1 24 9.5z" fill="${C.pink}"/>
      <circle cx="24" cy="24" r="5.5" fill="${C.paper}"/>
      <path d="M17 15l2 1.5M30 14l-1 2.2M33 22l2 .5M15 24l-.5 2M27 31l1.5 1.5" stroke="${C.paper}" stroke-width="2.2"/>`,

    /* hawker stall signs */
    lantern: `<path d="M24 3v5M21 40v5M24 40v6M27 40v5" stroke="${C.ochre}"/><rect x="18" y="8" width="12" height="4" rx="1" fill="${C.ochre}"/>
      <ellipse cx="24" cy="24" rx="15" ry="12.5" fill="${C.red}"/><path d="M24 11.5c-6.5 4-6.5 21 0 25M24 11.5c6.5 4 6.5 21 0 25" />
      <rect x="18" y="36" width="12" height="4" rx="1" fill="${C.ochre}"/>`,
    noodles: `<path d="M12 25c2-4 4 0 6-4s4 0 6-4 4 0 6-4" stroke="${C.ochre}" stroke-width="2.6"/>
      <path d="M27 21 41 4M31 23 45 7" stroke="${C.brown}" stroke-width="2.6"/>
      <path d="M5 24h38a19 16 0 0 1-38 0z" fill="${C.terra}"/><path d="M18 40h12"/>`,
    chopsticks: `<path d="M7 40 38 8M13 43 43 14" stroke="${C.brown}" stroke-width="3.5"/><rect x="15" y="36" width="13" height="5.5" rx="2.75" fill="${C.sage}"/>`,
    basket: `<path d="M14 20a10 10 0 0 1 20 0" stroke-width="2.6"/><path d="M6 20h36l-4.5 21h-27z" fill="${C.tan}"/>
      <path d="M8 27h32M9.5 34h29M17 20l2 21M24 20v21M31 20l-2 21" stroke="${C.brown}"/>`,

    /* ---------- animals (Factor Café customers) ---------- */
    cat: `<path d="M10.5 19 11.5 5.5 21.5 12zM37.5 19 36.5 5.5 26.5 12z" fill="${C.ochre}"/><circle cx="24" cy="26" r="15.5" fill="${C.ochre}"/>${eyes()}
      <path d="M22.4 29.6h3.2L24 31.6z" fill="${C.terra}"/><path d="M24 31.6c-1 2-3 2.2-4 1M24 31.6c1 2 3 2.2 4 1"/>
      <path d="M6 28h6.5M6.5 32.5l6-1.3M42 28h-6.5M41.5 32.5l-6-1.3" stroke-width="1.4"/>`,
    rabbit: `<ellipse cx="17" cy="11" rx="4.5" ry="10.5" fill="${C.paper}"/><ellipse cx="31" cy="11" rx="4.5" ry="10.5" fill="${C.paper}"/>
      <path d="M17 5v11M31 5v11" stroke="${C.pink}" stroke-width="2.4"/><circle cx="24" cy="28" r="14.5" fill="${C.paper}"/>${eyes(27)}
      <path d="M22.5 31.5h3L24 33.4z" fill="${C.pink}"/><path d="M24 33.4v2.2"/>${dots([[15.5, 33], [32.5, 33]], 2.6, C.pink)}`,
    bear: `<circle cx="11.5" cy="13" r="5.5" fill="#a8744f"/><circle cx="36.5" cy="13" r="5.5" fill="#a8744f"/><circle cx="24" cy="26" r="15.5" fill="#a8744f"/>${eyes(23)}
      <ellipse cx="24" cy="31" rx="7" ry="5.5" fill="#e6c9a8"/><ellipse cx="24" cy="29.5" rx="2.6" ry="1.8" fill="${INK}" stroke="none"/><path d="M24 31.3v2.2"/>`,
    panda: `<circle cx="11.5" cy="13" r="5.5" fill="${INK}"/><circle cx="36.5" cy="13" r="5.5" fill="${INK}"/><circle cx="24" cy="26" r="15.5" fill="${C.paper}"/>
      <ellipse cx="17.5" cy="25" rx="4" ry="5" transform="rotate(25 17.5 25)" fill="${INK}" stroke="none"/><ellipse cx="30.5" cy="25" rx="4" ry="5" transform="rotate(-25 30.5 25)" fill="${INK}" stroke="none"/>
      ${dots([[18, 24.5], [30, 24.5]], 1.3, C.paper)}<ellipse cx="24" cy="31" rx="2.6" ry="1.8" fill="${INK}" stroke="none"/><path d="M22 34c1 1 3 1 4 0"/>`,
    koala: `<circle cx="9.5" cy="18" r="7.5" fill="#a7a29b"/><circle cx="38.5" cy="18" r="7.5" fill="#a7a29b"/><circle cx="9.5" cy="18" r="3.5" fill="${C.pink}" stroke="none"/>
      <circle cx="38.5" cy="18" r="3.5" fill="${C.pink}" stroke="none"/><circle cx="24" cy="27" r="14.5" fill="#a7a29b"/>${eyes(24, 6)}
      <ellipse cx="24" cy="30" rx="4" ry="5" fill="${C.dark}"/>`,
    fox: `<path d="M9.5 20 10 4.5 21 12zM38.5 20 38 4.5 27 12z" fill="${C.orange}"/><circle cx="24" cy="26" r="15.5" fill="${C.orange}"/>
      <path d="M8.8 28c5 1.5 10 5.5 15.2 8 5.2-2.5 10.2-6.5 15.2-8-1.8 8-8 13.5-15.2 13.5S10.6 36 8.8 28z" fill="${C.paper}"/>${eyes(24)}
      <ellipse cx="24" cy="33" rx="2.4" ry="1.7" fill="${INK}" stroke="none"/>`,
    frog: `<circle cx="15" cy="15" r="7" fill="${C.leaf}"/><circle cx="33" cy="15" r="7" fill="${C.leaf}"/><ellipse cx="24" cy="29" rx="18" ry="13" fill="${C.leaf}"/>
      <circle cx="15" cy="15" r="4" fill="${C.paper}"/><circle cx="33" cy="15" r="4" fill="${C.paper}"/>${dots([[15.5, 15.5], [33.5, 15.5]], 2)}
      <path d="M15 32c5 4 13 4 18 0"/>${dots([[11, 30], [37, 30]], 2.4, C.pink)}`,
    penguin: `<circle cx="24" cy="25" r="17" fill="#3e4c5e"/><path d="M24 17c-4-4.5-13-2.5-12 6 .3 7.5 5.5 13.5 12 13.5s11.7-6 12-13.5c1-8.5-8-10.5-12-6z" fill="${C.paper}"/>
      ${eyes(24, 5)}<path d="M21 28.5h6l-3 4z" fill="${C.orange}"/>`,
    hamster: `<circle cx="12" cy="14" r="5" fill="#f0c27a"/><circle cx="36" cy="14" r="5" fill="#f0c27a"/><circle cx="24" cy="27" r="16" fill="#f0c27a"/>
      <path d="M10 31c2 6 8 10 14 10s12-4 14-10c-4 2-8 0-10-2h-8c-2 2-6 4-10 2z" fill="${C.paper}"/>${eyes(24)}
      <path d="M22.5 28.5h3L24 30.3z" fill="${C.pink}"/>${dots([[14.5, 30], [33.5, 30]], 2.4, C.pink)}`,
    hedgehog: `<path d="M5 30l2-8-3-5 6-2 1-7 6 2 4-6 4 5 6-3 2 6 7 1-2 6 5 5-4 5 2 6z" fill="${C.brown}"/>
      <ellipse cx="25" cy="31" rx="13" ry="10.5" fill="#e6c9a8"/>${eyes(29, 4.5)}<ellipse cx="25" cy="34.5" rx="2.2" ry="1.6" fill="${INK}" stroke="none"/>`,

    /* ---------- places ---------- */
    beach: `<path d="M4 40c8-4 32-4 40 0v4H4z" fill="${C.sand}"/><path d="M24 16v25"/>
      <path d="M7 19a17 12 0 0 1 34 0c-3-2.2-5.5-2.2-8.5 0-3-2.2-5.5-2.2-8.5 0-3-2.2-5.5-2.2-8.5 0-3-2.2-5.5-2.2-8.5 0z" fill="${C.terra}"/>
      <circle cx="39" cy="8" r="4" fill="${C.yellow}"/>`,
    lighthouse: `<path d="M33 11h6M15 11H9" stroke="${C.ochre}" stroke-width="2.4"/><path d="M17.5 42 20 16h8l2.5 26z" fill="${C.paper}"/>
      <path d="M18.8 34.5h10.4M19.6 26h8.8" stroke="${C.red}" stroke-width="4.5"/><path d="M17.5 42 20 16h8l2.5 26z"/>
      <rect x="19" y="10" width="10" height="6" fill="${C.yellow}"/><path d="M17 10 24 4l7 6z" fill="${C.red}"/><path d="M11 42h26"/>`,
    ferris: `<path d="M24 20 13 43M24 20l11 23M9 43h30"/><circle cx="24" cy="20" r="14" fill="none" stroke="${C.terra}" stroke-width="2.6"/>
      <path d="M10 20h28M24 6v28M14.1 10.1l19.8 19.8M33.9 10.1 14.1 29.9" stroke-width="1.4"/>
      ${[[24, 6, C.ochre], [38, 20, C.sage], [24, 34, C.pink], [10, 20, C.blue], [33.9, 10.1, C.red], [14.1, 29.9, C.yellow]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${f}"/>`).join("")}`,
    tent: `<path d="M4 41 24 8l20 33z" fill="${C.sage}"/><path d="M17.5 41 24 27l6.5 14z" fill="${C.dark}"/><path d="M24 8v19M2 41h44"/>`,
    sailboat: `<path d="M24 32V5"/><path d="M23 8v21H10z" fill="${C.paper}"/><path d="M25.5 11v18h11z" fill="${C.terra}"/>
      <path d="M7 32h34l-5 8H12z" fill="${C.brown}"/><path d="M3 44c4-2 6 2 10 0s6 2 10 0 6 2 10 0 6 2 11 0" stroke="${C.blue}"/>`,
    icecream: `<path d="M15.5 22h17L24 45z" fill="${C.ochre}"/><path d="M18 27l9 9M21 23l9.5 9.5M30 27l-9 9M27 23l-9.5 9.5" stroke="#b07a2a" stroke-width="1.3"/>
      <path d="M13 23a11 11 0 1 1 22 0z" fill="${C.pink}"/><circle cx="24" cy="7.5" r="3" fill="${C.red}"/>`,
    school: `<path d="M24 10V3h7l-2 2 2 2h-7" fill="${C.red}"/><path d="M8 22h32v20H8z" fill="${C.sand}"/><path d="M5 23 24 10l19 13z" fill="${C.terra}"/>
      <rect x="20" y="31" width="8" height="11" fill="${C.brown}"/><rect x="11" y="27" width="6" height="5" fill="${C.sky}"/><rect x="31" y="27" width="6" height="5" fill="${C.sky}"/>`,
    books: `<rect x="7" y="33" width="34" height="8" rx="1.5" fill="${C.blue}"/><rect x="11" y="25" width="29" height="8" rx="1.5" fill="${C.terra}"/>
      <rect x="8" y="17" width="27" height="8" rx="1.5" fill="${C.sage}"/><path d="M35 35v4M36 27v4M31 19v4" stroke="${C.paper}" stroke-width="1.6"/>`,
    flower: `<path d="M24 26v18M24 38c-4-6-10-6-12-4 3 4 8 5 12 4z" stroke="${C.green}" fill="${C.leaf}"/>
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="24" cy="10.5" rx="5" ry="7" transform="rotate(${a} 24 19)" fill="${C.pink}"/>`).join("")}
      <circle cx="24" cy="19" r="4.5" fill="${C.yellow}"/>`,
    turtle: `<ellipse cx="15" cy="37" rx="3.5" ry="3" fill="#a8c98f"/><ellipse cx="33" cy="37" rx="3.5" ry="3" fill="#a8c98f"/>
      <circle cx="40.5" cy="27" r="5" fill="#a8c98f"/>${dots([[42, 25.5]], 1.2)}
      <path d="M7 33a17 15 0 0 1 34 0z" fill="${C.sage}"/><path d="M24 19v14M15 22l4 5-4 6M33 22l-4 5 4 6M19 27h10" stroke="${C.dark}" stroke-width="1.4"/>`,
    bike: `<circle cx="12" cy="32" r="8" fill="none" stroke-width="2.4"/><circle cx="36" cy="32" r="8" fill="none" stroke-width="2.4"/>
      <path d="M12 32 19 19h13l4 13M19 19l7 13h-14M26 32l6-13" stroke="${C.terra}" stroke-width="2.6"/><path d="M16 15h6M30 19l-2-5h5"/>`,
    tree: `<path d="M21 44V30h6v14z" fill="${C.brown}"/><circle cx="24" cy="18" r="11" fill="${C.green}"/><circle cx="15" cy="25" r="7.5" fill="${C.green}"/>
      <circle cx="33" cy="25" r="7.5" fill="${C.green}"/>`,
    anchor: `<circle cx="24" cy="8.5" r="4" fill="none" stroke="${C.blue}" stroke-width="3"/><path d="M24 12.5V41M15 18h18M9 29c0 8 6.5 12 15 12s15-4 15-12M9 29l-3.5 3.5M9 29l3.5 3.5M39 29l-3.5 3.5M39 29l3.5 3.5" stroke="${C.blue}" stroke-width="3"/>`,
    mountain: `<path d="M3 41 18 13l8 12 5-7 14 23z" fill="${C.grey}"/><path d="M13.6 21.2 18 13l4.5 6.8-2.3 2-2.2-2-2.2 2z" fill="${C.paper}"/>`,
    waterfall: `<path d="M5 9h13v31H5zM30 9h13v31H30z" fill="${C.grey}"/><path d="M18 9h12v27H18z" fill="${C.sky}"/>
      <path d="M21.5 13v19M26.5 13v19" stroke="${C.blue}"/><path d="M10 41c4-3.5 8 0 14-2.5s10 0 14 2.5" stroke="${C.blue}" stroke-width="2.4"/>`,
    village: `<path d="M6 25h18v17H6z" fill="${C.cream}"/><path d="M3.5 26 15 14l11.5 12z" fill="${C.red}"/><rect x="12" y="32" width="6" height="10" fill="${C.brown}"/>
      <path d="M26 29h16v13H26z" fill="${C.sand}"/><path d="M23.5 30 34 19.5 44.5 30z" fill="${C.terra}"/><rect x="31" y="34" width="6" height="5" fill="${C.sky}"/>`,

    /* ---------- pizza toppings (Slice Right) ---------- */
    mushroom: `<path d="M18 24h12l-1.2 16H19.2z" fill="${C.paper}"/><path d="M5 25a19 15 0 0 1 38 0z" fill="${C.red}"/>${dots([[15, 18], [25, 14], [33, 20]], 2.6, C.paper)}`,
    pineapple: `<path d="M24 18 19 4l5 5 4-6-.5 8 6-4-5 11z" fill="${C.green}"/><ellipse cx="24" cy="31" rx="11.5" ry="13" fill="${C.yellow}"/>
      <path d="M15 24l16 16M19 19l15 15M14 31l11 11M33 24 17 40M29 19 14 34M34 31 23 42" stroke="#b07a2a" stroke-width="1.2"/><ellipse cx="24" cy="31" rx="11.5" ry="13"/>`,
    cheese: `<path d="M5 25 38 11l5 7v22H5z" fill="${C.yellow}"/><path d="M5 25h38"/>${dots([[14, 33], [26, 30], [34, 36], [21, 38]], 2.6, "#d9a93a")}`,
    corn: `<path d="M24 44c-8-2-14-10-13-20 5 4 9 10 13 20zM24 44c8-2 14-10 13-20-5 4-9 10-13 20z" fill="${C.leaf}"/>
      <ellipse cx="24" cy="21" rx="7.5" ry="17" fill="${C.yellow}"/><path d="M17 15h14M16.6 21h14.8M17 27h14M24 5v32M20 6.5v29M28 6.5v29" stroke="#d9a93a" stroke-width="1.2"/>`,
    broccoli: `<path d="M20 26h8l2 16H18z" fill="#a8c98f"/>${[[16, 20, 8], [32, 20, 8], [24, 14, 9], [24, 24, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.green}"/>`).join("")}`,
    tomato: `<circle cx="24" cy="27" r="16" fill="${C.red}"/><path d="M24 13l-6-3 3 5-7 1 7 2 3 2 3-2 7-2-7-1 3-5z" fill="${C.green}"/><path d="M15 23a10 10 0 0 1 5-5" stroke="${C.paper}" stroke-width="2.4"/>`,
    cutter: `<path d="M27 21 42 6" stroke="${C.terra}" stroke-width="6"/><circle cx="18" cy="30" r="13" fill="#e0dcd5"/><circle cx="18" cy="30" r="3.2" fill="${C.grey}"/>`,

    /* ---------- Budget Voyage stops ---------- */
    passport: `<rect x="10" y="5" width="28" height="38" rx="3" fill="${C.terra}"/><circle cx="24" cy="21" r="7.5" stroke="${C.yellow}"/>
      <path d="M16.5 21h15M24 13.5c-3.5 4.5-3.5 10.5 0 15M24 13.5c3.5 4.5 3.5 10.5 0 15" stroke="${C.yellow}" stroke-width="1.3"/><path d="M17 35h14" stroke="${C.yellow}"/>`,
    exchange: `<circle cx="17" cy="19" r="11" fill="${C.ochre}"/><circle cx="17" cy="19" r="7" stroke="#b07a2a"/><circle cx="31" cy="29" r="11" fill="${C.sage}"/>
      <circle cx="31" cy="29" r="7" stroke="#4d7d5c"/><path d="M5 34c2 5 7 8 13 7M18 41l-3.5-2.5M43 14c-2-5-7-8-13-7M30 7l3.5 2.5"/>`,
    bank: `<path d="M5 17 24 6l19 11z" fill="${C.ochre}"/><rect x="7" y="17" width="34" height="3.5" fill="${C.sand}"/>
      ${[10, 18, 26, 34].map((x) => `<rect x="${x}" y="20.5" width="4" height="15" fill="${C.paper}"/>`).join("")}<rect x="5" y="35.5" width="38" height="6" fill="${C.sand}"/>`,
    bag: `<path d="M18 19v-5a6 6 0 0 1 12 0v5"/><path d="M9 16h30l-2.5 27h-25z" fill="${C.terra}"/><path d="M18 19v2M30 19v2" stroke-width="2.6"/>`,
    receipt: `<path d="M11 4h26v38l-3.25-3-3.25 3-3.25-3-3.25 3-3.25-3-3.25 3-3.25-3L11 42z" fill="${C.paper}"/>
      <path d="M16 12h16M16 18h12M16 24h16" stroke="${C.grey}"/><path d="M16 32h16" stroke="${C.purple}" stroke-width="2.6"/>`,
    mall: `<rect x="6" y="15" width="36" height="27" fill="${C.sand}"/><path d="M4 9h40l-2 7H6z" fill="${C.pink}"/>
      <path d="M12 9.5 11 16M20 9.5V16M28 9.5V16M36 9.5l1 6.5" stroke="${C.paper}" stroke-width="2.4"/><path d="M4 9h40l-2 7H6z"/>
      <rect x="19" y="28" width="10" height="14" fill="${C.sky}"/><rect x="9" y="21" width="7" height="6" fill="${C.sky}"/><rect x="32" y="21" width="7" height="6" fill="${C.sky}"/>`,
    bulb: `<path d="M24 3v3M9 10l2 2M39 10l-2 2M5 23h3M43 23h-3" stroke="${C.ochre}"/>
      <path d="M24 9a12 12 0 0 0-7 21.8c1.2.9 2 2.3 2 3.8V36h10v-1.4c0-1.5.8-2.9 2-3.8A12 12 0 0 0 24 9z" fill="${C.yellow}"/><path d="M19.5 40h9M21.5 44h5"/>`,

    /* ---------- scene props ---------- */
    sun: `<path d="M24 3v6M24 39v6M3 24h6M39 24h6M9.2 9.2l4.2 4.2M34.6 34.6l4.2 4.2M38.8 9.2l-4.2 4.2M13.4 34.6l-4.2 4.2" stroke="${C.ochre}" stroke-width="2.6"/>
      <circle cx="24" cy="24" r="10.5" fill="${C.yellow}"/>`,
    sparkle: `<path d="M24 3c2 10.5 6.5 15 17 17-10.5 2-15 6.5-17 17-2-10.5-6.5-15-17-17 10.5-2 15-6.5 17-17z" fill="${C.yellow}"/>`,
    goggles: `<path d="M3 23h42" stroke="${C.blue}" stroke-width="4"/><rect x="7" y="16" width="15" height="13" rx="5.5" fill="${C.sky}"/>
      <rect x="26" y="16" width="15" height="13" rx="5.5" fill="${C.sky}"/><path d="M22 22h4"/><path d="M10 20.5a4 4 0 0 1 4-2M29 20.5a4 4 0 0 1 4-2" stroke="${C.paper}"/>`,
    lock: `<path d="M15 21v-6a9 9 0 0 1 18 0v6" stroke-width="3.2"/><rect x="9" y="21" width="30" height="22" rx="4" fill="${C.ochre}"/>
      <circle cx="24" cy="30" r="3" fill="${C.dark}"/><path d="M24 32v5" stroke="${C.dark}" stroke-width="3"/>`,
    magnet: `<path d="M8 6h10v17a6 6 0 0 0 12 0V6h10v17a16 16 0 0 1-32 0z" fill="${C.red}"/><path d="M8 6h10v6H8zM30 6h10v6H30z" fill="#e0dcd5"/>`,

    /* ---------- squishy effects (small flying particles) ---------- */
    star: `<path d="M24 4.5l5.8 11.8 13 1.9-9.4 9.2 2.2 12.9L24 34.2l-11.6 6.1 2.2-12.9-9.4-9.2 13-1.9z" fill="${C.yellow}"/>`,
    heart: heart(C.red),
    heartPink: heart(C.pink),
    heartGreen: heart(C.leaf),
    heartYellow: heart(C.yellow),
    heartPurple: heart(C.purple),
    hearts: `<g transform="translate(14 -2) scale(.62)">${heart(C.pink)}</g><g transform="translate(0 14) scale(.62)">${heart(C.red)}</g>`,
    drop: `<path d="M24 4c6 9 12 15 12 23a12 12 0 0 1-24 0c0-8 6-14 12-23z" fill="${C.sky}"/><path d="M18 28a6 6 0 0 0 4 6" stroke="${C.paper}" stroke-width="2.4"/>`,
    splash: `${[[14, 14, .55], [32, 10, .45], [26, 28, .6]].map(([x, y, s]) => `<g transform="translate(${x - 24 * s} ${y - 20 * s}) scale(${s})"><path d="M24 4c6 9 12 15 12 23a12 12 0 0 1-24 0c0-8 6-14 12-23z" fill="${C.sky}"/></g>`).join("")}`,
    steam: `<path d="M14 40c-5-6 5-10 0-17s4-10 0-17M24 42c-5-6 5-10 0-17s4-10 0-17M34 40c-5-6 5-10 0-17s4-10 0-17" stroke="${C.grey}" stroke-width="2.6"/>`,
    cloud: `<path d="M12 36a8 8 0 0 1-1-16 11 11 0 0 1 21-3 8.5 8.5 0 0 1 5 19z" fill="${C.paper}"/>`,
    leaf: `<path d="M8 40C8 20 20 8 40 8c0 20-12 32-32 32z" fill="${C.leaf}"/><path d="M8 40 30 18" stroke="${C.green}"/>`,
    autumnLeaf: `<path d="M8 40C8 20 20 8 40 8c0 20-12 32-32 32z" fill="${C.orange}"/><path d="M8 40 30 18" stroke="#b0622a"/>`,
    maple: `<path d="M24 4l4 9 6-3-1 9 8-1-4 7 6 4-10 3 1 6-10-3v11h-1V35l-10 3 1-6-10-3 6-4-4-7 8 1-1-9 6 3z" fill="${C.red}"/>`,
    snowflake: `<path d="M24 4v40M6.7 14l34.6 20M6.7 34l34.6-20M24 10l-4-4M24 10l4-4M24 38l-4 4M24 38l4 4" stroke="${C.blue}" stroke-width="2.6"/>`,
    planet: `<circle cx="24" cy="24" r="11" fill="${C.purple}"/><ellipse cx="24" cy="24" rx="20" ry="6" transform="rotate(-20 24 24)" stroke="${C.ochre}" stroke-width="2.6"/>
      <path d="M13.5 22a11 11 0 0 1 21 0" fill="${C.purple}" stroke="none"/>`,
    orange: `<circle cx="24" cy="27" r="15" fill="${C.orange}"/><path d="M24 12c2-4 7-6 11-4-2 4-7 5-11 4z" fill="${C.leaf}"/>${dots([[18, 24], [28, 30], [21, 34]], 1.1, "#c5762a")}`,
    exclaim: `<path d="M20 5h8l-1.5 25h-5z" fill="${C.red}"/><circle cx="24" cy="38" r="4" fill="${C.red}"/>`,
    wind: `<path d="M5 18h24a5 5 0 1 0-5-5M5 26h32a5 5 0 1 1-5 5M5 34h16" stroke="${C.grey}" stroke-width="2.6"/>`,
    paw: `<ellipse cx="24" cy="32" rx="9" ry="8" fill="${C.brown}"/>${[[12, 22], [19, 13], [29, 13], [36, 22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="5" fill="${C.brown}"/>`).join("")}`,
    lotus: `<path d="M24 38C14 34 12 22 24 8c12 14 10 26 0 30z" fill="${C.pink}"/><path d="M24 38C12 38 5 30 4 22c8 0 16 6 20 16zM24 38c12 0 19-8 20-16-8 0-16 6-20 16z" fill="#f2b8c3"/>`,
    sunflower: `${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="24" cy="9" rx="4.5" ry="7" transform="rotate(${a} 24 24)" fill="${C.yellow}"/>`).join("")}<circle cx="24" cy="24" r="8" fill="${C.brown}"/>`,
    daisy: `${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="24" cy="9.5" rx="4.5" ry="7" transform="rotate(${a} 24 24)" fill="${C.paper}"/>`).join("")}<circle cx="24" cy="24" r="6.5" fill="${C.yellow}"/>`,
    hibiscus: `${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="24" cy="12" rx="7.5" ry="10" transform="rotate(${a} 24 24)" fill="${C.red}"/>`).join("")}<circle cx="24" cy="24" r="3.5" fill="${C.yellow}"/>`,
    carrot: `<path d="M24 12c-3-6-8-8-12-7 2 4 6 7 12 7zM24 12c3-6 8-8 12-7-2 4-6 7-12 7zM24 12V3" fill="${C.leaf}"/><path d="M16 14h16L25 44h-2z" fill="${C.orange}"/><path d="M19 22h4M21 30h3" stroke="#b0622a"/>`,
    bubble: `<circle cx="24" cy="24" r="17" fill="#dbeef7" stroke="${C.blue}"/><path d="M14 18a11 11 0 0 1 8-6" stroke="${C.paper}" stroke-width="3"/>`,
    pop: `<path d="M24 4v9M24 35v9M4 24h9M35 24h9M10 10l6 6M32 32l6 6M38 10l-6 6M16 32l-6 6" stroke="${C.ochre}" stroke-width="3"/>`,
    zzz: `<path d="M6 30h10L6 42h10M20 16h9l-9 11h9M33 4h9l-9 10h9" stroke="${C.purple}" stroke-width="2.8"/>`,
    herb: `<path d="M12 44C20 32 24 20 36 6" stroke="${C.green}" stroke-width="2.4"/>${[[18, 32, -30], [24, 22, -40], [30, 14, -50], [14, 26, 50], [22, 14, 40]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="6.5" transform="rotate(${a} ${x} ${y})" fill="${C.leaf}"/>`).join("")}`,
    bamboo: `<path d="M18 4h8v40h-8z" fill="${C.leaf}"/><path d="M18 16h8M18 30h8" stroke="${C.green}" stroke-width="2.4"/><path d="M26 14c6-4 12-4 16-2-4 4-10 4-16 2z" fill="${C.leaf}"/>`,
    wave: `<path d="M4 34c6 0 8-6 12-12s14-10 20-4c-6-2-10 2-10 6s4 6 8 4c-2 6-10 10-16 10s-10-2-14-4z" fill="${C.sky}"/><path d="M4 42c5-3 9 0 14-2s9 0 14-2 9 0 12 1" stroke="${C.blue}"/>`,
    moon: `<path d="M30 6A18 18 0 1 0 42 32 14 14 0 0 1 30 6z" fill="${C.yellow}"/>`,
    honey: `<path d="M12 18h24v20a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="${C.ochre}"/><path d="M10 12h28v6H10z" fill="${C.brown}"/><path d="M14 22c4 3 8-2 12 1s6-1 10 1" stroke="#b07a2a"/>`,
    fish: `<path d="M6 24c8-10 22-12 30 0-8 12-22 10-30 0z" fill="${C.blue}"/><path d="M36 24l8-8v16z" fill="${C.blue}"/>${dots([[14, 22]], 1.8)}`,
    rainbow: `<path d="M4 38a20 20 0 0 1 40 0" stroke="${C.red}" stroke-width="4"/><path d="M9 38a15 15 0 0 1 30 0" stroke="${C.yellow}" stroke-width="4"/>
      <path d="M14 38a10 10 0 0 1 20 0" stroke="${C.sage}" stroke-width="4"/><path d="M19 38a5 5 0 0 1 10 0" stroke="${C.blue}" stroke-width="4"/>`,
    dizzy: `<path d="M26 24a2 2 0 1 1-2-2 5 5 0 0 1 5 5 8 8 0 0 1-8 8 11 11 0 0 1-11-11 14 14 0 0 1 14-14" stroke="${C.ochre}" stroke-width="2.6"/>
      <path d="M38 6l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="${C.yellow}"/>`
  };

  const wrap = (inner) => `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const cache = {};
  window.PIECE = {
    has: (n) => Object.prototype.hasOwnProperty.call(D, n),
    svg: (n, cls = "") => `<svg class="pc ${cls}" viewBox="0 0 48 48" aria-hidden="true">${wrap(D[n] || "")}</svg>`,
    inner: (n, x, y, size = 24) => `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 48})">${wrap(D[n] || "")}</g>`,
    img: (n) => {
      if (!cache[n]) {
        cache[n] = new Image();
        cache[n].src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 48 48">${wrap(D[n] || "")}</svg>`);
      }
      return cache[n];
    },
    names: () => Object.keys(D)
  };
})();

/* static placeholders: <span data-piece="cat"></span> */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-piece]").forEach((el) => { el.innerHTML = PIECE.svg(el.dataset.piece); });
});
