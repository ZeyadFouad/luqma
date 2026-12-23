// Luqma AI endpoint (Vercel serverless function, Node runtime)
// Env: GEMINI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY, ALLOWED_EMAIL, optional GEMINI_MODEL



const Coach = require('./_coach.js');
const Ground = require('./_ground.js');
const SLOW = new Set(), NO_THINK = new Set();
let MODELS = null, THINKERS = null, modelsAt = 0;
const ver = n => { const m = /gemini-(\d+(?:\.\d+)?)/.exec(n); return m ? parseFloat(m[1]) : 0; };
async function modelChain(key, think) {
  if (!MODELS || Date.now() - modelsAt > 6 * 3600e3) {
    let names = [];
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': key } });
      const j = await r.json();
      names = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', ''))
        .filter(n => /^gemini-[\d.]+-flash(-lite)?(-latest)?$/.test(n));
    } catch {}
    const flash = names.filter(n => !/lite/.test(n)).sort((a, b) => ver(b) - ver(a));
    const lite = names.filter(n => /lite/.test(n)).sort((a, b) => ver(b) - ver(a));
    const want = process.env.GEMINI_MODEL;
    // speed first: newest Flash-Lite answers, newest Flash is the backup
    MODELS = [...new Set([want, lite[0], flash[0], lite[1], 'gemini-3.5-flash-lite'].filter(Boolean))];
    // for advice the better model comes first: a second more is fine there, a poor suggestion is not
    THINKERS = [...new Set([want, flash[0], lite[0], flash[1], 'gemini-3.5-flash-lite'].filter(Boolean))];
    modelsAt = Date.now();
    console.log(JSON.stringify({ luqma: 'models', chain: MODELS, available: names.slice(0, 12) }));
  }
  // models that timed out recently go last
  const L = think ? THINKERS : MODELS; return [...L.filter(m => !SLOW.has(m)), ...L.filter(m => SLOW.has(m))].slice(0, 3);
}
function timedFetch(model, key, body, ms) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', signal: ctl.signal,
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body
  }).finally(() => clearTimeout(t));
}

const langName = l => (l === 'ar' ? 'Arabic' : 'English');
// the app's own table: the AI only says which food it is and how much, the numbers of common foods come from the table (_ground.js)
const KNOWN = `The app has its own table of foods (id=name, kcal per 100 g as eaten). If an item is one of these foods, prepared the same way, put that id in "id". If it is only similar, another recipe, or a brand or restaurant product that is not listed, leave "id" empty. Always give your own grams, kcal and macros too.
${Ground.TABLE}`;

function mealPrompt(b) {
  let p = `You are an expert dietitian estimating a meal for a calorie tracker. Work in this order:
1. Identify every distinct food and drink, including sauces, oil, butter, dressings and sides. Recognise regional dishes (Middle Eastern, Malaysian, South Asian, Western) by name.
2. Estimate each item's weight in grams from visual scale: a dinner plate is about 26 cm, a fork 19 cm, a hand about 18 cm, a can 330 ml. Packaged items: use the visible size.
3. Compute nutrition from standard USDA-style values per 100 g for that item as cooked/served. Add oil absorbed by fried or sauteed food.
If the user states a weight, count or size (e.g. 250 g, a quarter chicken, 2 eggs, small cup), use exactly that amount and do not change it. Otherwise be realistic, not conservative: restaurant portions are large. Write "name", "food", "portion", "note", "question" and "options" in ${langName(b.lang)}.
${KNOWN}
Return ONLY JSON: {"name":"short meal name","items":[{"id":"","food":"","grams":0,"portion":"e.g. 1 cup (150 g)","kcal":0,"protein":0,"carbs":0,"fat":0}],"kcal":0,"protein":0,"carbs":0,"fat":0,"fiber":0,"sugar":0,"sodium_mg":0,"caffeine_mg":0,"health_score":7,"confidence":"low|medium|high","note":"one short sentence on why it got that health score","question":"","options":[]}
Integers only; kcal, protein, carbs and fat totals equal the sum of the items; fiber and sugar are grams; sodium_mg and caffeine_mg are milligrams for the whole meal (caffeine 0 if none). health_score is 1-10 for overall nutritional quality. Set "question" with 2-4 short "options" ONLY if confidence is low and one answer (cooking method, portion) would change the total by more than 20%; otherwise "" and []. If there is no food, return {"error":"no_food"}.`;
  if (b.image) p += '\nA photo of the meal is attached.';
  if (b.desc) p += '\nThe user describes it as: ' + String(b.desc).slice(0, 600);
  if (Array.isArray(b.dishes) && b.dishes.length) p += '\nThe user\'s own dishes, for judging portion size if one appears in the photo: ' + b.dishes.slice(0, 8).map(d => `${String(d.name).slice(0, 40)} (${String(d.kind || '')} ${String(d.size || '').slice(0, 20)})`).join('; ') + '.';
  if (Array.isArray(b.answers) && b.answers.length) {
    p += b.answers.slice(0, 3).map(a => `\nYou asked: ${String(a.q).slice(0, 200)} The user answered: ${String(a.a).slice(0, 200)}`).join('');
    p += '\nUse the answer and do not ask again.';
  }
  if (b.fix) {
    p += `\nYour previous estimate was: ${JSON.stringify(b.prev || {}).slice(0, 2000)}\nThe user corrects it: ${String(b.fix).slice(0, 400)}\nApply the correction and do not ask a question.`;
  }
  return p;
}

