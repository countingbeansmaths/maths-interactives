/* Shared game helpers: start screen (mode + level with best stars), end screen (stars + squishy unlocks),
   team HUD, point pops and squish bursts. Needs common.js (MI) and squishies.js (SQUISH). */
(function () {
  const $ = (id) => document.getElementById(id);
  const starStr = (n, max = 3) => "★".repeat(n) + "☆".repeat(max - n);

  /* cfg: { game, modes:[{id,label,desc}], levels:[{id,name,desc}], onStart(modeId, level) } */
  function setup(cfg) {
    const S = { mode: cfg.modes[0].id, level: cfg.levels[0].id };
    const modeEl = $("modeOpts"), lvlEl = $("levelOpts");
    function paint() {
      modeEl.innerHTML = cfg.modes.map((m) => `<button class="opt ${m.id === S.mode ? "on" : ""}" data-mode="${m.id}"><b>${m.label}</b><span>${m.desc}</span></button>`).join("");
      lvlEl.innerHTML = cfg.levels.map((l) => {
        const b = SQUISH.best(cfg.game, l.id);
        return `<button class="opt ${l.id === S.level ? "on" : ""}" data-level="${l.id}">
          <span class="lvl"><span>${l.tag || "LEVEL " + l.id}</span><span class="st" title="Best solo stars">${starStr(b)}</span></span>
          <b>${l.name}</b><span>${l.desc}</span></button>`;
      }).join("");
      const n = SQUISH.unlocked().length;
      $("sqLink") && ($("sqLink").innerHTML = `My squishies: ${n} / ${SQUISH.LIST.length} · ★ ${SQUISH.total()}`);
      $("sqLink") && ($("sqLink").href = $("sqLink").getAttribute("href").split("?")[0] + "?set=" + SQUISH.SET);
      if ($("sqLink") && SQUISH.iosTip && !document.querySelector(".ios-tip")) $("sqLink").insertAdjacentHTML("afterend", SQUISH.iosTip());
    }
    modeEl.onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; S.mode = b.dataset.mode; paint(); MI.sound("pop"); };
    lvlEl.onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; S.level = isNaN(+b.dataset.level) ? b.dataset.level : +b.dataset.level; paint(); MI.sound("pop"); };
    const go = () => cfg.onStart(S.mode, cfg.levels.find((l) => l.id === S.level));
    $("goBtn").onclick = go;
    $("againBtn") && ($("againBtn").onclick = go);
    $("menuBtn") && ($("menuBtn").onclick = () => { paint(); show("scrStart"); });
    paint();
    return { paint, state: S };
  }

  function show(id) { ["scrStart", "scrPlay", "scrEnd"].forEach((s) => $(s) && ($(s).hidden = s !== id)); window.scrollTo(0, 0); }

  /* end screen. o: { game, level, stars (null for team/class play), title, statsHTML, reviewHTML } */
  function finish(o) {
    show("scrEnd");
    $("endTitle").innerHTML = o.title;
    let h = "";
    if (o.stars != null) {
      const r = SQUISH.award(o.game, o.level, o.stars);
      h += `<div class="stars">${[0, 1, 2].map((i) => `<span class="${i < o.stars ? "on" : ""}" style="animation-delay:${.15 + i * .25}s">★</span>`).join("")}</div>`;
      h += `<div class="star-note">${o.starNote || ""}${r.gained ? ` <b>+${r.gained} new ★</b>` : o.stars ? " (beat your best to earn more ★)" : ""} · Total ★ ${r.total}</div>`;
      h += r.saved ? `<div class="saved-note ok">✓ Your stars are saved on this device.</div>`
        : `<div class="saved-note bad"><svg class='ic' aria-hidden='true'><use href='#ic-warn'/></svg> This browser is not saving your stars (private browsing?). Please tell your teacher.</div>`;
      r.newOnes.forEach((q) => { h += `<div><div class="unlock">${SQUISH.svg(q)}<div><b>New squishy: ${q.name}!</b><span>It's in your collection now.</span></div></div></div>`; });
      if (!r.newOnes.length && r.next) h += `<div><div class="unlock next">${SQUISH.svg(r.next, true)}<div><b>${r.next.at - r.total} more ★ to unlock</b><span>a new squishy</span></div></div></div>`;
      if (o.stars) setTimeout(() => MI.sound("win"), 300);
      if (r.newOnes.length || o.stars === 3) MI.confetti(100);
    } else { MI.sound("win"); MI.confetti(120); }
    $("endStats").innerHTML = h + (o.statsHTML ? `<div class="stats">${o.statsHTML}</div>` : "");
    $("reviewWrap").innerHTML = o.reviewHTML || "";
  }

  /* +points floating text inside a positioned element */
  function popText(el, text, color) {
    const p = document.createElement("div"); p.className = "gpop"; p.textContent = text;
    if (color) p.style.color = color;
    p.style.right = "24px"; p.style.top = "40px";
    el.appendChild(p); setTimeout(() => p.remove(), 1000);
  }
  /* soft bubbles bursting out of an element (a "squish" reward) */
  function burst(el, n = 14) {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ["#ffd9e2", "#bde0fe", "#caffbf", "#ffe5a3", "#e0c3fc"];
    for (let i = 0; i < n; i++) {
      const b = document.createElement("div"); b.className = "sq-bubble";
      b.style.left = cx - 9 + "px"; b.style.top = cy - 9 + "px"; b.style.background = cols[i % cols.length];
      document.body.appendChild(b);
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90;
      b.animate([{ transform: "translate(0,0) scale(.4)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(${1 + Math.random()})`, opacity: 0 }],
        { duration: 650 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => b.remove();
    }
  }
  function teamHUD(st) {
    if (!$("tRed")) return;
    $("tRed").querySelector("span").textContent = st.red;
    $("tBlue").querySelector("span").textContent = st.blue;
    $("tRed").classList.toggle("turn", st.turn === "red");
    $("tBlue").classList.toggle("turn", st.turn === "blue");
  }
  const teamName = (t) => (t === "red" ? "Red team" : "Blue team");

  window.GK = { setup, show, finish, popText, burst, teamHUD, teamName, starStr };
})();
