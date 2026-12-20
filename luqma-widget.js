// Luqma widget for Scriptable — Lock Screen and Home Screen (small, medium, large).
// 1) Paste this whole script into a new Scriptable script named "Luqma".
// 2) Run it once inside Scriptable and paste your widget key (starts with lq_).
// 3) Add a Scriptable widget to your Lock Screen or Home Screen and choose the "Luqma" script.
const API = 'https://luqma-nine.vercel.app/api/widget';
const APP = 'https://luqma-nine.vercel.app/';
const KEY = 'luqma_widget_key';
const CACHE = 'luqma_widget_cache.json';
const INK = '#F6F4FB', MUT = 0.56;
const MAC = { p: ['#7CC0FF', '#3F8EF0'], c: ['#FFD27A', '#F0A52C'], f: ['#C3A6FF', '#8E64F2'] };

// ---------- key ----------
let key = Keychain.contains(KEY) ? Keychain.get(KEY) : '';
if (config.runsInApp && !config.runsInWidget) {
  const a = new Alert();
  a.title = 'Luqma widget';
  a.message = 'Paste your widget key (it starts with lq_). Find it in Luqma → Profile → Lock Screen widgets.';
  a.addTextField('lq_…', key);
  a.addAction('Save');
  a.addCancelAction('Cancel');
  if (await a.present() === 0) { key = a.textFieldValue(0).trim().replace(/^Bearer\s+/i, ''); Keychain.set(KEY, key); }
}

// ---------- data (with offline cache) ----------
const fm = FileManager.local(), cachePath = fm.joinPath(fm.documentsDirectory(), CACHE);
let d = null, err = '', stale = false;
if (!key) err = 'nokey';
else {
  try {
    const r = new Request(API);
    r.headers = { Authorization: 'Bearer ' + key };
    r.timeoutInterval = 12;
    const j = await r.loadJSON();
    if (j && !j.error) { d = j; d._at = Date.now(); fm.writeString(cachePath, JSON.stringify(d)); }
    else err = j && j.error === 'auth' ? 'auth' : 'server';
  } catch (e) { err = 'offline'; }
  if (!d && err !== 'auth' && fm.fileExists(cachePath)) { try { d = JSON.parse(fm.readString(cachePath)); stale = true; } catch (e) {} }
}

const fam = config.widgetFamily || 'large';
const w = buildWidget(fam, d, err, stale);
Script.setWidget(w);
if (config.runsInApp) { if (fam === 'small') await w.presentSmall(); else if (fam === 'medium') await w.presentMedium(); else await w.presentLarge(); }
Script.complete();

