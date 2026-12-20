// Luqma AI endpoint (Vercel serverless function, Node runtime)
// Env: GEMINI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY, ALLOWED_EMAIL, optional GEMINI_MODEL

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

const langName = l => (l === 'ar' ? 'Arabic' : 'English');

function mealPrompt(b) {
  let p = `You are an expert dietitian estimating a meal for a calorie tracker. Work in this order:
1. Identify every distinct food and drink, including sauces, oil, butter, dressings and sides. Recognise regional dishes (Middle Eastern, Malaysian, South Asian, Western) by name.
2. Estimate each item's weight in grams from visual scale: a dinner plate is about 26 cm, a fork 19 cm, a hand about 18 cm, a can 330 ml. Packaged items: use the visible size.
3. Compute nutrition from standard USDA-style values per 100 g for that item as cooked/served. Add oil absorbed by fried or sauteed food.
Be realistic, not conservative: restaurant portions are large. Write "name", "food", "portion", "note", "question" and "options" in ${langName(b.lang)}.
Return ONLY JSON: {"name":"short meal name","items":[{"food":"","grams":0,"portion":"e.g. 1 cup (150 g)","kcal":0,"protein":0,"carbs":0,"fat":0}],"kcal":0,"protein":0,"carbs":0,"fat":0,"health_score":7,"confidence":"low|medium|high","note":"one short sentence on why it got that health score","question":"","options":[]}
Integers only; totals equal the sum of the items. health_score is 1-10 for overall nutritional quality. Set "question" with 2-4 short "options" ONLY if confidence is low and one answer (cooking method, portion) would change the total by more than 20%; otherwise "" and []. If there is no food, return {"error":"no_food"}.`;
  if (b.image) p += '\nA photo of the meal is attached.';
  if (b.desc) p += '\nThe user describes it as: ' + String(b.desc).slice(0, 600);
  if (Array.isArray(b.answers) && b.answers.length) {
    p += b.answers.slice(0, 3).map(a => `\nYou asked: ${String(a.q).slice(0, 200)} The user answered: ${String(a.a).slice(0, 200)}`).join('');
    p += '\nUse the answer and do not ask again.';
  }
  if (b.fix) {
    p += `\nYour previous estimate was: ${JSON.stringify(b.prev || {}).slice(0, 2000)}\nThe user corrects it: ${String(b.fix).slice(0, 400)}\nApply the correction and do not ask a question.`;
  }
  return p;
}

const PROMPTS = {
  meal: mealPrompt,
  label: b => `Read this nutrition facts label${b.code ? ' (product barcode ' + String(b.code).replace(/\D/g, '') + ')' : ''}. Return ONLY JSON: {"name":"product name if visible, else a short description in ${langName(b.lang)}","brand":"","serving_g":0,"package_g":0,"per100":{"kcal":0,"protein":0,"carbs":0,"fat":0}}. Give values per 100 g or 100 ml; if only per serving is shown, convert using the serving size. Use 0 for unknown sizes. If this is not a nutrition label, return {"error":"not_label"}.`,
  food: b => `A user is searching a calorie tracker for: "${String(b.query || '').slice(0, 120)}". It may be misspelled, Arabic or a regional dish. Return ONLY JSON: {"options":[{"name":"clean dish name in ${langName(b.lang)}","serving_name":"typical serving in ${langName(b.lang)}, e.g. 1 wrap","serving_g":0,"per100":{"kcal":0,"protein":0,"carbs":0,"fat":0}}]} with 1-3 likely matches, best first, using standard restaurant-style recipes. Values per 100 g; serving_g is a typical portion in grams.`,
  digits: () => 'Read the barcode number (EAN or UPC digits printed under the bars) in this photo. Return ONLY JSON {"code":"digits, or empty if unreadable"}'
};

async function userFrom(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const r = await fetch(process.env.SUPABASE_URL + '/auth/v1/user', {
    headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: auth }
  });
  if (!r.ok) return null;
  return r.json();
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  try {
    const user = await userFrom(req);
    if (!user?.email) return res.status(401).json({ error: 'auth' });
    const allowed = (process.env.ALLOWED_EMAIL || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    if (allowed.length && !allowed.includes(user.email.toLowerCase())) return res.status(403).json({ error: 'forbidden' });

    const b = req.body || {};
    const build = PROMPTS[b.task];
    if (!build) return res.status(400).json({ error: 'task' });
    if (b.image && String(b.image).length > 3_500_000) return res.status(413).json({ error: 'too_big' });

    const parts = [];
    if (b.image) parts.push({ inline_data: { mime_type: b.mime || 'image/jpeg', data: String(b.image) } });
    parts.push({ text: build(b) });

    const call = thinking => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: Object.assign(
          { responseMimeType: 'application/json', temperature: 0.1, maxOutputTokens: 1500 },
          thinking ? { thinkingConfig: { thinkingLevel: process.env.GEMINI_THINKING || 'minimal' } } : {}
        )
      })
    });
    let g = await call(true);
    let j = await g.json();
    if (g.status === 400 && /thinking/i.test(j?.error?.message || '')) { g = await call(false); j = await g.json(); }
    if (!g.ok) {
      const code = g.status === 429 ? 'rate_limited' : 'ai_error';
      return res.status(g.status === 429 ? 429 : 502).json({ error: code, detail: j?.error?.message || '' });
    }
    const text = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
    let out;
    try { out = JSON.parse(text); } catch { out = JSON.parse(text.replace(/^[^{]*/, '').replace(/[^}]*$/, '')); }
    return res.status(200).json(out);
  } catch (e) {
    return res.status(500).json({ error: 'server', detail: String(e?.message || e).slice(0, 200) });
  }
};
