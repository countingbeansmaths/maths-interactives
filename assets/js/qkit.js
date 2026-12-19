/* Question kit for action games (Sec 2 Ch 9-12 and later).
   One place for the Algebra Racers rules, so every game teaches the same way:
   - short questions: typed numbers, typed fractions, or buttons whose wrong options each name their mistake
   - one try per question; a wrong answer gets three layers of feedback:
       1. a known mistake for that question type, worked out from the question's own numbers
       2. otherwise a sense check (too big, too small, rounded too early...) and the key idea
       3. the full steps behind "Show me the steps"
   - then "Try a similar one" (new numbers, a little easier) up to 4 times, then "ask your teacher"
   - a correct answer earns a power-up; the one chosen last time is greyed out
   - the end report groups results by question type: Strengths and Areas for improvement
   Needs common.js (MI). */
(function () {
  const $ = (id) => document.getElementById(id);
  const MINUS = "−";
  const ic = (k) => `<svg class='ic' aria-hidden='true'><use href='#ic-${k}'/></svg>`;

  /* ---------- maths text helpers ---------- */
  const V = (l) => `<i class="m">${l}</i>`;
  const M = (s) => `<span class="mx">${s}</span>`;
  const fr = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  const steps = (lines) => lines.map((l) => `<div class="line">${l}</div>`).join("");
  const sq = (s) => `${s}<sup>2</sup>`;
  /* a number to at most dp decimal places, with thin-space thousands */
  function num(v, dp = 3) {
    if (!isFinite(v)) return String(v);
    let s = (+v.toFixed(dp)).toString();
    const neg = s[0] === "-"; if (neg) s = s.slice(1);
    let [a, b] = s.split(".");
    if (a.length > 4) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? MINUS : "") + a + (b ? "." + b : "");
  }
  function roundSF(v, sf) { if (v === 0) return 0; const p = sf - 1 - Math.floor(Math.log10(Math.abs(v))); const f = Math.pow(10, p); return Math.round(v * f) / f; }
  function roundDP(v, dp) { const f = Math.pow(10, dp); return Math.round(v * f) / f; }
  /* show a value rounded to the question's accuracy */
  function shown(spec, v) {
    if (spec.sf) { const r = roundSF(v, spec.sf), mag = Math.floor(Math.log10(Math.abs(r) || 1)); return num(r, Math.max(0, spec.sf - 1 - mag)); }
    if (spec.dp != null) return roundDP(v, spec.dp).toFixed(spec.dp);
    return num(v);
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (n, d) => { const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : fr(n, d); };
  const fracTxt = (n, d) => { const g = gcd(n, d) || 1; return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
  const plain = (h) => String(h).replace(/<[^>]+>/g, " ");

  /* ---------- reading typed answers ---------- */
  function readNum(raw) {
    const s = String(raw).replace(/[−–—]/g, "-").replace(/[\s,]/g, "").replace(/[^0-9.\-\/]/g, "");
    if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return { v: +s, txt: s };
    return null;
  }
  function readFrac(raw) {
    const s = String(raw).replace(/[−–—]/g, "-").replace(/\s+/g, "");
    let m = s.match(/^(-?\d+)\/(\d+)$/);
    if (m && +m[2] !== 0) return { n: +m[1], d: +m[2], v: +m[1] / +m[2], txt: `${m[1]}/${m[2]}`, isFrac: true };
    m = s.match(/^-?(\d+\.?\d*|\.\d+)$/);
    if (m) return { v: +s, txt: s, isFrac: false };
    return null;
  }
  const close = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

  /* ---------- judging ----------
     returns { ok } or { prompt } (a gentle nudge, no penalty) or { ok:false, val } */
  const isSlip = (q, v) => (q.slips || []).some((x) => x.val != null && Math.abs(x.val - v) <= 0.006 * Math.max(1, Math.abs(x.val)));
  function judgeNum(q, raw) {
    const r = readNum(raw); if (!r) return { prompt: "Type a number in the box." };
    const a = q.num, v = r.v;
    if (a.sf) {
      if (roundSF(v, a.sf) === roundSF(a.val, a.sf)) return { ok: true, v };
      if (a.alt != null && roundSF(v, a.sf) === roundSF(a.alt, a.sf)) return { prompt: "Close! It looks like you used the calculator's π key. Use π = 3.142, as the question says." };
      // one significant figure short (e.g. 16 for 16.5) is a rounding slip, not a maths mistake: nudge, no penalty
      const s1 = a.sf - 1; if (s1 >= 2 && close(v, roundSF(a.val, s1), 1e-9) && !isSlip(q, v)) return { prompt: `Give your answer correct to ${a.sf} significant figures.` };
      return { ok: false, v };
    }
    if (a.dp != null) {
      if (close(roundDP(v, a.dp), roundDP(a.val, a.dp), 1e-9)) return { ok: true, v };
      const s1 = a.dp - 1; if (s1 >= 0 && close(v, roundDP(a.val, s1), 1e-9) && !isSlip(q, v)) return { prompt: `Give your answer correct to ${a.dp} decimal place${a.dp > 1 ? "s" : ""}.` };
      return { ok: false, v };
    }
    if (close(v, a.val, a.tol || 1e-6)) return { ok: true, v };
    // a whole-number answer typed with too many rounding steps (e.g. 24.99 for 25) is still wrong
    return { ok: false, v };
  }
  function judgeFrac(q, raw) {
    const r = readFrac(raw); if (!r) return { prompt: "Type a fraction like 3/8, or a whole number such as 0 or 1." };
    const { n, d } = q.frac, val = n / d;
    if (r.isFrac) {
      if (close(r.v, val, 1e-9)) {
        if (gcd(r.n, r.d) !== 1 && r.n !== 0) return { prompt: `Right value. Now simplify your fraction: divide the top and bottom by ${gcd(r.n, r.d)}.` };
        return { ok: true, v: r.v };
      }
      return { ok: false, v: r.v, n: r.n, d: r.d };
    }
    if (close(r.v, val, 1e-9)) return { ok: true, v: r.v };
    if (Math.abs(r.v - val) < 0.006 && d !== 1) return { prompt: "Give your answer as a fraction in its simplest form." };
    return { ok: false, v: r.v };
  }

  /* layer 1 and layer 2 messages for a wrong typed answer */
  function diagnose(q, res) {
    const out = [], v = res.v;
    const eq = (x) => (q.num && (q.num.sf || q.num.dp != null)
      ? (q.num.sf ? roundSF(v, q.num.sf) === roundSF(x, q.num.sf) : close(roundDP(v, q.num.dp), roundDP(x, q.num.dp), 1e-9)) || close(v, x, 1e-6)
      : close(v, x, 1e-6));
    const slip = (q.slips || []).find((s) => s.val != null && isFinite(s.val) && eq(s.val) && !eq(q.num ? q.num.val : q.frac.n / q.frac.d));
    if (slip) out.push({ layer: 1, msg: slip.msg });
    if (!slip && q.frac && res.n != null) {
      // a fraction with the right top or the right bottom
      const { n, d } = q.frac, g = gcd(res.n, res.d), rn = res.n / g, rd = res.d / g;
      if (rd === d && rn !== n) out.push({ layer: 2, msg: `Your bottom number (the total) is right. Count the favourable outcomes again: there ${n === 1 ? "is" : "are"} ${n}.` });
      else if (rn === n && rd !== d) out.push({ layer: 2, msg: `Your top number is right. Check the bottom: it should be the <u>total</u> number of equally likely outcomes, ${d}.` });
    }
    if (!slip && q.sense) { const s = q.sense(v); if (s) out.push({ layer: 2, msg: s }); }
    if (!slip && q.frac && v > 1) out.push({ layer: 2, msg: `A probability can never be more than 1. The top of the fraction (favourable outcomes) can't be bigger than the bottom (all outcomes).` });
    if (!slip && q.frac && v < 0) out.push({ layer: 2, msg: `A probability can never be negative.` });
    if (!slip && q.num && !out.length) {
      const a = q.num.val, rel = Math.abs(v - a) / Math.max(1e-9, Math.abs(a));
      if (rel < 0.012 && rel > 0) out.push({ layer: 2, msg: `Very close, but not quite. Did you round too early? Keep the full value on your calculator until the last step, then round.` });
      else if (v > a) out.push({ layer: 2, msg: `Your answer is too big. Check each step against the key idea below.` });
      else out.push({ layer: 2, msg: `Your answer is too small. Check each step against the key idea below.` });
    }
    return out;
  }

  /* ---------- a session: one game's log of questions ---------- */
  function session(o = {}) {
    return { log: [], firstTry: 0, asked: 0, wrongTries: 0, streak: 0, lastPicks: [], team: o.team || null, turn: "red", scores: { red: 0, blue: 0 }, penalty: 0 };
  }

  /* the easiest of a few new questions of the same type */
  function qScore(q) { const t = plain(q.q); return (t.match(/\d+(\.\d+)?/g) || []).reduce((a, n) => a + Math.min(+n, 80) + (n.includes(".") ? 8 : 0), 0); }
  function similar(gen, old) {
    let best = null;
    for (let k = 0; k < 4; k++) { const c = gen(); if (plain(c.q) === plain(old.q)) continue; if (!best || qScore(c) < qScore(best)) best = c; }
    return best || gen();
  }
  const ansText = (q) => q.full != null ? q.full
    : q.num ? `${q.num.pre || ""}${shown(q.num, q.num.val)}${q.num.unit ? " " + q.num.unit : ""}`
    : q.frac ? frac(q.frac.n, q.frac.d)
    : q.opts[q.ans].t;

  /* shuffle MCQ options once (the generator lists the right one first unless keep) */
  function prepare(q) {
    // a mistake rule that happens to give the right answer can never fire: drop it
    const right = q.num ? q.num.val : q.frac ? q.frac.n / q.frac.d : null;
    if (right != null && q.slips) q.slips = q.slips.filter((x) => x.val == null || !isFinite(x.val) ? false : Math.abs(x.val - right) > 1e-9 * Math.max(1, Math.abs(right)));
    if (q.opts && q.ans == null) {
      const order = q.keep ? q.opts.map((_, i) => i) : MI.shuffle(q.opts.map((_, i) => i));
      q.opts = order.map((i) => q.opts[i]); q.ans = order.indexOf(0);
    }
    return q;
  }

  /* ---------- ask one question, with retries on similar ones ----------
     o: { S, host, gen, title, sub, badge, maxRounds, onShow(q), onWrong(), onDone({ ok, first, q }) } */
  function ask(o) {
    const S = o.S, host = o.host, maxR = o.maxRounds || 4;
    let q = prepare(o.gen()), round = 1, firstQ = q;
    S.asked++;
    host.hidden = false; host.classList.add("on");
    const teamTag = () => S.team ? `<span class="qk-turn ${S.turn}">${S.turn === "red" ? "Red" : "Blue"} team's turn</span>` : "";
    function paint() {
      window.QK.cur = q; // for automated testing
      o.onShow && o.onShow(q);
      const typed = q.num || q.frac;
      const box = q.frac
        ? `<input id="qkIn" class="frac-in" inputmode="text" autocomplete="off" placeholder="e.g. 3/8" aria-label="Your answer">`
        : `<input id="qkIn" inputmode="decimal" autocomplete="off" aria-label="Your answer">`;
      host.innerHTML = `<div class="qk-card">
        <div class="qk-head"><span class="qk-badge">${round > 1 ? ic("retry") : o.badge || "?"}</span><div><h2>${o.title}</h2><small>${q.kind} · ${round > 1 ? "A similar question with new numbers. Use the steps you just saw." : o.sub || ""}</small></div>${teamTag()}</div>
        <div class="qk-body${q.fig ? " has-fig" : ""}">${q.fig ? `<div class="qk-fig">${q.fig}</div>` : ""}<div class="qk-main">
          <div class="qk-q">${q.q}</div>
          ${typed ? `<div class="qk-ans">${q.num && q.num.pre ? `<span class="pre">${q.num.pre}</span>` : ""}${box}${q.num && q.num.unit ? `<span class="unit">${q.num.unit}</span>` : ""}<button class="btn big game" id="qkGo">Check ${ic("check")}</button></div>
                   ${q.num && (q.num.sf || q.num.dp != null) ? `<div class="qk-acc">Give your answer correct to ${q.num.sf ? `${q.num.sf} significant figures` : `${q.num.dp} decimal place${q.num.dp > 1 ? "s" : ""}`}.${q.pi ? " Use π = 3.142." : ""}</div>` : q.pi ? `<div class="qk-acc">Use π = 3.142.</div>` : ""}`
                : `<div class="qk-choices${q.prose ? " prose" : ""}">${q.opts.map((x, k) => `<button data-k="${k}">${x.t}</button>`).join("")}</div>`}
          <div class="qk-note" id="qkNote"></div>
        </div></div>
        <div id="qkFb"></div></div>`;
      if (typed) {
        const go = () => {
          const raw = $("qkIn").value; const res = q.frac ? judgeFrac(q, raw) : judgeNum(q, raw);
          if (res.prompt) { $("qkNote").innerHTML = res.prompt; $("qkIn").focus(); MI.sound("tick"); return; }
          verdict(res.ok, raw, null, res);
        };
        $("qkGo").onclick = go;
        $("qkIn").addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Enter") go(); });
        $("qkIn").addEventListener("keyup", (e) => e.stopPropagation());
        if (!matchMedia("(pointer: coarse)").matches) setTimeout(() => $("qkIn") && $("qkIn").focus(), 40);
      } else host.querySelectorAll(".qk-choices button").forEach((b) => (b.onclick = () => verdict(+b.dataset.k === q.ans, null, b)));
      host.scrollTop = 0;
      if (innerWidth < 760) host.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function lock() {
      host.querySelectorAll(".qk-choices button").forEach((b, k) => { b.disabled = true; if (k === q.ans) b.classList.add("right"); });
      if ($("qkIn")) { $("qkIn").disabled = true; $("qkGo").disabled = true; }
    }
    function verdict(ok, raw, btn, res) {
      lock();
      if (ok) {
        MI.sound("good");
        if ($("qkIn")) $("qkIn").classList.add("right");
        if (btn) btn.classList.add("right");
        const first = round === 1;
        if (first) { S.firstTry++; S.streak++; } else S.streak = 0;
        S.log.push({ q, ok: true, first });
        $("qkFb").innerHTML = `<div class="feedback-box good"><div class="head">${ic("check")} ${first ? "Right first time!" : "Correct!"}</div>${q.work}</div><div id="qkAfter"></div>`;
        return o.onDone({ ok: true, first, q, host });
      }
      MI.sound("bad"); S.wrongTries++; S.streak = 0; o.onWrong && o.onWrong();
      if (btn) btn.classList.add("wrong");
      if ($("qkIn")) { const el = $("qkIn"); el.classList.add("wrong"); }
      let why = [];
      if (btn) { const w = q.opts[+btn.dataset.k].why; if (w) why.push({ layer: 1, msg: w }); }
      else why = diagnose(q, res);
      const said = btn ? q.opts[+btn.dataset.k].t : M(String(raw).trim().replace(/-/g, MINUS));
      const more = round < maxR;
      S.log.push({ q, ok: false, miss: { said, why: why.map((w) => w.msg) }, gaveUp: !more });
      $("qkFb").innerHTML = `<div class="feedback-box bad qk-explain"><div class="head">Not quite.${btn ? "" : ` You wrote ${said}${q.num && q.num.unit ? " " + q.num.unit : ""}.`}</div>
          ${why.length ? `<ul class="qk-diag">${why.map((l) => `<li class="${l.layer === 1 ? "l1" : "l2"}"><span>${ic("cross")}</span><div>${l.msg}</div></li>`).join("")}</ul>` : ""}
          <div class="qk-hint"><b class="t">Key idea</b><div>${q.hint}</div></div>
          <button class="btn ghost qk-steps-btn" id="qkStepsBtn" type="button">${ic("book")} Show me the steps</button>
          <div class="qk-how" id="qkHow" hidden><b class="t">Steps</b>${q.work}<div class="qk-ansline">Correct answer: <b>${ansText(q)}</b></div></div>
          ${!more ? `<div class="qk-teacher">${ic("hand")} Put your hand up and ask your teacher about this one. You can carry on, but no power-up this time.</div>` : ""}</div>
        <div class="qk-next"><span>${more ? "Read the feedback, then try one like it with new numbers." : ""}</span>${more ? `<button class="btn big game" id="qkNew">Try a similar one ${ic("retry")}</button>` : `<button class="btn big game" id="qkOn">Carry on</button>`}</div>`;
      $("qkStepsBtn").onclick = () => { $("qkHow").hidden = false; $("qkStepsBtn").remove(); };
      if (more) $("qkNew").onclick = () => { q = prepare(similar(o.gen, q)); round++; paint(); };
      else $("qkOn").onclick = () => o.onDone({ ok: false, first: false, q, host });
      setTimeout(() => { const f = $("qkFb"); if (f) f.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 40);
    }
    paint();
    return { get q() { return q; } };
  }
  function close_(host) { host.hidden = true; host.classList.remove("on"); host.innerHTML = ""; }

  /* ---------- power-ups ----------
     PU: { key: { ico, name, desc } }; calls done([keys]) */
  function powers(S, host, PU, picks, prompt, done) {
    const rested = S.lastPicks || [], el = host.querySelector("#qkAfter") || host;
    el.innerHTML = `<div class="qk-pprompt">${prompt}</div><div class="qk-pups">${Object.entries(PU).map(([k, p]) => rested.includes(k)
      ? `<button data-p="${k}" class="rested" disabled title="You chose this last time. Pick a different one."><span class="i">${p.ico}</span><b>${p.name}</b><em>Chosen last time.<br>Try another!</em></button>`
      : `<button data-p="${k}"><span class="i">${p.ico}</span><b>${p.name}</b><small>${p.desc}</small></button>`).join("")}</div>`;
    let left = picks; const got = [];
    el.querySelectorAll(".qk-pups button:not(.rested)").forEach((b) => (b.onclick = () => {
      if (b.classList.contains("picked") || left <= 0) return;
      b.classList.add("picked"); got.push(b.dataset.p); MI.sound("pop"); left--;
      if (left <= 0) { S.lastPicks = got; setTimeout(() => done(got), 260); }
    }));
    setTimeout(() => { const p = el.querySelector(".qk-pups"); p && p.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 60);
  }
  /* a "carry on" button under the worked answer (no power-up, e.g. after a late correct answer in team play) */
  function carryOn(host, label, done) {
    const el = host.querySelector("#qkAfter") || host;
    el.innerHTML = `<div class="qk-next"><span></span><button class="btn big game" id="qkOn2">${label}</button></div>`;
    $("qkOn2").onclick = done; setTimeout(() => $("qkOn2") && $("qkOn2").focus(), 30);
  }

  /* ---------- end report: by question type ---------- */
  function report(S, o = {}) {
    const types = new Map();
    // group the log into questions: each question ends with a right answer or a give-up
    S.log.forEach((l) => {
      const t = types.get(l.q.kind) || { kind: l.q.kind, first: 0, later: 0, open: 0, misses: [], n: 0 };
      if (l.ok) { t.n++; l.first ? t.first++ : t.later++; }
      else { t.misses.push(l); if (l.gaveUp) { t.n++; t.open++; } }
      types.set(l.q.kind, t);
    });
    const all = [...types.values()];
    const strengths = all.filter((t) => t.first && t.first / t.n >= .6);
    const afi = all.filter((t) => t.misses.length).sort((a, b) => b.misses.length - a.misses.length);
    const strHTML = strengths.length
      ? `<div class="chips">${strengths.map((t) => `<span class="chip">${ic("check")} <b>${t.kind}</b> · ${t.first} of ${t.n} right first time</span>`).join("")}</div>`
      : `<p class="muted">No question type was mostly right first time yet. Keep going: read the feedback and try again!</p>`;
    const afiHTML = afi.length ? afi.map((t) => {
      const m = t.misses[0], mi = m.miss || {}, q = m.q;
      const fixed = t.later ? `You got ${t.later === 1 ? "a similar one" : `${t.later} similar ones`} right afterwards.` : "";
      const open = t.open ? `${t.open === 1 ? "One question" : `${t.open} questions`} still not right: ask your teacher about ${t.open === 1 ? "it" : "them"}.` : "";
      return `<div class="afi-card">
        <div class="afi-head"><b>${ic("target")} ${t.kind}</b><span>${t.misses.length} wrong ${t.misses.length === 1 ? "try" : "tries"} · ${t.first} right first time</span></div>
        <div class="afi-status">${[fixed, open].filter(Boolean).join(" ")}</div>
        ${mi.why && mi.why.length ? `<div class="afi-row"><b>Your mistake</b><ul>${mi.why.map((w) => `<li>${w}</li>`).join("")}</ul></div>` : ""}
        <div class="afi-row"><b>Remember</b><div>${q.hint}</div></div>
        <details><summary>See the worked example</summary>
          <div class="afi-ex">${q.fig ? `<div class="qk-fig small">${q.fig}</div>` : ""}<div>${q.q}</div>${mi.said ? `<div class="muted">You answered: ${mi.said}</div>` : ""}${q.work}<div>Correct answer: <b>${ansText(q)}</b></div></div>
        </details></div>`;
    }).join("") : `<p class="muted">Nothing to fix this time. Every question was right first time. Try a harder level next!</p>`;
    return `<h2 style="margin-top:30px">${o.title || "Your report"}</h2><div class="rep">
      <div class="rep-top">${o.top || ""}</div>
      <div class="rep-sec good"><h3>${ic("check")} Strengths</h3>${strHTML}</div>
      <div class="rep-sec afi"><h3>${ic("target")} Areas for improvement</h3>${afiHTML}</div></div>`;
  }
  const starsFor = (first, total) => { const f = first / total; return f >= .85 ? 3 : f >= .65 ? 2 : f >= .4 ? 1 : 0; };

  window.QK = { V, M, fr, steps, sq, num, roundSF, roundDP, shown, gcd, frac, fracTxt, plain, ic, MINUS,
    readNum, readFrac, judgeNum, judgeFrac, diagnose, session, similar, ask, close: close_, powers, carryOn, report, starsFor, ansText, prepare };
})();