// =====================================================================
function buildWidget(fam, d, err, stale) {
  const ar = d && d.lang === 'ar';
  const L = ar
    ? { left: 'متبقية', over: 'زيادة', kcal: 'سعرة', today: 'اليوم', p: 'بروتين', c: 'كربوهيدرات', f: 'دهون', P: 'ب', C: 'ك', F: 'د', week: 'هذا الأسبوع', rec: 'الاستشفاء', meals: 'وجبات اليوم', none: 'لم تسجّل أي وجبة بعد', goal: 'الهدف', ago: 'آخر تحديث', more: n => `+${n} أخرى`,
        lv: { high: 'جاهز للضغط', good: 'جاهز للتمرين', low: 'خفّف اليوم', rest: 'يوم راحة' }, days: ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح'] }
    : { left: 'kcal left', over: 'kcal over', kcal: 'kcal', today: 'Today', p: 'Protein', c: 'Carbs', f: 'Fat', P: 'P', C: 'C', F: 'F', week: 'This week', rec: 'Recovery', meals: "Today's meals", none: 'No meals logged yet', goal: 'goal', ago: 'Updated', more: n => `+${n} more`,
        lv: { high: 'Ready to push', good: 'Good to train', low: 'Go lighter', rest: 'Rest day' }, days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] };
  const ACC = { pom: ['#FF7A8C', '#E8405A'], indigo: ['#A8A1FF', '#6F63F0'], zaatar: ['#6FDCA3', '#2FA673'], saffron: ['#FFD07A', '#EA9F2A'], gulf: ['#7EDBF5', '#2BA3CC'], qahwa: ['#E3B184', '#B07A48'] };
  const acc = ACC[(d && d.accent) || 'pom'] || ACC.pom;
  const lock = fam.startsWith('accessory');

  const W = new ListWidget();
  W.url = APP;
  W.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  W.setPadding(0, 0, 0, 0);

  if (fam === 'accessoryInline') {
    if (!d) { W.addText(err === 'nokey' ? 'Luqma: add your key' : 'Luqma'); return W; }
    const s = W.addStack(); s.centerAlignContent();
    const sym = SFSymbol.named(d.kcal.left < 0 ? 'exclamationmark.circle.fill' : 'flame.fill'); sym.applyFont(Font.systemFont(13));
    s.addImage(sym.image); s.addSpacer(3);
    const ar = d.lang === 'ar';
    s.addText(ar ? `\u200F${fmt(Math.abs(d.kcal.left))} ${d.kcal.left < 0 ? L.over : L.left} · ${L.p} ${fmt(d.protein.eaten)}g` : `${fmt(Math.abs(d.kcal.left))} ${d.kcal.left < 0 ? L.over : L.left} · ${fmt(d.protein.eaten)}g ${L.P}`);
    return W;
  }

  const sz = sizes(fam);
  let img;
  if (!d) img = drawEmpty(sz, err, lock, acc, ar);
  else if (fam === 'accessoryCircular') img = drawCircular(sz, d, L);
  else if (fam === 'accessoryRectangular') img = drawRect(sz, d, L);
  else img = drawHome(fam, sz, d, L, acc, ar, stale);

  if (lock) {
    W.addAccessoryWidgetBackground = fam === 'accessoryCircular';
    const i = W.addImage(img); i.imageSize = new Size(sz.w, sz.h); i.centerAlignImage();
  } else {
    W.backgroundImage = img;
  }
  return W;
}

// ---------- sizes (points) ----------
function sizes(fam) {
  const sw = Math.min(Device.screenSize().width, Device.screenSize().height);
  const s = sw >= 428 ? 170 : sw >= 400 ? 164 : sw >= 390 ? 158 : sw >= 375 ? 155 : 141;
  const mw = s * 2 + Math.round(s * 0.14), lh = Math.round(s * 2.24);
  const circ = sw >= 428 ? 76 : 72, rect = sw >= 428 ? 172 : 160;
  return { small: { w: s, h: s }, medium: { w: mw, h: s }, large: { w: mw, h: lh }, accessoryCircular: { w: circ, h: circ }, accessoryRectangular: { w: rect, h: circ } }[fam] || { w: mw, h: lh };
}

