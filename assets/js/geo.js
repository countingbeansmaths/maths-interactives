/* Geometry + SVG helpers shared by triangle / quadrilateral activities.
   All coordinates are SVG screen coordinates (y points down). */
(function () {
  const D2R = Math.PI / 180;
  const sub = (p, q) => ({ x: p.x - q.x, y: p.y - q.y });
  const add = (p, q) => ({ x: p.x + q.x, y: p.y + q.y });
  const mul = (p, k) => ({ x: p.x * k, y: p.y * k });
  const len = (p) => Math.hypot(p.x, p.y);
  const dist = (p, q) => len(sub(p, q));
  const unit = (p) => { const l = len(p) || 1; return { x: p.x / l, y: p.y / l }; };
  const dir = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
  const norm = (a) => { a %= 2 * Math.PI; return a < 0 ? a + 2 * Math.PI : a; };
  const fmt = (n) => (Math.round(n * 100) / 100).toString();

  /* interior angle at V (degrees) of the angle U-V-W */
  function angleAt(V, U, W) {
    const a = unit(sub(U, V)), b = unit(sub(W, V));
    const c = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y));
    return Math.acos(c) / D2R;
  }

  /* start direction s (radians) and sweep (radians, positive) so that
     sweeping from s by +sweep covers the interior angle U-V-W */
  function sweepOf(V, U, W) {
    const d1 = dir(V, U), d2 = dir(V, W);
    const s = norm(d2 - d1);
    return s <= Math.PI ? { start: d1, sweep: s } : { start: d2, sweep: 2 * Math.PI - s };
  }

  /* SVG path of an angle arc at V between rays to U and W */
  function arcPath(V, U, W, r) {
    const { start, sweep } = sweepOf(V, U, W);
    const p1 = { x: V.x + r * Math.cos(start), y: V.y + r * Math.sin(start) };
    const p2 = { x: V.x + r * Math.cos(start + sweep), y: V.y + r * Math.sin(start + sweep) };
    return `M ${fmt(p1.x)} ${fmt(p1.y)} A ${r} ${r} 0 0 1 ${fmt(p2.x)} ${fmt(p2.y)}`;
  }
  /* filled sector (for shaded angles) */
  function sectorPath(V, U, W, r) {
    return `M ${fmt(V.x)} ${fmt(V.y)} L ` + arcPath(V, U, W, r).slice(2) + " Z";
  }

  /* point along the bisector of angle U-V-W */
  function bisectorPoint(V, U, W, d) {
    const { start, sweep } = sweepOf(V, U, W);
    const m = start + sweep / 2;
    return { x: V.x + d * Math.cos(m), y: V.y + d * Math.sin(m) };
  }

  /* good distance for an angle label so it doesn't collide with the sides */
  function labelDist(deg) {
    const half = Math.max(deg, 8) * D2R / 2;
    return Math.max(34, Math.min(78, 15 / Math.sin(half)));
  }
  function arcRadius(deg) { return deg < 35 ? 34 : deg > 120 ? 20 : 24; }

  /* right-angle square at V */
  function rightMark(V, U, W, s = 14) {
    const a = mul(unit(sub(U, V)), s), b = mul(unit(sub(W, V)), s);
    const p1 = add(V, a), p2 = add(add(V, a), b), p3 = add(V, b);
    return `M ${fmt(p1.x)} ${fmt(p1.y)} L ${fmt(p2.x)} ${fmt(p2.y)} L ${fmt(p3.x)} ${fmt(p3.y)}`;
  }

  /* n tick marks across the middle of segment PQ */
  function ticks(P, Q, n = 1, size = 9, gap = 6) {
    const m = mul(add(P, Q), 0.5);
    const u = unit(sub(Q, P));
    const nrm = { x: -u.y, y: u.x };
    let d = "";
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * gap;
      const c = add(m, mul(u, off));
      const a = add(c, mul(nrm, size)), b = add(c, mul(nrm, -size));
      d += `M ${fmt(a.x)} ${fmt(a.y)} L ${fmt(b.x)} ${fmt(b.y)} `;
    }
    return d;
  }

  /* point just outside side PQ of a triangle whose centroid is G (for side labels) */
  function sideLabelPoint(P, Q, G, d = 20) {
    const m = mul(add(P, Q), 0.5);
    const u = unit(sub(Q, P));
    let n = { x: -u.y, y: u.x };
    if ((m.x - G.x) * n.x + (m.y - G.y) * n.y < 0) n = mul(n, -1);
    return add(m, mul(n, d));
  }

  /* Build a triangle with base angles B (left) and C (right), in degrees,
     scaled and centred to fit a box. Optionally mirrored. Returns {A,B,C}. */
  function triangleFromAngles(angB, angC, box, opts = {}) {
    const angA = 180 - angB - angC;
    const AB = Math.sin(angC * D2R) / Math.sin(angA * D2R);
    let B = { x: 0, y: 0 }, C = { x: 1, y: 0 };
    let A = { x: AB * Math.cos(angB * D2R), y: -AB * Math.sin(angB * D2R) };
    let pts = [A, B, C];
    if (opts.mirror) pts = pts.map((p) => ({ x: 1 - p.x, y: p.y }));
    const extra = opts.extend || 0; // extra room to the right (in base units) e.g. for a straight-line extension
    const xs = pts.map((p) => p.x).concat(opts.mirror ? [-extra] : [1 + extra]);
    const ys = pts.map((p) => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const pad = box.pad ?? 40;
    const k = Math.min((box.w - 2 * pad) / (maxX - minX), (box.h - 2 * pad) / (maxY - minY || 1));
    const ox = (box.w - (maxX - minX) * k) / 2 - minX * k;
    const oy = (box.h - (maxY - minY) * k) / 2 - minY * k;
    const T = (p) => ({ x: p.x * k + ox, y: p.y * k + oy });
    const [tA, tB, tC] = pts.map(T);
    return { A: tA, B: tB, C: tC, scale: k, toScreen: T };
  }

  /* Largest-remainder rounding so the three displayed angles always total 180 */
  function roundToTotal(values, total) {
    const floors = values.map(Math.floor);
    let left = total - floors.reduce((a, b) => a + b, 0);
    const order = values.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
    for (let k = 0; k < order.length && left > 0; k++, left--) floors[order[k][1]]++;
    return floors;
  }

  /* SVG: italic serif for maths letters, e.g. vertex names, x, a, b, c */
  const ITAL = `font-style="italic" font-family="Cambria, 'Times New Roman', serif"`;
  const ital = (t) => `<tspan ${ITAL}>${t}</tspan>`;
  /* label like "x°", "a" or "35°": italicise a leading single letter */
  const lab = (l) => String(l).replace(/^([a-zA-Z])(?=°|$)/, (m) => ital(m));

  window.GEO = {
    ITAL, ital, lab,
    D2R, sub, add, mul, len, dist, unit, dir, norm, fmt,
    angleAt, sweepOf, arcPath, sectorPath, bisectorPoint, labelDist, arcRadius,
    rightMark, ticks, sideLabelPoint, triangleFromAngles, roundToTotal
  };
})();
