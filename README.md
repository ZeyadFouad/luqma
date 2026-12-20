# Luqma · لقمة

**Live:** https://luqma-nine.vercel.app

AI calorie and macro tracker you install on your phone. Snap a meal, scan a barcode live, read a food label, or describe what you ate (typed or spoken). English and Arabic.

**Stack:** one static `index.html` (PWA) + two Vercel serverless functions (`/api/ai` → Gemini, `/api/config`) + Supabase (email + password login and a single `items` table). Product barcodes come from Open Food Facts (free, no key).

```
luqma/
├── index.html            the whole app
├── manifest.webmanifest  install as an app
├── sw.js                 offline app shell
├── icon*.png, *.svg      logo + app icons
├── *.woff2               Onest + Aref Ruqaa fonts
├── api/ai.js             Gemini proxy (checks your login + ALLOWED_EMAIL)
├── api/config.js         sends the public Supabase URL + anon key to the app
└── supabase.sql          database table + row level security
```

---

## 1. Gemini API key (2 min)

1. Open https://aistudio.google.com/apikey and sign in with Google.
2. Click **Create API key** and copy it. That's your `GEMINI_API_KEY`.

The app uses `gemini-3.8-flash` by default. To use another model, set `GEMINI_MODEL` (for example `gemini-3.5-flash-lite`).

## 2. Supabase (5 min)

1. Go to https://supabase.com → **New project** (free tier). Pick the Singapore region, set a database password, and wait for it to finish.
2. **SQL Editor → New query**, paste everything in `supabase.sql`, then click **Run**.
3. **Authentication → Sign In / Providers → Email**: make sure it is enabled.
4. (Optional) **Authentication → Sign In / Providers → Email**: keep **Confirm email** on. When you create your account in the app, click the link in the email once, then sign in.
5. **Project Settings → API**: copy the **Project URL** (`SUPABASE_URL`) and the **anon public** key (`SUPABASE_ANON_KEY`).

## 3. Deploy to Vercel

From this folder:

```bash
npm i -g vercel
vercel login
vercel                       # first deploy: answer the prompts, project name "luqma"

vercel env add GEMINI_API_KEY production
vercel env add SUPABASE_URL production
vercel env add SUPABASE_ANON_KEY production
vercel env add ALLOWED_EMAIL production      # zeyaadfouad@gmail.com

vercel --prod
```

Vercel prints your URL (for example `https://luqma.vercel.app`). Then, back in Supabase, go to **Authentication → URL Configuration**, set **Site URL** to that URL, and add it under **Redirect URLs**.

**Or deploy from GitHub** (auto-deploys on every push):

```bash
git init && git add . && git commit -m "Luqma"
gh repo create luqma --private --source=. --push
```

Then on vercel.com: **Add New → Project → import `luqma`**, add the four environment variables, and click **Deploy**.

## 4. Install on your phone

1. Open your Vercel URL on the phone.
2. **iPhone (Safari):** tap **Share**, then **Add to Home Screen**. **Android (Chrome):** tap **⋮**, then **Install app**.
3. Open Luqma from the home screen, tap **Create account**, confirm the email link, then **Sign in** and do the setup.
4. Allow the camera the first time you scan a barcode.

## Apple Health & Xiaomi band (optional)

1. In Vercel add `SUPABASE_SERVICE_ROLE_KEY` (Supabase → Project Settings → API Keys → **secret** key). Server-only; never sent to the browser.
2. In Luqma: Profile → **Apple Health & band** → **Create my sync key**, then follow the on-screen Shortcut steps.
3. Mi Fitness / Zepp Life → Apple Health sharing on, so band steps and workouts reach Health.

## Run locally

```bash
vercel dev            # http://localhost:3000, uses the same env vars (vercel env pull first)
vercel env pull .env.local
```

Live barcode scanning needs HTTPS or localhost.

## Notes

- `ALLOWED_EMAIL` locks the AI to your account so nobody else can use up your Gemini quota. Add more people as a comma-separated list.
- Meal photos are saved as small thumbnails (about 20 KB) in your Supabase row, so the free tier holds thousands.
- All data is protected by row level security: each account only sees its own rows.
