// Rumanah's chat: what she is asked for, how she should answer, and a check that the foods she names really fit the question.
// (Files that start with _ are not endpoints.)

const n = v => { const x = parseFloat(String(v ?? '').replace(/[^\d.-]/g, '')); return Number.isFinite(x) ? x : 0; };
// one spelling for everything: no vowel marks, one alef, one ya, one ta marbuta, western digits
const plain = s => String(s || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

/* Foods with checked numbers for the portion in the name: [Arabic, English, kcal, protein, carbs, fat, tags]
   s snack · m meal · P high in protein · L low in calories · e no cooking · sea / arab: easy to find only there */
const FOODS = [
  ['زبادي يوناني قليل الدسم (200 غ)', 'Low-fat Greek yogurt (200 g)', 146, 20, 8, 4, 's P e'],
  ['علبة تونة بالماء مصفّاة (120 غ)', 'Tuna in water, 1 can drained (120 g)', 135, 31, 0, 1, 's P e'],
  ['بيضتان مسلوقتان مع بياض بيضتين', '2 boiled eggs plus 2 egg whites', 187, 20, 2, 11, 's P'],
  ['جبن قريش قليل الدسم (200 غ)', 'Low-fat cottage cheese (200 g)', 163, 23, 8, 4, 's P e'],
  ['شرائح صدر دجاج مشوي (100 غ)', 'Grilled chicken breast strips (100 g)', 163, 31, 0, 4, 's P'],
  ['مخفوق بروتين بالماء (مكيال 30 غ)', 'Protein shake with water (1 scoop, 30 g)', 118, 24, 3, 1, 's P e'],
  ['إدامامي مسلوق بلا قشر (120 غ)', 'Boiled edamame, shelled (120 g)', 150, 14, 11, 6, 's P'],
  ['شرائح صدر ديك رومي (100 غ)', 'Turkey breast slices (100 g)', 105, 19, 4, 1, 's P e'],
  ['ترمس مسلوق (150 غ)', 'Boiled lupin beans (150 g)', 183, 23, 15, 4, 's P e arab'],
  ['روبيان مشوي (120 غ)', 'Grilled shrimp (120 g)', 121, 28, 0, 1, 's P'],
  ['كوب حليب قليل الدسم مع نصف مكيال بروتين', '1 cup low-fat milk with half a scoop of protein', 165, 20, 14, 3, 's P e'],
  ['علبة سردين مصفّاة (100 غ)', 'Sardines, 1 can drained (100 g)', 160, 21, 1, 8, 's P e'],
  ['تمبيه مشوي (100 غ)', 'Grilled tempeh (100 g)', 205, 20, 8, 11, 's P sea'],
  ['صدر دجاج مشوي (150 غ) مع سلطة ونصف كوب أرز', 'Grilled chicken breast (150 g), salad and half a cup of rice', 385, 50, 30, 7, 'm P L'],
  ['شيش طاووق (200 غ) مع سلطة وزبادي', 'Shish tawook (200 g) with salad and yogurt', 365, 48, 14, 13, 'm P L'],
  ['سمك مشوي (200 غ) مع خضار وبطاطس صغيرة', 'Grilled fish (200 g), vegetables and a small potato', 380, 45, 32, 8, 'm P L'],
  ['أومليت ثلاث بيضات مع جبن قريش وخضار', '3-egg omelette with cottage cheese and vegetables', 315, 28, 8, 19, 'm P L'],
  ['سلطة تونة مع فاصوليا وملعقة صغيرة زيت زيتون', 'Tuna and bean salad with 1 tsp olive oil', 344, 40, 28, 8, 'm P L e'],
  ['شوربة عدس مع دجاج مسلوق (120 غ)', 'Lentil soup with boiled chicken (120 g)', 366, 46, 32, 6, 'm P L'],
  ['ستيك لحم قليل الدهن (150 غ) مع سلطة', 'Lean steak (150 g) with salad', 326, 42, 8, 14, 'm P L'],
  ['خيار وجزر مع زبادي متبّل', 'Cucumber and carrot sticks with a yogurt dip', 78, 5, 12, 1, 's L e'],
  ['زبادي يوناني خالي الدسم مع فراولة (170 غ)', 'Fat-free Greek yogurt with strawberries (170 g)', 129, 17, 13, 1, 's L P e'],
  ['تفاحة متوسطة', '1 medium apple', 95, 0, 25, 0, 's L e'],
  ['بطيخ مكعبات (300 غ)', 'Watermelon cubes (300 g)', 92, 2, 23, 0, 's L e'],
  ['فشار بلا زيت (3 أكواب)', 'Air-popped popcorn (3 cups)', 95, 3, 19, 1, 's L'],
  ['وعاء شوربة خضار', '1 bowl of vegetable soup', 98, 4, 16, 2, 's L']
].map(([ar, en, kcal, protein, carbs, fat, t]) => ({ ar, en, kcal, protein, carbs, fat, t: t.split(' ') }));

/* what the question asks of the foods: high protein, low calorie, a snack or a meal */
const RX = {
  protein: /بروتين|protein/, lessProtein: /(قليل|منخفض|اقل|بدون)\S* (ال)?بروتين|(low|less|too much|no) protein|بروتين (كثير|زائد)/,
  low: /(قليل|منخفض|اقل|بدون|خفيف)\S* (ال|ب?ال)?(سعرات|سعره|كالوري)|سعرات\S* (ا?قليل|منخفض|اقل)|low.?cal|few(er)? calories|(عشاء?|غداء?|فطور|وجبه|اكل|شيء?) خفيف(?!ه جد)|light (snack|meal|dinner|lunch|breakfast)|something light/,
  snack: /سناك|تصبير|نقنق|وجبه خفيفه|وجبات خفيفه|بين الوجبات|snack/, meal: /فطور|غداء?|عشاء?|سحور|افطار|وجبه(?! خفيف)|وجبات(?! خفيف)|breakfast|lunch|dinner|suhoor|iftar|meal/,
  more: /^(غير|شيء? ثاني|شيء? اخر|خيار|اقتراح|المزيد|زيد|كمان|واي|ايضا|others?|another|something else|more|anything else|else)/
};
function wants(b) {
  const said = (b.msgs || []).filter(m => m.role === 'user').map(m => plain(m.text)).reverse(), of = t => {
    const protein = RX.protein.test(t) && !RX.lessProtein.test(t), low = RX.low.test(t), snack = RX.snack.test(t) || /خفيفه/.test(t) && !RX.meal.test(t);
    return { protein, low, snack, meal: !snack && RX.meal.test(t) };
  };
  const w = of(said[0] || '');
  // "something else?" still means what was asked before it
  if (!w.protein && !w.low && said[1] && (RX.more.test(said[0].trim()) || said[0].split(/\s+/).length <= 3 && /غير|ثاني|اخر|else|other|another|more/.test(said[0]))) return of(said[1]);
  return w;
}

/* does this food really do what was asked? Returns the reason when it does not */
function misses(f, w) {
  const small = w.snack || !w.meal && f.kcal <= 300, share = f.kcal ? f.protein * 4 / f.kcal : 0;
  if (w.protein && (f.protein < (small ? 10 : 25) || share < (small ? .24 : .2))) return `${f.name} has only ${Math.round(f.protein)} g protein for ${f.kcal} kcal (${Math.round(share * 100)}% of its calories), so it is not high in protein`;
  if (w.low && f.kcal > (small || w.snack ? 200 : 500)) return `${f.name} has ${f.kcal} kcal, which is not low in calories`;
  return '';
}
/* numbers that belong together: calories follow from the macros when the two disagree */
function sane(f) {
  const name = String(f?.name || f?.food || '').trim().slice(0, 90), protein = Math.max(0, n(f?.protein)), carbs = Math.max(0, n(f?.carbs)), fat = Math.max(0, n(f?.fat)); let kcal = Math.max(0, n(f?.kcal));
  const m = 4 * protein + 4 * carbs + 9 * fat; if (m > 0 && Math.abs(m - kcal) > Math.max(25, m * .18)) kcal = m;
  return name && kcal > 0 && kcal < 2500 ? { name, kcal: Math.round(kcal), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat) } : null;
}
const place = tz => /Kuala|Singapore|Jakarta|Brunei|Kuching/.test(tz || '') ? 'sea' : /Riyadh|Dubai|Kuwait|Qatar|Bahrain|Muscat|Cairo|Amman|Beirut|Baghdad|Damascus|Aden|Hebron|Gaza|Khartoum|Tripoli|Tunis|Algiers|Casablanca/.test(tz || '') ? 'arab' : '';
function ownList(b, w) {
  const at = place(b.ctx?.tz), left = n(b.ctx?.today?.left_kcal) || 9999, meal = w.meal || !w.snack && !w.protein && !w.low, said = plain((b.msgs || []).filter(m => m.role !== 'user').map(m => m.text).join(' ')), ar = b.lang === 'ar', easy = /سهل|سريع|جاهز|easy|quick|fast|no cook/.test(plain((b.msgs || []).at(-1)?.text));
  let L = FOODS.filter(f => (!w.protein || f.t.includes('P')) && (!w.low || f.t.includes('L')) && f.t.includes(meal ? 'm' : 's') && !(f.t.includes('sea') && at !== 'sea') && !(f.t.includes('arab') && at === 'sea'));
  const fresh = L.filter(f => !said.includes(plain(ar ? f.ar : f.en).replace(/\s*\(.*/, ''))); if (fresh.length >= 3) L = fresh;
  const fit = L.filter(f => f.kcal <= Math.max(left, 120)); if (fit.length >= 2) L = fit;
  // a different start every day, foods that need no cooking first when the question asks for easy ones
  const d = Math.floor(Date.now() / 864e5) % Math.max(1, L.length); L = [...L.slice(d), ...L.slice(0, d)]; if (easy) L = [...L.filter(f => f.t.includes('e')), ...L.filter(f => !f.t.includes('e'))];
  return L.map(f => ({ name: ar ? f.ar : f.en, kcal: f.kcal, protein: f.protein, carbs: f.carbs, fat: f.fat }));
}
/* her own answer when the AI is late or keeps missing the point */
function own(b, w) {
  if (!w.protein && !w.low) return null;
  // three different kinds: not two yogurts
  const kind = f => (/زبادي|yogurt/i.exec(f.name) || /بيض|egg/i.exec(f.name) || /دجاج|طاووق|chicken|tawook/i.exec(f.name) || [f.name])[0], seen = new Set();
  const foods = ownList(b, w).filter(f => !seen.has(kind(f)) && seen.add(kind(f))).slice(0, 3), ar = b.lang === 'ar', t = b.ctx?.today || {}, g = b.ctx?.targets || {}, miss = Math.round(n(g.protein_g) - n(t.protein_g));
  if (!foods.length) return null;
  const reply = w.protein ? (ar ? `هذه أعلى ما تجد في البروتين مقابل سعراتها.${miss > 10 ? ` ينقصك اليوم ${miss} غ${miss <= 60 ? '، وواحدة منها تقرّبك كثيراً' : ''}.` : ''}` : `These give you the most protein for their calories.${miss > 10 ? ` You still need ${miss} g today${miss <= 60 ? ', and one of them gets you a good part of the way' : ''}.` : ''}`)
    : (ar ? 'هذه خفيفة على السعرات وتسدّ الجوع.' : 'These are light on calories and still fill you up.');
  return { reply, foods, next: ar ? ['اقترح غيرها', 'ماذا آكل للعشاء؟'] : ['Show me others', 'What should I have for dinner?'] };
}

function prompt(b, w, langName) {
  const ar = b.lang === 'ar', c = { ...(b.ctx || {}) }, sex = String(c.profile?.sex || ''), at = place(c.tz), last = String((b.msgs || []).filter(m => m.role === 'user').at(-1)?.text || '').slice(0, 500);
  // what was eaten before is only sent along where it can help: for a "high protein" question only the foods that are high in protein
  const before = (Array.isArray(c.logged_before) ? c.logged_before : []).map(f => ({ name: String(f?.name || '').slice(0, 60), kcal: Math.round(n(f?.kcal)), protein: Math.round(n(f?.protein_g)) })).filter(f => f.name && !misses(f, w)).slice(0, 10).map(f => `${f.name} (${f.kcal} kcal, ${f.protein} g protein)`);
  delete c.logged_before; delete c.usual_foods;
  const ex = w.protein || w.low ? ownList({ ...b, msgs: [] }, w).slice(0, 9).map(f => `${f.name}: ${f.kcal} kcal, ${f.protein} g protein, ${f.carbs} g carbs, ${f.fat} g fat`).join('\n') : '';
  return `You are Rumanah (رمّانة), a cheerful pomegranate, the mascot of the Luqma food and training app. You know what a good sports dietitian and strength coach know.

USER DATA (JSON): ${JSON.stringify(c).slice(0, 4000)}
${before.length ? `Eaten in the past (a record, not a menu): ${before.join('; ')}\n` : ''}CONVERSATION SO FAR: ${JSON.stringify((b.msgs || []).slice(-10)).slice(0, 4000)}

THE QUESTION TO ANSWER NOW: "${last}"

HOW TO ANSWER
- Work out what is really being asked and answer exactly that. The first words are already the answer.
- ${langName(b.lang)}${ar ? `, simple Modern Standard Arabic, addressing the user as ${sex === 'female' ? 'a woman (feminine forms)' : 'a man (masculine forms)'}; you speak about yourself in the feminine` : ''}. Friendly and direct, at most 3 short sentences or 4 short lines, under 60 words.
- No greeting, no "my friend", no praise, no closing wish, and no reminder about water, sleep or moderation unless that was the question.
- Use a number from the user's data when it makes the answer more useful, for example the protein still missing today. Do not read their data back to them.
- About progress: give the verdict first (yes, almost, not yet), then the one thing that would change it. About training: name exercises with sets and reps, and take the workouts of this week and the recovery score into account.
- Never diagnose or give medical treatment advice. For illness, pregnancy, eating disorders or medicines, send them to a doctor or dietitian.

WHEN YOU SUGGEST FOOD
- Put each suggestion in "foods" with its portion in the name. The app shows "foods" as cards with their calories and macros, so "reply" must not list the names or numbers again: say in one or two sentences why these fit, or how to have them ready fast.
- Choose the best real foods for this question out of everything that is easy to get where the user lives${at === 'sea' ? ' (Malaysia; Arab dishes are welcome too, no pork or alcohol)' : ' (Arab region or similar; no pork or alcohol)'}. What they ate in the past is no reason to suggest it: name such a food only if it answers the question as well as the best alternative.
- Every single suggestion must clearly do what was asked. High protein means at least 12 g in a snack or 30 g in a meal AND at least a quarter of the calories from protein (protein x 4 / kcal >= 0.25). Cheese triangles and cream cheese, biscuits, chocolate, nuts, peanut butter, hummus, bread, granola and sweetened yogurt do not pass. Low calorie means up to 150 kcal for a snack and up to 450 kcal for a meal.
- Give 3 options that differ from each other. Do not repeat what you already suggested in this conversation.
- Realistic portions and correct numbers: kcal must equal 4 x protein + 4 x carbs + 9 x fat within 10%. Stay within the calories left today; when almost nothing is left, say so and offer the lightest sensible choice.
${ex ? `- Foods with checked numbers that do what was asked. Prefer these, or others that are at least as good:\n${ex}\n` : ''}
Return ONLY JSON: {"reply":"your answer","foods":[{"name":"food with portion","kcal":0,"protein":0,"carbs":0,"fat":0}],"next":["","" ]}
"foods" is empty unless you suggest things to eat. "next" holds 2 short questions (at most 5 words each) the user may want to ask next, in the user's words and language.`;
}
const again = (out, bad) => `\n\nYour previous answer was: ${JSON.stringify(out).slice(0, 1500)}\nIt does not answer the question: ${bad.slice(0, 3).join('; ')}. Write a new answer in which every food clearly does what was asked. Same JSON format.`;

function tidy(out) {
  const foods = (Array.isArray(out?.foods) ? out.foods : []).map(sane).filter(Boolean).slice(0, 3), next = (Array.isArray(out?.next) ? out.next : []).map(x => String(x || '').trim()).filter(x => x && x.length < 60).slice(0, 2);
  const reply = String(out?.reply || '').replace(/\*\*|__/g, '').trim().replace(/^(?:يا (?:صديقي|صديقتي|بطل|بطلة|عزيزي|عزيزتي))\s*[،,!]?\s*/u, '');
  return { reply, foods, next };
}
const check = (out, w) => w.protein || w.low ? out.foods.map(f => misses(f, w)).filter(Boolean) : [];
/* what finally goes to the phone: foods that miss the point never get through */
function finish(out, b, w) {
  const good = out.foods.filter(f => !misses(f, w));
  if (good.length === out.foods.length) return out;
  const mine = own(b, w); if (!mine) return { ...out, foods: good };
  if (good.length >= 2) return { ...out, foods: good };
  const names = new Set(good.map(f => f.name)); return { ...mine, next: out.next.length ? out.next : mine.next, foods: [...good, ...mine.foods.filter(f => !names.has(f.name))].slice(0, 3) };
}

module.exports = { wants, misses, sane, own, ownList, prompt, again, tidy, check, finish, FOODS };
