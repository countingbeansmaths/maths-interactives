/* Site router. Three ways in: Manipulatives, Games & Activities, Short Notes.
   Each type page lists that type's items for the chosen class, grouped by chapter.
   Drawings come from art.js. */
(function () {
  const S = window.SITE;
  const ART = window.ART;
  const app = document.getElementById("app");
  const root = document.documentElement;
  const TYPES = Object.keys(S.types);
  const SHORT = { manipulative: "Manipulatives", game: "Games", notes: "Notes" };
  const DESC = {
    manipulative: "Drag, build and explore ideas.",
    game: "Practise and compete in class.",
    notes: "Short summaries to revise from."
  };
  const STAT = { manipulative: "manipulatives", game: "games", notes: "notes" };
  const COLOUR = { manipulative: "--manip", game: "--game", notes: "--notes" };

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

  /* ---------- light / dark ---------- */
  const SUN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>`;
  const MOON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>`;
  const themeBtn = document.getElementById("themeBtn");
  function paintTheme() {
    const dark = root.dataset.theme !== "light";
    themeBtn.innerHTML = dark ? SUN : MOON;
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    themeBtn.title = label; themeBtn.setAttribute("aria-label", label);
    document.querySelector('meta[name="theme-color"]').content = dark ? "#16120f" : "#f4eee3";
  }
  themeBtn.onclick = () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("mi-theme", root.dataset.theme); } catch (e) { /* ignore */ }
    paintTheme();
  };
  paintTheme();

  /* ---------- top bar ---------- */
  function renderChrome(active) {
    document.getElementById("nav").innerHTML = TYPES.map((t) =>
      `<a href="#/${t}" class="${t} ${active === t ? "active" : ""}"${active === t ? ' aria-current="page"' : ""}><i class="dot"></i><span class="lbl-long">${S.types[t].label}</span><span class="lbl-short">${SHORT[t]}</span></a>`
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
      <button class="cp-btn" id="cpBtn" aria-haspopup="true" aria-expanded="false" title="Choose your class">
        <span class="cp-label">Class</span>
        <span class="cp-current">Sec ${c.level.replace("sec", "")} · <b>${esc(course(c.course).name)}</b></span>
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

  /* ---------- home: heading, then three doors ---------- */
  function pageHome() {
    const c = getClass();
    app.innerHTML = `
      <section class="home-hero">
        <div>
          <div class="eyebrow">${esc(level(c.level).name)} · ${esc(course(c.course).long)}</div>
          <h1>See the maths.<br>Move it. <em>Own it.</em></h1>
          <p class="lede">Hands-on manipulatives, class games and short notes for every chapter.</p>
          <div class="home-stats">
            ${TYPES.map((t) => `<div><b>${itemsFor(t).length}</b>${STAT[t]}</div>`).join("")}
          </div>
        </div>
        <div class="hero-board">${ART.hero}</div>
      </section>

      <div class="home-sub"><h2>Choose how to learn</h2><span>Organised by chapter</span></div>
      <div class="doors">
        ${TYPES.map((t) => {
          const its = itemsFor(t);
          const recent = its.slice(-2).reverse();
          return `<a class="door ${t}" href="#/${t}">
            <div class="art">${ART.door(t)}</div>
            <div class="body">
              <h3>${S.types[t].label} <small>${its.length || ""}</small></h3>
              <p>${DESC[t]}</p>
              <div class="recent">
                <span class="lbl">${recent.length ? "Recently added" : "Coming soon"}</span>
                ${recent.map((i) => `<div><code>${esc(i.section)}</code>${S.fmt(i.title)}</div>`).join("")}
              </div>
            </div>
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
        <div class="ch-title"><span class="no">CH ${ch.num}</span><h2>${S.fmt(ch.title)}</h2><hr></div>
        <div class="tiles">
          ${its.map((i) => `
            <a class="tile ${type}" href="${esc(i.path)}">
              <div class="art">${ART.forItem(i)}<span class="id">${esc(i.section)}</span></div>
              <div class="body"><h3><span>${S.fmt(i.title)}</span><span class="go">→</span></h3><p>${S.fmt(i.blurb)}</p></div>
            </a>`).join("")}
        </div>
      </section>`).join("");

    app.innerHTML = `
      <div class="type-head">
        <div class="badge-ico">${ART.icon(type)}</div>
        <div><div class="eyebrow">${esc(shortName(c.level, c.course))}</div><h1>${t.label}</h1><p>${DESC[type]}</p></div>
        ${type === "game" ? `<a class="sq-chip" href="squishies.html"><i></i>My squishies</a>` : ""}
      </div>
      ${groups || `<div class="card empty-state" style="margin-top:30px"><h2>Nothing here yet</h2><p>${t.label} for this class will appear here as they are made.</p></div>`}`;
  }

  /* ---------- router ---------- */
  function render() {
    const key = location.hash.replace(/^#\/?/, "").split("/")[0];
    const isType = !!S.types[key];
    if (isType) { pageType(key); root.style.setProperty("--accent", `var(${COLOUR[key]})`); }
    else { pageHome(); root.style.removeProperty("--accent"); }
    renderChrome(isType ? key : "home");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  render();
})();
