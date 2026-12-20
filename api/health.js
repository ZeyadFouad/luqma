// Luqma health sync: an iOS Shortcut posts today's Apple Health totals here.
// Auth: personal sync key (Authorization: Bearer lq_...), stored only as a SHA-256 hash in the items table.
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (server only, never sent to the browser)
const crypto = require('crypto');

const n = v => {
  if (v == null || v === '') return null;
  const x = parseFloat(String(v).replace(/[^\d.\-]/g, ''));
  return Number.isFinite(x) && x >= 0 ? x : null;
};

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
    const steps = n(b.steps), active = n(b.active_kcal ?? b.activeKcal ?? b.calories), ex = n(b.exercise_min ?? b.exerciseMin);
    if (steps != null) patch.steps = Math.round(steps);
    if (active != null) patch.activeKcal = Math.round(active);
    if (ex != null) patch.exerciseMin = Math.round(ex);
    if (workouts.length) patch.workouts = workouts;

    const cur = await fetch(`${SB}/rest/v1/items?user_id=eq.${uid}&col=eq.days&id=eq.${date}&select=data`, { headers: h }).then(r => r.json()).catch(() => []);
    const data = Object.assign({}, cur?.[0]?.data || {}, patch);
    const up = await fetch(`${SB}/rest/v1/items?on_conflict=user_id,col,id`, {
      method: 'POST',
      headers: Object.assign({ Prefer: 'resolution=merge-duplicates,return=minimal' }, h),
      body: JSON.stringify({ user_id: uid, col: 'days', id: date, data, updated_at: new Date().toISOString() })
    });
    if (!up.ok) return res.status(502).json({ error: 'save_failed', detail: (await up.text()).slice(0, 200) });
    console.log(JSON.stringify({ luqma: 'health', date, steps: patch.steps, activeKcal: patch.activeKcal, workouts: workouts.length }));
    return res.status(200).json({ ok: true, date, steps: patch.steps ?? null, active_kcal: patch.activeKcal ?? null });
  } catch (e) {
    return res.status(500).json({ error: 'server', detail: String(e?.message || e).slice(0, 200) });
  }
};
