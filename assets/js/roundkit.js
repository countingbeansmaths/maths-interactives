/* Round-based game frame (used by the Sec 3 games). Builds the start, play and end screens,
   runs 10 rounds (Solo for stars, or Red vs Blue taking turns), a timer for each round,
   feedback with a worked solution after every answer, and a review at the end.
   Needs common.js (MI), squishies.js (SQUISH) and gamekit.js (GK).

   RK.start({
     game, icon, name, pitch,          // squishy id and start-screen text
     levels: [{ id, name, desc, ... }],
     time: 60, teamTime: 60,           // seconds for each round
     rounds: 10, stars: [5, 7, 9],     // correct answers needed for 1, 2, 3 stars
     help: "rules line under the stage",
     makeRound(level, ctx) -> round    // ctx: { index, mode, submit() }
   })
   round = {
     prompt,                           // html for the question bar
     short,                            // optional shorter prompt for the review
     mount(el),                        // draw the interactive stage
     auto,                             // true: the round calls ctx.submit() itself (no Check button)
     check() -> { ok } | { retry: "message" },
     solution() -> { lines: [html], reason: html },
     lock(ok)                          // optional: freeze the stage after answering
   } */
(function () {
  const $ = (id) => document.getElementById(id);
  const MINUS = "−";

  /* ---------- number helpers ---------- */
  function group(intStr) { return intStr.length >= 5 ? intStr.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : intStr; }
  /* format a number: dp = max decimal places (trailing zeros dropped); fixed = keep them */
  function num(x, dp = 4, fixed = false) {
    if (!isFinite(x)) return "?";
    let s = Math.abs(x).toFixed(dp);
    if (!fixed && s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
    const [i, d] = s.split(".");
    const neg = x < 0 && +s !== 0;
    return (neg ? MINUS : "") + group(i) + (d ? "." + d : "");
  }
  function parse(s) {
    s = String(s).trim().replace(/[−–]/g, "-").replace(/[\s,  ]/g, "");
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return +s;
  }
  const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol + 1e-9 * Math.abs(b);
  const m = (v) => `<i class="m">${v}</i>`;
  const sup = (n) => `<sup>${String(n).replace("-", MINUS)}</sup>`;
  const sf = (a, n) => `${num(a, 3)} × 10${sup(n)}`;
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const signed = (c) => (c < 0 ? ` ${MINUS} ${num(-c)}` : ` + ${num(c)}`); // " + 3" or " − 3"

  /* ---------- small widgets ---------- */
  /* number box; returns { el, value() (NaN if empty/bad), set(v), lock() } */
  function input(host, o = {}) {
    const w = document.createElement("div"); w.className = "rk-inrow";
    w.innerHTML = `${o.before ? `<span class="rk-lbl">${o.before}</span>` : ""}<input class="rk-in" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="${o.placeholder || "?"}">${o.unit ? `<span class="rk-unit">${o.unit}</span>` : ""}`;
    host.appendChild(w);
    const inp = w.querySelector("input");
    return { el: inp, value: () => parse(inp.value), raw: () => inp.value.trim(), lock: (ok) => { inp.disabled = true; inp.classList.add(ok ? "right" : "wrong"); } };
  }
  /* choice buttons; returns { value(), lock(correctIndex) } */
  function choices(host, opts, o = {}) {
    const w = document.createElement("div"); w.className = "rk-choices" + (o.cls ? " " + o.cls : "");
    w.innerHTML = opts.map((t, i) => `<button class="rk-ch" data-i="${i}">${t}</button>`).join("");
    host.appendChild(w);
    let pick = -1, locked = false;
    w.onclick = (e) => {
      const b = e.target.closest(".rk-ch"); if (!b || locked) return;
      pick = +b.dataset.i; MI.sound("pop");
      w.querySelectorAll(".rk-ch").forEach((x) => x.classList.toggle("on", x === b));
      o.onPick && o.onPick(pick);
    };
    return {
      value: () => pick,
      lock: (right) => { locked = true; w.querySelectorAll(".rk-ch").forEach((x, i) => { x.disabled = true; if (i === right) x.classList.add("right"); else if (i === pick) x.classList.add("wrong"); }); }
    };
  }

  /* ---------- the frame ---------- */
  function start(cfg) {
    const N = cfg.rounds || 10, STARS = cfg.stars || [5, 7, 9];
    $("rk").innerHTML = `
      <section class="screen" id="scrStart">
        <div class="start-hero">
          <h1>${cfg.name}</h1>
          <p>${cfg.pitch}</p>
          <a class="sq-link" id="sqLink" href="${document.body.dataset.root || ""}squishies.html"></a>
        </div>
        <div class="pick-title">1. Choose a mode</div>
        <div class="opts" id="modeOpts"></div>
        <div class="pick-title">2. Choose a level</div>
        <div class="opts" id="levelOpts"></div>
        <div class="go-row"><button class="btn big game" id="goBtn">Start ▶</button></div>
      </section>
      <section class="screen" id="scrPlay" hidden>
        <div class="hud">
          <div class="teams" id="teamHud" hidden>
            <div class="team red" id="tRed"><small>RED</small><span>0</span></div>
            <div class="team blue" id="tBlue"><small>BLUE</small><span>0</span></div>
          </div>
          <div class="pill" id="scorePill"><small>Score</small><span id="rkScore">0</span></div>
          <div class="pill"><small>Round</small><span id="rkRound">1</span></div>
          <div class="pill" id="streakPill"><small>Streak</small><span id="rkStreak">0</span></div>
          <div class="timer">
            <div class="t"><span>Time</span><span id="timeLeft"></span></div>
            <div class="track"><div class="fill" id="timeFill" style="width:100%"></div></div>
          </div>
          <button class="btn ghost" id="quitBtn">End</button>
        </div>
        <div class="rk-turn"><span class="turn-banner" id="turnBanner" hidden></span></div>
        <div class="rk-prompt" id="rkPrompt"></div>
        <div class="rk-stage" id="rkStage"></div>
        <div class="rk-bar"><button class="btn big game" id="rkCheck">Check ✓</button><button class="btn big game" id="rkNext" hidden>Next ▶</button></div>
        <div id="rkFb"></div>
        ${cfg.help ? `<div class="rk-help">${cfg.help}</div>` : ""}
      </section>
      <section class="screen end" id="scrEnd" hidden>
        <h1 id="endTitle"></h1>
        <div id="endStats"></div>
        <div class="end-btns"><button class="btn big game" id="againBtn">Play again</button><button class="btn big ghost" id="menuBtn">Change level</button></div>
        <div id="reviewWrap"></div>
      </section>`;

    let st = null, timer = null, last = 0;

    function begin(mode, level) {
      st = { mode, level, i: 0, n: N, score: 0, red: 0, blue: 0, turn: "red", right: 0, streak: 0, best: 0, log: [], over: false, locked: false };
      $("teamHud").hidden = mode !== "team";
      $("scorePill").hidden = mode === "team";
      $("streakPill").hidden = mode === "team";
      GK.show("scrPlay");
      nextRound();
      clearInterval(timer); last = performance.now(); timer = setInterval(tick, 200);
    }

    function nextRound() {
      if (st.i >= st.n) return end();
      st.turn = st.i % 2 ? "blue" : "red";
      st.locked = false;
      st.round = cfg.makeRound(st.level, { index: st.i, mode: st.mode, submit: () => submit(false) });
      $("rkPrompt").innerHTML = st.round.prompt;
      const stage = $("rkStage"); stage.innerHTML = "";
      st.round.mount(stage);
      $("rkFb").innerHTML = "";
      $("rkCheck").hidden = !!st.round.auto;
      $("rkNext").hidden = true;
      st.time = st.total = st.mode === "solo" ? cfg.time || 60 : cfg.teamTime || cfg.time || 60;
      paint();
      const f = stage.querySelector("input:not([disabled])");
      if (f && matchMedia("(pointer: fine)").matches) f.focus();
    }

    function paint() {
      $("rkScore").textContent = st.score;
      $("rkRound").textContent = `${Math.min(st.locked ? st.i : st.i + 1, st.n)} / ${st.n}`;
      $("rkStreak").textContent = st.streak ? `${st.streak}` : "0";
      GK.teamHUD(st);
      const b = $("turnBanner"); b.hidden = st.mode !== "team";
      if (st.mode === "team") { b.className = "turn-banner " + st.turn; b.textContent = `${GK.teamName(st.turn)}'s turn`; }
      paintTimer();
    }
    function paintTimer() {
      $("timeLeft").textContent = Math.ceil(st.time) + "s";
      $("timeFill").style.width = (100 * st.time / st.total) + "%";
      $("timeFill").classList.toggle("low", st.time <= 10);
    }
    function tick() {
      const now = performance.now(), dt = (now - last) / 1000; last = now;
      if (!st || st.over || st.locked || $("scrPlay").hidden) return;
      const before = Math.ceil(st.time);
      st.time = Math.max(0, st.time - dt); paintTimer();
      if (st.time <= 5 && Math.ceil(st.time) !== before) MI.sound("tick");
      if (st.time <= 0) submit(true);
    }

    function submit(timeout) {
      if (!st || st.locked || st.over) return;
      let res;
      if (timeout) res = { ok: false };
      else {
        res = st.round.check();
        if (!res) return;
        if (res.retry) { MI.toast(res.retry); return; }
      }
      st.locked = true;
      st.round.lock && st.round.lock(res.ok);
      const sol = st.round.solution();
      let pts = 0;
      if (res.ok) {
        pts = 10 + Math.round(5 * st.time / st.total);
        st.right++; st.streak++; st.best = Math.max(st.best, st.streak);
        if (st.mode === "solo") st.score += pts; else st[st.turn] += pts;
        MI.sound("good"); GK.burst($("rkPrompt"), 12); GK.popText($("rkPrompt"), "+" + pts);
      } else {
        st.streak = 0; MI.sound("bad");
        $("rkStage").classList.remove("shake"); void $("rkStage").offsetWidth; $("rkStage").classList.add("shake");
      }
      const head = res.ok ? `✓ Correct! +${pts}` : timeout ? "Time's up!" : "✗ Not quite";
      $("rkFb").innerHTML = `<div class="feedback-box ${res.ok ? "good" : "bad"}"><div class="head">${head}${res.note ? ` <span style="font-weight:600">${res.note}</span>` : ""}</div>
        ${(sol.lines || []).map((l) => `<div class="line">${l}</div>`).join("")}
        ${sol.reason ? `<div class="reason">${sol.reason}</div>` : ""}</div>`;
      st.log.push({ prompt: st.round.short || st.round.prompt, ok: res.ok, lines: sol.lines || [], team: st.turn });
      st.i++;
      $("rkCheck").hidden = true;
      const nb = $("rkNext"); nb.hidden = false; nb.textContent = st.i >= st.n ? "See results ▶" : "Next ▶";
      paint();
      setTimeout(() => $("rkFb").scrollIntoView({ block: "nearest", behavior: "smooth" }), 50);
    }

    function end() {
      if (!st || st.over) return;
      st.over = true; clearInterval(timer);
      const played = st.log.length;
      const review = played ? `<h2 style="margin-top:30px">Review</h2><div class="review">${st.log.map((r, k) => `
        <div class="card rk-rev ${r.ok ? "ok" : "no"}"><div class="rk-rev-h">${r.ok ? "✓" : "✗"} Round ${k + 1}${st.mode === "team" ? ` · ${r.team === "red" ? "<i class='tdot red'></i>" : "<i class='tdot blue'></i>"}` : ""}</div>
        <div class="rk-rev-q">${r.prompt}</div>${r.lines.map((l) => `<div class="line">${l}</div>`).join("")}</div>`).join("")}</div>` : "";
      if (st.mode === "solo") {
        const stars = st.right >= STARS[2] ? 3 : st.right >= STARS[1] ? 2 : st.right >= STARS[0] ? 1 : 0;
        GK.finish({ game: cfg.game, level: st.level.id, stars, title: stars === 3 ? "Amazing!" : stars ? "Well done!" : "Keep practising!",
          starNote: `★ ${STARS[0]} correct · ★★ ${STARS[1]} · ★★★ ${STARS[2]}.`,
          statsHTML: `<div class="pill"><small>Correct</small>${st.right} / ${st.n}</div><div class="pill"><small>Best streak</small>${st.best}</div><div class="pill"><small>Score</small>${st.score}</div>`,
          reviewHTML: review });
      } else {
        GK.finish({ title: st.red === st.blue ? "It's a draw!" : st.red > st.blue ? "<i class='tdot red'></i> Red team wins!" : "<i class='tdot blue'></i> Blue team wins!",
          statsHTML: `<div class="team red turn"><small>RED</small>${st.red}</div><div class="team blue turn"><small>BLUE</small>${st.blue}</div>`, reviewHTML: review });
      }
    }

    $("rkCheck").onclick = () => submit(false);
    $("rkNext").onclick = () => nextRound();
    $("quitBtn").onclick = () => { if (st && !st.over) { st.n = st.log.length; end(); } };
    document.addEventListener("keydown", (e) => {
      if ($("scrPlay").hidden || !st || st.over) return;
      if (e.key === "Enter") {
        e.preventDefault();
        if (st.locked) nextRound(); else if (!st.round.auto) submit(false);
      } else if (!st.locked && st.round.onKey) st.round.onKey(e);
    });

    GK.setup({
      game: cfg.game,
      modes: [
        { id: "solo", label: `Solo`, desc: `${N} rounds. Earn stars and unlock squishies.` },
        { id: "team", label: "<i class='tdot red'></i> Red vs <i class='tdot blue'></i> Blue", desc: `${N} rounds for the class. Teams take turns. Right answers score points.` }
      ],
      levels: cfg.levels, onStart: begin
    });
    return (window.__rk = { get st() { return st; }, submit, nextRound, end, cfg }); // __rk: for automated testing
  }

  window.RK = { start, num, parse, near, m, sup, sf, fr, signed, input, choices, MINUS };
})();
