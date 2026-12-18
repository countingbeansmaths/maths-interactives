/* =====================================================================
   QUICK CHECK — graded questions with fresh numbers on every retry.

   A page calls  QZ.mount(element, [gen1, gen2, gen3])
   Each gen() returns a new question every time it is called:
     { q: "question",  a: answer,  w: "worked solution" }
   Text may use {x} for an italic letter and [[top|bottom]] for a fraction.

   Answer kinds (a):
     { num: 13.5, pre: "$", unit: "cm", tol: 0.01 }   typed number (fractions like 5/12 are fine)
     { expr: "3p + 5" }                               typed algebra, checked by substituting values
     { mcq: ["right", "wrong", ...] }                 first option is correct; options are shuffled
     { mcq: ["Yes", "No"], ans: 1, keep: true }       or say which option is correct and keep the order
     num answers may give rel: 0.005 to accept answers rounded to 3 significant figures
     { parts: [{ label: "Gradient", num: -3 }, { label: "{y}-intercept", expr: "9" }] }
   ===================================================================== */
(function () {
  /* ---------- formatting helpers ---------- */
  /* whole expressions such as 3{x} − 5 = 7 are set in the maths font, not just the letters */
  const TOK = String.raw`(?:\d+(?:\.\d+)?|\{[A-Za-z]{1,4}\}|[()])[²³°]?`;
  const RUN = new RegExp(`−?${TOK}(?: ?(?:[+−×÷=≤≥≠≈] ?)?−?${TOK})*`, "g");
  const wrapMath = (s) => s.replace(RUN, (m) => {
    const has = (re) => re.test(m), open = (m.match(/\(/g) || []).length, close = (m.match(/\)/g) || []).length;
    return open === close && ((has(/\{/) && has(/[\d+−×÷=≤≥≠≈]/)) || has(/[\d)] ?[+−×÷=≤≥≠≈] ?[−(\d{]/)) ? `<span class="mx">${m}</span>` : m;
  });
  const fmt = (s) => wrapMath(String(s))
    .replace(/\[\[(.+?)\|(.+?)\]\]/g, '<span class="frac"><span>$1</span><span>$2</span></span>')
    .replace(/\{([A-Za-z]{1,4})\}/g, '<i class="m">$1</i>');
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* number → text: up to dp decimal places, trailing zeros dropped, proper minus sign */
  const n = (x, dp = 2) => { const v = +(+x).toFixed(dp); return (v < 0 ? "−" : "") + Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: dp }).replace(/,/g, " "); };
  const money = (x) => (x < 0 ? "−$" : "$") + Math.abs(x).toFixed(2);
  /* linear terms: lin([[3,"x"],[-5,""]]) → "3{x} − 5" */
  const lin = (terms) => {
    let s = "";
    terms.filter(([c]) => c !== 0).forEach(([c, v], i) => {
      const a = Math.abs(c), body = v ? (a === 1 ? "" : n(a)) + `{${v}}` : n(a);
      s += i === 0 ? (c < 0 ? "−" : "") + body : (c < 0 ? " − " : " + ") + body;
    });
    return s || "0";
  };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  /* the same terms as plain text for the answer checker: plain([[3,"x"],[-5,""]]) → "+3*x-5" */
  const plain = (terms) => terms.filter(([c]) => c !== 0).map(([c, v]) => (c < 0 ? "-" : "+") + Math.abs(c) + (v ? "*" + v : "")).join("") || "0";
  /* a small table: tbl([["Time", "Frequency"], ["0–10", 3]]) */
  const tbl = (rows) => `<table class="tbl c" style="max-width:360px;margin-top:8px">${rows.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join("")}</tr>`).join("")}</table>`;
  const nz = (a, b) => { let v; do { v = R(a, b); } while (v === 0); return v; };
  /* simplest fraction as [[p|q]] markup, or a whole number */
  const frac = (p, q) => { const g = gcd(p, q); p /= g; q /= g; if (q < 0) { p = -p; q = -q; } return q === 1 ? n(p) : `${p < 0 ? "−" : ""}[[${Math.abs(p)}|${q}]]`; };

  /* ---------- reading what the student typed ---------- */
  const clean = (s) => String(s).replace(/[−–—]/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  function parseNum(s) {
    s = clean(s).replace(/^[a-zA-Z]+=/, "").replace(/[$°%]/g, "").replace(/,/g, "").replace(/[a-zA-Z²³/]*$/, (m) => (/^\/\d/.test(m) ? m : ""));
    const f = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
    if (f) return +f[1] / +f[2];
    return /^-?\d*\.?\d+$/.test(s) ? +s : NaN;
  }
  /* tiny expression evaluator: numbers, single-letter variables, + - * / ^, brackets, implicit × */
  function evalExpr(src, vars) {
    const t = clean(src).match(/\d*\.?\d+|[a-zA-Z]|[-+*/^()]/g);
    if (!t || t.join("") !== clean(src)) throw 0;
    let i = 0;
    const peek = () => t[i], next = () => t[i++];
    const atomStart = (k) => k !== undefined && (/^[\d.a-zA-Z(]/.test(k));
    function expr() { let v = term(); while (peek() === "+" || peek() === "-") v = next() === "+" ? v + term() : v - term(); return v; }
    function term() {
      let v = unary();
      for (;;) {
        if (peek() === "*") { next(); v *= unary(); }
        else if (peek() === "/") { next(); v /= unary(); }
        else if (atomStart(peek())) v *= power();
        else return v;
      }
    }
    function unary() { if (peek() === "-") { next(); return -unary(); } if (peek() === "+") { next(); return unary(); } return power(); }
    function power() { const b = atom(); if (peek() === "^") { next(); return Math.pow(b, unary()); } return b; }
    function atom() {
      const k = next();
      if (k === undefined) throw 0;
      if (k === "(") { const v = expr(); if (next() !== ")") throw 0; return v; }
      if (/^[a-zA-Z]$/.test(k)) { if (!(k in vars)) throw 0; return vars[k]; }
      if (/^\d*\.?\d+$/.test(k)) return +k;
      throw 0;
    }
    const v = expr();
    if (i !== t.length) throw 0;
    return v;
  }
  function sameExpr(typed, want) {
    typed = String(typed).split("=").pop(); want = String(want).split("=").pop();
    const names = [...new Set((clean(want) + clean(typed)).match(/[a-zA-Z]/g) || [])];
    for (let k = 0; k < 4; k++) {
      const vars = {}; names.forEach((v) => (vars[v] = 0.37 + Math.random() * 3.1));
      let a, b;
      try { a = evalExpr(typed, vars); b = evalExpr(want, vars); } catch (e) { return false; }
      if (!isFinite(a) || Math.abs(a - b) > 1e-7 * Math.max(1, Math.abs(b))) return false;
    }
    return true;
  }
  /* is the typed algebra as simple as the expected answer? (no extra brackets, terms or fractions) */
  function topTerms(s) { let d = 0, k = 1; [...s].forEach((c, i) => { if (c === "(") d++; else if (c === ")") d--; else if (!d && i > 0 && (c === "+" || c === "-") && !/[*/^(]/.test(s[i - 1])) k++; }); return k; }
  function simplest(typed, want) {
    const t = clean(String(typed).split("=").pop()).replace(/^\+/, ""), w = clean(String(want).split("=").pop()).replace(/^\+/, "");
    const cnt = (s, ch) => s.split(ch).length - 1;
    if (cnt(t, "(") > cnt(w, "(")) return false;
    if (cnt(t, "/") > cnt(w, "/")) return false;
    return topTerms(t) <= topTerms(w);
  }
  function partOK(p, val) {
    if (val.trim() === "") return false;
    if (p.expr !== undefined) return sameExpr(val, String(p.expr)) ? (simplest(val, p.expr) ? true : "form") : false;
    const x = parseNum(val);
    const tol = p.rel ? p.rel * Math.abs(p.num) : (p.tol ?? 1e-6);
    return !isNaN(x) && Math.abs(x - p.num) <= tol + 1e-9;
  }

  /* ---------- one question card ---------- */
  function card(el, gen, idx) {
    let Q, mcqOrder, chosen = -1, done = false;
    function render() {
      Q = gen(); chosen = -1; done = false; el._q = Q;
      const a = Q.a;
      let ans = "";
      if (a.mcq) {
        mcqOrder = a.keep ? a.mcq.map((_, i) => i) : shuffle(a.mcq.map((_, i) => i));
        ans = `<div class="qz-mcq">${mcqOrder.map((k) => `<button type="button" class="qz-opt" data-k="${k}">${fmt(a.mcq[k])}</button>`).join("")}</div>`;
      } else {
        const parts = a.parts || [a];
        ans = `<div class="qz-parts">${parts.map((p, i) => `<label class="qz-part">${p.label ? `<span class="qz-lab">${fmt(p.label)}</span>` : ""}${p.pre ? `<span class="qz-aff">${p.pre}</span>` : ""}<input class="qz-in${p.expr !== undefined ? " qz-alg" : ""}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${p.expr !== undefined ? "text" : "decimal"}" placeholder="${p.expr !== undefined ? "type it" : "answer"}">${p.unit ? `<span class="qz-aff">${fmt(p.unit)}</span>` : ""}</label>`).join("")}</div>`;
      }
      el.innerHTML = `<b class="qz-n">Q${idx + 1}.</b><div class="qz-q">${fmt(Q.q)}</div>${ans}
        <div class="qz-row"><button type="button" class="btn qz-go">Check</button></div>
        <div class="qz-fb"></div>`;
      el.className = "card qz";
      el._lm = new Map();
      if (el.parentNode && el.parentNode._like) likeCard(el, ".qz-q, .qz-opt");
    }
    function check() {
      if (done) return;
      const a = Q.a;
      let ok, formMsg = false;
      if (a.mcq) { if (chosen < 0) return hint("Pick an answer first."); ok = chosen === (a.ans || 0); }
      else {
        const ins = [...el.querySelectorAll(".qz-in")];
        if (ins.some((i) => !i.value.trim())) return hint("Type your answer first.");
        const parts = a.parts || [a];
        const res = ins.map((inp, i) => partOK(parts[i], inp.value));
        ins.forEach((inp, i) => inp.classList.add(res[i] === true ? "ok" : "no"));
        ok = res.every((r) => r === true);
        if (res.includes("form")) formMsg = true;
      }
      done = true;
      el.classList.add(ok ? "right" : "wrong");
      el.querySelectorAll(".qz-in, .qz-opt").forEach((x) => (x.disabled = true));
      if (a.mcq) el.querySelectorAll(".qz-opt").forEach((b) => { if (+b.dataset.k === (a.ans || 0)) b.classList.add("ok"); else if (+b.dataset.k === chosen) b.classList.add("no"); });
      el.querySelector(".qz-row").innerHTML = `<button type="button" class="btn ${ok ? "ghost" : ""} qz-again">${ok ? "<svg class='ic' aria-hidden='true'><use href='#ic-retry'/></svg> Try another" : "<svg class='ic' aria-hidden='true'><use href='#ic-retry'/></svg> Try again"}</button>`;
      el.querySelector(".qz-fb").innerHTML = `<div class="qz-verdict">${ok ? "✓ Correct!" : formMsg ? "✗ That is equal, but not in its simplest form yet. Always simplify your answer fully." : "✗ Not quite. Study the working, then try one with new numbers."}</div><div class="qz-w math">${fmt(Q.w)}</div>`;
      if (el.parentNode && el.parentNode._like) likeCard(el, ".qz-w");
      window.MI && MI.sound && MI.sound(ok ? "good" : "bad");
    }
    function hint(msg) { const f = el.querySelector(".qz-fb"); f.innerHTML = `<div class="qz-hint">${msg}</div>`; }
    el.addEventListener("click", (e) => {
      const o = e.target.closest(".qz-opt");
      if (o && !done) { chosen = +o.dataset.k; el.querySelectorAll(".qz-opt").forEach((b) => b.classList.toggle("sel", b === o)); el.querySelector(".qz-fb").innerHTML = ""; }
      if (e.target.closest(".qz-go")) check();
      if (e.target.closest(".qz-again")) { render(); window.MI && MI.sound && MI.sound("whoosh"); const f = el.querySelector(".qz-in, .qz-opt"); f && f.focus({ preventScroll: true }); }
    });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList.contains("qz-in")) { e.preventDefault(); check(); } });
    render();
  }

  /* ---------- like terms share a colour ----------
     Terms with the same variable part (3x, −x) get the same colour; constant terms get their own.
     The sign in front of a term is coloured with it ("the sign belongs to the term after it"). */
  const LT_VAR = String.raw`<i(?: class="m")?>[A-Za-z]{1,4}</i>`;
  const LT = new RegExp(String.raw`<span class="rs">[\s\S]*?</span>|((?:[+−-] ?)?)(\d+(?:\.\d+)?)?((?:${LT_VAR})+)([²³]?)|<[^>]*>|((?:[+−-] ?)?)(\d+(?:\.\d+)?)(?![\d.°%(]|<i[ >]|<sup)`, "g");
  function likeHTML(html, map, mode) {
    return html.replace(LT, (m, s1, co, vars, pw, s2, num, off, str) => {
      if (vars && mode !== "consts") {
        const key = vars.replace(/<[^>]*>/g, "") + pw;
        if (!map.has(key)) map.set(key, "lt" + (1 + (map.size % 4)));
        return `<span class="${map.get(key)}">${m}</span>`;
      }
      if (num && mode !== "vars") {
        const before = str.slice(0, off), after = str.slice(off + m.length);
        if (/<span>$/.test(before) && /^<\/span>/.test(after)) return m;          // a lone number in a fraction
        if (/\($/.test(before) && /^\)\(/.test(after)) return m;                  // (−3)(2x): a multiplier
        if (/\)\($/.test(before) && /^\)/.test(after)) return m;                  // (−3)(−5)
        return `<span class="lt0">${m}</span>`;
      }
      return m;
    });
  }
  /* colour a block of working: whole .math blocks; elsewhere only typeset expressions (.mx) get coloured
     constants, so numbers in ordinary sentences stay black */
  function likeTerms(root) {
    const maps = new Map(), mapFor = (el) => { const c = el.closest(".card, .key, .warn, .tip") || el; if (!maps.has(c)) maps.set(c, new Map()); return maps.get(c); };
    const skip = (el) => el.closest("#check, .tbl, svg, .plain");
    root.querySelectorAll(".math").forEach((el) => { if (!skip(el)) el.innerHTML = likeHTML(el.innerHTML, mapFor(el), "all"); });
    root.querySelectorAll(".q, .key p, .warn, .tip").forEach((el) => {
      if (skip(el) || el.closest(".math") || el.classList.contains("math")) return;
      const map = mapFor(el);
      el.innerHTML = likeHTML(el.innerHTML, map, "vars");
      el.querySelectorAll(".mx").forEach((x) => (x.innerHTML = likeHTML(x.innerHTML, map, "consts")));
    });
  }
  function likeCard(el, sel) {
    el.querySelectorAll(sel).forEach((x) => {
      x.innerHTML = likeHTML(x.innerHTML, el._lm, "vars");
      x.querySelectorAll(".mx").forEach((m) => (m.innerHTML = likeHTML(m.innerHTML, el._lm, "consts")));
    });
  }

  function mount(root, gens, opts = {}) {
    root._like = !!opts.like;
    root.innerHTML = "";
    root.classList.add("check"); root._gens = gens;
    gens.forEach((g, i) => { const c = document.createElement("div"); root.appendChild(c); card(c, g, i); });
  }

  window.QZ = { mount, likeTerms, likeHTML, simplest, fmt, R, nz, pick, shuffle, n, money, lin, plain, frac, gcd, lcm, tbl, sameExpr, parseNum };
})();
