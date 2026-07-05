# Happy — Upgrade Roadmap

A prioritised list of upgrades worth adding to **Happy**, the Chennai wedding
marketplace. Grouped by theme and ordered roughly by **value ÷ effort**.
Effort key: 🟢 small (≤ half day) · 🟡 medium (1–3 days) · 🔴 large (1+ week).

---

## ✅ Current status (as of this scan)

The app is **ready to work on**:

- `server/` (Express + Mongoose) and `client/` (React + Vite) both build and run.
- Persistent MongoDB is wired up (`server/.env` → `mongodb://127.0.0.1:27017/happy`),
  falls back to in-memory Mongo when no URI is set.
- 12 categories · 96 vendors · 299 reviews · 6 real weddings seeded.
- API verified healthy (`GET /api/health` → `memoryDb: false`).

**Start working:**
```bash
npm run install:all   # first time only
npm run dev           # API :5000 + web :5173
```

---

## 1. UX & UI polish (highest visual ROI)

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Design-token pass on the footer & logo** | Align the wordmark, footer columns and social icons to a single baseline grid; unify the berry/gold usage so nothing looks "off". | 🟢 |
| **Image strategy** | Swap Picsum placeholders for a curated, wedding-appropriate set (or Cloudinary with named transforms). Add `srcset`/`sizes` + blur-up placeholders to kill layout shift. | 🟡 |
| **Skeleton → content transitions** | Add subtle fade/stagger when cards load so the grid doesn't "pop". | 🟢 |
| **Empty & error states everywhere** | Friendly illustrations + a clear next action on every list, detail 404, and failed fetch. | 🟢 |
| **Dark mode** | The design system is already token-based — add a `[data-theme="dark"]` palette and a toggle. | 🟡 |
| **Micro-interactions** | Heart "pop" on shortlist, sticky-CTA shadow on scroll, button press states. | 🟢 |

## 2. Core product features

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Compare vendors** | Select 2–4 shortlisted vendors and view price/rating/services side by side — a top wedding-planning job. | 🟡 |
| **Map view for venues** | Plot Chennai areas on a Leaflet/Mapbox map; filter by proximity. | 🟡 |
| **Availability calendar + date-based enquiry** | Let vendors mark booked dates; couples check availability before enquiring. | 🔴 |
| **Vendor dashboard** | A role for vendors to manage their listing, packages, gallery and respond to enquiries. | 🔴 |
| **Reviews with photos + verified badge** | Allow image uploads and mark reviews from users who actually enquired. | 🟡 |
| **Saved searches & price alerts** | Notify users when a matching vendor is added or drops price. | 🟡 |
| **Budget planner / checklist** | A logged-in tool tracking spend against a target across categories. | 🔴 |

## 3. Backend & data

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Validation layer (Zod/Joi)** | Validate every request body/query at the edge; return structured field errors. | 🟢 |
| **Pagination metadata + cursor option** | Cursor pagination for large result sets; consistent envelope. | 🟢 |
| **Full-text search upgrade** | Move from regex to Mongo Atlas Search / a proper text index with typo tolerance and relevance. | 🟡 |
| **Rate limiting per IP + auth** | Extend the existing limiter; add per-user quotas on writes. | 🟢 |
| **Image/file uploads** | S3/Cloudinary signed uploads for galleries and review photos. | 🟡 |
| **Audit fields & soft delete** | `deletedAt`, `updatedBy` for safe admin operations. | 🟢 |

## 4. Auth & accounts

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Refresh tokens + httpOnly cookies** | Current JWT sits in `localStorage`; move to httpOnly cookie + short-lived access token for security. | 🟡 |
| **OAuth (Google)** | Frictionless sign-in for couples. | 🟡 |
| **Password reset + email verification** | Table stakes for a real account system (needs an email provider). | 🟡 |
| **Merge guest shortlist on login** | Carry the localStorage shortlist into the account on first sign-in. | 🟢 |

## 5. Production readiness & DevOps

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Deploy config** | `vercel.json` (client) + a Render/Railway/Fly service (API), or a `Dockerfile` + `docker-compose` for the full stack. | 🟡 |
| **Environment-aware API base URL** | Client currently relies on the Vite dev proxy; add `VITE_API_URL` for production builds. | 🟢 |
| **MongoDB Atlas + seed guard** | Point prod at Atlas; make `ensureSeeded` opt-in via env so prod never auto-seeds. | 🟢 |
| **Structured logging + error tracking** | Pino/Winston + Sentry for both apps. | 🟡 |
| **Security headers & CORS lockdown** | `helmet`, strict CORS origin allowlist, HSTS. | 🟢 |
| **CI pipeline** | GitHub Actions: lint, build, test on every PR. | 🟢 |

## 6. Performance

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Route-based code splitting** | `React.lazy` + `Suspense` per page to shrink the initial bundle. | 🟢 |
| **HTTP caching + ETags** | Cache `categories`/`areas`/`featured` responses; add `Cache-Control`. | 🟢 |
| **DB indexes review** | Confirm compound indexes back the common filter+sort paths. | 🟢 |
| **Image CDN + lazy loading** | Already lazy-loading; add a CDN and responsive sizes. | 🟡 |

## 7. Quality, SEO & accessibility

| Upgrade | Why it matters | Effort |
|---|---|---|
| **Testing** | Vitest + React Testing Library (client) and Supertest (API); a Playwright smoke test for the enquiry flow. | 🟡 |
| **SEO / SSR or meta tags** | Per-page `<title>`/meta via `react-helmet`, `sitemap.xml`, JSON-LD `LocalBusiness`/`Review` schema. Consider Next.js for true SSR. | 🟡→🔴 |
| **Accessibility audit** | Focus traps in modals/drawers, visible focus rings, ARIA on the star rating, colour-contrast check on gold-on-cream. | 🟢 |
| **Analytics** | Privacy-friendly analytics (Plausible/Umami) + funnel events on enquiry/shortlist. | 🟢 |
| **i18n (English + Tamil)** | Chennai audience benefit; wrap copy in an i18n layer. | 🟡 |

---

## Suggested first sprint (2 weeks, high impact / low risk)

1. `VITE_API_URL` + deploy config (client on Vercel, API on Render) — **ships it**. 🟢🟡
2. Zod validation + helmet + CORS lockdown — **hardens it**. 🟢
3. Image strategy (CDN + responsive) — **biggest visual lift**. 🟡
4. Compare-vendors feature — **standout product value**. 🟡
5. Route-based code splitting + skeleton polish — **feels fast & clean**. 🟢
6. Vitest/Supertest smoke tests + GitHub Actions CI — **keeps it green**. 🟢

---

_Maintained alongside the codebase — update effort/priority as items ship._
