# Production Readiness & Business Handover Guide

This document lists every configuration step and business-owner input required to transition the website from its provisional pre-launch state to production.

## 1. Centralized Business Configuration
- **File**: `src/data/business.ts` (`BUSINESS_CONFIG`)
- **Fields to confirm**:
  - `brand.name`, `brand.accentMark`, `brand.fullName`, `brand.isProvisional` (`false` once confirmed)
  - `description`
  - `contact` (`email`, `telephone`, `whatsapp`, `address`, `location`, `serviceAreas`)
  - `social` (`instagram`, `linkedin`, `youtube`)
  - `domain` (`productionUrl`, `indexingEnabled`)
  - `showreel.videoSrc`
  - `legal` (`privacyUrl`, `termsUrl`)
  - `readiness` flags

> Note: `SITE_BRAND` (`src/data/navigation.ts`), `HERO_CONTENT.showreel.videoSrc` (`src/data/hero.ts`), `SEO_CONFIG` (`src/data/seo.ts`), and `CONTACT_CONTENT.submission` (`src/data/contact.ts`) all consume `BUSINESS_CONFIG`. If the final brand name has a different character length than `STUDIO.`, re-verify `.footer__wordmark` `clamp(3.5rem, 23.5cqi, 19.5rem)` in `src/sections/Footer/Footer.css`.

## 2. Temporary Media Replacement Inventory
Replace placeholder assets in `public/media/` with genuine studio media while preserving aspect ratios, `width`/`height`, WebP + JPEG fallback pairs, and `alt` text:

| Section | Asset Prefix | Aspect Ratio | Full Dimensions | Mobile Variant |
| :--- | :--- | :--- | :--- | :--- |
| Hero | `hero-studio` | `16:9` | `1344 × 756` | `800w` |
| About | `about-process` | `4:3` | `1152 × 864` | `720w` |
| Services (01–04) | `service-production`, `service-editing`, `service-marketing`, `service-social` | `4:3` | `1152 × 864` | `720w` |
| Portfolio (01) | `work-motion-focus` | `16:9` | `1344 × 756` | `768w` |
| Portfolio (02) | `work-beyond-product` | `3:4` | `864 × 1152` | `640w` |
| Portfolio (03) | `work-frames-motion` | `4:3` | `1152 × 864` | `720w` |
| Portfolio (04) | `work-made-feed` | `16:9` | `1344 × 756` | `768w` |
| Social Card | `public/og-image.jpg` | `1.91:1` | `1200 × 630` | — |

## 3. Portfolio & Showreel Replacement
- **Portfolio**: Update `src/data/portfolio.ts` (`PORTFOLIO_CONTENT.projects`) with genuine client projects, media, and `statusLabel` (replacing `CONCEPT PROJECT`).
- **Showreel**: Supply an approved `.mp4`/`.webm` path in `BUSINESS_CONFIG.showreel.videoSrc` and implement the accessible `<dialog>` player in `src/sections/Hero/Hero.tsx` (muted start or explicit user play, `Escape` close, focus restoration, background scroll lock, pause/reset on close).

## 4. Contact Backend & Environment Variables
- **Frontend env** (`.env.example`): Set `VITE_INQUIRY_ENDPOINT` to your HTTPS serverless/API endpoint. Never place private API keys or SMTP credentials in `VITE_*` variables.
- **Expected Request Contract** (`POST application/json`):
  ```json
  {
    "fullName": "string",
    "email": "string",
    "company": "string",
    "services": ["string"],
    "description": "string"
  }
  ```
- **Expected Response Contract**:
  - `200` / `201` with `{ "ok": true }` → confirmed success (`Contact.tsx` clears form)
  - `400` / `422` → `validation_error` (form preserved)
  - `429` → `rate_limited` (form preserved)
  - `5xx` or missing `{ "ok": true }` → `server_error` (form preserved)
- **Server-Side Security Requirements**: Validate and length-limit all fields server-side, sanitize against email header injection, configure `Reply-To` safely from validated input (never spoof `From`), enforce rate limiting and strict CORS, and avoid logging sensitive payloads by default.

## 5. SEO, Indexing & Legal Launch Prerequisites
- Update `index.html`:
  - Replace provisional `<title>`, `<meta name="description">`, and OG/Twitter text with final approved copy.
  - Add `<link rel="canonical" href="https://<domain>/" />`, `<meta property="og:url" content="https://<domain>/" />`, and absolute `og:image` / `twitter:image` URLs.
  - Change `<meta name="robots" content="noindex, nofollow" />` to `index, follow` only when approved for public launch.
- Generate `public/sitemap.xml` with the canonical root URL and add `Sitemap: https://<domain>/sitemap.xml` to `public/robots.txt`.
- Publish JSON-LD from `buildStructuredData(SEO_CONFIG)` once business details and domain are confirmed.
- Add Privacy Policy / Terms disclosures matching actual inquiry data retention and email processor usage.