// ---------- helpers ----------
function fmt(x) { return Math.round(x || 0).toLocaleString('en'); }
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function C(h, a) { return new Color(h, a == null ? 1 : a); }
function ctx(sz) { const c = new DrawContext(); c.size = new Size(sz.w, sz.h); c.opaque = false; c.respectScreenScale = true; return c; }
function text(c, s, x, y, w, size, font, color, align) {
  s = String(s); const max = Math.floor(w / (size * 0.5)); if (s.length > max && max > 2) s = s.slice(0, max - 1).trim() + '…';
  c.setFont(font); c.setTextColor(color);
  if (align === 'center') c.setTextAlignedCenter(); else if (align === 'right') c.setTextAlignedRight(); else c.setTextAlignedLeft();
  c.drawTextInRect(String(s), new Rect(x, y - size * 0.62, w, size * 1.45)); // y = visual centre line
}
function rr(c, x, y, w, h, r, color) { const p = new Path(); p.addRoundedRect(new Rect(x, y, w, h), r, r); c.addPath(p); c.setFillColor(color); c.fillPath(); }
function circle(c, cx, cy, r, color) { c.setFillColor(color); c.fillEllipse(new Rect(cx - r, cy - r, r * 2, r * 2)); }
function arc(c, cx, cy, r, from, to, line, colA, colB) {
  // from/to in turns (0 = top). Drawn in short overlapping segments so the colour can shift; rounded caps.
  if (to - from <= 0.0005) return;
  if (!colB) {
    const p = new Path(), N = Math.max(8, Math.ceil((to - from) * 160)), pts = [];
    for (let k = 0; k <= N; k++) { const a = (from + (to - from) * k / N) * 2 * Math.PI - Math.PI / 2; pts.push(new Point(cx + r * Math.cos(a), cy + r * Math.sin(a))); }
    p.addLines(pts); c.addPath(p); c.setStrokeColor(colA); c.setLineWidth(line); c.strokePath();
    if (to - from < 0.999) { const cap = t => { const a = t * 2 * Math.PI - Math.PI / 2; circle(c, cx + r * Math.cos(a), cy + r * Math.sin(a), line / 2, colA); }; cap(from); cap(to); }
    return;
  }
  const seg = Math.max(2, Math.ceil((to - from) * 120));
  for (let i = 0; i < seg; i++) {
    const a0 = from + (to - from) * i / seg, a1 = from + (to - from) * Math.min(1, (i + 1.35) / seg);
    const p = new Path(), N = 4, pts = [];
    for (let k = 0; k <= N; k++) { const a = (a0 + (a1 - a0) * k / N) * 2 * Math.PI - Math.PI / 2; pts.push(new Point(cx + r * Math.cos(a), cy + r * Math.sin(a))); }
    p.addLines(pts); c.addPath(p); c.setStrokeColor(colB ? C(mix(colA, colB, i / seg)) : colA); c.setLineWidth(line); c.strokePath();
  }
  const cap = (t, col) => { const a = t * 2 * Math.PI - Math.PI / 2; circle(c, cx + r * Math.cos(a), cy + r * Math.sin(a), line / 2, col); };
  cap(from, colB ? C(colA) : colA); cap(to, colB ? C(colB) : colA);
}
function bg(c, sz, acc) {
  // deep vertical gradient + soft accent glow
  const top = '#221C30', bot = '#110E18', N = 60;
  for (let i = 0; i < N; i++) { c.setFillColor(C(mix(top, bot, i / (N - 1)))); c.fillRect(new Rect(0, sz.h * i / N, sz.w, sz.h / N + 1)); }
  const gx = Math.min(sz.w, sz.h) * 0.5, gy = Math.min(sz.w, sz.h) * 0.46;
  for (let i = 14; i > 0; i--) circle(c, gx, gy, (Math.min(sz.w, sz.h) * 0.62) * i / 14, C(acc[1], 0.018));
}
// tiny vector icons (drawn, so they take any colour)
function icon(c, kind, x, y, s, color) {
  const p = new Path(); c.setFillColor(color);
  if (kind === 'flame') {
    const P = (a, b) => new Point(x + s * a, y + s * b);
    p.move(P(0.5, 1));
    p.addCurve(P(0.1, 0.6), P(0.24, 1), P(0.08, 0.82));
    p.addCurve(P(0.44, 0), P(0.12, 0.36), P(0.44, 0.24));
    p.addCurve(P(0.64, 0.46), P(0.54, 0.2), P(0.6, 0.34));
    p.addCurve(P(0.8, 0.12), P(0.7, 0.36), P(0.76, 0.24));
    p.addCurve(P(0.92, 0.6), P(0.9, 0.28), P(0.94, 0.46));
    p.addCurve(P(0.5, 1), P(0.88, 0.86), P(0.72, 1));
    p.closeSubpath();
  } else if (kind === 'drop') {
    p.move(new Point(x + s * 0.5, y));
    p.addCurve(new Point(x + s * 0.88, y + s * 0.62), new Point(x + s * 0.62, y + s * 0.2), new Point(x + s * 0.88, y + s * 0.42));
    p.addCurve(new Point(x + s * 0.5, y + s), new Point(x + s * 0.88, y + s * 0.86), new Point(x + s * 0.7, y + s));
    p.addCurve(new Point(x + s * 0.12, y + s * 0.62), new Point(x + s * 0.3, y + s), new Point(x + s * 0.12, y + s * 0.86));
    p.addCurve(new Point(x + s * 0.5, y), new Point(x + s * 0.12, y + s * 0.42), new Point(x + s * 0.38, y + s * 0.2));
    p.closeSubpath();
  } else if (kind === 'moon') {
    p.move(new Point(x + s * 0.62, y + s * 0.04));
    p.addCurve(new Point(x + s * 0.96, y + s * 0.7), new Point(x + s * 0.34, y + s * 0.38), new Point(x + s * 0.56, y + s * 0.84));
    p.addCurve(new Point(x + s * 0.62, y + s * 0.04), new Point(x + s * 0.7, y + s * 1.18), new Point(x - s * 0.22, y + s * 0.5));
    p.closeSubpath();
  } else if (kind === 'steps') {
    p.addEllipse(new Rect(x + s * 0.06, y + s * 0.08, s * 0.36, s * 0.56)); p.addEllipse(new Rect(x + s * 0.1, y + s * 0.7, s * 0.28, s * 0.26));
    p.addEllipse(new Rect(x + s * 0.56, y + s * 0.0, s * 0.36, s * 0.5)); p.addEllipse(new Rect(x + s * 0.6, y + s * 0.58, s * 0.28, s * 0.26));
  } else if (kind === 'bolt') {
    p.addLines([new Point(x + s * 0.6, y), new Point(x + s * 0.14, y + s * 0.58), new Point(x + s * 0.46, y + s * 0.58), new Point(x + s * 0.36, y + s), new Point(x + s * 0.86, y + s * 0.4), new Point(x + s * 0.52, y + s * 0.4)]);
    p.closeSubpath();
  }
  c.addPath(p); c.fillPath();
}


