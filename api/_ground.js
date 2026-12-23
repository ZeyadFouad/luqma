// Checks what the AI says about food against the app's own table (foods.js), so that common foods are exact and the numbers fit
// together: calories have to come from protein, carbs and fat, and a total is the sum of its parts.
// (Files that start with _ are not endpoints.)
const had = globalThis.window; globalThis.window = {}; require('../foods.js');
const FOODS = globalThis.window.FOODS; if (had === undefined) delete globalThis.window; else globalThis.window = had;
const T = new Map(FOODS.map(f => [f[0], { id: f[0], k: f[3], p: f[4], c: f[5], f: f[6], g: f[7] }]));

// Foods that are the same everywhere: here the table simply wins. A cooked dish differs from kitchen to kitchen, so there the
// table and the AI meet halfway.
const PLAIN = new Set(`rice rice-brown pasta chicken-breast chicken-thigh chicken-roast salmon tuna tuna-oil sardines shrimp fish-white turkey egg-boiled egg-fried egg-white
 bread-white bread-brown pita samoli tamees shrak baladi fino tortilla bun bagel rusk oats oatmeal cornflakes lentils chickpeas beans-red edamame lupin quinoa couscous bulgur freekeh corn potato sweet-potato potato-baked
 milk milk-low milk-skim yogurt yogurt-low yogurt-greek yogurt-greek0 laban laban-low cheddar white-cheese mozzarella halloumi cream-cheese cheese-triangle cheese-slice cottage romi labneh butter ghee olive-oil mayo ketchup tahini honey jam sugar date-syrup nutella peanut-butter olives
 banana apple orange grapes watermelon mango avocado dates rutab pomegranate strawberry blueberry pineapple kiwi pear peach papaya guava melon mandarin plum cherry fig raisins apricot-dry rambutan durian cucumber tomato carrot broccoli spinach mushroom peas pickles
 almonds cashews walnuts pistachios peanuts nuts-mixed sunflower pumpkin-seeds chia whey tofu tempeh chips popcorn kitkat snickers twix cola cola-diet soda-lemon oj juice-apple juice-pom black-coffee arabic-coffee tea tea-green coconut-water energy malt indomie`.split(/\s+/));
for (const id of PLAIN) if (!T.has(id)) throw new Error('unknown food ' + id);

