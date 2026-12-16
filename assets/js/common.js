/* Shared helpers for activity pages.
   A page sets <body data-item="<catalog id>" data-root="../../../"> and loads
   catalog.js + common.js. This builds the top bar (back link, title, sound,
   full screen) and exposes MI.sound / MI.confetti / MI.toast. */
(function () {
  const body = document.body;
  const root = body.dataset.root || "./";
  const S = window.SITE;
  const item = S && S.items.find((i) => i.id === body.dataset.item);

  /* ---------- home-screen app (so "Add to Home Screen" on an iPad opens the site as an app) ---------- */
  [["link", { rel: "manifest", href: root + "manifest.webmanifest" }],
   ["link", { rel: "apple-touch-icon", href: root + "assets/icons/icon-180.png" }],
   ["meta", { name: "apple-mobile-web-app-capable", content: "yes" }],
   ["meta", { name: "mobile-web-app-capable", content: "yes" }],
   ["meta", { name: "apple-mobile-web-app-title", content: "Maths" }],
   ["meta", { name: "theme-color", content: "#034638" }]].forEach(([tag, at]) => {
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
  bar.innerHTML = `
    <a class="back" href="${backHref}" title="Back to ${backLabel}">←<span class="back-lbl"> ${backLabel}</span></a>
    <div class="act-title">${t ? `<span class="badge act-badge ${item.type}">${t.icon} ${t.single}</span>` : ""}${item ? window.SITE.fmt(item.title) : document.title}</div>
    <div class="tools">
      <button class="icon-btn" id="miSound" title="Sound on/off">🔊</button>
      <button class="icon-btn" id="miFull" title="Full screen">⛶</button>
    </div>`;
  body.prepend(bar);
  const foot = document.createElement("footer");
  foot.className = "site-foot";
  foot.innerHTML = "Made with ♥ by <b>Mr Christopher Chia</b> · © 2026";
  body.appendChild(foot);

  let soundOn = localStorage.getItem("mi-sound") !== "off";
  const sBtn = bar.querySelector("#miSound");
  const paintSound = () => (sBtn.textContent = soundOn ? "🔊" : "🔇");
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
    item, m,
    sound: (k) => { if (soundOn && sounds[k]) try { sounds[k](); } catch (e) { /* audio blocked */ } },
    confetti,
    toast,
    rand: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  };
})();
