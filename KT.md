# SimplyTech Website - Knowledge Transfer (KT)

## 1. Project Overview

SimplyTech is a premium enterprise IT solutions marketing website built with React and Vite. It presents services (IT consulting, software development, ERP, CRM, HRMS, security, AI), industry expertise, case studies, and contact/quote forms.

**Design:** TCS-inspired corporate aesthetic — dark charcoal navigation (`#1a1f2e`), white content sections, minimal shadows, conservative typography.

**Live contact:**
- Karthikeyan Paramasivam
- +91 86676 08772
- info@dreamcodetech.com

---

## 2. Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI framework |
| Vite 8 | Build tool & dev server |
| Tailwind CSS 4 | Styling (`@tailwindcss/vite`) |
| React Router DOM 7 | Client-side routing |
| Framer Motion | Subtle fade animations only |
| React Helmet Async | SEO meta tags & JSON-LD |
| Swiper.js | Trust logos & testimonials carousels |
| React Icons | UI & service/industry icons |
| EmailJS | Contact & quote form email delivery |
| Sharp (dev) | Optional SEO asset generation |

---

## 3. Folder Structure

```
simplytech/
├── public/                  # Static files served as-is
│   ├── favicon-32x32.png
│   ├── favicon.png
│   ├── logo.png             # JSON-LD schema logo
│   ├── og-image.png         # Social share image
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── generate-seo-assets.mjs   # Regenerate OG/favicon from logo
├── src/
│   ├── assets/
│   │   ├── logos/           # Brand logos (SVG + PNG)
│   │   ├── images/          # Page/section images (add here)
│   │   ├── icons/           # Custom icon files (optional)
│   │   └── fonts/           # Self-hosted fonts (optional)
│   ├── components/
│   │   ├── common/          # Button, Card, Counter, SectionTitle, Loader
│   │   ├── home/            # Homepage section components
│   │   ├── layout/          # Header, Navbar, Footer, Sidebar, ScrollToTop
│   │   └── seo/             # SEO.jsx helmet wrapper
│   ├── context/             # ThemeContext (brand color tokens)
│   ├── data/                # Static content (services, industries, etc.)
│   ├── hooks/               # useScrollAnimation, useWindowSize
│   ├── pages/               # Route-level page components
│   ├── routes/              # AppRoutes.jsx (lazy-loaded routes)
│   ├── styles/              # globals.css, animations.css
│   ├── utils/               # constants, helpers, validations
│   ├── App.jsx              # Root layout (Header + Routes + Footer)
│   └── main.jsx             # React entry point
├── .env.example             # EmailJS template (copy to .env)
├── index.html
├── KT.md                    # This document
├── package.json
└── vite.config.js
```

---

## 4. How to Run

```bash
# Install dependencies (first time)
cd C:\Users\Sankar\Desktop\SimplyTech\simplytech
npm install

# Development server (http://localhost:5173)
npm run dev

# Production build → outputs to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 5. Environment Variables

Copy `.env.example` to `.env` in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_SITE_URL=https://simplytech.com
```

