// Luqma widget data (for the Scriptable Lock Screen / Home Screen widget).
// Auth: Authorization: Bearer lq_... (a Luqma sync key, stored only as a SHA-256 hash).
const crypto = require('crypto');
const P = require('./_push');
const n = v => Math.max(0, Math.round(+v || 0));

module.exports = async (req, res) => {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(500).json({ error: 'not_configured' });
  const tok = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  if (tok.length < 20) return res.status(401).json({ error: 'auth' });
  const hash = crypto.createHash('sha256').update(tok).digest('hex');
  try {
    const own = await P.rest(`items?col=eq.healthkey&id=eq.${hash}&select=user_id`);
    if (!own?.[0]) return res.status(401).json({ error: 'auth' });
    const uid = own[0].user_id;
    const set = (await P.rest(`items?user_id=eq.${uid}&col=eq.settings&id=eq.main&select=data`))?.[0]?.data || {};
    const g = set.goals || {};
    const tz = typeof g.tz === 'string' && /^[A-Za-z_\/+\-]+$/.test(g.tz) ? g.tz : 'Asia/Kuala_Lumpur';
    const date = new Date().toLocaleDateString('en-CA', { timeZone: tz });
    const from = (() => { const x = new Date(date + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 60); return x.toISOString().slice(0, 10); })();
    const meals = await P.rest(`items?user_id=eq.${uid}&col=eq.meals&data->>date=gte.${from}&select=data`);
    const day = (await P.rest(`items?user_id=eq.${uid}&col=eq.days&id=eq.${date}&select=data`))?.[0]?.data || {};
    const t = { kcal: 0, p: 0, c: 0, f: 0 }, dates = new Set();
    for (const { data: m } of meals || []) { if (!m?.date) continue; dates.add(m.date); if (m.date === date) { t.kcal += n(m.kcal); t.p += n(m.p); t.c += n(m.c); t.f += n(m.f); } }
    let streak = 0; const d = new Date(date + 'T12:00:00Z'); if (!dates.has(date)) d.setUTCDate(d.getUTCDate() - 1);
    while (dates.has(d.toISOString().slice(0, 10))) { streak++; d.setUTCDate(d.getUTCDate() - 1); }
    const goal = n(g.kcal) || 2000, burned = n(day.activeKcal) + (g.gymBurn !== false ? n(day.gymKcal) : 0);
    const budget = goal + (g.eatBurn === true ? burned : 0);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      date, lang: g.lang === 'ar' ? 'ar' : 'en', kcal: { eaten: t.kcal, goal: budget, left: budget - t.kcal },
      protein: { eaten: t.p, goal: n(g.p) }, carbs: { eaten: t.c, goal: n(g.c) }, fat: { eaten: t.f, goal: n(g.f) },
      water: { glasses: n(day.water), goal: n(g.water) || 8 }, steps: day.steps ?? null, burned, sleep_min: day.sleepMin ?? null, streak
    });
  } catch (e) {
    console.log(JSON.stringify({ luqma: 'widget-err', msg: String(e.message).slice(0, 200) }));
    return res.status(500).json({ error: 'server' });
  }
};
