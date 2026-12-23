// Luqma -> Apple Health: an iOS Shortcut asks this endpoint for meals that have not been sent to Health yet,
// then logs Dietary Energy, Protein, Carbohydrates and Total Fat for each one.
// Auth: the same personal sync key as /api/health (Authorization: Bearer lq_...), stored only as a SHA-256 hash.
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (server only)
const crypto = require('crypto');

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const SB = process.env.SUPABASE_URL, KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SB || !KEY) return res.status(500).json({ error: 'not_configured' });
  const tok = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  if (tok.length < 20) return res.status(401).json({ error: 'auth' });
  const hash = crypto.createHash('sha256').update(tok).digest('hex');
  const h = { apikey: KEY, 'Content-Type': 'application/json' };
  if (!KEY.startsWith('sb_secret_')) h.Authorization = 'Bearer ' + KEY;
  const rest = async (path, opt = {}) => { const r = await fetch(`${SB}/rest/v1/${path}`, { headers: { ...h, ...(opt.headers || {}) }, ...opt }); if (!r.ok) throw new Error('db ' + r.status); const t = await r.text(); return t ? JSON.parse(t) : null; };
  try {
    const own = await rest(`items?col=eq.healthkey&id=eq.${hash}&select=user_id`);
    if (!Array.isArray(own) || !own[0]) return res.status(401).json({ error: 'auth' });
    const uid = own[0].user_id;
    const since = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10);
    const [meals, sent] = await Promise.all([
      rest(`items?user_id=eq.${uid}&col=eq.meals&data->>date=gte.${since}&select=id,date:data->>date,at:data->at,name:data->>name,meal:data->>meal,kcal:data->kcal,p:data->p,c:data->c,f:data->f`),   // without the photo
      rest(`items?user_id=eq.${uid}&col=eq.sys&id=eq.hkexport&select=data`)
    ]);
    const done = new Set((sent?.[0]?.data?.ids) || []);
    const r = x => Math.max(0, Math.round(+x || 0));
    const out = (meals || []).filter(m => m.date && !done.has(m.id) && +m.kcal > 0).map(m => {
      const d = m, at = +d.at || Date.parse(d.date + 'T12:00:00Z');
      return { id: m.id, name: String(d.name || 'Meal').slice(0, 60), meal: d.meal || '', kcal: r(d.kcal), protein: r(d.p), carbs: r(d.c), fat: r(d.f), time: new Date(at).toISOString() };
    }).sort((a, b) => a.time < b.time ? -1 : 1).slice(0, 25);
    if (out.length && req.query?.peek !== '1') {
      const ids = [...done, ...out.map(m => m.id)].slice(-400);
      await rest('items?on_conflict=user_id,col,id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify([{ user_id: uid, col: 'sys', id: 'hkexport', data: { ids, at: new Date().toISOString() } }]) });
    }
    console.log(JSON.stringify({ luqma: 'hkmeals', n: out.length }));
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ ok: true, count: out.length, meals: out });
  } catch (e) {
    console.log(JSON.stringify({ luqma: 'hkmeals', err: String(e.message || e).slice(0, 80) }));
    return res.status(500).json({ error: 'server' });
  }
};
