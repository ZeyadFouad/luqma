// Luqma widget for Scriptable — Lock Screen and Home Screen (small, medium, large).
// 1) Paste this whole script into a new Scriptable script named "Luqma".
// 2) Run it once inside Scriptable and paste your widget key (starts with lq_).
// 3) Add a Scriptable widget to your Lock Screen or Home Screen and choose the "Luqma" script.
const API = 'https://luqma-nine.vercel.app/api/widget';
const APP = 'https://luqma-nine.vercel.app/';
const KEY = 'luqma_widget_key';
const CACHE = 'luqma_widget_cache.json';
const INK = '#F6F4FB', MUT = 0.56;
const PAPER = '#F6F5F1', PINK = '#151829', PMUT = 0.55, RULE = '#E2E1DD';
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


// ---------- Home Screen: the notebook page ----------
function serif(sz) { const f = new Font('Didot-Bold', sz); return f || Font.boldSystemFont(sz); }
function paper(c, sz, acc, u) {
  c.setFillColor(C(PAPER)); c.fillRect(new Rect(0, 0, sz.w, sz.h));
  c.setFillColor(C(acc[1])); c.fillRect(new Rect(0, 0, 8 * u, sz.h));
}
function hline(c, x, y, w, col, t) { c.setFillColor(col); c.fillRect(new Rect(x, y, w, t || 1)); }
function dots(c, x1, x2, y, u) { for (let x = x1; x < x2 - 2 * u; x += 4 * u) circle(c, x, y, 0.7 * u, C(PINK, 0.3)); }
function drawHome(fam, sz, d, L, acc, ar, stale) {
  const S = sz.h > sz.w ? sz.w / 2.14 : sz.h, u = S / 158, c = ctx(sz); paper(c, sz, acc, u);
  const left = d.kcal.left, over = left < 0, pct = d.kcal.goal ? Math.min(1, d.kcal.eaten / d.kcal.goal) : 0;
  const pad = 20 * u, A = ar ? 'right' : 'left', dayTxt = new Date(d.date + 'T12:00:00').toLocaleDateString(ar ? 'ar' : 'en-GB', { weekday: 'short', day: 'numeric' });
  // number block
  const block = (x, w, numSize) => {
    text(c, dayTxt + (d.streak ? (ar ? ` · صفحة ${d.streak}` : ` · No. ${d.streak}`) : ''), x, 20 * u, w, 10.5 * u, Font.mediumSystemFont(10.5 * u), C(PINK, PMUT), A);
    text(c, fmt(Math.abs(left)), x - 2 * u, 20 * u + numSize * 0.82, w + 4 * u, numSize, serif(numSize), over ? C('#E0533D') : C(PINK), A);
    text(c, `${over ? L.over : L.left}${fam === 'small' ? '' : ' · ' + (ar ? 'من ' : 'of ') + fmt(d.kcal.goal)}`, x, 20 * u + numSize * 1.55, w, 11 * u, Font.mediumSystemFont(11 * u), C(PINK, PMUT), A);
    const by = 20 * u + numSize * 1.9;
    hline(c, x, by, w, C(RULE), 2 * u); const fw = Math.max(3 * u, w * pct); hline(c, ar ? x + w - fw : x, by - 0.5 * u, fw, over ? C('#E0533D') : C(PINK), 3 * u);
    return by;
  };
  if (fam === 'small') {
    const by = block(pad, sz.w - pad - 14 * u, 44 * u);
    const items = [[d.protein.eaten, L.P], [d.carbs.eaten, L.C], [d.fat.eaten, L.F]], iw = (sz.w - pad - 14 * u) / 3;
    (ar ? items.slice().reverse() : items).forEach(([v, l], i) => { text(c, `${fmt(v)}`, pad + i * iw, by + 18 * u, iw, 15 * u, serif(15 * u), C(PINK), 'left'); text(c, l, pad + i * iw + (String(fmt(v)).length * 8.5 + 3) * u, by + 19 * u, 20 * u, 10 * u, Font.mediumSystemFont(10 * u), C(PINK, PMUT), 'left'); });
    if (stale) staleDot(c, sz, u); return c.getImage();
  }
  const lw = 128 * u, bx = ar ? sz.w - pad - lw + 6 * u : pad;
  block(bx, lw - 6 * u, 42 * u);
  // receipt of meals
  const rx = ar ? 16 * u : pad + lw + 6 * u, rw = sz.w - lw - pad - 22 * u;
  const ms = (d.meals || []).slice(0, 3); let y = 26 * u;
  if (!ms.length) text(c, L.none, rx, 50 * u, rw, 11.5 * u, Font.mediumSystemFont(11.5 * u), C(PINK, PMUT), A);
  ms.forEach(m => { text(c, m.name, ar ? rx + 36 * u : rx, y, rw - 40 * u, 12 * u, Font.mediumSystemFont(12 * u), C(PINK), A); text(c, fmt(m.kcal), ar ? rx : rx + rw - 36 * u, y, 36 * u, 14 * u, serif(14 * u), C(PINK), ar ? 'left' : 'right'); hline(c, rx, y + 11 * u, rw, C(RULE)); y += 25 * u; });
  const foot = []; if (d.steps != null) foot.push(['steps', fmt(d.steps)]); foot.push(['drop', d.water.goal_ml ? `${+(d.water.ml / 1000).toFixed(2)}/${+(d.water.goal_ml / 1000).toFixed(2)} L` : `${d.water.glasses}/${d.water.goal}`]); if (d.sleep_min) foot.push(['moon', `${Math.floor(d.sleep_min / 60)}h${String(d.sleep_min % 60).padStart(2, '0')}`]);
  const fw = rw / 3; (ar ? foot.slice().reverse() : foot).forEach(([k, l], i) => { icon(c, k, rx + i * fw, 128 * u, 11 * u, C(k === 'drop' ? '#2F9BD8' : k === 'moon' ? '#7E52E8' : '#2E9E6A')); text(c, l, rx + i * fw + 15 * u, 134 * u, fw - 15 * u, 11 * u, Font.semiboldSystemFont(11 * u), C(PINK, .8), 'left'); });
  if (fam === 'medium') { if (stale) staleDot(c, sz, u); return c.getImage(); }
  // large: week ledger + recovery
  const y0 = S + 6 * u; hline(c, pad, y0, sz.w - pad - 16 * u, C(PINK), 1.5 * u);
  text(c, L.week, pad, y0 + 16 * u, sz.w - pad * 2, 11.5 * u, Font.semiboldSystemFont(11.5 * u), C(PINK, PMUT), A);
  const wk = d.week || [], gmax = Math.max(d.kcal.goal * 1.25, ...wk.map(x => x.kcal), 1), top = y0 + 30 * u, ch = 64 * u, cw = (sz.w - pad - 16 * u) / 7, bw = Math.min(18 * u, cw * .45);
  const gy = top + ch - ch * (d.kcal.goal / gmax); for (let x = pad; x < sz.w - 16 * u; x += 7 * u) hline(c, x, gy, 3.5 * u, C(acc[1], .6), 1.2 * u);
  (ar ? wk.slice().reverse() : wk).forEach((x, i) => {
    const bx2 = pad + cw * i + (cw - bw) / 2, h = Math.max(2 * u, ch * (x.kcal / gmax)), today = x.date === d.date;
    if (x.kcal) rr(c, bx2, top + ch - h, bw, h, 2 * u, x.kcal > d.kcal.goal * 1.05 ? C('#E0533D') : C(PINK, today ? 1 : .75));
    const dow = (new Date(x.date + 'T12:00:00').getDay() + 6) % 7; text(c, L.days[dow], bx2 - 6 * u, top + ch + 11 * u, bw + 12 * u, 10 * u, today ? Font.boldSystemFont(10 * u) : Font.mediumSystemFont(10 * u), C(PINK, today ? 1 : PMUT), 'center');
  });
  const ry = top + ch + 26 * u; hline(c, pad, ry, sz.w - pad - 16 * u, C(RULE));
  const rec = d.recovery || { score: 0, level: 'good' }, rcol = { high: '#2E9E6A', good: acc[1], low: '#D99A22', rest: '#E0533D' }[rec.level] || acc[1];
  const RW = sz.w - 16 * u;
  if (!ar) {
    text(c, L.rec, pad, ry + 22 * u, 100 * u, 12 * u, Font.mediumSystemFont(12 * u), C(PINK), 'left');
    dots(c, pad + 66 * u, RW - 132 * u, ry + 24 * u, u);
    text(c, `${rec.score}`, RW - 130 * u, ry + 22 * u, 32 * u, 20 * u, serif(20 * u), C(rcol), 'right');
    text(c, L.lv[rec.level] || '', RW - 94 * u, ry + 22 * u, 94 * u, 10.5 * u, Font.semiboldSystemFont(10.5 * u), C(rcol), 'left');
  } else {
    text(c, L.rec, RW - 100 * u, ry + 22 * u, 100 * u, 12 * u, Font.mediumSystemFont(12 * u), C(PINK), 'right');
    dots(c, pad + 134 * u, RW - 66 * u, ry + 24 * u, u);
    text(c, L.lv[rec.level] || '', pad, ry + 22 * u, 94 * u, 10.5 * u, Font.semiboldSystemFont(10.5 * u), C(rcol), 'left');
    text(c, `${rec.score}`, pad + 96 * u, ry + 22 * u, 32 * u, 20 * u, serif(20 * u), C(rcol), 'left');
  }
  if (stale) staleDot(c, sz, u); return c.getImage();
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
  const u = Math.min(sz.w, sz.h) / 158; paper(c, sz, acc, u);
  rr(c, sz.w / 2 - 22 * u, sz.h / 2 - 40 * u, 44 * u, 44 * u, 12 * u, C(acc[1]));
  icon(c, 'flame', sz.w / 2 - 11 * u, sz.h / 2 - 29 * u, 22 * u, C('#FFFFFF'));
  text(c, msg, 14 * u, sz.h / 2 + 22 * u, sz.w - 28 * u, 12 * u, Font.semiboldSystemFont(12 * u), C('#151829', 0.85), 'center');
  return c.getImage();
}