// ---------- Home Screen ----------
function drawHome(fam, sz, d, L, acc, ar, stale) {
  const c = ctx(sz); bg(c, sz, acc);
  const left = d.kcal.left, over = left < 0, pct = d.kcal.goal ? Math.min(1, d.kcal.eaten / d.kcal.goal) : 0;
  const ringCols = over ? ['#FFA26B', '#F2553D'] : acc;
  const S = sz.h > sz.w ? sz.w / 2.14 : sz.h; // the square "small" unit
  const u = S / 158; // scale factor vs. a 158pt small widget

  const drawRing = (cx, cy, r, line, numSize) => {
    arc(c, cx, cy, r, 0, 1, line, C('#FFFFFF', 0.08));
    if (pct > 0) arc(c, cx, cy, r, 0, over ? 1 : pct, line, ringCols[0], ringCols[1]);
    text(c, fmt(Math.abs(left)), cx - r, cy - 3 * u, r * 2, numSize, Font.heavyRoundedSystemFont(numSize), C(INK), 'center');
    text(c, over ? L.over : L.left, cx - r, cy + numSize * 0.62, r * 2, 10.5 * u, Font.semiboldRoundedSystemFont(10.5 * u), C(INK, MUT), 'center');
  };
  const macroBar = (x, y, w, key, label, v, g) => {
    const t = g ? Math.min(1, v / g) : 0;
    text(c, label, x, y, w, 11.5 * u, Font.semiboldRoundedSystemFont(11.5 * u), C(INK, 0.9), ar ? 'right' : 'left');
    text(c, `${fmt(v)}/${fmt(g)}g`, x, y, w, 11 * u, Font.mediumRoundedSystemFont(11 * u), C(INK, MUT), ar ? 'left' : 'right');
    const by = y + 10 * u, bh = 6 * u;
    rr(c, x, by, w, bh, bh / 2, C('#FFFFFF', 0.09));
    if (t > 0) { const fw = Math.max(bh, w * t), fx = ar ? x + w - fw : x; rr(c, fx, by, fw, bh, bh / 2, C(MAC[key][0])); }
  };
  const chip = (x, y, kind, label, color) => { icon(c, kind, x, y - 6 * u, 12 * u, color); text(c, label, x + 16 * u, y, 60 * u, 11.5 * u, Font.semiboldRoundedSystemFont(11.5 * u), C(INK, 0.85), 'left'); };

  if (fam === 'small') {
    const cx = sz.w / 2, r = 47 * u, cy = 14 * u + r + 6 * u;
    drawRing(cx, cy, r, 11 * u, 27 * u);
    // macro dots row, centred under the ring
    const items = [['p', L.P, d.protein.eaten], ['c', L.C, d.carbs.eaten], ['f', L.F, d.fat.eaten]];
    const iw = 44 * u, total = iw * 3, x0 = (sz.w - total) / 2, yy = sz.h - 17 * u;
    (ar ? items.slice().reverse() : items).forEach(([k, lab, v], i) => {
      const x = x0 + i * iw; circle(c, x + 6 * u, yy, 3.4 * u, C(MAC[k][0]));
      text(c, `${fmt(v)}g`, x + 12 * u, yy, iw - 12 * u, 11 * u, Font.semiboldRoundedSystemFont(11 * u), C(INK, 0.85), 'left');
    });
    return c.getImage();
  }

  // medium & large share the top band
  const band = S, cx = band / 2, r = 51 * u;
  drawRing(cx, band / 2, r, 12 * u, 29 * u);
  const rx = band + 2 * u, rw = sz.w - rx - 18 * u;
  // header: Today + streak
  text(c, L.today, rx, 22 * u, rw, 13 * u, Font.boldRoundedSystemFont(13 * u), C(INK), ar ? 'right' : 'left');
  if (d.streak) {
    const st = String(d.streak), cw = (st.length * 7.4 + 26) * u, chx = ar ? rx : rx + rw - cw;
    rr(c, chx, 13 * u, cw, 18 * u, 9 * u, C('#FFFFFF', 0.08));
    icon(c, 'flame', chx + 7 * u, 16 * u, 11 * u, C('#FF9F45'));
    text(c, st, chx + 20 * u, 22 * u, cw - 22 * u, 11.5 * u, Font.boldRoundedSystemFont(11.5 * u), C(INK), 'left');
  }
  macroBar(rx, 47 * u, rw, 'p', L.p, d.protein.eaten, d.protein.goal);
  macroBar(rx, 77 * u, rw, 'c', L.c, d.carbs.eaten, d.carbs.goal);
  macroBar(rx, 107 * u, rw, 'f', L.f, d.fat.eaten, d.fat.goal);
  // footer chips
  const foot = [];
  if (d.steps != null) foot.push(['steps', fmt(d.steps), C('#7FE3B0')]);
  foot.push(['drop', `${d.water.glasses}/${d.water.goal}`, C('#7CC0FF')]);
  if (d.sleep_min) foot.push(['moon', `${Math.floor(d.sleep_min / 60)}h${String(d.sleep_min % 60).padStart(2, '0')}`, C('#C3A6FF')]);
  const fw = rw / Math.max(3, foot.length);
  (ar ? foot.slice().reverse() : foot).forEach(([k, lab, col], i) => chip(rx + i * fw, 140 * u, k, lab, col));

  if (fam === 'medium') { if (stale) staleDot(c, sz, u); return c.getImage(); }

  // ---------- large: week chart + recovery + meals ----------
  const pad = 18 * u, y0 = band + 4 * u;
  rr(c, pad, y0, sz.w - pad * 2, 1, 0.5, C('#FFFFFF', 0.08));
  text(c, L.week, pad, y0 + 18 * u, sz.w - pad * 2, 12.5 * u, Font.boldRoundedSystemFont(12.5 * u), C(INK, 0.9), ar ? 'right' : 'left');
  const wk = d.week || [], gmax = Math.max(d.kcal.goal * 1.25, ...wk.map(x => x.kcal), 1);
  const chartTop = y0 + 32 * u, chartH = 64 * u, colW = (sz.w - pad * 2) / 7, barW = Math.min(22 * u, colW * 0.5);
  const goalY = chartTop + chartH - chartH * (d.kcal.goal / gmax);
  for (let x = pad; x < sz.w - pad; x += 7 * u) rr(c, x, goalY, 3.5 * u, 1.2 * u, 0.6 * u, C('#FFFFFF', 0.22));
  const order = ar ? wk.slice().reverse() : wk;
  order.forEach((x, i) => {
    const bx = pad + colW * i + (colW - barW) / 2, h = Math.max(barW * 0.5, chartH * (x.kcal / gmax)), isToday = x.date === d.date;
    rr(c, bx, chartTop, barW, chartH, barW / 2, C('#FFFFFF', 0.05));
    if (x.kcal) rr(c, bx, chartTop + chartH - h, barW, h, barW / 2, x.kcal > d.kcal.goal * 1.05 ? C('#F2553D', isToday ? 1 : 0.75) : C(isToday ? acc[0] : acc[1], isToday ? 1 : 0.7));
    const dow = (new Date(x.date + 'T12:00:00').getDay() + 6) % 7;
    text(c, L.days[dow], bx - 6 * u, chartTop + chartH + 11 * u, barW + 12 * u, 10.5 * u, isToday ? Font.heavyRoundedSystemFont(10.5 * u) : Font.semiboldRoundedSystemFont(10.5 * u), C(INK, isToday ? 1 : MUT), 'center');
  });
  // bottom: recovery + meals
  const by = chartTop + chartH + 24 * u, bh = sz.h - by - 14 * u, half = (sz.w - pad * 2 - 10 * u) / 2;
  const recX = ar ? pad + half + 10 * u : pad, mealX = ar ? pad : pad + half + 10 * u;
  rr(c, recX, by, half, bh, 16 * u, C('#FFFFFF', 0.06));
  rr(c, mealX, by, half, bh, 16 * u, C('#FFFFFF', 0.06));
  const rec = d.recovery || { score: 0, level: 'good' }, rcol = { high: ['#7FE3B0', '#2FBF78'], good: acc, low: ['#FFD27A', '#F0A52C'], rest: ['#FFA26B', '#F2553D'] }[rec.level] || acc;
  const rcx = recX + 12 * u + 20 * u, rcy = by + bh / 2;
  arc(c, rcx, rcy, 18 * u, 0, 1, 5.5 * u, C('#FFFFFF', 0.1));
  arc(c, rcx, rcy, 18 * u, 0, Math.max(0.02, rec.score / 100), 5.5 * u, rcol[0], rcol[1]);
  text(c, String(rec.score), rcx - 18 * u, rcy, 36 * u, 13 * u, Font.heavyRoundedSystemFont(13 * u), C(INK), 'center');
  const tx = recX + 56 * u, tw = half - 60 * u;
  text(c, L.rec, tx, rcy - 9 * u, tw, 10.5 * u, Font.semiboldRoundedSystemFont(10.5 * u), C(INK, MUT), 'left');
  text(c, L.lv[rec.level] || '', tx, rcy + 8 * u, tw, 12 * u, Font.boldRoundedSystemFont(12 * u), C(rcol[0]), 'left');
  // meals list
  const ms = d.meals || [], mx = mealX + 12 * u, mw = half - 24 * u;
  if (!ms.length) text(c, L.none, mx, by + bh / 2, mw, 11.5 * u, Font.semiboldRoundedSystemFont(11.5 * u), C(INK, MUT), ar ? 'right' : 'left');
  else {
    const rows = ms.slice(0, 2), rowH = bh / (rows.length + (d.meal_count > 2 ? 0.8 : 0) + 0.2);
    rows.forEach((m, i) => {
      const yy = by + rowH * (i + 0.6);
      text(c, m.name, ar ? mx + 38 * u : mx, yy, mw - 40 * u, 11.5 * u, Font.semiboldRoundedSystemFont(11.5 * u), C(INK, 0.92), ar ? 'right' : 'left');
      text(c, fmt(m.kcal), ar ? mx : mx + mw - 38 * u, yy, 38 * u, 11.5 * u, Font.boldRoundedSystemFont(11.5 * u), C(INK, MUT), ar ? 'left' : 'right');
    });
    if (d.meal_count > 2) text(c, L.more(d.meal_count - 2), mx, by + rowH * (rows.length + 0.45), mw, 10.5 * u, Font.semiboldRoundedSystemFont(10.5 * u), C(acc[0]), ar ? 'right' : 'left');
  }
  if (stale) staleDot(c, sz, u);
  return c.getImage();
}
function staleDot(c, sz, u) { circle(c, sz.w - 9 * u, 9 * u, 3 * u, C('#F5A524')); }

