// Subscribe / unsubscribe / test web push for the signed-in user.
const P = require('./_push');

module.exports = async (req, res) => {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(500).json({ error: 'not_configured' });
  if (req.method === 'GET') return res.status(200).json({ publicKey: P.vapid().publicKey });
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const u = await P.userFrom(req);
  if (!u?.id) return res.status(401).json({ error: 'auth' });
  let b = req.body || {}; if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  try {
    if (b.action === 'subscribe') {
      const sub = b.sub;
      if (!sub?.endpoint || !/^https:\/\//.test(sub.endpoint) || !sub.keys?.p256dh || !sub.keys?.auth) return res.status(400).json({ error: 'sub' });
      const now = new Date().toISOString();
      await P.upsert([
        { user_id: u.id, col: 'push', id: P.sha(sub.endpoint), data: { sub: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } }, ua: String(b.ua || '').slice(0, 120), at: now }, updated_at: now },
        { user_id: u.id, col: 'sys', id: 'crontoken', data: { token: P.cronToken() }, updated_at: now }
      ]);
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'unsubscribe') {
      if (b.endpoint) await P.rest(`items?user_id=eq.${u.id}&col=eq.push&id=eq.${P.sha(String(b.endpoint))}`, { method: 'DELETE' });
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'test') {
      const rows = await P.rest(`items?user_id=eq.${u.id}&col=eq.push&select=id,data`);
      const ar = b.lang === 'ar';
      const out = [];
      for (const r of rows || []) {
        const st = await P.send(r.data.sub, { title: ar ? 'لقمة' : 'Luqma', body: ar ? 'الإشعارات تعمل 🎉' : 'Notifications are working 🎉', url: '/', tag: 'test' });
        if (st === 'gone') await P.rest(`items?user_id=eq.${u.id}&col=eq.push&id=eq.${r.id}`, { method: 'DELETE' });
        out.push(st);
      }
      console.log(JSON.stringify({ luqma: 'push-test', n: out.length, out }));
      return res.status(200).json({ ok: out.includes('ok'), sent: out.length, out });
    }
    return res.status(400).json({ error: 'action' });
  } catch (e) {
    console.log(JSON.stringify({ luqma: 'push-err', msg: String(e.message).slice(0, 200) }));
    return res.status(500).json({ error: 'server' });
  }
};
