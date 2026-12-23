// Luqma widget data (for the Scriptable Lock Screen / Home Screen widget).
// Auth: Authorization: Bearer lq_... (a Luqma sync key, stored only as a SHA-256 hash).
const crypto = require('crypto');
const P = require('./_push');
const n = v => Math.max(0, Math.round(+v || 0));

// same as sleepScore in index.html
function sleepScore(dd){const P=dd.sleepParts,m=+dd.sleepMin||0;if(!P||!m)return null;
  const up=(v,lo,hi)=>Math.max(0,Math.min(1,(v-lo)/(hi-lo))),awake=+P.awake||0,staged=(+P.asleep||0)<m*.3&&(+P.deep||0)+(+P.rem||0)+(+P.core||0)>0,wakes=Array.isArray(dd.sleepSegs)?dd.sleepSegs.filter(q=>q[0]==='awake').length:null;
  if(!staged&&!awake)return null;   // hours alone say nothing about quality
  const c=String(dd.sleepStart||'').split(':'),st=c.length===2?+c[0]*60+ +c[1]:null,late=st==null||(st>=360&&st<1140)?null:(st+720)%1440-720;
  const L=[['hours',30,m>570?1-up(m,570,690)*.5:up(m,240,430)],['awake',20,1-up(awake,20,90)]];
  if(wakes!=null)L.push(['wakes',15,1-up(wakes,1,6)]);if(staged)L.push(['deep',15,up(P.deep/m,.03,.13)],['rem',10,up(P.rem/m,.05,.2)]);if(late!=null)L.push(['late',10,1-up(late,0,210)]);
  const W=L.reduce((a,x)=>a+x[1],0),score=Math.round(L.reduce((a,x)=>a+x[1]*x[2],0)/W*100);
  return {score,band:score<50?'poor':score<70?'fair':score<85?'good':'great',awake,wakes,lost:L.map(x=>[x[0],x[1]*(1-x[2]),x[2]]).filter(x=>x[2]<.6).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}}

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
    const meals = await P.rest(`items?user_id=eq.${uid}&col=eq.meals&data->>date=gte.${from}&select=date:data->>date,at:data->at,name:data->>name,kcal:data->kcal,p:data->p,c:data->c,f:data->f`);   // never the photos
    const addD = (k, n) => { const x = new Date(k + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
    const y1 = addD(date, -1), y2 = addD(date, -2);
    const days = await P.rest(`items?user_id=eq.${uid}&col=eq.days&id=in.(${date},${y1})&select=id,data`);
    const day = (days || []).find(r => r.id === date)?.data || {}, dayY = (days || []).find(r => r.id === y1)?.data || {};
    const wos = await P.rest(`items?user_id=eq.${uid}&col=eq.workouts&data->>date=gte.${y2}&select=date:data->>date,sets:data->sets`);
    const t = { kcal: 0, p: 0, c: 0, f: 0 }, dates = new Set(), byDay = {}, todays = [];
    for (const m of meals || []) { if (!m?.date) continue; dates.add(m.date); byDay[m.date] = byDay[m.date] || { kcal: 0, p: 0 }; byDay[m.date].kcal += n(m.kcal); byDay[m.date].p += n(m.p);
      if (m.date === date) { t.kcal += n(m.kcal); t.p += n(m.p); t.c += n(m.c); t.f += n(m.f); todays.push({ name: String(m.name || '').slice(0, 40), kcal: n(m.kcal), at: +m.at || 0 }); } }
    let streak = 0; const d = new Date(date + 'T12:00:00Z'); if (!dates.has(date)) d.setUTCDate(d.getUTCDate() - 1);
    while (dates.has(d.toISOString().slice(0, 10))) { streak++; d.setUTCDate(d.getUTCDate() - 1); }
    const goal = n(g.kcal) || 2000, burned = n(day.activeKcal) + (g.gymBurn !== false ? n(day.gymKcal) : 0);
    const budget = goal + (g.eatBurn === true ? burned : 0);
    // recovery score (same formula as the app)
    const setsOn = k => (wos || []).reduce((a, w) => a + (w?.date === k ? n(w.sets) : 0), 0);
    const load = setsOn(date) + 0.7 * setsOn(y1) + 0.35 * setsOn(y2), sm = day.sleepMin ? n(day.sleepMin) : null, stY = dayY.steps != null ? n(dayY.steps) : null;
    const ty = byDay[y1] || { kcal: 0, p: 0 }, pg = n(g.p) || 120, kg = n(g.kcal) || 2000;
    const sq = sleepScore(day), rc = (sq ? sq.score * .4 : sm == null ? 26 : Math.max(0, Math.min(1, (sm - 240) / 240)) * 40) + (35 - Math.max(0, Math.min(1, load / 40)) * 27)
      + (stY == null ? 11 : stY < 2000 ? 9 : stY < 4000 ? 12 : stY <= 12000 ? 15 : stY <= 18000 ? 12 : 8)
      + (!ty.kcal ? 5 : Math.min(1, ty.p / pg) * 6 + (Math.abs(ty.kcal - kg) <= kg * .15 ? 4 : Math.abs(ty.kcal - kg) <= kg * .3 ? 2 : 0));
    const score = sq?.band === 'poor' ? Math.min(59, Math.round(rc)) : Math.round(rc), level = score >= 80 ? 'high' : score >= 60 ? 'good' : score >= 40 ? 'low' : 'rest';
    const week = []; for (let i = 6; i >= 0; i--) { const k = addD(date, -i); week.push({ date: k, kcal: byDay[k]?.kcal || 0 }); }
    todays.sort((a, b) => b.at - a.at);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      date, lang: g.lang === 'ar' ? 'ar' : 'en', kcal: { eaten: t.kcal, goal: budget, left: budget - t.kcal },
      protein: { eaten: t.p, goal: n(g.p) }, carbs: { eaten: t.c, goal: n(g.c) }, fat: { eaten: t.f, goal: n(g.f) },
      water: { glasses: n(day.water), goal: n(g.water) || 8, ml: day.waterMl != null ? n(day.waterMl) : n(day.water) * 250, goal_ml: n(g.waterMl) || (n(g.water) || 8) * 250 }, steps: day.steps ?? null, burned, sleep_min: day.sleepMin ?? null, streak,
      recovery: { score, level }, week, meals: todays.slice(0, 3).map(({ name, kcal }) => ({ name, kcal })), meal_count: todays.length,
      accent: typeof g.ui?.acc === 'string' ? g.ui.acc : 'pom', name: String(set.profile?.name || '').slice(0, 30)
    });
  } catch (e) {
    console.log(JSON.stringify({ luqma: 'widget-err', msg: String(e.message).slice(0, 200) }));
    return res.status(500).json({ error: 'server' });
  }
};