**EmailJS setup:**
1. Create account at [emailjs.com](https://www.emailjs.com)
2. Add an email service (Gmail, etc.)
3. Create a template with fields: `from_name`, `from_email`, `phone`, `company`, `message`
4. Paste IDs into `.env`
5. Restart `npm run dev`

Without `.env`, forms validate and show success after a simulated submit (demo mode).

---

## 6. Brand Guidelines

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | `#6E77DF` | Buttons, links, accents |
| Secondary | `#36B7A4` | Highlights, icons |
| Accent | `#F4F6FA` | Light section backgrounds |
| Nav/Footer | `#1a1f2e` | Header & footer background |
| Nav Border | `#2d3344` | Header/footer dividers |
| Text | `#1F2937` | Body copy |
| Muted | `#6B7280` | Secondary text |

**Font:** Inter (Google Fonts, loaded in `index.html`)

**Tagline:** `CLEAN • SMART • EFFECTIVE` — shown in Hero and Footer only (NOT in navbar)

**Logo variants:**
| File | Use |
|------|-----|
| `src/assets/logos/simplytech-logo-white.svg` | Dark header & footer |
| `src/assets/logos/simplytech-logo.svg` | Light backgrounds |
| `public/logo.png` | SEO JSON-LD schema |

---

## 7. Component Architecture

```
App.jsx
├── HelmetProvider
├── ThemeProvider
├── BrowserRouter
│   ├── ScrollToTop
│   ├── Header (dark nav, logo left, nav center, CTA right)
│   ├── main
│   │   └── AppRoutes (lazy-loaded pages)
│   └── Footer (dark, multi-column)
```

**Reusable components:**
- `Button` — variants: `primary`, `outline`, `nav`, `white`, `ghost`
- `Card` — bordered corporate card with optional fade-in
- `SectionTitle` — consistent section headings
- `SEO` — wraps each page with meta + JSON-LD

---

## 8. Pages & Routes

| Route | Page | File |
|-------|------|------|
| `/` | Home | `pages/Home.jsx` |
| `/about` | About | `pages/About.jsx` |
| `/services` | Services list | `pages/Services.jsx` |
| `/services/:slug` | Service detail | `pages/ServiceDetails.jsx` |
| `/industries` | Industries | `pages/Industries.jsx` |
| `/case-studies` | Case Studies | `pages/CaseStudies.jsx` |
| `/contact` | Contact + FAQ | `pages/Contact.jsx` |
| `/request-quote` | Quote form | `pages/RequestQuote.jsx` |
| `/privacy-policy` | Privacy Policy | `pages/PrivacyPolicy.jsx` |
| `/terms-conditions` | Terms | `pages/TermsConditions.jsx` |
| `*` | 404 | `pages/NotFound.jsx` |

Routes defined in `src/routes/AppRoutes.jsx` with React `lazy()` for code splitting.

---

## 9. Data Files

| File | Contents |
|------|----------|
| `data/services.js` | 8 services with slugs, descriptions, bullets, icons |
| `data/industries.js` | 9 industries with descriptions |
| `data/caseStudies.js` | 4 case studies |
| `data/testimonials.js` | 5 client testimonials |
| `data/faq.js` | Contact page FAQ items |
| `utils/constants.js` | Nav links, contact info, process steps, counters |

**To edit service content:** Open `src/data/services.js`, find the service object, edit `title`, `description`, `bullets`. The slug in the URL must match the `slug` field.

---

## 10. SEO Setup

- **Per-page meta:** Each page uses `<SEO title="..." description="..." path="..." />`
- **JSON-LD:** Organization schema + breadcrumbs auto-generated in `SEO.jsx`
- **Canonical URLs:** Built from `VITE_SITE_URL` in `utils/helpers.js`
- **Static files:** `public/sitemap.xml`, `public/robots.txt`
- **OG image:** `public/og-image.png` (regenerate via `node scripts/generate-seo-assets.mjs`)

Update `VITE_SITE_URL` before deploying to production.

---

## 11. Forms

| Form | Component | Validation |
|------|-----------|------------|
| Contact | `components/home/ContactForm.jsx` | `utils/validations.js` → `validateContactForm` |
| Request Quote | `pages/RequestQuote.jsx` | `validateQuoteForm` |

Both use EmailJS when env vars are set. Fields are validated client-side before submit.

---

## 12. How to Update Content (Non-Developers)

### Change phone or email
Edit `src/utils/constants.js` → `CONTACT` object.

### Change a service description
Edit `src/data/services.js` → find service by name → edit text fields.

### Change testimonials
Edit `src/data/testimonials.js`.

### Change navigation labels
Edit `src/utils/constants.js` → `NAV_LINKS` array.

### Change homepage hero text
Edit `src/components/home/Hero.jsx`.

### Change footer text
Edit `src/components/layout/Footer.jsx`.

After any edit, run `npm run build` to verify, then redeploy `dist/`.

---

## 13. How to Add a New Service

1. Open `src/data/services.js`
2. Copy an existing service object
3. Set unique `id` and `slug` (URL-friendly, e.g. `cloud-migration`)
4. Update `title`, `description`, `bullets`, pick an icon from `react-icons/fa`
5. Add to `NAV_LINKS` children in `src/utils/constants.js`:
   ```js
   { label: 'Cloud Migration', path: '/services/cloud-migration' }
   ```
6. Add URL to `public/sitemap.xml`
7. Run `npm run build`

---

## 14. How to Add a New Page

1. Create `src/pages/MyPage.jsx` with `<SEO />` and content
2. Add lazy import + route in `src/routes/AppRoutes.jsx`:
   ```jsx
   const MyPage = lazy(() => import('../pages/MyPage'));
   <Route path="/my-page" element={<MyPage />} />
   ```
3. Add nav link in `utils/constants.js` if needed
4. Add to `public/sitemap.xml`
5. Run `npm run build`

---

## 15. Assets

| Asset | Location | Notes |
|-------|----------|-------|
| Header/footer logo | `src/assets/logos/simplytech-logo-white.svg` | White variant for dark bg |
| Light bg logo | `src/assets/logos/simplytech-logo.svg` | Colored variant |
| Partner logos | `src/assets/logos/partners/` | Add official brand SVGs/PNGs |
| Hero image | `src/assets/images/` | Replace Unsplash URL in Hero.jsx |
| Case study images | `src/assets/images/case-studies/` | Optional thumbnails |
| Favicon | `public/favicon-32x32.png` | Regenerate via scripts |

**Do not** use copyrighted partner logos without permission from brand guidelines.

---

## 16. Deployment Guide

### Build for production
```bash
npm run build
```
Output: `dist/` folder

### Deploy options
- **Netlify / Vercel:** Connect repo, set build command `npm run build`, publish directory `dist`
- **Static hosting (S3, Azure, IIS):** Upload `dist/` contents
- **SPA routing:** Configure server to redirect all routes to `index.html`

### Pre-deploy checklist
- [ ] Set `VITE_SITE_URL` in production env
- [ ] Configure EmailJS env vars
- [ ] Verify `public/sitemap.xml` URLs match production domain
- [ ] Test contact and quote forms
- [ ] Replace Unsplash hero image with owned asset

---

## 17. Troubleshooting

| Issue | Solution |
|-------|----------|
| Forms don't send email | Check `.env` EmailJS vars; restart dev server |
| 404 on page refresh | Configure server SPA fallback to `index.html` |
| Logo black box on header | Use `simplytech-logo-white.svg` on dark nav (already configured) |
| Build fails | Run `npm install`; check for import typos |
| Styles not applying | Ensure `globals.css` imported in `main.jsx` |
| OG image broken | Run `node scripts/generate-seo-assets.mjs` |
| Partner logos show text | Add image files to `src/assets/logos/partners/` and update `TrustLogos.jsx` |

---

## Quick Reference Commands

```bash
npm run dev          # Start development
npm run build        # Production build
npm run preview      # Preview dist/
node scripts/generate-seo-assets.mjs   # Regenerate OG/favicon
```

**Project path:** `C:\Users\Sankar\Desktop\SimplyTech\simplytech`
