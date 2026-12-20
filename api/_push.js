// Shared helpers for Luqma notifications. Keys are derived from SUPABASE_SERVICE_ROLE_KEY,
// so no extra secrets need to be configured.
const crypto = require('crypto');
const webpush = require('web-push');

const SB = () => process.env.SUPABASE_URL;
const KEY = () => process.env.SUPABASE_SERVICE_ROLE_KEY;
const b64u = b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

function vapid() {
  const seed = crypto.createHmac('sha256', KEY()).update('luqma-vapid-v1').digest();
  const ecdh = crypto.createECDH('prime256v1'); ecdh.setPrivateKey(seed);
  return { publicKey: b64u(ecdh.getPublicKey()), privateKey: b64u(seed) };
}
const cronToken = () => crypto.createHmac('sha256', KEY()).update('luqma-cron-v1').digest('hex');

function hdr(extra) {
  const h = { apikey: KEY(), 'Content-Type': 'application/json', ...extra };
  if (!KEY().startsWith('sb_secret_')) h.Authorization = 'Bearer ' + KEY();
  return h;
}
async function rest(path, opt = {}) {
  const r = await fetch(`${SB()}/rest/v1/${path}`, { ...opt, headers: hdr(opt.headers) });
  const t = await r.text();
  if (!r.ok) throw new Error(`db ${r.status} ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}
const upsert = rows => rest('items?on_conflict=user_id,col,id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });

async function send(sub, payload) {
  const v = vapid();
  webpush.setVapidDetails('mailto:zeyaadfouad@gmail.com', v.publicKey, v.privateKey);
  try { await webpush.sendNotification(sub, JSON.stringify(payload), { TTL: 3600, urgency: 'normal' }); return 'ok'; }
  catch (e) { return e.statusCode === 404 || e.statusCode === 410 ? 'gone' : 'err:' + (e.statusCode || e.message); }
}

async function userFrom(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const r = await fetch(SB() + '/auth/v1/user', { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: auth } });
  if (!r.ok) return null;
  const u = await r.json();
  const allowed = (process.env.ALLOWED_EMAIL || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  if (allowed.length && !allowed.includes(String(u.email || '').toLowerCase())) return null;
  return u;
}
module.exports = { vapid, cronToken, rest, upsert, send, userFrom, sha: s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 40) };