const voicePrompt = b => mealPrompt({ ...b, image: null, desc: '' })
  .replace('Return ONLY JSON: {"name"', 'Return ONLY JSON: {"transcript":"exactly what the user said, in the language and dialect they used","name"')
  + `\nThere is no photo. The attached audio is the user saying what they ate, in Arabic (any dialect: Gulf, Saudi, Egyptian, Levantine, Iraqi, Sudanese, Maghrebi) or English, or a mix. First transcribe it into "transcript", then estimate the meal from what they said. If they list several foods, put each in "items". If the audio has no food in it, return {"error":"no_food","transcript":"..."}.`;

const PROMPTS = {
  voice: voicePrompt,
  meal: mealPrompt,
  label: b => `Read this nutrition facts label${b.code ? ' (product barcode ' + String(b.code).replace(/\D/g, '') + ')' : ''}. Return ONLY JSON: {"name":"product name if visible, else a short description in ${langName(b.lang)}","brand":"","serving_g":0,"package_g":0,"per100":{"kcal":0,"protein":0,"carbs":0,"fat":0}}. Give values per 100 g or 100 ml; if only per serving is shown, convert using the serving size. Use 0 for unknown sizes. If this is not a nutrition label, return {"error":"not_label"}.`,
  food: b => `A user is searching a calorie tracker for: "${String(b.query || '').slice(0, 120)}". It may be misspelled, Arabic or a regional dish. Return ONLY JSON: {"options":[{"name":"clean dish name in ${langName(b.lang)}","serving_name":"typical serving in ${langName(b.lang)}, e.g. 1 wrap","serving_g":0,"per100":{"kcal":0,"protein":0,"carbs":0,"fat":0}}]} with 1-3 likely matches, best first, using standard restaurant-style recipes. If a restaurant chain is named (for example AlBaik, Kudu, Herfy, Shawarmer, Mama Noura), use that chain's published menu calories when you know them. Values per 100 g; serving_g is a typical portion in grams.`,
  day: b => `A user describes everything they ate today for a calorie tracker: "${String(b.desc || '').slice(0, 800)}". Split it into separate meals. For each meal, estimate like an expert dietitian (realistic restaurant-style portions; if the user states an amount, use it exactly; recognise regional and Gulf dishes and Saudi chains such as AlBaik, Kudu, Herfy, Shawarmer and Mama Noura, using their published menu calories when you know them). Use "meal" values exactly from: ${b.ramadan ? 'Suhoor, Iftar, Snack' : 'Breakfast, Lunch, Dinner, Snack'}. Write "name", "food" and "portion" in ${langName(b.lang)}. ${KNOWN}
Return ONLY JSON: {"meals":[{"meal":"Breakfast","name":"short meal name","items":[{"id":"","food":"","grams":0,"portion":"","kcal":0,"protein":0,"carbs":0,"fat":0}],"kcal":0,"protein":0,"carbs":0,"fat":0,"fiber":0,"sugar":0,"sodium_mg":0}]} Integers only; each meal's totals equal the sum of its items. If there is no food, return {"error":"no_food"}.`,
  workout: b => `You are an expert strength coach. Build a ${Math.max(2, Math.min(6, +b.days || 3))}-day weekly program for a ${String(b.level || 'intermediate').slice(0, 20)} lifter. Goal: ${String(b.goal || 'muscle').slice(0, 20)}. About ${+b.min || 60} minutes per session. Equipment: ${String(b.equip || 'gym').slice(0, 20)}. Choose exercises ONLY from this list (id|name|muscle), one per line:
${String(b.ex || '').slice(0, 8000)}
Return ONLY JSON: {"routines":[{"name":"short day name in ${langName(b.lang)}, e.g. Push A","exercises":[{"id":"an id from the list","sets":3,"reps":"8-12"}]}]} with exactly ${Math.max(2, Math.min(6, +b.days || 3))} routines, 4-7 exercises each, compound lifts first, a sensible split for the number of days, and balanced weekly volume (about 10-20 sets per muscle per week for muscle gain; lower reps like 3-6 on main lifts for strength).`,
  coach: b => Coach.prompt(b, Coach.wants(b), langName),
  mealplan: b => `Create a ${Math.max(1, Math.min(7, +b.days || 3))}-day meal plan in ${langName(b.lang)} for someone with a daily target of ${+b.kcal || 2000} kcal and about ${+b.p || 120} g protein, ${+b.c || 200} g carbs, ${+b.f || 65} g fat. ${+b.meals || 3} meals per day${b.ramadan ? ' for Ramadan: use the meals Suhoor, Iftar and Snack' : ' using Breakfast, Lunch, Dinner and Snack'}. Cuisine preference: ${String(b.cuisine || 'Gulf, Egyptian, Levantine').slice(0, 120)}. Notes: ${String(b.notes || 'none').slice(0, 200)}. Foods the user already likes: ${String(b.likes || '').slice(0, 400)}. Use simple, realistic home or restaurant dishes, vary them across days, and keep each day within about 5% of the targets.
Return ONLY JSON: {"days":[{"meals":[{"meal":"Breakfast","name":"dish name","kcal":0,"protein":0,"carbs":0,"fat":0,"ingredients":["150 g chicken breast"]}]}],"grocery":[{"item":"name","qty":"total amount for all days","cat":"Produce|Meat & fish|Dairy & eggs|Bakery|Pantry|Frozen|Drinks"}]} Integers only. The grocery list combines every ingredient across all days.`,
  menu: b => `This is a photo of a restaurant menu. Read every dish you can see (up to 30). For each, estimate a typical restaurant portion and its calories and macros like an expert dietitian (count oil, sauces and sides that normally come with it; recognise Gulf, Middle Eastern, Asian and Western dishes and chains). The user has ${Math.round(+b.left || 0)} kcal and ${Math.round(+b.pleft || 0)} g protein left today and their goal is to ${b.goal === 'gain' ? 'gain weight' : b.goal === 'maintain' ? 'maintain weight' : 'lose weight'}. Set "tag" to "best" for the 1-3 dishes that fit best (fit within the calories left, high protein, not fried), "heavy" for dishes using more than about 60% of the calories left or very high in fat or sugar, otherwise "ok". Give a short reason in "why" for best and heavy dishes, in ${langName(b.lang)}. Keep dish names as printed, but write them in ${langName(b.lang)} if the menu uses another language. Keep "section" as the menu heading, and "price" as printed or "".
Return ONLY JSON: {"restaurant":"name if visible, else \"\"","dishes":[{"name":"","section":"","price":"","kcal":0,"protein":0,"carbs":0,"fat":0,"tag":"best|ok|heavy","why":""}],"tip":"one short practical tip for ordering here, in ${langName(b.lang)}"} Integers only. If the photo is not a menu, return {"error":"not_menu"}.`,
  fridge: b => `This is a photo of the inside of a fridge, cupboard or kitchen counter. List the foods you can clearly see, then suggest 4 simple meals the user can make right now mostly from those foods (pantry basics like oil, salt, spices, rice, bread and eggs are fine to assume). The user has ${Math.max(0, +b.left?.kcal || 0)} kcal left today${b.left ? ` with ${Math.max(0, +b.left.p || 0)} g protein still to reach` : ''}; make the meals fit that budget and favour protein. Write everything in ${langName(b.lang)}. Return ONLY JSON {"seen":["food"],"meals":[{"name":"","uses":["food from the photo"],"steps":["short step"],"minutes":15,"portion":"e.g. 1 plate (350 g)","kcal":0,"protein":0,"carbs":0,"fat":0}]}. Integers only. If no food is visible, return {"error":"no_food"}.`,
  receipt: b => `This is a photo of a grocery or supermarket receipt. Read every line item. For each, give the item name as printed (cleaned up and readable, in ${langName(b.lang)}), quantity, and line price. Mark food: true for foods and drinks and false for everything else (cleaning products, bags, toiletries). For food items, estimate typical nutrition per 100 g (or per 100 ml for drinks) and a typical serving. Return ONLY JSON {"store":"","date":"YYYY-MM-DD or empty","currency":"e.g. MYR","total":0,"items":[{"name":"","qty":1,"price":0,"food":true,"per100":{"kcal":0,"protein":0,"carbs":0,"fat":0},"serving_g":0}]}. Prices are numbers with decimals. If this is not a receipt, return {"error":"not_receipt"}.`,
  letter: b => `You are Luqma's coach writing a short weekly letter to ${String(b.name || 'the user').slice(0, 40)} every Sunday, like a kind, honest dietitian and trainer would write by hand. Here is their week as JSON: ${JSON.stringify(b.week || {}).slice(0, 3000)}. Write in ${langName(b.lang)}${b.lang === 'ar' ? ' (simple Modern Standard Arabic, warm)' : ''}. Mention real numbers from the week. Structure: a one-line greeting, what went well (2 sentences), what slipped (1-2 sentences, honest, no guilt), and ONE clear focus for next week. Under 130 words. Sign off as "Luqma". Return ONLY JSON {"title":"short title","body":"the letter with \\n between paragraphs","focus":"the one focus in under 10 words"}.`,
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

// one question to the AI: tries the models one after the other until one answers
async function ask(b, parts, started, max = 27000) {
  const coach = b.task === 'coach', key = process.env.GEMINI_API_KEY, chain = await modelChain(key, coach);
  const body = think => JSON.stringify({
    contents: [{ role: 'user', parts }],
    generationConfig: Object.assign(
      { responseMimeType: 'application/json', maxOutputTokens: b.task === 'mealplan' ? 8000 : b.task === 'menu' || b.task === 'receipt' ? 5000 : coach ? 4000 : ['day', 'workout', 'fridge'].includes(b.task) ? 3500 : 2000 },
      coach ? { temperature: 0.6 } : { temperature: 0, seed: 7 },
      think ? { thinkingConfig: { thinkingLevel: coach ? 'low' : process.env.GEMINI_THINKING || 'minimal' } } : {}
    )
  });
  let g = null, j = null, used = '', why = '';
  for (let i = 0; i < chain.length; i++) {
    const m = chain[i];
    const left = max - (Date.now() - started);
    if (left < 4000) break;
    const heavy = ['mealplan', 'workout', 'day', 'menu', 'voice', 'fridge', 'receipt', 'letter'].includes(b.task);
    const limit = Math.min(coach ? 12000 : heavy ? 26000 : /lite/.test(m) ? 9000 : 15000, left);
    const t0 = Date.now();
    try {
      g = await timedFetch(m, key, body(!NO_THINK.has(m)), limit);
      j = await g.json();
      if (g.status === 400 && /thinking/i.test(j?.error?.message || '')) {
        NO_THINK.add(m);
        g = await timedFetch(m, key, body(false), Math.max(3000, max - (Date.now() - started)));
        j = await g.json();
      }
      console.log(JSON.stringify({ luqma: 'ai', task: b.task, model: m, status: g.status, ms: Date.now() - t0, image: !!b.image }));
      if (g.ok) { used = m; break; }
      why = String(j?.error?.message || '').slice(0, 220); console.log(JSON.stringify({ luqma: 'ai-error', status: g.status, reason: j?.error?.status, why }));
      // a rejected key is the same for every model, anything else is worth trying on the next one
      if (g.status === 401 || g.status === 403 || /api[ _]key/i.test(why)) return { err: [502, { error: 'ai_key', detail: why }] };
      SLOW.add(m); continue;
    } catch (e) {
      console.log(JSON.stringify({ luqma: 'ai', task: b.task, model: m, status: 'timeout', ms: Date.now() - t0, image: !!b.image }));
      SLOW.add(m); g = null;
    }
  }
  if (!used) return { err: g?.status === 429 ? [429, { error: 'rate_limited', detail: why }] : g ? [503, { error: 'ai_down', detail: why }] : [504, { error: 'slow' }] };
  SLOW.delete(used);
  const text = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
  let out = null;
  try { out = JSON.parse(text); } catch { try { out = JSON.parse(text.replace(/^[^{]*/, '').replace(/[^}]*$/, '')); } catch {} }
  if (Array.isArray(out)) out = out[0];
  // a chat answer is still an answer when it did not come back as tidy JSON
  if (coach && !out?.reply && text) { const m = /"reply"\s*:\s*"((?:[^"\\]|\\.)*)/.exec(text); out = { reply: m ? m[1].replace(/\\n/g, '\n').replace(/\\(.)/g, '$1') : text.replace(/^```\w*|```$/g, '').trim(), foods: [] }; }
  return out ? { out } : { err: [502, { error: 'ai_empty', detail: String(j.candidates?.[0]?.finishReason || '') }] };
}

