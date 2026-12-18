/* Tap reactions for the squishy collection: every squishy has its own animation,
   its own little particles and its own synthesised sound (no audio files).
   Needs squishies.js. Respects the site's sound on/off switch ("mi-sound"). */
(function () {
  /* ---------- sound ---------- */
  let ctx = null;
  const soundOn = () => localStorage.getItem("mi-sound") !== "off";
  const ac = () => (ctx = ctx || new (window.AudioContext || window.webkitAudioContext)());
  /* one note: f = start Hz, t = start time (s), d = length (s), o = { type, vol, to (Hz to glide to), vib (vibrato Hz) } */
  function note(f, t, d, o = {}) {
    const c = ac(), t0 = c.currentTime + t;
    const osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || "sine";
    osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + d);
    if (o.vib) {
      const l = c.createOscillator(), lg = c.createGain();
      l.frequency.value = o.vib; lg.gain.value = f * 0.03;
      l.connect(lg).connect(osc.frequency); l.start(t0); l.stop(t0 + d + .05);
    }
    const v = o.vol || .16;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(v, t0 + (o.att || .012));
    g.gain.exponentialRampToValueAtTime(.0008, t0 + d);
    osc.connect(g).connect(c.destination);
    osc.start(t0); osc.stop(t0 + d + .05);
  }
  /* a puff of filtered noise: crunch, slurp, steam, whoosh */
  function noise(t, d, o = {}) {
    const c = ac(), t0 = c.currentTime + t;
    const buf = c.createBuffer(1, Math.ceil(c.sampleRate * d), c.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = o.filter || "bandpass"; f.Q.value = o.q || 1.2;
    f.frequency.setValueAtTime(o.f || 1200, t0);
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t0 + d);
    const g = c.createGain(), v = o.vol || .12;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .01); g.gain.exponentialRampToValueAtTime(.0008, t0 + d);
    src.connect(f).connect(g).connect(c.destination); src.start(t0);
  }
  const arp = (fs, gap, d, o) => fs.forEach((f, i) => note(f, i * gap, d, o));

  /* ---------- particles ---------- */
  /* p = { chars: ["sparkle"] or dots: ["#hex"], n, spread (deg), dir (deg, -90 = up), dist, size, dur, gravity } */
  function particles(el, p) {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * (p.y ?? .5);
    for (let i = 0; i < (p.n || 10); i++) {
      const b = document.createElement("div");
      b.className = "sq-part";
      const size = (p.size || 14) * (.7 + Math.random() * .6);
      if (p.chars) { const c = p.chars[i % p.chars.length]; if (window.PIECE && PIECE.has(c)) b.innerHTML = PIECE.svg(c); else b.textContent = c; b.style.fontSize = size + "px"; }
      else { b.style.width = b.style.height = size * .6 + "px"; b.style.borderRadius = p.square ? "3px" : "50%"; b.style.background = p.dots[i % p.dots.length]; }
      b.style.left = cx + "px"; b.style.top = cy + "px";
      document.body.appendChild(b);
      const a = ((p.dir ?? -90) + (Math.random() - .5) * (p.spread ?? 360)) * Math.PI / 180;
      const d = (p.dist || 80) * (.6 + Math.random() * .6);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d, g = p.gravity || 0, rot = p.spin ? (Math.random() - .5) * 720 : 0;
      b.animate([
        { transform: "translate(-50%,-50%) scale(.3)", opacity: 0 },
        { transform: `translate(calc(-50% + ${dx * .5}px), calc(-50% + ${dy * .5}px)) scale(1) rotate(${rot / 2}deg)`, opacity: 1, offset: .35 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + g}px)) scale(.8) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: (p.dur || 900) * (.8 + Math.random() * .4), delay: (p.stagger || 0) * i, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }).onfinish = () => b.remove();
    }
  }

  /* ---------- one reaction per squishy (Sec 2 food set, Sec 3 critters) ---------- */
  const T = (s) => ({ transform: s });
  const R = {
    mochi: { // big jelly squash and wobble
      anim: [T("scale(1)"), T("scale(1.45,.55)"), T("scale(.75,1.3)"), T("scale(1.2,.85)"), T("scale(.92,1.08)"), T("scale(1.04,.97)"), T("scale(1)")], dur: 900,
      parts: { dots: ["#ffd9e2", "#ffc2d1", "#fff"], n: 10, dist: 70 },
      sound: () => { note(520, 0, .35, { to: 260, type: "sine", vol: .2 }); note(300, .18, .3, { to: 560, vol: .14 }); }
    },
    ondeh: { // three bounces, each smaller
      anim: [T("translateY(0)"), T("translateY(-38px)"), T("translateY(0) scale(1.15,.85)"), T("translateY(-22px)"), T("translateY(0) scale(1.08,.92)"), T("translateY(-10px)"), T("translateY(0)")], dur: 1000,
      parts: { dots: ["#fff", "#e9f7e1"], n: 12, dir: -90, spread: 120, dist: 70, gravity: 40 },
      sound: () => arp([523, 659, 784], .2, .14, { type: "triangle", vol: .18 })
    },
    kaya: { // pops up out of the toaster with a flip
      anim: [T("translateY(0)"), T("translateY(8px) scale(1.1,.9)"), T("translateY(-70px) rotate(-180deg)"), T("translateY(-70px) rotate(-360deg)"), T("translateY(0) scale(1.1,.9) rotate(-360deg)"), T("translateY(0) rotate(-360deg)")], dur: 1100,
      parts: { dots: ["#c98a4b", "#f7deb0"], n: 10, dir: 90, spread: 140, dist: 50, square: true, y: .9 },
      sound: () => { noise(0, .12, { f: 3000, vol: .1 }); note(1568, .45, .7, { type: "triangle", vol: .16 }); note(2093, .45, .6, { vol: .06 }); }
    },
    bao: { // puffs up as the steam rises
      anim: [T("scale(1)"), T("scale(1.25)"), T("scale(1.22)"), T("scale(.92)"), T("scale(1.05)"), T("scale(1)")], dur: 1000,
      parts: { chars: ["steam", "cloud"], n: 6, dir: -90, spread: 50, dist: 90, size: 18, dur: 1300, stagger: 90, y: .25 },
      sound: () => { noise(0, .6, { f: 800, to: 2500, vol: .09, filter: "highpass" }); note(392, .1, .4, { to: 523, vol: .1 }); }
    },
    boba: { // slurp down, pearls fly out of the straw
      anim: [T("scale(1)"), T("scale(.95,.8) translateY(10px)"), T("scale(.95,.8) translateY(10px)"), T("scale(1.08,1.12) translateY(-8px)"), T("scale(1)")], dur: 900,
      parts: { dots: ["#3a2a2a", "#5a3d3d"], n: 9, dir: -80, spread: 50, dist: 100, gravity: 60, size: 16, stagger: 40, y: .1 },
      sound: () => { noise(0, .45, { f: 400, to: 1600, q: 6, vol: .16 }); [.5, .6, .7].forEach((t, i) => note(700 + i * 150, t, .08, { to: 1200 + i * 150, vol: .12 })); }
    },
    angkukueh: { // rocks side to side like a little turtle
      anim: [T("rotate(0)"), T("rotate(-18deg)"), T("rotate(16deg)"), T("rotate(-12deg)"), T("rotate(8deg)"), T("rotate(-3deg)"), T("rotate(0)")], dur: 1000, origin: "50% 90%",
      parts: { chars: ["heart"], n: 6, dir: -90, spread: 100, dist: 80, size: 16 },
      sound: () => arp([587, 784, 988, 1175], .1, .22, { type: "triangle", vol: .15 })
    },
    currypuff: { // crispy spin
      anim: [T("rotate(0) scale(1)"), T("rotate(200deg) scale(1.15)"), T("rotate(360deg) scale(.95)"), T("rotate(360deg) scale(1)")], dur: 800,
      parts: { dots: ["#f2b84b", "#d48a1e", "#ffe08a"], n: 14, dist: 75, square: true, spin: true },
      sound: () => { [0, .07, .15, .22].forEach((t) => noise(t, .06, { f: 2500 + Math.random() * 1500, q: 2, vol: .14 })); }
    },
    eggtart: { // wobbly custard jiggle
      anim: [T("skewX(0)"), T("skewX(14deg) scale(1.05,.95)"), T("skewX(-12deg)"), T("skewX(9deg)"), T("skewX(-6deg)"), T("skewX(3deg)"), T("skewX(0)")], dur: 900, origin: "50% 90%",
      parts: { dots: ["#ffd84d", "#ffe9a3"], n: 8, dist: 60 },
      sound: () => note(440, 0, .7, { vib: 14, vol: .18, to: 470 })
    },
    dumpling: { // hop, hop sideways
      anim: [T("translate(0,0)"), T("translate(-18px,-24px)"), T("translate(-26px,0) scale(1.1,.9)"), T("translate(-8px,-24px)"), T("translate(0,0) scale(1.1,.9)"), T("translate(0,0)")], dur: 900,
      parts: { chars: ["steam"], n: 3, dir: -90, spread: 30, dist: 70, size: 16, stagger: 150, y: .2 },
      sound: () => { note(880, 0, .1, { type: "square", vol: .06 }); note(1047, .27, .1, { type: "square", vol: .06 }); }
    },
    watermelon: { // seeds pop out as it wiggles
      anim: [T("rotate(0)"), T("rotate(-10deg) scale(1.1)"), T("rotate(10deg) scale(1.1)"), T("rotate(-6deg)"), T("rotate(0)")], dur: 800,
      parts: { dots: ["#3a2a2a"], n: 10, dist: 85, size: 12, stagger: 35, spin: true },
      sound: () => { [0, .08, .16, .24, .32].forEach((t, i) => note(600 + i * 120, t, .07, { to: 300, vol: .14 })); }
    },
    cloud: { // floats up gently and drifts back, raining a little
      anim: [T("translate(0,0)"), T("translate(10px,-26px)"), T("translate(-10px,-30px)"), T("translate(6px,-18px)"), T("translate(0,0)")], dur: 1600, easing: "ease-in-out",
      parts: { chars: ["drop"], n: 7, dir: 90, spread: 30, dist: 70, size: 13, stagger: 120, y: .75 },
      sound: () => { [523, 659, 784].forEach((f) => note(f, 0, 1.2, { vol: .07, att: .25 })); }
    },
    star: { // twinkling spin
      anim: [T("rotate(0) scale(1)"), T("rotate(72deg) scale(1.3)"), T("rotate(144deg) scale(.9)"), T("rotate(216deg) scale(1.15)"), T("rotate(360deg) scale(1)")], dur: 1000,
      parts: { chars: ["sparkle", "star"], n: 10, dist: 90, size: 16, spin: true },
      sound: () => arp([1319, 1568, 1976, 2637, 1976, 2637], .07, .25, { vol: .08 })
    },
    moon: { // rocks like a cradle
      anim: [T("rotate(0)"), T("rotate(22deg)"), T("rotate(-22deg)"), T("rotate(14deg)"), T("rotate(-8deg)"), T("rotate(0)")], dur: 1800, origin: "50% 10%", easing: "ease-in-out",
      parts: { chars: ["star", "sparkle"], n: 6, dist: 80, size: 12, stagger: 120 },
      sound: () => { note(659, 0, .5, { vol: .12 }); note(523, .4, .5, { vol: .12 }); note(587, .8, .9, { vol: .12 }); }
    },
    peach: { // shy heartbeat blush
      anim: [T("scale(1)"), T("scale(1.18)"), T("scale(1)"), T("scale(1.12)"), T("scale(1)")], dur: 900,
      parts: { chars: ["heartPink", "hearts"], n: 7, dir: -90, spread: 120, dist: 85, size: 17 },
      sound: () => { note(110, 0, .15, { vol: .3 }); note(110, .22, .15, { vol: .25 }); note(1319, .45, .5, { type: "triangle", vol: .1 }); }
    },
    mango: { // rolls away and back
      anim: [T("translateX(0) rotate(0)"), T("translateX(40px) rotate(120deg)"), T("translateX(-30px) rotate(-90deg)"), T("translateX(0) rotate(0)")], dur: 1200, easing: "ease-in-out",
      parts: { chars: ["leaf"], n: 5, dist: 70, size: 15, spin: true },
      sound: () => arp([988, 880, 784, 659, 587, 523], .09, .12, { type: "triangle", vol: .12 })
    },
    cupcake: { // frosting stretches up, sprinkles fly
      anim: [T("scale(1)"), T("scale(.85,1.25)"), T("scale(1.15,.85)"), T("scale(.95,1.05)"), T("scale(1)")], dur: 800,
      parts: { dots: ["#ff6b9a", "#4dabf7", "#ffd43b", "#69db7c", "#b197fc"], n: 18, dir: -90, spread: 160, dist: 90, gravity: 50, square: true, spin: true, size: 11 },
      sound: () => note(600, 0, .45, { to: 1800, type: "triangle", vol: .12 })
    },
    pineappletart: { // spins like a golden coin
      anim: [T("scaleX(1)"), T("scaleX(-1)"), T("scaleX(1)"), T("scaleX(-1)"), T("scaleX(1)")], dur: 900,
      parts: { chars: ["sparkle"], n: 8, dist: 80, size: 15 },
      sound: () => { note(1976, 0, .12, { type: "square", vol: .05 }); note(2637, .1, .6, { type: "triangle", vol: .12 }); }
    },
    onigiri: { // happy jump and wiggle
      anim: [T("translateY(0)"), T("translateY(-30px) rotate(-8deg)"), T("translateY(-30px) rotate(8deg)"), T("translateY(0) scale(1.1,.9)"), T("translateY(0)")], dur: 900,
      parts: { dots: ["#fff", "#f1f3f5"], n: 12, dist: 65, size: 10 },
      sound: () => note(500, 0, .3, { to: 1100, type: "sine", vol: .16 })
    },
    durian: { // spiky shiver, then a cheeky puff
      anim: [T("translateX(0)"), T("translateX(-5px)"), T("translateX(5px)"), T("translateX(-5px)"), T("translateX(5px)"), T("translateX(-3px) scale(1.12)"), T("translateX(0) scale(1)")], dur: 700,
      parts: { dots: ["#b7e07a", "#d8f3a0"], n: 8, dir: -90, spread: 120, dist: 70, size: 22, dur: 1300, y: .2 },
      sound: () => { note(140, 0, .35, { to: 90, type: "sawtooth", vol: .08 }); noise(.3, .3, { f: 600, vol: .08 }); }
    },
    icekachang: { // brain-freeze shiver with snowflakes
      anim: [T("rotate(0)"), T("rotate(-4deg)"), T("rotate(4deg)"), T("rotate(-4deg)"), T("rotate(4deg)"), T("rotate(-2deg) scale(1.05)"), T("rotate(0)")], dur: 800, extra: "freeze",
      parts: { chars: ["snowflake"], n: 9, dist: 85, size: 15, spin: true },
      sound: () => arp([2093, 2637, 3136, 2637, 3520], .06, .3, { type: "triangle", vol: .06 })
    },
    kuehlapis: { // layers stack up like an accordion
      anim: [T("scaleY(1)"), T("scaleY(.6)"), T("scaleY(1.3)"), T("scaleY(.85)"), T("scaleY(1.1)"), T("scaleY(1)")], dur: 900, origin: "50% 90%",
      parts: { dots: ["#ffd8a8", "#c9844c", "#ffe8cc"], n: 10, dir: -90, spread: 140, dist: 70, square: true },
      sound: () => arp([523, 587, 659, 698, 784, 880, 988, 1047], .05, .1, { type: "triangle", vol: .1 })
    },
    chendol: { // jelly swirl with green drips
      anim: [T("rotate(0) scale(1)"), T("rotate(-12deg) scale(1.1,.92)"), T("rotate(12deg) scale(.95,1.06)"), T("rotate(-6deg)"), T("rotate(0) scale(1)")], dur: 900,
      parts: { dots: ["#5cb85c", "#8fd18f"], n: 10, dir: 90, spread: 140, dist: 60, gravity: 40, size: 12 },
      sound: () => { note(800, 0, .12, { to: 400, vol: .14 }); note(600, .18, .14, { to: 300, vol: .14 }); }
    },
    avocado: { // peekaboo: hides, then pops up big
      anim: [T("scale(1)"), T("scale(.6,.4) translateY(40px)"), T("scale(.6,.4) translateY(40px)"), T("scale(1.25) translateY(-6px)"), T("scale(1)")], dur: 1000,
      parts: { chars: ["heartGreen"], n: 6, dir: -90, spread: 120, dist: 80, size: 16 },
      sound: () => { note(784, .35, .15, { type: "triangle", vol: .14 }); note(1047, .5, .3, { type: "triangle", vol: .14 }); }
    },
    planet: { // takes off on a little orbit
      anim: [T("translate(0,0) rotate(0)"), T("translate(28px,-14px) rotate(90deg) scale(.9)"), T("translate(0,-28px) rotate(180deg) scale(.8)"), T("translate(-28px,-14px) rotate(270deg) scale(.9)"), T("translate(0,0) rotate(360deg)")], dur: 1400, easing: "ease-in-out",
      parts: { chars: ["star", "planet", "sparkle"], n: 8, dist: 100, size: 14, spin: true },
      sound: () => note(220, 0, 1.2, { to: 880, vib: 6, vol: .1 })
    }
    ,
    /* ---------- Sec 3 critters ---------- */
    capybara: { // slow, chill nod in the hot spring
      anim: [T("rotate(0) translateY(0)"), T("rotate(-6deg) translateY(4px)"), T("rotate(5deg) translateY(4px)"), T("rotate(-3deg) translateY(2px)"), T("rotate(0) translateY(0)")], dur: 1600, easing: "ease-in-out",
      parts: { chars: ["steam", "orange"], n: 6, dir: -90, spread: 70, dist: 70, size: 16, stagger: 90 },
      sound: () => { note(196, 0, .5, { type: "sine", vol: .16, att: .08 }); note(247, .35, .6, { type: "sine", vol: .12, att: .1 }); noise(.1, .5, { f: 500, to: 300, vol: .05, filter: "lowpass" }); }
    },
    axolotl: { // gill flutter wiggle
      anim: [T("skewX(0)"), T("skewX(10deg) scale(1.05)"), T("skewX(-10deg)"), T("skewX(8deg) scale(1.05)"), T("skewX(-6deg)"), T("skewX(0)")], dur: 900,
      parts: { dots: ["#d6f0ff", "#bfe6ff", "#fff"], n: 10, dir: -90, spread: 80, dist: 90, size: 14, stagger: 40 },
      sound: () => [0, .08, .16, .24].forEach((t, i) => note(500 + i * 160, t, .1, { to: 900 + i * 200, type: "sine", vol: .12 }))
    },
    redpanda: { // surprised stand-up, arms in the air, twice
      anim: [T("scale(1)"), T("scale(.9,1.25) translateY(-8px)"), T("scale(1)"), T("scale(.9,1.25) translateY(-8px)"), T("scale(1)")], dur: 900, origin: "50% 100%",
      parts: { chars: ["exclaim", "leaf"], n: 5, dir: -90, spread: 90, dist: 70, size: 16 },
      sound: () => { note(880, 0, .12, { to: 1320, type: "triangle", vol: .14 }); note(880, .45, .12, { to: 1480, type: "triangle", vol: .14 }); }
    },
    penguin: { // waddle waddle, then a belly slide
      anim: [T("rotate(0)"), T("rotate(-12deg) translateX(-6px)"), T("rotate(12deg) translateX(6px)"), T("rotate(-12deg) translateX(-6px)"), T("rotate(0)"), T("rotate(-80deg) translateX(30px)"), T("rotate(-80deg) translateX(-10px)"), T("rotate(0)")], dur: 1500, origin: "50% 90%",
      parts: { chars: ["snowflake", "drop"], n: 8, dir: 0, spread: 120, dist: 70, size: 13, gravity: 20 },
      sound: () => { [0, .18, .36].forEach((t) => note(560, t, .09, { to: 420, type: "square", vol: .06 })); noise(.6, .5, { f: 2500, to: 800, vol: .08 }); }
    },
    otter: { // floats on its back and spins
      anim: [T("rotate(0)"), T("rotate(-90deg) translateY(-6px)"), T("rotate(-270deg) translateY(-6px)"), T("rotate(-360deg)")], dur: 1300, easing: "ease-in-out", origin: "50% 55%",
      parts: { dots: ["#8fd3ff", "#c6ebff", "#fff"], n: 12, dist: 80, gravity: 30 },
      sound: () => { noise(0, .35, { f: 1500, to: 600, vol: .1 }); [.5, .65].forEach((t) => noise(t, .06, { f: 3000, q: 3, vol: .12 })); }
    },
    corgi: { // zoomies!
      anim: [T("translateX(0)"), T("translateX(-26px) rotate(-10deg)"), T("translateX(26px) rotate(10deg)"), T("translateX(-20px) rotate(-8deg)"), T("translateX(16px) rotate(6deg)"), T("translateX(0)")], dur: 1000, easing: "ease-in-out",
      parts: { chars: ["wind", "paw"], n: 6, dir: 180, spread: 140, dist: 70, size: 15, stagger: 60 },
      sound: () => { note(700, 0, .09, { to: 450, type: "square", vol: .07 }); note(760, .15, .09, { to: 480, type: "square", vol: .07 }); }
    },
    froggy: { // big leap
      anim: [T("translate(0,0)"), T("translate(0,6px) scale(1.15,.8)"), T("translate(10px,-60px) scale(.9,1.15)"), T("translate(0,0) scale(1.2,.8)"), T("translate(0,0)")], dur: 1000, origin: "50% 100%",
      parts: { chars: ["lotus", "drop"], n: 6, dir: -90, spread: 160, dist: 60, size: 15, y: .9 },
      sound: () => { for (let i = 0; i < 6; i++) note(150 + (i % 2) * 30, i * .035, .05, { type: "sawtooth", vol: .06 }); note(260, .5, .2, { to: 130, type: "triangle", vol: .12 }); }
    },
    hamster: { // cheeks puff up full of snacks
      anim: [T("scale(1)"), T("scale(1.35,.9)"), T("scale(1.3,.92)"), T("scale(1.35,.9) rotate(4deg)"), T("scale(1.3,.92) rotate(-4deg)"), T("scale(1)")], dur: 1100,
      parts: { chars: ["sunflower", "sparkle"], n: 7, dist: 75, size: 13, spin: true },
      sound: () => [0, .14, .28, .42].forEach((t) => noise(t, .07, { f: 2200, q: 4, vol: .1 }))
    },
    bunny: { // happy binky: jump with a twist
      anim: [T("translateY(0)"), T("translateY(-50px) rotate(-25deg) scale(1.05)"), T("translateY(-55px) rotate(25deg)"), T("translateY(0) scale(1.1,.9)"), T("translateY(0)")], dur: 900, origin: "50% 100%",
      parts: { chars: ["carrot", "heartPink"], n: 6, dir: -90, spread: 140, dist: 80, size: 15 },
      sound: () => note(300, 0, .3, { to: 1200, type: "sine", vol: .16 })
    },
    duckling: { // bob bob bob
      anim: [T("rotate(0)"), T("rotate(14deg) translateY(4px)"), T("rotate(0)"), T("rotate(14deg) translateY(4px)"), T("rotate(0)"), T("rotate(-14deg) translateY(4px)"), T("rotate(0)")], dur: 1000, origin: "50% 100%",
      parts: { chars: ["bubble", "heartYellow"], n: 6, dir: -90, spread: 100, dist: 70, size: 14 },
      sound: () => { note(620, 0, .14, { to: 420, type: "sawtooth", vol: .05 }); note(640, .22, .14, { to: 430, type: "sawtooth", vol: .05 }); }
    },
    seal: { // rocks and claps
      anim: [T("rotate(0)"), T("rotate(-10deg)"), T("rotate(10deg)"), T("rotate(-10deg)"), T("rotate(10deg)"), T("rotate(0)")], dur: 1000, origin: "50% 100%",
      parts: { chars: ["pop", "splash"], n: 6, dir: -90, spread: 120, dist: 75, size: 15 },
      sound: () => { note(330, 0, .18, { to: 260, type: "triangle", vol: .14 }); [.25, .4, .55].forEach((t) => noise(t, .05, { f: 2500, q: 2, vol: .14 })); }
    },
    hedgehog: { // curls into a ball and rolls
      anim: [T("translateX(0) rotate(0) scale(1)"), T("translateX(0) rotate(0) scale(.75)"), T("translateX(30px) rotate(360deg) scale(.75)"), T("translateX(-10px) rotate(540deg) scale(.75)"), T("translateX(0) rotate(720deg) scale(1)")], dur: 1400, origin: "50% 62%",
      parts: { chars: ["autumnLeaf", "mushroom"], n: 6, dir: 0, spread: 180, dist: 60, size: 14 },
      sound: () => { noise(0, .9, { f: 300, to: 200, vol: .08, filter: "lowpass" }); note(660, .95, .12, { to: 990, type: "triangle", vol: .14 }); }
    },
    koala: { // sleepy sway and a yawn
      anim: [T("rotate(0)"), T("rotate(-8deg) scale(1.02)"), T("rotate(8deg)"), T("rotate(-5deg) scale(1.04,.96)"), T("rotate(0)")], dur: 1800, easing: "ease-in-out", origin: "50% 100%",
      parts: { chars: ["zzz", "herb"], n: 5, dir: -60, spread: 50, dist: 80, size: 16, stagger: 150 },
      sound: () => note(520, 0, .9, { to: 260, type: "sine", vol: .14, att: .15 })
    },
    panda: { // forward roly-poly
      anim: [T("translate(0,0) rotate(0)"), T("translate(20px,-20px) rotate(180deg)"), T("translate(0,0) rotate(360deg)"), T("translate(0,0) scale(1.1,.9) rotate(360deg)"), T("rotate(360deg)")], dur: 1100,
      parts: { chars: ["bamboo", "leaf"], n: 6, dist: 70, size: 15, spin: true },
      sound: () => { note(220, 0, .15, { type: "triangle", vol: .16 }); note(165, .55, .25, { type: "triangle", vol: .18 }); note(660, .7, .2, { type: "sine", vol: .1 }); }
    },
    sloth: { // the slowest little wave
      anim: [T("rotate(0)"), T("rotate(-12deg)"), T("rotate(-12deg)"), T("rotate(0)")], dur: 2200, easing: "ease-in-out", origin: "50% 100%",
      parts: { chars: ["herb", "hibiscus"], n: 4, dir: -90, spread: 60, dist: 50, size: 15, dur: 1800, stagger: 250 },
      sound: () => note(330, 0, 1.4, { to: 196, type: "sine", vol: .14, att: .3, vib: 4 })
    },
    jellyfish: { // pulse and float up
      anim: [T("translateY(0) scale(1)"), T("translateY(4px) scale(1.2,.8)"), T("translateY(-30px) scale(.85,1.15)"), T("translateY(-24px) scale(1.15,.85)"), T("translateY(-40px) scale(.9,1.1)"), T("translateY(0) scale(1)")], dur: 1600, easing: "ease-in-out",
      parts: { dots: ["#e7deff", "#d4c4ff", "#fff"], n: 12, dir: 90, spread: 100, dist: 70, size: 12, stagger: 40 },
      sound: () => note(260, 0, 1, { to: 620, vib: 5, type: "sine", vol: .14 })
    },
    octopus: { // wavy tentacle dance
      anim: [T("skewX(0) rotate(0)"), T("skewX(-12deg) rotate(4deg)"), T("skewX(12deg) rotate(-4deg)"), T("skewX(-10deg)"), T("skewX(10deg)"), T("skewX(0)")], dur: 1200, easing: "ease-in-out", origin: "50% 40%",
      parts: { chars: ["heartPurple", "bubble"], n: 8, dist: 80, size: 14 },
      sound: () => arp([392, 494, 587, 494, 392, 587], .1, .12, { type: "sine", vol: .13 })
    },
    whale: { // big spout!
      anim: [T("scale(1)"), T("scale(1.12,.86)"), T("scale(.94,1.1) translateY(-6px)"), T("scale(1)")], dur: 1000, origin: "50% 100%",
      parts: { dots: ["#8fd3ff", "#bfe6ff", "#e6f6ff"], n: 16, dir: -90, spread: 50, dist: 110, gravity: 60, size: 14, y: .2 },
      sound: () => { noise(.15, .6, { f: 600, to: 3000, vol: .1 }); note(140, 0, .9, { to: 110, vib: 3, type: "sine", vol: .14, att: .2 }); }
    },
    turtle: { // hides in its shell, then peeks out
      anim: [T("scale(1)"), T("scale(1.05,.6)"), T("scale(1.05,.6)"), T("scale(1.05,.6) rotate(3deg)"), T("scale(.95,1.12)"), T("scale(1)")], dur: 1400, origin: "50% 100%",
      parts: { chars: ["wave", "sparkle"], n: 6, dir: -90, spread: 140, dist: 60, size: 14, stagger: 80 },
      sound: () => { note(196, 0, .25, { to: 147, type: "triangle", vol: .16 }); note(784, .85, .14, { to: 1175, type: "sine", vol: .14 }); }
    },
    owl: { // head swivel and blink
      anim: [T("scaleX(1)"), T("scaleX(-1)"), T("scaleX(-1) rotate(8deg)"), T("scaleX(1)"), T("scaleX(1) scale(1,.9)"), T("scaleX(1)")], dur: 1300, easing: "ease-in-out",
      parts: { chars: ["moon", "star"], n: 6, dir: -90, spread: 120, dist: 80, size: 13 },
      sound: () => { note(392, 0, .3, { to: 370, vol: .16, att: .05 }); note(392, .4, .45, { to: 349, vol: .16, att: .05 }); }
    },
    fox: { // crouch and pounce
      anim: [T("translate(0,0)"), T("translate(0,8px) scale(1.1,.8)"), T("translate(18px,-46px) rotate(20deg)"), T("translate(30px,0) rotate(60deg) scale(1.1,.85)"), T("translate(0,0)")], dur: 1100, origin: "50% 100%",
      parts: { chars: ["maple", "snowflake"], n: 7, dir: -60, spread: 120, dist: 70, size: 14, y: .9 },
      sound: () => { note(900, 0, .07, { to: 1400, type: "triangle", vol: .12 }); note(950, .1, .07, { to: 1500, type: "triangle", vol: .12 }); noise(.45, .2, { f: 1000, to: 300, vol: .08 }); }
    },
    bee: { // buzzy figure-of-eight
      anim: [T("translate(0,0)"), T("translate(22px,-16px) rotate(10deg)"), T("translate(0,-6px)"), T("translate(-22px,-16px) rotate(-10deg)"), T("translate(0,0)")], dur: 1100, easing: "ease-in-out",
      parts: { chars: ["daisy", "honey"], n: 6, dist: 80, size: 15 },
      sound: () => note(220, 0, 1, { to: 260, type: "sawtooth", vib: 28, vol: .05 })
    },
    kitty: { // big stretch, then a loaf
      anim: [T("scale(1)"), T("scale(1.3,.8)"), T("scale(1.3,.8) rotate(-4deg)"), T("scale(.92,1.08)"), T("scale(1.05,.95)"), T("scale(1)")], dur: 1300, origin: "50% 100%",
      parts: { chars: ["hearts", "fish"], n: 6, dir: -90, spread: 100, dist: 70, size: 14 },
      sound: () => { note(700, 0, .35, { to: 1050, type: "triangle", vol: .1 }); note(1050, .2, .25, { to: 650, type: "triangle", vol: .1 }); noise(.5, .7, { f: 120, q: .5, vol: .12, filter: "lowpass" }); }
    },
    dragon: { // flap flap, then a puff of rainbow sparkles
      anim: [T("translateY(0) scale(1)"), T("translateY(-14px) scale(1.06,.94)"), T("translateY(0) scale(.96,1.04)"), T("translateY(-14px) scale(1.06,.94)"), T("translateY(0) scale(1.15,.9)"), T("translateY(0) scale(1)")], dur: 1200,
      parts: { chars: ["sparkle", "rainbow", "dizzy"], n: 12, dir: -90, spread: 180, dist: 110, size: 15, stagger: 30 },
      sound: () => { note(300, 0, .35, { to: 180, type: "sawtooth", vol: .05 }); arp([784, 988, 1175, 1568], .08, .2, { type: "triangle", vol: .12 }); }
    }
  };
  const fallback = { anim: [T("scale(1)"), T("scale(1.3,.7)"), T("scale(.85,1.2)"), T("scale(1)")], dur: 500, parts: { dots: ["#ffd9e2", "#bde0fe"], n: 8 }, sound: () => note(520, 0, .1) };

  const busy = new WeakSet();
  /* play a squishy's reaction on its <svg> */
  function play(q, svgEl) {
    const r = R[q.id] || fallback;
    if (soundOn()) {
      try {
        const c = ac();
        if (c.state !== "running") c.resume().then(() => r.sound()).catch(() => {});  // browsers may start audio paused
        else r.sound();
      } catch (e) { /* audio blocked */ }
    }
    if (busy.has(svgEl)) return;
    busy.add(svgEl);
    svgEl.style.transformOrigin = r.origin || "50% 85%";
    if (r.extra === "freeze") svgEl.animate([{ filter: "none" }, { filter: "hue-rotate(160deg) saturate(1.6)" }, { filter: "none" }], { duration: r.dur });
    const a = svgEl.animate(r.anim, { duration: r.dur, easing: r.easing || "ease-out" });
    a.onfinish = a.oncancel = () => busy.delete(svgEl);
    particles(svgEl, r.parts);
  }

  window.SQUISH.play = play;
})();
