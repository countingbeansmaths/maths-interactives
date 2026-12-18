/* =====================================================================
   GR: small Cartesian-plane drawer for short notes and quick checks.

   GR(o) returns an <svg> string. Any element with data-gr='{json}' is drawn on load.
   o = {
     x: [x0, x1], y: [y0, y1]      axis ranges (include 0 to show the axes through the origin)
     ux, uy: pixels per unit        (default 30)
     xs, ys: label step             (default 1); xg, yg: grid step (default = label step)
     xl, yl: axis names             ("x", "y" by default; use "Mass (kg)" etc. for practical graphs)
     lines: [{ m, c, col, lab }]    straight lines y = mx + c across the whole plane
     vx: [k], hy: [k]               vertical lines x = k, horizontal lines y = k
     seg: [[[x, y], [x, y], ...]]   polylines (practical graphs), optional { pts, col } objects
     pts: [[x, y, "A"]]             labelled points
     guide: [[x, y]]                dashed reading guides from both axes to (x, y)
     tri: [[x1, y1, x2, y2]]        gradient triangle: run then rise, labelled
     corner: true                   axes at the bottom-left corner (practical graphs, x0 = y0 = 0)
   }
   ===================================================================== */
(function () {
  const INK = "#1c2140", GRID = "#e2e5f0", MUTED = "#5d6585";
  const COLS = ["#0a6b55", "#e8590c", "#2f7fe0", "#c2255c"];
  const num = (v) => (Math.round(v * 1000) / 1000).toString().replace("-", "−");
  const it = (s) => /^[a-z]$/i.test(s) ? `font-style="italic" font-family="Times New Roman, Times, serif"` : "";
  function GR(o) {
    const [x0, x1] = o.x, [y0, y1] = o.y, ux = o.ux || o.u || 30, uy = o.uy || o.u || 30;
    const xs = o.xs || 1, ys = o.ys || 1, xg = o.xg || xs, yg = o.yg || ys;
    const L = o.corner ? 54 : 26, T = 22, Rr = 26, B = o.corner ? 44 : 26;
    const W = (x1 - x0) * ux + L + Rr, H = (y1 - y0) * uy + T + B;
    const X = (x) => L + (x - x0) * ux, Y = (y) => T + (y1 - y) * uy;
    const ax = o.corner ? x0 : Math.min(Math.max(0, x0), x1), ay = o.corner ? y0 : Math.min(Math.max(0, y0), y1);
    let h = `<svg viewBox="0 0 ${W} ${H}" class="gr-svg" role="img" style="max-width:${Math.min(W, o.maxw || 560)}px">`;
    h += `<defs><clipPath id="c${(GR.k = (GR.k || 0) + 1)}"><rect x="${X(x0)}" y="${Y(y1)}" width="${(x1 - x0) * ux}" height="${(y1 - y0) * uy}"/></clipPath></defs>`;
    const clip = `clip-path="url(#c${GR.k})"`;
    const eps = 1e-9;
    for (let x = Math.ceil(x0 / xg) * xg; x <= x1 + eps; x += xg) h += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${GRID}"/>`;
    for (let y = Math.ceil(y0 / yg) * yg; y <= y1 + eps; y += yg) h += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${GRID}"/>`;
    // axes with arrows
    h += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1) + 12}" y2="${Y(ay)}" stroke="${INK}" stroke-width="1.8"/><path d="M${X(x1) + 14} ${Y(ay)} l-8 -4 v8z" fill="${INK}"/>`;
    h += `<line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1) - 12}" stroke="${INK}" stroke-width="1.8"/><path d="M${X(ax)} ${Y(y1) - 14} l-4 8 h8z" fill="${INK}"/>`;
    const xl = o.xl || "x", yl = o.yl || "y";
    if (o.corner) {
      h += `<text x="${(X(x0) + X(x1)) / 2}" y="${H - 6}" text-anchor="middle" font-size="14" fill="${INK}" ${it(xl)}>${xl}</text>`;
      h += `<text x="${X(x0) + 10}" y="${Y(y1) - 6}" text-anchor="start" font-size="14" fill="${INK}" ${it(yl)}>${yl}</text>`;
    } else {
      h += `<text x="${X(x1) + 14}" y="${Y(ay) + 18}" text-anchor="middle" font-size="17" fill="${INK}" ${it(xl)}>${xl}</text>`;
      h += `<text x="${X(ax) + 12}" y="${Y(y1) - 6}" font-size="17" fill="${INK}" ${it(yl)}>${yl}</text>`;
    }
    for (let x = Math.ceil(x0 / xs) * xs; x <= x1 + eps; x += xs) if (Math.abs(x - ax) > eps || o.corner)
      h += `<text x="${X(x)}" y="${Y(ay) + 15}" text-anchor="middle" font-size="12" fill="${MUTED}">${num(x)}</text>`;
    for (let y = Math.ceil(y0 / ys) * ys; y <= y1 + eps; y += ys) if (Math.abs(y - ay) > eps)
      h += `<text x="${X(ax) - 5}" y="${Y(y) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${num(y)}</text>`;
    if (!o.corner && x0 < 0 && y0 < 0) h += `<text x="${X(0) - 5}" y="${Y(0) + 15}" text-anchor="end" font-size="12" fill="${MUTED}">0</text>`;
    (o.hy || []).forEach((k, i) => (h += `<line x1="${X(x0)}" y1="${Y(k)}" x2="${X(x1)}" y2="${Y(k)}" stroke="${COLS[(i + 1) % 4]}" stroke-width="2.6"/>`));
    (o.vx || []).forEach((k, i) => (h += `<line x1="${X(k)}" y1="${Y(y0)}" x2="${X(k)}" y2="${Y(y1)}" stroke="${COLS[(i + 2) % 4]}" stroke-width="2.6"/>`));
    (o.lines || []).forEach((l, i) => {
      const col = l.col || COLS[i % 4];
      h += `<line x1="${X(x0)}" y1="${Y(l.m * x0 + l.c)}" x2="${X(x1)}" y2="${Y(l.m * x1 + l.c)}" stroke="${col}" stroke-width="2.6" ${clip}/>`;
      if (l.lab) { // label near the right edge, inside the plane
        let lx = x1 - (x1 - x0) * 0.12, ly = l.m * lx + l.c;
        if (ly > y1 || ly < y0) { ly = ly > y1 ? y1 - (y1 - y0) * 0.08 : y0 + (y1 - y0) * 0.08; lx = (ly - l.c) / l.m; }
        h += `<text x="${X(lx) + 8}" y="${Y(ly) - 8}" font-size="15" fill="${col}" font-weight="700" font-family="Times New Roman, Times, serif">${l.lab}</text>`;
      }
    });
    (o.seg || []).forEach((s, i) => {
      const pts = Array.isArray(s) ? s : s.pts, col = (s && s.col) || COLS[i % 4];
      h += `<polyline points="${pts.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`;
    });
    (o.guide || []).forEach(([x, y]) => {
      h += `<path d="M${X(x)} ${Y(ay)} V${Y(y)} H${X(ax)}" fill="none" stroke="#e8590c" stroke-width="1.8" stroke-dasharray="5 4"/>`;
      h += `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="#e8590c"/>`;
    });
    (o.tri || []).forEach(([a, b, c, d]) => {
      h += `<path d="M${X(a)} ${Y(b)} H${X(c)} V${Y(d)}" fill="none" stroke="#c2255c" stroke-width="2" stroke-dasharray="6 3"/>`;
      h += `<text x="${(X(a) + X(c)) / 2}" y="${Y(b) + (d > b ? 16 : -6)}" text-anchor="middle" font-size="13" fill="#c2255c" font-weight="700">${num(c - a)}</text>`;
      h += `<text x="${X(c) + 6}" y="${(Y(b) + Y(d)) / 2 + 4}" font-size="13" fill="#c2255c" font-weight="700">${num(d - b)}</text>`;
    });
    (o.pts || []).forEach(([x, y, lab]) => {
      h += `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${INK}"/>`;
      if (lab) h += `<text x="${X(x) + 7}" y="${Y(y) - 7}" font-size="16" fill="${INK}" font-style="italic" font-family="Times New Roman, Times, serif">${lab}</text>`;
    });
    return h + "</svg>";
  }
  window.GR = GR;
  const draw = () => document.querySelectorAll("[data-gr]").forEach((el) => { try { el.innerHTML = GR(JSON.parse(el.dataset.gr)); } catch (e) { el.textContent = "graph error"; } });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
})();
