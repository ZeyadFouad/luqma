// Luqma "log with Siri": an iOS Shortcut dictates what you ate and posts the text here.
// Auth: the personal sync key (Authorization: Bearer lq_...), stored only as a SHA-256 hash.
// Body: { "text": "two eggs and toast", "tz": "Asia/Kuala_Lumpur" }  ->  { ok, say, meal }
const crypto = require('crypto');
const P = require('./_push');
const { runAI } = require('./ai.js');
const n = v => Math.max(0, Math.round(+v || 0));

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(500).json({ error: 'not_configured' });
  const tok = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  if (tok.length < 20) return res.status(401).json({ error: 'auth' });
  const hash = crypto.createHash('sha256').update(tok).digest('hex');
  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = { text: b }; } }
  const text = String(b.text || b.food || '').trim().slice(0, 400);
  try {
    const own = await P.rest(`items?col=eq.healthkey&id=eq.${hash}&select=user_id`);
    if (!own?.[0]) return res.status(401).json({ error: 'auth' });
    const uid = own[0].user_id;
    const set = (await P.rest(`items?user_id=eq.${uid}&col=eq.settings&id=eq.main&select=data`))?.[0]?.data || {};
    const g = set.goals || {}, lang = b.lang === 'ar' || b.lang === 'en' ? b.lang : (g.lang === 'ar' || /[\u0600-\u06FF]/.test(text) ? 'ar' : 'en');
    if (!text) return res.status(400).json({ error: 'no_text', say: lang === 'ar' ? 'لم أسمع شيئاً. حاول مرة أخرى.' : "I didn't catch that. Try again." });
    const tz = typeof b.tz === 'string' && /^[A-Za-z_\/]+$/.test(b.tz) ? b.tz : 'Asia/Kuala_Lumpur';
    const now = new Date(), date = now.toLocaleDateString('en-CA', { timeZone: tz }), hr = +now.toLocaleString('en-GB', { timeZone: tz, hour: '2-digit', hour12: false });
    const [code, r] = await runAI({ task: 'meal', desc: text, lang });
    if (code !== 200 || !r || r.error) return res.status(200).json({ ok: false, say: lang === 'ar' ? 'لم أتعرف على الأكل. افتح لقمة وأضفه.' : "I couldn't work out that meal. Open Luqma to add it." });
    const meal = hr < 11 ? 'Breakfast' : hr < 16 ? 'Lunch' : hr < 21 ? 'Dinner' : 'Snack';
    const m = { date, at: now.getTime(), name: String(r.name || text).slice(0, 80), meal, kcal: n(r.kcal), p: n(r.protein), c: n(r.carbs), f: n(r.fat), fib: n(r.fiber), sug: n(r.sugar), sod: n(r.sodium_mg), caf: n(r.caffeine_mg), items: Array.isArray(r.items) ? r.items.slice(0, 12) : [], src: 'siri', desc: text };
    const id = 'm' + now.getTime() + crypto.randomBytes(2).toString('hex');
    await P.upsert([{ user_id: uid, col: 'meals', id, data: m, updated_at: now.toISOString() }]);
    const today = await P.rest(`items?user_id=eq.${uid}&col=eq.meals&data->>date=eq.${date}&select=kcal:data->kcal`);
    const eaten = (today || []).reduce((a, x) => a + n(x.kcal), 0), left = n(g.kcal || 2000) - eaten;
    const say = lang === 'ar'
      ? `سجّلت ${m.name}، ${m.kcal} سعرة. ${left >= 0 ? `باقي ${left} سعرة اليوم.` : `تجاوزت هدفك بـ ${-left} سعرة.`}`
      : `Logged ${m.name}, ${m.kcal} calories. ${left >= 0 ? `${left} left today.` : `${-left} over your goal today.`}`;
    console.log(JSON.stringify({ luqma: 'siri', kcal: m.kcal }));
    return res.status(200).json({ ok: true, say, meal: { name: m.name, kcal: m.kcal, protein: m.p, carbs: m.c, fat: m.f } });
  } catch (e) {
    console.log(JSON.stringify({ luqma: 'siri', err: String(e.message || e).slice(0, 80) }));
    return res.status(500).json({ error: 'server', say: 'Something went wrong. Try again.' });
  }
};