// ---------- Lock Screen ----------
function drawCircular(sz, d, L) {
  const c = ctx(sz), s = sz.w, cx = s / 2, cy = s / 2, r = s / 2 - 5.5, over = d.kcal.left < 0;
  const pct = d.kcal.goal ? Math.min(1, d.kcal.eaten / d.kcal.goal) : 0;
  // gauge open at the bottom (like Apple's), 0.125..0.875 turns
  const a0 = 0.125 + 0.5, span = 0.75; // starts bottom-left, goes over the top to bottom-right
  arc(c, cx, cy, r, a0, a0 + span, 5, C('#FFFFFF', 0.28));
  if (pct > 0) arc(c, cx, cy, r, a0, a0 + span * (over ? 1 : pct), 5, C('#FFFFFF'));
  const n = fmt(Math.abs(d.kcal.left)), fs = n.length > 4 ? 15 : 17.5;
  text(c, n, 0, cy - 1, s, fs, Font.heavyRoundedSystemFont(fs), C('#FFFFFF'), 'center');
  icon(c, over ? 'bolt' : 'flame', cx - 5.5, cy + 14, 11, C('#FFFFFF', 0.9));
  return c.getImage();
}
function drawRect(sz, d, L) {
  const c = ctx(sz), h = sz.h, over = d.kcal.left < 0, pct = d.kcal.goal ? Math.min(1, d.kcal.eaten / d.kcal.goal) : 0;
  const r = h / 2 - 7, cx = h / 2, cy = h / 2;
  arc(c, cx, cy, r, 0, 1, 5.5, C('#FFFFFF', 0.25));
  if (pct > 0) arc(c, cx, cy, r, 0, over ? 1 : pct, 5.5, C('#FFFFFF'));
  icon(c, over ? 'bolt' : 'flame', cx - 7.5, cy - 8, 15, C('#FFFFFF'));
  const x = h + 6, w = sz.w - x - 2;
  text(c, fmt(Math.abs(d.kcal.left)), x, 19, w, 21, Font.heavyRoundedSystemFont(21), C('#FFFFFF'), 'left');
  text(c, over ? L.over : L.left, x, 37, w, 12, Font.semiboldRoundedSystemFont(12), C('#FFFFFF', 0.75), 'left');
  const pg = d.protein.goal ? Math.min(1, d.protein.eaten / d.protein.goal) : 0, by = 52, bw = w - 4;
  text(c, `${L.p} ${fmt(d.protein.eaten)}/${fmt(d.protein.goal)}g`, x, by, w, 10.5, Font.semiboldRoundedSystemFont(10.5), C('#FFFFFF', 0.85), 'left');
  rr(c, x, by + 9, bw, 4.5, 2.25, C('#FFFFFF', 0.25));
  if (pg > 0) rr(c, x, by + 9, Math.max(4.5, bw * pg), 4.5, 2.25, C('#FFFFFF'));
  return c.getImage();
}

