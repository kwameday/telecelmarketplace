
# Telecel Marketplace — Merchant Onboarding Portal

A static website implementing the "Onboarding Portal for Merchant" spec with Telecel branding.

## Live hosting
Use GitHub Pages, Cloudflare Pages, Netlify or Vercel. No build step required.

## Structure
- `index.html` — Homepage / Hero / Value props / CTA
- `how-it-works.html` — 3-step overview
- `signup.html` — 4-step KYB multi-step form (Account → Business → Documents → Payment & Agreement)
- `thank-you.html` — Confirmation page
- `styles.css` — Custom CSS based on Telecel brand palette
- `script.js` — Stepper logic, inline validation (Ghana phone format, 5MB file cap, required fields, password match)
- `assets/` — Logos and hero artwork

## Brand
Primary Telecel Red: #E30613
Secondary Dark: #1A1A1A
Grey background: #F3F4F6

## Local dev
Open `index.html` in a browser or use a simple static server:
```bash
python3 -m http.server 8080
```

## Deploy to GitHub Pages
1. Create a new GitHub repo (e.g., `telecel-onboarding-portal`).
2. Upload all files/folders in this directory to the repo root.
3. In **Settings → Pages**, choose **Deploy from branch** and select `main` and `/ (root)`.
4. Your site will publish at `https://<your-user>.github.io/telecel-onboarding-portal/`.

## Cloudflare Pages
Create a new project → **Direct Upload** → drag & drop this folder. Set **Build output** to `/` (none).

---

© 2025 Telecel Marketplace. All rights reserved.