/* the chat: what she suggests is checked against the question before it goes out. If a food misses the point she gets one more try, and after that her own list steps in */
async function runCoach(b) {
  const started = Date.now(), w = Coach.wants(b), p = Coach.prompt(b, w, langName);
  // where she has a list of her own to fall back on, nobody waits longer than 17 seconds
  const mine = Coach.own(b, w), r = await ask(b, [{ text: p }], started, mine ? 17000 : 27000);
  if (r.err) return mine && r.err[1].error !== 'ai_key' ? [200, mine] : r.err;
  let out = Coach.tidy(r.out), bad = Coach.check(out, w);
  if (bad.length && Date.now() - started < 12000) {
    console.log(JSON.stringify({ luqma: 'coach-again', bad: bad.length }));
    const r2 = await ask(b, [{ text: p + Coach.again(out, bad) }], started, 21000);
    if (!r2.err) { const o2 = Coach.tidy(r2.out); if (o2.reply && Coach.check(o2, w).length < bad.length) out = o2; }
  }
  out = Coach.finish(out, b, w);
  return out.reply ? [200, out] : [502, { error: 'ai_empty' }];
}

async function runAI(b) {
  const build = PROMPTS[b.task];
  if (!build) return [400, { error: 'task' }];
  if (b.image && String(b.image).length > 3_500_000) return [413, { error: 'too_big' }];
  if (b.task === 'coach') return runCoach(b);

  const parts = [];
  if (b.audio && String(b.audio).length > 3_500_000) return [413, { error: 'too_big' }];
  if (b.image) parts.push({ inline_data: { mime_type: b.mime || 'image/jpeg', data: String(b.image) } });
  if (b.task === 'voice') { if (!b.audio) return [400, { error: 'no_audio' }]; parts.push({ inline_data: { mime_type: 'audio/wav', data: String(b.audio) } }); }
  parts.push({ text: build(b) });
  const r = await ask(b, parts, Date.now());
  return r.err || [200, Ground.check(b.task, r.out, b)];
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  try {
    const user = await userFrom(req);
    if (!user?.email) return res.status(401).json({ error: 'auth' });
    const allowed = (process.env.ALLOWED_EMAIL || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    if (allowed.length && !allowed.includes(user.email.toLowerCase())) return res.status(403).json({ error: 'forbidden' });

    const [code, out] = await runAI(req.body || {});
    return res.status(code).json(out);
  } catch (e) {
    return res.status(500).json({ error: 'server', detail: String(e?.message || e).slice(0, 200) });
  }
};

module.exports.runAI = runAI;