// ---------- empty / error ----------
function drawEmpty(sz, err, lock, acc, ar) {
  const c = ctx(sz);
  const msg = { nokey: ar ? 'افتح Scriptable وشغّل Luqma لإضافة مفتاحك' : 'Open Scriptable and run Luqma to add your key', auth: ar ? 'المفتاح غير صالح. أنشئ مفتاحاً جديداً في لقمة' : 'Key not valid. Make a new widget key in Luqma', offline: ar ? 'غير متصل' : 'Offline', server: ar ? 'تعذّر التحميل' : "Couldn't load" }[err] || 'Luqma';
  if (lock) { icon(c, 'flame', sz.w / 2 - 8, sz.h / 2 - 20, 16, C('#FFFFFF')); text(c, msg, 4, sz.h / 2 + 10, sz.w - 8, 10, Font.semiboldRoundedSystemFont(10), C('#FFFFFF'), 'center'); return c.getImage(); }
  bg(c, sz, acc);
  const u = Math.min(sz.w, sz.h) / 158;
  rr(c, sz.w / 2 - 22 * u, sz.h / 2 - 40 * u, 44 * u, 44 * u, 12 * u, C(acc[1]));
  icon(c, 'flame', sz.w / 2 - 11 * u, sz.h / 2 - 29 * u, 22 * u, C('#FFFFFF'));
  text(c, msg, 14 * u, sz.h / 2 + 22 * u, sz.w - 28 * u, 12 * u, Font.semiboldRoundedSystemFont(12 * u), C(INK, 0.85), 'center');
  return c.getImage();
}