const digits = s => String(s ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.');
const num = v => { const x = parseFloat(digits(v).replace(/[^\d.-]/g, '')); return Number.isFinite(x) && x > 0 ? x : 0; };
const r1 = v => Math.round(v * 10) / 10, r0 = Math.round;
const energy = (p, c, f) => 4 * p + 4 * c + 9 * f;
function gramsIn(t) { const m = /(\d+(?:[.,]\d+)?)\s*(?:g|gm|gr|grams?|ml|غ|غم|جم|غرام|جرام|مل)(?![a-z\u0600-\u06ff])/i.exec(digits(t)); return m ? parseFloat(m[1].replace(',', '.')) : 0; }

// calories and macros that contradict each other are brought together. On a food label (label) the classic mistake is kJ read as kcal
function fit(k, p, c, f, g, label) {
  const e = energy(p, c, f);
  if (!k) return [e, p, c, f];
  if (e < 5) return [g ? Math.min(k, g * 9) : k, p, c, f];
  if (label && k > 60 && k / e > 3.6 && k / e < 4.8) return [k / 4.184, p, c, f];
  if (g && k > g * 9.05) k = Math.min(g * 9, e);
  const off = Math.abs(k - e) / Math.max(k, e); if (off <= .22) return [k, p, c, f];
  const s = k / e; return s >= .3 && s <= 5 ? [k, p * s, c * s, f * s] : [e, p, c, f];
}

function item(x, stated) {
  let g = num(x.grams) || gramsIn(x.portion), k = num(x.kcal), p = num(x.protein), c = num(x.carbs), f = num(x.fat), known = '';
  const t = T.get(String(x.id || '').trim());
  if (t && !stated) {
    if (!g) g = t.g;
    const q = g / 100, tk = t.k * q, plain = PLAIN.has(t.id), r = tk ? k / tk : 1;
    const e = energy(p, c, f), lean = Math.abs((e ? 9 * f / e : 0) - 9 * t.f / (energy(t.p, t.c, t.f) || 1));   // how different the share of fat is
    const near = !k || (tk < 15 ? k < 30 : (plain ? r > .6 && r < 1.7 : r > .5 && r < 2) && (!e || lean < (plain ? .18 : .28)));   // far apart: it is another food after all
    if (near) { const w = plain || !k ? 1 : .5, mix = (a, b) => a * (1 - w) + b * q * w; k = mix(k, t.k); p = mix(p, t.p); c = mix(c, t.c); f = mix(f, t.f); known = t.id; }
  }
  if (!known) [k, p, c, f] = fit(k, p, c, f, g);
  return { food: String(x.food || '').slice(0, 80), portion: String(x.portion || '').slice(0, 60), grams: r0(g), kcal: r0(k), protein: r1(p), carbs: r1(c), fat: r1(f), ...(known ? { id: known } : {}) };
}

// one meal as the AI returned it
function meal(r, said) {
  if (!r || typeof r !== 'object' || r.error) return r;
  const k0 = num(r.kcal), stated = /\d{2,4}\s*(?:(?:kcal|cals?|calories)\b|سعر)/i.test(digits(said));     // "a 550 kcal burger" stays 550
  const items = (Array.isArray(r.items) ? r.items : []).slice(0, 20).map(x => item(x || {}, stated)).filter(x => x.food);
  const out = { ...r, items };
  if (items.length) { const s = key => items.reduce((a, x) => a + x[key], 0); out.kcal = r0(s('kcal')); out.protein = r0(s('protein')); out.carbs = r0(s('carbs')); out.fat = r0(s('fat')); }
  else { const v = fit(k0, num(r.protein), num(r.carbs), num(r.fat), 0).map(r0); [out.kcal, out.protein, out.carbs, out.fat] = v; }
  if (stated && k0 && Math.abs(k0 - out.kcal) > 5) out.kcal = r0(k0);
  const z = k0 ? Math.min(2, Math.max(.5, out.kcal / k0)) : 1;
  for (const key of ['fiber', 'sugar', 'sodium_mg']) if (r[key] != null) out[key] = r0(num(r[key]) * z);
  out.sugar = Math.min(out.sugar ?? 0, out.carbs || 0); out.fiber = Math.min(out.fiber ?? 0, out.carbs || 0);
  return out;
}
// dishes and products that come as one line of numbers
const line = (x, keys = ['kcal', 'protein', 'carbs', 'fat'], g = 0, dec = false) => { if (!x || typeof x !== 'object') return x; const v = fit(...keys.map(k => num(x[k])), g, dec).map(dec ? r1 : r0); const o = { ...x }; keys.forEach((k, i) => { o[k] = v[i]; }); return o; };
const per100 = x => (x && x.per100 ? { ...x, per100: line(x.per100, undefined, 100, true) } : x);

function check(task, r, b) {
  if (!r || r.error) return r;
  try {
    if (task === 'meal' || task === 'voice') return meal(r, [b.desc, b.fix, r.transcript, ...(b.answers || []).map(a => a?.a)].filter(Boolean).join(' '));
    if (task === 'day' && Array.isArray(r.meals)) return { ...r, meals: r.meals.map(m => meal(m, b.desc)) };
    if (task === 'label') return per100(r);
    if (task === 'food' && Array.isArray(r.options)) return { ...r, options: r.options.map(per100) };
    if (task === 'receipt' && Array.isArray(r.items)) return { ...r, items: r.items.map(per100) };
    if (task === 'menu' && Array.isArray(r.dishes)) return { ...r, dishes: r.dishes.map(d => line(d)) };
    if (task === 'fridge' && Array.isArray(r.meals)) return { ...r, meals: r.meals.map(d => line(d)) };
    if (task === 'mealplan' && Array.isArray(r.days)) return { ...r, days: r.days.map(d => ({ ...d, meals: (d.meals || []).map(m => line(m)) })) };
  } catch (e) { console.log(JSON.stringify({ luqma: 'ground', task, err: String(e.message).slice(0, 80) })); }
  return r;
}
const TABLE = FOODS.map(f => `${f[0]}=${f[1]} ${f[3]}`).join('; ');
module.exports = { check, meal, item, fit, gramsIn, TABLE, T, PLAIN };
