// Runs every 15 minutes (Supabase pg_cron -> this endpoint). Sends due reminders by web push.
const P = require('./_push');

const DEF = { on: true, meals: true, b: '09:30', l: '14:00', d: '20:30', su: '03:30', ift: '19:00', summary: true, st: '21:30', streak: true, weekly: true, weigh: true, wday: 5, qf: '23:30', qt: '07:00' };
const toMin = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
function localNow(tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const date = `${p.year}-${p.month}-${p.day}`;
  return { date, min: (+p.hour % 24) * 60 + +p.minute, wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday) };
}
const addDays = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const inQuiet = (m, qf, qt) => { const a = toMin(qf), b = toMin(qt); return a === b ? false : a < b ? m >= a && m < b : m >= a || m < b; };
const due = (m, t) => { const d = m - toMin(t); return d >= 0 && d < 20; };
const n0 = v => Math.max(0, Math.round(+v || 0));
const fmt = n => n0(n).toLocaleString('en');

function score(days, g) {
  // days: [{kcal,p,water (ml),logged}] for 7 days
  const gk = n0(g.kcal) || 2000, gp = n0(g.p) || 0, gw = n0(g.waterMl) || (n0(g.water) || 8) * 250;
  let lg = 0, cal = 0, pro = 0, wat = 0;
  for (const d of days) { if (!d.logged) continue; lg++; if (Math.abs(d.kcal - gk) <= gk * 0.1) cal++; if (!gp || d.p >= gp * 0.9) pro++; if (d.water >= gw) wat++; }
  return Math.round(100 * (0.25 * lg / 7 + 0.35 * cal / 7 + 0.25 * pro / 7 + 0.15 * wat / 7));
}

const TXT = {
  en: {
    Breakfast: ['Breakfast time 🍳', 'Snap or search your breakfast to keep today on track.'],
    Lunch: ['Had lunch? 🥙', 'Log it now while you still remember.'],
    Dinner: ['Dinner logged? 🍽️', 'Add dinner to close your day.'],
    Suhoor: ['Suhoor 🌙', 'Log your suhoor before the fast starts.'],
    Iftar: ['Iftar time 🌅', 'Taqabbal Allah. Log your iftar when you are ready.'],
    sumT: (e, g) => `Today: ${fmt(e)} / ${fmt(g)} kcal`,
    sumB: (left, p, gp) => (left >= 0 ? `${fmt(left)} kcal left` : `${fmt(-left)} kcal over`) + ` · protein ${fmt(p)}/${fmt(gp)} g`,
    strT: n => `🔥 Your ${n}-day streak ends tonight`, strB: 'Log one meal to keep it going.',
    wkT: s => `Your week: Luqma Score ${s}/100`, wkB: (d, a) => `${d}/7 days logged · average ${fmt(a)} kcal. Tap to see your report.`,
    wiT: 'Weigh-in day ⚖️', wiB: 'Step on the scale and log your weight.',
    supT: nm => `💊 Time for your ${nm}`, supB: 'Tap to tick it off in Luqma.', ltT: '✉️ Your Sunday letter is here', ltB: 'Your coach wrote you a note about this week.'
  },
  ar: {
    Breakfast: ['وقت الفطور 🍳', 'صوّر فطورك أو ابحث عنه لتبقى على المسار اليوم.'],
    Lunch: ['تغدّيت؟ 🥙', 'سجّل غداءك الآن قبل أن تنسى.'],
    Dinner: ['سجّلت العشاء؟ 🍽️', 'أضف عشاءك لتختم يومك.'],
    Suhoor: ['السحور 🌙', 'سجّل سحورك قبل بدء الصيام.'],
    Iftar: ['وقت الإفطار 🌅', 'تقبّل الله. سجّل إفطارك عندما تكون جاهزاً.'],
    sumT: (e, g) => `اليوم: ${fmt(e)} / ${fmt(g)} سعرة`,
    sumB: (left, p, gp) => (left >= 0 ? `متبقي ${fmt(left)} سعرة` : `زيادة ${fmt(-left)} سعرة`) + ` · بروتين ${fmt(p)}/${fmt(gp)} غ`,
    strT: n => `🔥 سلسلة ${n} أيام تنتهي الليلة`, strB: 'سجّل وجبة واحدة لتحافظ عليها.',
    wkT: s => `أسبوعك: نقاط لقمة ${s}/100`, wkB: (d, a) => `${d}/7 أيام مسجّلة · متوسط ${fmt(a)} سعرة. اضغط لرؤية التقرير.`,
    wiT: 'يوم الوزن ⚖️', wiB: 'قف على الميزان وسجّل وزنك.',
    supT: nm => `💊 حان وقت ${nm}`, supB: 'اضغط لتأشيره في لقمة.', ltT: '✉️ وصلت رسالة الأحد', ltB: 'كتب لك مدرّبك ملاحظة عن هذا الأسبوع.'
  }
};

