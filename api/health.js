// Luqma health sync: an iOS Shortcut posts today's Apple Health totals here.
// Auth: personal sync key (Authorization: Bearer lq_...), stored only as a SHA-256 hash in the items table.
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (server only, never sent to the browser)
const crypto = require('crypto');

const n = v => {
  if (v == null || v === '') return null;
  const x = parseFloat(String(v).replace(/[^\d.\-]/g, ''));
  return Number.isFinite(x) && x >= 0 ? x : null;
};

// ---- sleep from the samples themselves ----
// The Shortcut can send every sleep sample's start, end and kind, one per line. Records overlap (a whole-night one plus
// stages, or two apps), so adding durations is wrong. The night is cut at every start and end and each piece counted once.
const list = v => (Array.isArray(v) ? v : String(v ?? '').split(/\r?\n/)).map(x => String(x ?? '').trim()).filter(Boolean);
const digits = t => t.replace(/[٠-٩]/g, c => c.charCodeAt(0) - 0x660);
// a moment as minutes on the person's own clock (their time zone), whatever format it arrives in
function wall(v, tz) {
  let t = digits(String(v)).replace(/[\u202f\u00a0\u200e\u200f]/g, ' ').replace(/\s+at\s+|،/gi, ' ').replace(/ص/g, 'AM').replace(/م(?![\u0600-\u06ff])/g, 'PM').trim();
  const iso = t.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2})?$/i);
  if (iso && !iso[7]) return Date.UTC(+iso[1], iso[2] - 1, +iso[3], +iso[4], +iso[5], +(iso[6] || 0)) / 6e4;
  if (iso) {
    const d = new Date(t.replace(' ', 'T').replace(/([+-]\d{2})(\d{2})$/, '$1:$2')); if (isNaN(d)) return null;
    const q = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(d).map(x => [x.type, x.value]));
    return Date.UTC(+q.year, q.month - 1, +q.day, +q.hour, +q.minute, +q.second) / 6e4;
  }
  const dm = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}),?\s+(.*)$/); if (dm) t = `${dm[3]}-${dm[2].padStart(2, '0')}-${dm[1].padStart(2, '0')} ${dm[4]}`;   // day first, as in Malaysia, Egypt and Saudi Arabia
  const d = new Date(t + ' UTC'); return isNaN(d) ? null : d.getTime() / 6e4;
}
const kindOf = v => { const t = String(v || '').toLowerCase(); return /bed|سرير/.test(t) ? 'bed' : /awake|مستيقظ|استيقاظ/.test(t) ? 'awake' : /rem|حركة/.test(t) ? 'rem' : /core|light|أساسي|خفيف/.test(t) ? 'core' : /deep|عميق/.test(t) ? 'deep' : 'asleep'; };
function sleepFromSamples(from, to, kinds, date, tz) {
  const F = list(from), T = list(to), K = list(kinds), N = Math.min(F.length, T.length, 400), S = [];
  if (!N || F.length !== T.length) return null;
  for (let i = 0; i < N; i++) { const a = wall(F[i], tz), b = wall(T[i], tz), k = K.length === F.length ? kindOf(K[i]) : 'asleep'; if (a != null && b != null && b > a && b - a < 1440 && k !== 'bed') S.push({ a, b, k, v: String(K.length === F.length ? K[i] : '-').slice(0, 24) }); }
  if (!S.length) return null;
  S.sort((x, y) => x.a - y.a);
  // separate sleeps more than 2 hours apart, keep the ones that ended on this day, and take the longest as the night
  const G = []; for (const x of S) { const g = G.at(-1); if (g && x.a - g.b < 120) { g.s.push(x); g.b = Math.max(g.b, x.b); } else G.push({ a: x.a, b: x.b, s: [x] }); }
  const d0 = Date.parse(date + 'T00:00:00Z') / 6e4, day = G.filter(g => g.b >= d0 && g.b < d0 + 1440); if (!day.length) return null;
  const out = { min: 0, awake: 0, rem: 0, core: 0, deep: 0, asleep: 0 };
  let night = null;
  const say = {}; for (const x of S) say[x.v] = (say[x.v] || 0) + 1;
  for (const g of day) {
    const cut = [...new Set(g.s.flatMap(x => [x.a, x.b]))].sort((x, y) => x - y), one = { awake: 0, rem: 0, core: 0, deep: 0, asleep: 0 }, seg = []; let first = null, last = null;
    for (let i = 0; i + 1 < cut.length; i++) {
      const on = new Set(g.s.filter(x => x.a <= cut[i] && x.b >= cut[i + 1]).map(x => x.k)), k = ['deep', 'rem', 'core', 'awake', 'asleep'].find(z => on.has(z)); if (!k) continue;
      one[k] += cut[i + 1] - cut[i]; const q = seg.at(-1); if (q && q[0] === k && Math.abs(q[2] - cut[i]) < .5) q[2] = cut[i + 1]; else seg.push([k, cut[i], cut[i + 1]]); if (k !== 'awake') { first ??= cut[i]; last = cut[i + 1]; }
    }
    const m = one.rem + one.core + one.deep + one.asleep; out.min += m; for (const k in one) out[k] += one[k];
    if (first != null && (!night || m > night.m)) night = { m, first, last, seg };
  }
  if (!night || out.min < 1) return null;
  const hm = x => { const q = ((Math.round(x) % 1440) + 1440) % 1440; return String(Math.floor(q / 60)).padStart(2, '0') + ':' + String(q % 60).padStart(2, '0'); };
  for (const k in out) out[k] = Math.round(out[k]);
  return { ...out, start: hm(night.first), end: hm(night.last), say,
    segs: night.seg.filter(q => q[2] > night.first && q[1] < night.last).slice(0, 160).map(([k, a, b]) => [k, Math.round(a - night.first), Math.max(1, Math.round(b - a))]) };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const SB = process.env.SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SB || !KEY) return res.status(500).json({ error: 'not_configured' });

  const tok = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  if (tok.length < 20) return res.status(401).json({ error: 'auth' });
  const hash = crypto.createHash('sha256').update(tok).digest('hex');

  // new "sb_secret_" keys go only in the apikey header; legacy service_role JWTs also in Authorization
  const h = { apikey: KEY, 'Content-Type': 'application/json' };
  if (!KEY.startsWith('sb_secret_')) h.Authorization = 'Bearer ' + KEY;

  try {
    const own = await fetch(`${SB}/rest/v1/items?col=eq.healthkey&id=eq.${hash}&select=user_id`, { headers: h });
    const rows = await own.json().catch(() => null);
    const keyType = KEY.startsWith('sb_secret_') ? 'secret' : KEY.startsWith('sb_publishable_') ? 'publishable' : KEY.startsWith('eyJ') ? 'jwt' : 'other';
    if (!own.ok) { console.log(JSON.stringify({ luqma: 'health', err: 'db', status: own.status, keyType })); return res.status(500).json({ error: 'db', status: own.status, keyType }); }
    if (keyType === 'publishable') return res.status(500).json({ error: 'wrong_server_key', hint: 'SUPABASE_SERVICE_ROLE_KEY must be the secret (sb_secret_) key' });
    if (!Array.isArray(rows) || !rows[0]) { console.log(JSON.stringify({ luqma: 'health', err: 'nokey', keyType })); return res.status(401).json({ error: 'auth' }); }
    const uid = rows[0].user_id;

    let b = req.body || {};
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
    const tz = typeof b.tz === 'string' && /^[A-Za-z_\/]+$/.test(b.tz) ? b.tz : 'Asia/Kuala_Lumpur';
    const date = /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') ? b.date : new Date().toLocaleDateString('en-CA', { timeZone: tz });

    let workouts = b.workouts;
    if (typeof workouts === 'string') workouts = workouts.split(/\n|;/).map(s => s.trim()).filter(Boolean).map(name => ({ name: name.slice(0, 60) }));
    if (!Array.isArray(workouts)) workouts = [];
    workouts = workouts.slice(0, 12).map(w => typeof w === 'string' ? { name: w.slice(0, 60) } : {
      name: String(w.name || w.type || 'Workout').slice(0, 60), minutes: n(w.minutes ?? w.duration), kcal: n(w.kcal ?? w.energy)
    });

    const patch = { healthAt: new Date().toISOString() };
    // sleep: minutes, hours, seconds, "7:12", or "7 hr 12 min"
    const dur = v => {
      if (v == null || v === '') return null;
      if (typeof v === 'string' && /[a-z:]/i.test(v)) {
        const t = v.toLowerCase(); let m = 0, hit = false;
        const hm = t.match(/^(\d{1,2}):(\d{2})/); if (hm) return +hm[1] * 60 + +hm[2];
        const h = t.match(/([\d.]+)\s*(h|hr|hrs|hour|hours|س)/); if (h) { m += parseFloat(h[1]) * 60; hit = true; }
        const mi = t.match(/([\d.]+)\s*(m|min|mins|minute|minutes|د)(?![a-z])/); if (mi) { m += parseFloat(mi[1]); hit = true; }
        const sec = t.match(/([\d.]+)\s*(s|sec|secs|seconds)\b/); if (sec && !hit) return parseFloat(sec[1]) / 60;
        if (hit) return m;
      }
      const x = n(v); if (x == null) return null;
      return x > 1440 ? x / 60 : x <= 24 ? x * 60 : x;
    };
    const sleep = dur(b.sleep_min ?? b.sleep ?? b.sleep_h);
    // Apple Health "Sleep" samples include In Bed *and* the asleep stages (Core/Deep/REM) for the same night,
    // so a plain Sum counts the night about twice. Over 11 h is almost always that double count: halve it.
    let sl = sleep;
    if (sl != null && sl > 660 && sl < 1440) sl = sl / 2;
    if (sl != null && sl > 0 && sl < 1200) patch.sleepMin = Math.round(sl);
    const smp = sleepFromSamples(b.sleep_from, b.sleep_to, b.sleep_kind, date, tz);
    if (smp && smp.min < 1200) { patch.sleepMin = smp.min; patch.sleepStart = smp.start; patch.sleepEnd = smp.end; patch.sleepParts = { awake: smp.awake, rem: smp.rem, core: smp.core, deep: smp.deep, asleep: smp.asleep }; patch.sleepSegs = smp.segs; patch.sleepRaw = null; }
    else if (sleep != null) { patch.sleepRaw = Math.round(sleep); patch.sleepParts = null; patch.sleepSegs = null; }
    const steps = n(b.steps), active = n(b.active_kcal ?? b.activeKcal ?? b.calories), ex = n(b.exercise_min ?? b.exerciseMin);
    if (steps != null) patch.steps = Math.round(steps);
    if (active != null) patch.activeKcal = Math.round(active);
    if (ex != null) patch.exerciseMin = Math.round(ex);
    if (workouts.length) patch.workouts = workouts;
    // optional extras: bedtime / wake time, body composition from a smart scale
    const clock = v => { if (v == null || v === '') return null; const s = String(v); const m = s.match(/(\d{1,2}):(\d{2})\s*(am|pm|ص|م)?/i); if (!m) return null; let h = +m[1]; const ap = (m[3] || '').toLowerCase(); if ((ap === 'pm' || ap === 'م') && h < 12) h += 12; if ((ap === 'am' || ap === 'ص') && h === 12) h = 0; return h < 24 && +m[2] < 60 ? String(h).padStart(2, '0') + ':' + m[2] : null; };
    const ss = clock(b.sleep_start ?? b.bedtime), se = clock(b.sleep_end ?? b.wake);
    if (!smp) { if (ss) patch.sleepStart = ss; if (se) patch.sleepEnd = se; }
    const bf = n(b.body_fat ?? b.bodyFat), mm = n(b.muscle_kg ?? b.lean_mass ?? b.leanMass);
    const bfp = bf != null && bf > 0 && bf < 1 ? bf * 100 : bf;
    if (bfp != null && bfp > 2 && bfp < 70) patch.bodyFat = Math.round(bfp * 10) / 10;
    if (mm != null && mm > 10 && mm < 150) patch.muscleKg = Math.round(mm * 10) / 10;

    const cur = await fetch(`${SB}/rest/v1/items?user_id=eq.${uid}&col=eq.days&id=eq.${date}&select=data`, { headers: h }).then(r => r.json()).catch(() => []);
    const data = Object.assign({}, cur?.[0]?.data || {}, patch);
    const up = await fetch(`${SB}/rest/v1/items?on_conflict=user_id,col,id`, {
      method: 'POST',
      headers: Object.assign({ Prefer: 'resolution=merge-duplicates,return=minimal' }, h),
      body: JSON.stringify({ user_id: uid, col: 'days', id: date, data, updated_at: new Date().toISOString() })
    });
    if (!up.ok) return res.status(502).json({ error: 'save_failed', detail: (await up.text()).slice(0, 200) });
    console.log(JSON.stringify({ luqma: 'health', date, steps: patch.steps, activeKcal: patch.activeKcal, sleepMin: patch.sleepMin, sleepRaw: String(b.sleep_min ?? b.sleep ?? b.sleep_h ?? '').slice(0, 40), sleepSamples: list(b.sleep_from).length, sleepUsed: !!smp, workouts: workouts.length }));
    return res.status(200).json({ ok: true, date, steps: patch.steps ?? null, active_kcal: patch.activeKcal ?? null, sleep_min: patch.sleepMin ?? null, sleep_from: patch.sleepStart ?? null, sleep_to: patch.sleepEnd ?? null, sleep_kinds: smp?.say ?? null });
  } catch (e) {
    return res.status(500).json({ error: 'server', detail: String(e?.message || e).slice(0, 200) });
  }
};
module.exports.sleepFromSamples = sleepFromSamples;
