# Apple Chemie India — Premium Website

A premium Next.js 14 rebuild of the Apple Chemie India website. Designed to a $50,000+ standard with full-screen hero animations, scroll reveals, product filtering, contact form, and mobile-first responsive design.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom CSS
- **Fonts**: Playfair Display (headings) + DM Sans (body) via Google Fonts
- **Deployment**: Vercel (zero-config)

## Design System

| Token | Value |
|---|---|
| Primary Navy | `#0F1E30` |
| Brand Red | `#C0392B` |
| Cream Background | `#FAF8F4` |
| Heading Font | Playfair Display |
| Body Font | DM Sans |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero slider, stats, product categories, features, client marquee |
| `/about` | Corporate Profile — story, pillars, certifications, clients |
| `/leadership` | Leadership — Vivek Naik & Rohit Naik profiles |
| `/products` | Product Catalog — 42 products with search + category filter |
| `/accolades` | Awards & Certificates — milestone timeline |
| `/contact` | Contact — form, map, distributors |

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy to Vercel via GitHub

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. All settings are auto-detected (Next.js)
5. Click **Deploy** — done! 🚀

No environment variables are required for the base deployment.

---

## Customisation Notes

- **Contact form**: Currently simulates submission (no backend). To wire up, connect to an email API (Resend, SendGrid, or Formspree) in `/src/app/contact/page.jsx`
- **Product images**: Loaded from `www.applechemie.com` — upload to `/public/products/` for self-hosting
- **Logo**: Replace the text-based `AC` logo with an `<Image>` component pointing to `/public/logo.png`
- **Analytics**: Add `NEXT_PUBLIC_GA_ID` and a `<Script>` component in `layout.jsx`

---

© 2009–2025 Apple Chemie India Pvt. Ltd.