module.exports = async (req, res) => {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(500).json({ error: 'not_configured' });
  const tok = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (tok !== P.cronToken()) return res.status(401).json({ error: 'auth' });
  const log = { luqma: 'cron', users: 0, sent: [], skipped: 0 };
  try {
    const subs = await P.rest('items?col=eq.push&select=user_id,id,data');
    const byUser = {};
    for (const s of subs || []) (byUser[s.user_id] = byUser[s.user_id] || []).push(s);
    for (const [uid, list] of Object.entries(byUser)) {
      log.users++;
      const set = (await P.rest(`items?user_id=eq.${uid}&col=eq.settings&id=eq.main&select=data`))?.[0]?.data || {};
      const g = set.goals || {}, N = { ...DEF, ...(g.notif || {}) };
      if (!N.on) { log.skipped++; continue; }
      const tz = typeof g.tz === 'string' && /^[A-Za-z_\/+\-]+$/.test(g.tz) ? g.tz : 'Asia/Kuala_Lumpur';
      const L = TXT[g.lang === 'ar' ? 'ar' : 'en'];
      const { date, min, wd } = localNow(tz);
      const quiet = inQuiet(min, N.qf, N.qt), ram = !!(g.fast && g.fast.ramadan);
      // most runs have nothing to say: look at the clock first, and only then at the meals
      const times = [...(N.meals ? (ram ? [N.su, N.ift] : [N.b, N.l, N.d]) : []), ...(N.summary ? [N.st, ...(wd === 0 ? ['10:00'] : [])] : []), ...(Array.isArray(g.supps) ? g.supps.map(x => x?.time).filter(t => /^\d{2}:\d{2}$/.test(t || '')) : []),
        ...(N.streak ? ['21:00'] : []), ...(N.weekly && wd === 0 ? ['20:00'] : []), ...(N.weigh && wd === +N.wday ? ['08:00'] : [])];
      if (quiet || !times.some(t => due(min, t))) { log.skipped++; continue; }
      const from = addDays(date, -60);
      const meals = await P.rest(`items?user_id=eq.${uid}&col=eq.meals&data->>date=gte.${from}&select=date:data->>date,meal:data->>meal,kcal:data->kcal,p:data->p`);   // never the photos
      const sentLog = new Set(((await P.rest(`items?user_id=eq.${uid}&col=eq.notiflog&id=like.${date}*&select=id`)) || []).map(r => r.id));
      const days = await P.rest(`items?user_id=eq.${uid}&col=eq.days&id=gte.${addDays(date, -7)}&select=id,data`);
      const dayMap = Object.fromEntries((days || []).map(d => [d.id, d.data || {}]));
      const byDate = {};
      for (const m of meals || []) { if (!m?.date) continue; const t = byDate[m.date] = byDate[m.date] || { kcal: 0, p: 0, meals: new Set() }; t.kcal += n0(m.kcal); t.p += n0(m.p); t.meals.add(m.meal || 'Snack'); }
      const today = byDate[date] || { kcal: 0, p: 0, meals: new Set() };
      const out = [];
      if (!quiet && N.meals) {
        const slots = ram ? [['Suhoor', N.su], ['Iftar', N.ift]] : [['Breakfast', N.b], ['Lunch', N.l], ['Dinner', N.d]];
        for (const [k, t] of slots) if (due(min, t) && !today.meals.has(k)) out.push([`meal-${k}`, { title: L[k][0], body: L[k][1], url: '/?add=1', tag: 'meal' }]);
      }
      if (!quiet && N.summary && due(min, N.st) && today.kcal > 0) {
        const goal = n0(g.kcal) || 2000;
        out.push(['summary', { title: L.sumT(today.kcal, goal), body: L.sumB(goal - today.kcal, today.p, n0(g.p)), url: '/', tag: 'summary' }]);
      }
      if (!quiet && Array.isArray(g.supps)) for (const sp of g.supps.slice(0, 8)) {
        if (!sp || !sp.id || !/^\d{2}:\d{2}$/.test(sp.time || '') || !due(min, sp.time)) continue;
        if ((dayMap[date]?.supps || []).includes(sp.id)) continue;
        out.push([`supp-${sp.id}`, { title: L.supT(String(sp.name || '').slice(0, 30)), body: L.supB, url: '/', tag: 'supp' }]);
      }
      if (!quiet && N.summary && wd === 0 && due(min, '10:00')) out.push(['letter', { title: L.ltT, body: L.ltB, url: '/?letter=1', tag: 'letter' }]);
      if (!quiet && N.streak && due(min, '21:00') && today.kcal === 0) {
        let n = 0, d = addDays(date, -1); while (byDate[d]) { n++; d = addDays(d, -1); }
        if (n >= 2) out.push(['streak', { title: L.strT(n), body: L.strB, url: '/?add=1', tag: 'streak' }]);
      }
      if (!quiet && N.weekly && wd === 0 && due(min, '20:00')) {
        const wk = []; let tot = 0, lg = 0;
        for (let i = 6; i >= 0; i--) { const d = addDays(date, -i), t = byDate[d]; const dd = dayMap[d], w = dd?.waterMl != null ? n0(dd.waterMl) : n0(dd?.water) * 250; wk.push({ logged: !!t, kcal: t?.kcal || 0, p: t?.p || 0, water: w }); if (t) { tot += t.kcal; lg++; } }
        out.push(['weekly', { title: L.wkT(score(wk, g)), body: L.wkB(lg, lg ? tot / lg : 0), url: '/?go=prog', tag: 'weekly' }]);
      }
      if (!quiet && N.weigh && wd === +N.wday && due(min, '08:00')) {
        const w = await P.rest(`items?user_id=eq.${uid}&col=eq.weights&id=eq.${date}&select=id`);
        if (!w?.length) out.push(['weigh', { title: L.wiT, body: L.wiB, url: '/?go=prog&weigh=1', tag: 'weigh' }]);
      }
      for (const [type, payload] of out) {
        const id = `${date}:${type}`;
        if (sentLog.has(id)) continue;
        let okAny = false;
        for (const s of list) {
          const st = await P.send(s.data.sub, payload);
          if (st === 'ok') okAny = true;
          if (st === 'gone') await P.rest(`items?user_id=eq.${uid}&col=eq.push&id=eq.${s.id}`, { method: 'DELETE' });
        }
        if (okAny) { await P.upsert([{ user_id: uid, col: 'notiflog', id, data: { at: new Date().toISOString() }, updated_at: new Date().toISOString() }]); log.sent.push(type); }
      }
    }
    console.log(JSON.stringify(log));
    return res.status(200).json({ ok: true, ...log });
  } catch (e) {
    console.log(JSON.stringify({ luqma: 'cron-err', msg: String(e.message).slice(0, 200) }));
    return res.status(500).json({ error: 'server' });
  }
};
