/* Site router. Three ways in: Manipulatives, Games & Activities, Short Notes.
   Each type page lists that type's items for the chosen class, grouped by chapter. */
(function () {
  const S = window.SITE;
  const app = document.getElementById("app");
  const TYPES = Object.keys(S.types);
  const SHORT = { manipulative: "Manipulatives", game: "Games", notes: "Notes" };
  const DESC = {
    manipulative: "Drag, build and explore ideas",
    game: "Practise and compete in class",
    notes: "Short summaries to revise from"
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const level = (id) => S.levels.find((l) => l.id === id);
  const course = (id) => S.courses[id];
  const shortName = (lv, co) => `Sec ${lv.replace("sec", "")} · ${course(co).name}`;

  /* ---------- chosen class (remembered on this device) ---------- */
  function getClass() {
    try {
      const c = JSON.parse(localStorage.getItem("mi-class") || "null");
      if (c && level(c.level) && level(c.level).courses.includes(c.course)) return c;
    } catch (e) { /* ignore */ }
    return { level: "sec2", course: "g1" };
  }
  function setClass(lv, co) { localStorage.setItem("mi-class", JSON.stringify({ level: lv, course: co })); }
  const itemsFor = (type) => {
    const c = getClass();
    return S.items.filter((i) => i.level === c.level && i.course === c.course && (!type || i.type === type));
  };

  /* ---------- top bar ---------- */
  function renderChrome(active) {
    document.getElementById("nav").innerHTML = TYPES.map((t) =>
      `<a href="#/${t}" class="${active === t ? "active" : ""}"><span class="ico">${S.types[t].icon}</span><span class="lbl-long">${S.types[t].label}</span><span class="lbl-short">${SHORT[t]}</span></a>`
    ).join("");

    const c = getClass();
    const hasItems = (lv, co) => S.items.some((i) => i.level === lv && i.course === co);
    const rows = S.levels.map((l) => `
      <div class="cp-row">
        <div class="cp-level">Sec ${l.id.replace("sec", "")}</div>
        <div class="cp-chips">
          ${l.courses.map((co) => {
            const on = l.id === c.level && co === c.course;
            return `<button class="cp-chip ${on ? "on" : ""}" data-l="${l.id}" data-c="${co}" title="${esc(l.name)} · ${esc(course(co).long)}">
              ${esc(course(co).name)}${hasItems(l.id, co) ? `<i class="cp-dot"></i>` : ""}</button>`;
          }).join("")}
        </div>
      </div>`).join("");

    const picker = document.getElementById("classPicker");
    picker.innerHTML = `
      <button class="cp-btn" id="cpBtn" aria-haspopup="true" aria-expanded="false">
        <span class="cp-label">Class</span>
        <span class="cp-current">Sec ${c.level.replace("sec", "")} <b>${esc(course(c.course).name)}</b></span>
        <span class="cp-caret">▾</span>
      </button>
      <div class="cp-panel" id="cpPanel" hidden>
        <div class="cp-title">Choose your class</div>
        ${rows}
        <div class="cp-foot"><i class="cp-dot"></i> has materials</div>
      </div>`;

    const btn = picker.querySelector("#cpBtn"), panel = picker.querySelector("#cpPanel");
    const setOpen = (open) => { panel.hidden = !open; btn.setAttribute("aria-expanded", open); btn.classList.toggle("open", open); };
    btn.onclick = (e) => { e.stopPropagation(); setOpen(panel.hidden); };
    panel.onclick = (e) => {
      e.stopPropagation();
      const chip = e.target.closest(".cp-chip");
      if (!chip) return;
      setClass(chip.dataset.l, chip.dataset.c);
      setOpen(false);
      render();
    };
    document.onclick = () => setOpen(false);
    document.onkeydown = (e) => { if (e.key === "Escape") setOpen(false); };
  }

  /* ---------- home: three big doors ---------- */
  function pageHome() {
    const c = getClass();
    app.innerHTML = `
      <div class="home-head">
        <h1>What do you need today?</h1>
        <p>${esc(level(c.level).name)} · ${esc(course(c.course).long)}</p>
      </div>
      <div class="big-tiles">
        ${TYPES.map((t) => {
          const n = itemsFor(t).length;
          return `<a class="big-tile ${t}" href="#/${t}">
            <span class="ico">${S.types[t].icon}</span>
            <b>${S.types[t].label}</b>
            <span>${DESC[t]}</span>
            <span>${n ? `${n} ready` : "None yet"}</span>
          </a>`;
        }).join("")}
      </div>`;
  }

  /* ---------- one type, grouped by chapter ---------- */
  function pageType(type) {
    const c = getClass();
    const t = S.types[type];
    const items = itemsFor(type);
    const chapters = S.chapters
      .filter((ch) => ch.level === c.level && ch.course === c.course)
      .sort((a, b) => a.num - b.num)
      .map((ch) => ({ ch, its: items.filter((i) => i.chapter === ch.num)
        .sort((a, b) => a.section.localeCompare(b.section, undefined, { numeric: true })) }))
      .filter((g) => g.its.length);

    const groups = chapters.map(({ ch, its }) => `
      <section class="ch-group">
        <h2>Chapter ${ch.num} · <b>${S.fmt(ch.title)}</b></h2>
        <div class="rows">
          ${its.map((i) => `
            <a class="row-link ${type}" href="${esc(i.path)}">
              <span class="sec">${esc(i.section)}</span>
              <span class="txt"><b>${S.fmt(i.title)}</b><span>${S.fmt(i.blurb)}</span></span>
              <span class="go">→</span>
            </a>`).join("")}
        </div>
      </section>`).join("");

    app.innerHTML = `
      <div class="type-head">
        <span class="ico">${t.icon}</span>
        <div><h1>${t.label}</h1><div class="for">${esc(shortName(c.level, c.course))}</div></div>
        ${type === "game" ? `<a class="sq-chip" href="squishies.html">🫧 My squishies</a>` : ""}
      </div>
      ${groups || `<div class="card empty-state"><h2>Nothing here yet</h2><p>${t.label} for this class will appear here as they are made.</p></div>`}`;
  }

  /* ---------- router ---------- */
  function render() {
    const key = location.hash.replace(/^#\/?/, "").split("/")[0];
    if (S.types[key]) pageType(key); else pageHome();
    renderChrome(S.types[key] ? key : "home");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  render();
})();
