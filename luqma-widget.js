// Luqma widget for Scriptable (Lock Screen + Home Screen).
// 1) Paste this whole script into a new Scriptable script named "Luqma".
// 2) Run it once inside Scriptable and paste your widget key (starts with lq_).
// 3) Add a Scriptable widget to your Lock Screen or Home Screen and choose the "Luqma" script.
const API = 'https://luqma-nine.vercel.app/api/widget';
const KEY = 'luqma_widget_key';
const ACC = new Color('#D2364F');

let key = Keychain.contains(KEY) ? Keychain.get(KEY) : '';
if (config.runsInApp && !config.runsInWidget) {
  const a = new Alert();
  a.title = 'Luqma widget';
  a.message = 'Paste your Luqma widget key (it starts with lq_). Find it in Luqma → Profile → Widgets.';
  a.addTextField('lq_…', key);
  a.addAction('Save');
  a.addCancelAction('Cancel');
  if (await a.present() === 0) {
    key = a.textFieldValue(0).trim().replace(/^Bearer\s+/i, '');
    Keychain.set(KEY, key);
  }
}

let d = null, err = '';
if (!key) err = 'Open Scriptable and run Luqma to add your key';
else {
  try {
    const r = new Request(API);
    r.headers = { Authorization: 'Bearer ' + key };
    r.timeoutInterval = 15;
    d = await r.loadJSON();
    if (d.error) { err = d.error === 'auth' ? 'Key not valid. Make a new widget key in Luqma.' : 'Could not load'; d = null; }
  } catch (e) { err = 'Offline'; }
}

const ar = d && d.lang === 'ar';
const L = ar ? { left: 'متبقية', over: 'زيادة', kcal: 'سعرة', p: 'بروتين', steps: 'خطوات', water: 'ماء', sleep: 'نوم', streak: 'يوم' }
             : { left: 'left', over: 'over', kcal: 'kcal', p: 'Protein', steps: 'steps', water: 'Water', sleep: 'Sleep', streak: 'day streak' };
const fmt = x => Math.round(x || 0).toLocaleString('en');
const fam = config.widgetFamily || 'medium';

function ring(size, pct, line, color, track) {
  const c = new DrawContext();
  c.size = new Size(size, size); c.opaque = false; c.respectScreenScale = true;
  const r = size / 2 - line / 2, cx = size / 2, cy = size / 2;
  const arc = (from, to, col) => {
    const p = new Path(), pts = [], steps = Math.max(2, Math.round(80 * (to - from)));
    for (let i = 0; i <= steps; i++) { const a = -Math.PI / 2 + 2 * Math.PI * (from + (to - from) * i / steps); pts.push(new Point(cx + r * Math.cos(a), cy + r * Math.sin(a))); }
    p.addLines(pts); c.addPath(p); c.setStrokeColor(col); c.setLineWidth(line); c.strokePath();
  };
  arc(0, 1, track);
  if (pct > 0) arc(0, Math.min(1, pct), color);
  return c.getImage();
}

const w = new ListWidget();
w.url = 'https://luqma-nine.vercel.app/';
w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);

