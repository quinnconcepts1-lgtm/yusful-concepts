# Yusful Concepts — Website

Premium multi-page website for **Yusful Concepts** — a multidisciplinary digital creative studio.

**Tagline:** Design. Build. Create. Grow.

## Contents

- 18 pages: Home, About, Services hub + 9 dedicated service pages, Portfolio (34 projects, filters, lightbox), Process, Contact, 3 case studies
- 45 original visuals + SVG favicon
- WhatsApp-first contact (`+234 814 781 0502`) with email fallback (`abdulroufyusuff@gmail.com`)
- SEO-ready: unique meta/canonical/OG/JSON-LD per page, `sitemap.xml`, `robots.txt`
- Pure static site — no build step, no dependencies

## Tech

Plain HTML + CSS + vanilla JavaScript. Works on any static host.

## Deploy

### Option A — GitHub + Vercel (recommended)

1. **Create the GitHub repo**
   - Go to <https://github.com/new>
   - Repository name: `yusful-concepts` (or any name)
   - Choose **Public** or **Private**
   - Do **not** add a README/gitignore (keep it empty)

2. **Upload the site**
   - Open your new empty repo → **Add file → Upload files**
   - Drag **all files and folders** from this project folder (including `.htaccess` and `.gitignore` — enable "hidden files" in your file picker if needed)
   - Commit to `main`

3. **Import into Vercel**
   - Go to <https://vercel.com/new> → **Import Git Repository**
   - Select your repo (grant Vercel access to it if prompted)
   - Framework Preset: **Other**
   - Build Command: *(leave empty)* · Output Directory: *(leave `.` / root)*
   - Click **Deploy**

4. **Add your custom domain**
   - In Vercel: **Project → Settings → Domains → Add** → enter `yusfulconcepts.com`
   - Vercel shows you the DNS records to add at your registrar:
     - Apex `@` → A record `76.76.21.21` (use exactly the values Vercel displays)
     - `www` → CNAME `cname.vercel-dns.com`
   - Also add `www.yusfulconcepts.com` in Vercel and it will redirect to the apex
   - DNS propagation takes a few minutes to a few hours; HTTPS is issued automatically

### Option B — Vercel only (fastest, no GitHub)

1. Go to <https://vercel.com/new>
2. Drag this project **folder** into the upload area (deploy without Git)
3. Add your domain as in step 4 above

### Option C — Apache/cPanel hosting

Upload all files via File Manager or FTP. The included `.htaccess` enables clean URLs (`/about` → `about.html`) and caching. Enable SSL (Let's Encrypt) in your hosting panel.

## After going live

- Submit `https://yusfulconcepts.com/sitemap.xml` to Google Search Console
- Test key pages: `/`, `/services`, `/portfolio`, `/contact` (all CTAs open WhatsApp / email correctly)

## Local preview

```bash
python3 -m http.server 8000 --directory .
```

Then open `http://localhost:8000`.

---
© Yusful Concepts — Design. Build. Create. Grow.
