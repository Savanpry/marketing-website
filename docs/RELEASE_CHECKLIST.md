# Production Release Checklist & Rollback Plan

## 1. Architecture & Build Reference
- **Stack**: React 19 + Vite 8 + TypeScript 5.9 + GSAP / ScrollTrigger (Node `v24.12.0`, npm `11.6.2`)
- **Commands**:
  - Development: `npm run dev`
  - Lint: `npm run lint`
  - Typecheck: `npm run typecheck`
  - Production Build: `npm run build` (outputs to `dist/`)
  - Local Production Preview: `npm run preview`

## 2. Pre-Launch Owner & Technical Gates
Before authorizing public deployment, confirm every item below:
- [ ] **Brand & Copy**: Confirm final brand name, wordmark, and all provisional copy in `src/data/business.ts` and section data files (`hero.ts`, `about.ts`, `services.ts`, `process.ts`, `contact.ts`, `footer.ts`).
- [ ] **Genuine Media & Showreel**: Replace temporary assets in `public/media/` (preserving aspect ratios + WebP/JPEG pairs), replace `CONCEPT PROJECT` items in `src/data/portfolio.ts`, and either supply `BUSINESS_CONFIG.showreel.videoSrc` (implementing the accessible `<dialog>` player) or approve removing `Play Showreel`.
- [ ] **Contact Backend**: Configure an approved HTTPS endpoint in `VITE_INQUIRY_ENDPOINT` (returning `{ "ok": true }` on acceptance) with server-side validation, rate limiting, header-injection protection, safe `Reply-To`, and CORS restriction.
- [ ] **Domain & Hosting**: Confirm production domain, hosting platform (static SPA hosting serving `dist/`), and HTTPS enforcement.
- [ ] **Privacy & Legal**: Publish required Privacy Notice / Terms reflecting actual form data retention and email processor usage.
- [ ] **SEO Activation**: Update `index.html` (`<link rel="canonical">`, `og:url`, absolute `og:image`/`twitter:image`, switch `robots` to `index, follow`), add `public/sitemap.xml`, update `public/robots.txt`, and enable `buildStructuredData` in `src/data/seo.ts`.
- [ ] **Live Browser QA**: Complete the manual responsive (`320px–1920px`), keyboard, reduced-motion, Services, Contact, Footer wordmark, and Lighthouse checks in Chrome DevTools against `npm run preview`.

## 3. Recommended Hosting Security & Caching Headers
Apply on the chosen hosting platform (never weaken CSP for inline/font/media requirements):
- **HTTPS**: Redirect all HTTP traffic to HTTPS (`Strict-Transport-Security`).
- **Security Headers**:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: DENY` (or `frame-ancestors 'none'` in CSP)
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy`: Restrict `default-src 'self'`, `script-src 'self'`, `style-src 'self'`, `font-src 'self'`, `img-src 'self' data:`, and `connect-src 'self' <VITE_INQUIRY_ENDPOINT origin>`.
- **Caching**:
  - `index.html`, `robots.txt`, `sitemap.xml`: `Cache-Control: no-cache`
  - `dist/assets/*` (content-hashed JS/CSS): `Cache-Control: public, max-age=31536000, immutable`
  - Enable Brotli / Gzip compression at the edge.

## 4. Post-Launch Verification
After an authorized production deployment:
1. Verify HTTPS root URL (`HTTP 200`), `dist/index.html` metadata, `robots.txt`, `sitemap.xml`, and social card unfurls.
2. Verify all local fonts, WebP images, and favicons load with zero console errors or failed requests.
3. Submit one authorized end-to-end Contact inquiry test and confirm email/backend receipt.
4. Run Lighthouse (Performance, Accessibility, Best Practices, SEO) against the live HTTPS URL.

## 5. Rollback & Recovery Procedure
1. **Hosting Instant Rollback**: Promote the previous known-good deployment artifact in the hosting dashboard.
2. **Source & Lockfile Recovery**: Restore the last verified commit/tag with `package-lock.json` intact (`npm ci && npm run build`).
3. **Environment Recovery**: Restore previous `VITE_INQUIRY_ENDPOINT` and server-side secrets in the hosting environment.
4. **Emergency Indexing Protection**: If an issue affects SEO or broken content, restore `<meta name="robots" content="noindex, nofollow" />` in `index.html` and redeploy immediately.
