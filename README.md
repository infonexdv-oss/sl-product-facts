# SL Product Facts

Sri Lanka's 100% Free, Duplicate-Proof, 2-Way Retail Barcode & Product Registry built for **Rupix PRO POS** and web publishing on **GitHub Pages** / **Cloudflare Pages**.

## 1. Setup Your Free Supabase Backend
1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New Query**, paste the full contents of `supabase-schema.sql`, and click **Run**.
3. Go to **Project Settings → API** and copy:
   - **Project URL** (`https://xxxxx.supabase.co`)
   - **anon / publishable key**

## 2. Configure the Website
Open `config.js` and update:
```js
SUPABASE_URL: 'https://YOUR_PROJECT_ID.supabase.co',
SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY',
```

## 3. Publish 100% Free on GitHub Pages
1. Create a new GitHub repository (e.g. `sl-product-facts`).
2. Upload the contents of this `sl-product-facts/` folder (`index.html`, `styles.css`, `app.js`, `config.js`, `README.md`).
3. Go to **Repository Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
4. Your live website will be online in ~1 minute!

## 4. Connect to Rupix PRO POS (2-Way Sync)
1. Open **Rupix PRO → Settings → Product & POS Card Settings**.
2. Paste your **SL Product Facts Supabase URL** and **Anon Key** in the **SL Product Facts (2-Way Global Barcode Sync)** panel and click **Save & Test**.
3. Now:
   - **Scan a barcode in Add Product / Quick Add**: Rupix checks SL Product Facts first (then falls back to Open Food Facts) and auto-fills Name, Brand, Size, Category, Unit & Photo.
   - **Save a brand-new product**: Rupix automatically uploads the global details & compressed photo to SL Product Facts if that barcode is not already registered — duplicate barcodes are blocked atomically on the database (`ON CONFLICT DO NOTHING`).
