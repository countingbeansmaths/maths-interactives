/* Shared helpers for activity pages.
   A page sets <body data-item="<catalog id>" data-root="../../../"> and loads
   catalog.js + common.js. This builds the top bar (back link, title, sound,
   full screen) and exposes MI.sound / MI.confetti / MI.toast. */
(function () {
  const body = document.body;
  const root = body.dataset.root || "./";
  const S = window.SITE;
  const item = S && S.items.find((i) => i.id === body.dataset.item);

  /* ---------- line icons (used instead of emoji) ----------
     In a page or a script, write  <svg class='ic'><use href='#ic-NAME'/></svg>
     or call MI.ic("NAME"). Icons follow the text colour and size. */
  const ICONS = {
    think: `<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .8-1 1.5v.4"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/>`,
    trash: `<path d="M4 7h16M9.5 7V4h5v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>`,
    shuffle: `<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/>`,
    scissors: `<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.8 20 18M8.5 15.2 20 6"/>`,
    book: `<path d="M12 6.5C10 5 7 4.5 4 5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v14"/>`,
    hand: `<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 10.5V4.5a1.5 1.5 0 0 1 3 0v6M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7 5.5 5.5 0 0 1-4.6-2.6L3.6 15.5a1.5 1.5 0 0 1 2.5-1.7L8 16"/>`,
    target: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>`,
    check: `<path d="M5 12.5l4.5 4.5L19 7.5"/>`,
    cross: `<path d="M6 6l12 12M18 6 6 18"/>`,
    star: `<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 17l-5.5 2.9 1.2-6.1-4.5-4.2 6.1-.8z" fill="currentColor"/>`,
    print: `<path d="M7 9V3.5h10V9M7 17H4.5V10a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v7H17M7 14h10v6.5H7z"/>`,
    bulb: `<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1v.1h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>`,
    warn: `<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".9" fill="currentColor" stroke="none"/>`,
    manip: `<path d="M5 19.5 12 7l7 12.5z"/><circle cx="12" cy="7" r="2.2" fill="currentColor" stroke="none"/>`,
    game: `<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>`,
    sparkle: `<path d="M11 3.5l1.8 5.2 5.2 1.8-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>`,
    bolt: `<path d="M13 2.5 4.5 14H11l-1 7.5L18.5 10H12z"/>`,
    bubble: `<circle cx="12" cy="12" r="8.5"/><path d="M8 10a4.5 4.5 0 0 1 3.5-3.4"/>`,
    shield: `<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>`,
    swirl: `<path d="M13 12a1 1 0 1 1-1-1 3 3 0 0 1 3 3 5 5 0 0 1-5 5 7 7 0 0 1-7-7 9 9 0 0 1 9-9"/>`,
    magnet: `<path d="M5 4h4v7a3 3 0 0 0 6 0V4h4v7a7 7 0 0 1-14 0zM5 8h4M15 8h4"/>`,
    hourglass: `<path d="M6.5 3h11M6.5 21h11M7.5 3v2.5L12 12l4.5-6.5V3M7.5 21v-2.5L12 12l4.5 6.5V21"/>`,
    gem: `<path d="M3 9l3.5-5h11L21 9l-9 11.5zM3 9h18M12 20.5 8.5 9l1.5-5M12 20.5 15.5 9 14 4"/>`,
    flame: `<path d="M12 3c1 3.8 6 6 6 11a6 6 0 0 1-12 0c0-3 1.8-4.6 3-6.5.4 1.8 1.5 3 3 3-1.3-3-1-5.5 0-7.5z"/>`,
    flag: `<path d="M5 21V4M5 4h12.5l-2.5 4 2.5 4H5"/>`,
    pause: `<path d="M9 5v14M15 5v14" stroke-width="2.6"/>`,
    pin: `<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3zM12 14v7"/>`,
    plus: `<path d="M12 5v14M5 12h14"/>`,
    clipboard: `<rect x="5.5" y="4.5" width="13" height="16.5" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>`,
    lock: `<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>`,
    unlock: `<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.8"/>`,
    search: `<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/>`,
    retry: `<path d="M4 12a8 8 0 0 1 14-5.3M18.5 3v4h-4M20 12a8 8 0 0 1-14 5.3M5.5 21v-4h4"/>`,
    reset: `<path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.3M3.5 4v5h5"/>`,
    cube: `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>`,
    coin: `<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/>`,
    die: `<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.8" cy="8.8" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.2" cy="15.2" r="1.3" fill="currentColor" stroke="none"/>`,
    battery: `<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21.5 10.5v3"/><rect x="5.5" y="9.5" width="8" height="5" rx=".5" fill="currentColor" stroke="none"/>`,
    drop: `<path d="M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z"/>`,
    trophy: `<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v3.5M8.5 21h7M10 16.5h4V21h-4z"/>`,
    siren: `<path d="M7 17v-5a5 5 0 0 1 10 0v5M5 17h14v3.5H5zM12 2.5v2M4.3 6.3l1.4 1.4M19.7 6.3l-1.4 1.4"/>`
  };
  const sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  sprite.innerHTML = Object.entries(ICONS).map(([k, v]) => `<symbol id="ic-${k}" viewBox="0 0 24 24">${v}</symbol>`).join("");
  body.prepend(sprite);
  const ic = (name) => `<svg class='ic' aria-hidden='true'><use href='#ic-${name}'/></svg>`;

  /* ---------- home-screen app (so "Add to Home Screen" on an iPad opens the site as an app) ---------- */
  [["link", { rel: "manifest", href: root + "manifest.webmanifest" }],
   ["link", { rel: "apple-touch-icon", href: root + "assets/icons/icon-180.png" }],
   ["meta", { name: "apple-mobile-web-app-capable", content: "yes" }],
   ["meta", { name: "mobile-web-app-capable", content: "yes" }],
   ["meta", { name: "apple-mobile-web-app-title", content: "Maths" }],
   ["meta", { name: "theme-color", content: "#f4eee3" }]].forEach(([tag, at]) => {
    const el = document.createElement(tag); Object.assign(el, at);
    if (tag === "meta") { el.setAttribute("name", at.name); el.setAttribute("content", at.content); }
    document.head.appendChild(el);
  });

  /* ---------- top bar ---------- */
  const bar = document.createElement("div");
  bar.className = "act-bar";
  let backHref = root + "index.html";
  let backLabel = "Home";
  const backType = item ? item.type : body.dataset.back;
  if (S && S.types[backType]) {
    backHref = `${root}index.html#/${backType}`;
    backLabel = S.types[backType].label;
  }
  const t = item ? S.types[item.type] : null;
  const ICO = {
    on: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`,
    off: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>`,
    full: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`
  };
  bar.innerHTML = `
    <a class="back" href="${backHref}" title="Back to ${backLabel}">←<span class="back-lbl"> ${backLabel}</span></a>
    <div class="act-title">${t ? `<span class="badge act-badge ${item.type}"><i class="dot"></i>${t.single}</span>` : ""}<span>${item ? window.SITE.fmt(item.title) : document.title}</span></div>
    <div class="tools">
      <button class="icon-btn" id="miSound" title="Sound on/off" aria-label="Sound on/off"></button>
      <button class="icon-btn" id="miFull" title="Full screen" aria-label="Full screen">${ICO.full}</button>
    </div>`;
  body.prepend(bar);
  const foot = document.createElement("footer");
  foot.className = "site-foot";
  foot.innerHTML = "<span>© 2026 <b>Mr Christopher Chia</b></span><span>Maths Interactives</span>";
  body.appendChild(foot);

  let soundOn = localStorage.getItem("mi-sound") !== "off";
  const sBtn = bar.querySelector("#miSound");
  const paintSound = () => (sBtn.innerHTML = soundOn ? ICO.on : ICO.off);
  paintSound();
  sBtn.onclick = () => { soundOn = !soundOn; localStorage.setItem("mi-sound", soundOn ? "on" : "off"); paintSound(); };
  bar.querySelector("#miFull").onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  /* ---------- sound (no audio files needed) ---------- */
  let ctx = null;
  function tone(freq, start, dur, type = "sine", vol = 0.18) {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  const sounds = {
    good:  () => { tone(660, 0, .12); tone(880, .09, .18); },
    bad:   () => { tone(220, 0, .22, "square", .08); },
    tick:  () => { tone(1000, 0, .04, "square", .04); },
    win:   () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .25)); },
    pop:   () => { tone(520, 0, .07, "triangle", .15); },
    whoosh:() => { tone(300, 0, .15, "sawtooth", .04); tone(500, .05, .15, "sawtooth", .03); }
  };

  /* ---------- confetti ---------- */
  function confetti(n = 80) {
    const colours = ["#e5484d", "#2f7fe0", "#e09b00", "#0e9384", "#7048e8", "#e8590c"];
    for (let i = 0; i < n; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colours[i % colours.length];
      document.body.appendChild(p);
      const dx = (Math.random() - .5) * 300, rot = Math.random() * 720;
      p.animate(
        [{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${dx}px, ${window.innerHeight + 40}px) rotate(${rot}deg)` }],
        { duration: 1600 + Math.random() * 1400, easing: "cubic-bezier(.2,.6,.4,1)" }
      ).onfinish = () => p.remove();
    }
  }

  /* ---------- toast ---------- */
  let toastEl, toastTimer;
  function toast(msg, ms = 1800) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), ms);
  }

  /* italicise maths in an HTML string: the letter x and vertex groups after ∠ */
  const m = (s) => String(s)
    .replace(/∠([A-Z]{1,3})/g, '∠<i class="m">$1</i>')
    .replace(/(^|[^A-Za-z>])([A-D]{2,3})(?![A-Za-z<])/g, '$1<i class="m">$2</i>')
    .replace(/(^|[^A-Za-z])x(?![A-Za-z])/g, '$1<i class="m">x</i>');

  window.MI = {
    item, m, ic,
    sound: (k) => { if (soundOn && sounds[k]) try { sounds[k](); } catch (e) { /* audio blocked */ } },
    confetti,
    toast,
    rand: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  };
})();