if (!d) {
  const t = w.addText(err || 'Luqma'); t.font = Font.mediumSystemFont(12); t.minimumScaleFactor = 0.6;
} else {
  const left = d.kcal.left, pct = d.kcal.goal ? d.kcal.eaten / d.kcal.goal : 0;
  const leftTxt = `${fmt(Math.abs(left))} ${left < 0 ? L.over : L.left}`;
  if (fam === 'accessoryInline') {
    w.addText(`🔥 ${leftTxt} · P ${fmt(d.protein.eaten)}g`);
  } else if (fam === 'accessoryCircular') {
    // drawn separately below
  } else if (fam === 'accessoryRectangular') {
    const a = w.addText(`🔥 ${leftTxt}`); a.font = Font.boldSystemFont(15);
    const b = w.addText(`${L.p} ${fmt(d.protein.eaten)}/${fmt(d.protein.goal)}g`); b.font = Font.systemFont(12);
    const extra = [d.steps != null ? `👟 ${fmt(d.steps)}` : '', d.streak ? `🔥${d.streak}` : ''].filter(Boolean).join('  ');
    if (extra) { const c = w.addText(extra); c.font = Font.systemFont(12); }
  } else {
    // Home Screen
    w.backgroundColor = Color.dynamic(new Color('#FFFFFF'), new Color('#1C1D2E'));
    const ink = Color.dynamic(new Color('#1A1B2E'), new Color('#F2F3F7')), mut = Color.dynamic(new Color('#6B6E80'), new Color('#9A9DB2'));
    const row = w.addStack(); row.centerAlignContent();
    const rs = row.addStack(); rs.size = new Size(78, 78); rs.backgroundImage = ring(78, pct, 9, left < 0 ? new Color('#E0533D') : ACC, Color.dynamic(new Color('#EEF0F4'), new Color('#26273A')));
    rs.centerAlignContent(); rs.layoutVertically();
    const n = rs.addText(fmt(Math.abs(left))); n.font = Font.heavySystemFont(17); n.textColor = ink; n.centerAlignText();
    const l = rs.addText(left < 0 ? L.over : L.left); l.font = Font.mediumSystemFont(9); l.textColor = mut; l.centerAlignText();
    if (fam !== 'small') {
      row.addSpacer(14);
      const col = row.addStack(); col.layoutVertically(); col.spacing = 5;
      const line = (label, v, g, color) => {
        const st = col.addStack(); st.layoutVertically();
        const t = st.addText(`${label}  ${fmt(v)}/${fmt(g)}g`); t.font = Font.semiboldSystemFont(11); t.textColor = ink;
        const bar = new DrawContext(); bar.size = new Size(140, 6); bar.opaque = false; bar.respectScreenScale = true;
        const bg = new Path(); bg.addRoundedRect(new Rect(0, 0, 140, 6), 3, 3); bar.addPath(bg); bar.setFillColor(Color.dynamic(new Color('#EEF0F4'), new Color('#26273A'))); bar.fillPath();
        const fg = new Path(); fg.addRoundedRect(new Rect(0, 0, Math.max(6, 140 * Math.min(1, g ? v / g : 0)), 6), 3, 3); bar.addPath(fg); bar.setFillColor(color); bar.fillPath();
        st.addImage(bar.getImage()).imageSize = new Size(140, 6);
      };
      line(L.p, d.protein.eaten, d.protein.goal, new Color('#3B82C4'));
      line(ar ? 'كربوهيدرات' : 'Carbs', d.carbs.eaten, d.carbs.goal, new Color('#E3A72F'));
      line(ar ? 'دهون' : 'Fat', d.fat.eaten, d.fat.goal, new Color('#8B5CF6'));
    }
    w.addSpacer(8);
    const foot = [d.steps != null ? `👟 ${fmt(d.steps)}` : '', `💧 ${d.water.glasses}/${d.water.goal}`, d.sleep_min ? `😴 ${Math.floor(d.sleep_min / 60)}h${String(d.sleep_min % 60).padStart(2, '0')}` : '', d.streak ? `🔥 ${d.streak}` : ''].filter(Boolean).join('   ');
    const f = w.addText(foot); f.font = Font.mediumSystemFont(11); f.textColor = mut; f.minimumScaleFactor = 0.7;
  }
}

// Circular Lock Screen widget: ring image with the number in the middle.
if (d && fam === 'accessoryCircular') {
  const left = d.kcal.left, pct = d.kcal.goal ? d.kcal.eaten / d.kcal.goal : 0;
  const c = new ListWidget();
  c.addAccessoryWidgetBackground = true;
  c.backgroundImage = ring(64, pct, 5, Color.white(), new Color('#ffffff', 0.25));
  c.url = 'https://luqma-nine.vercel.app/';
  c.addSpacer();
  const t = c.addText(fmt(Math.abs(left))); t.font = Font.boldRoundedSystemFont(14); t.centerAlignText(); t.minimumScaleFactor = 0.6;
  const s = c.addText(left < 0 ? L.over : 'kcal'); s.font = Font.systemFont(9); s.centerAlignText();
  c.addSpacer();
  Script.setWidget(c);
} else {
  Script.setWidget(w);
}
if (config.runsInApp) await w.presentMedium();
Script.complete();
