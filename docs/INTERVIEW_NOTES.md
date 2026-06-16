# Soma Studio — Technical Interview Notes

Use this as a walkthrough guide. The codebase has inline `INTERVIEW:` comments at decision points.

---

## Elevator pitch (30 seconds)

> Soma Studio is a content-heavy marketing site for a wellness studio. Content editors manage pages in Contentful; the app renders them with **ISR + React Query hydration** so crawlers get full HTML from the edge cache, repeat visits are fast, and editors still get **live preview** without redeploys. Booking is a **real-time Cliniko embed** — availability lives outside our CMS. The shell (header, footer, theme, CTAs) is code-owned for brand consistency; page body is CMS-driven.

---

## 1. Rendering strategy trade-offs

### What we chose

| Layer                            | Strategy                                  | Why                                                                                      |
| -------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| Marketing pages (`/`, `/[slug]`) | **ISR** (`getStaticProps` + `revalidate`) | Edge-cached HTML, low TTFB on repeat visits, full SEO; stale pages refresh in background |
| New CMS pages                    | **`fallback: 'blocking'`**                | Slugs published after deploy generate on first request — no full redeploy needed         |
| Preview / drafts                 | **Next.js Preview Mode** (`/api/preview`) | Bypasses ISR cache; `getStaticProps` runs per request with `preview: true`               |
| 404 page                         | **ISR** (`getStaticProps` + `revalidate`) | Cached shell; nav prefetched at build/regeneration                                       |
| CMS sections                     | **Build-time prefetch → client hydrate**  | Server fetches GraphQL in parallel, dehydrates React Query cache, client reuses it       |
| Booking page                     | **ISR shell + client iframe**             | SEO/metadata from Contentful; live availability from Cliniko                             |
| CMS components                   | **Dynamic import per type**               | Only download JS for components on the current page                                      |

### Two-layer revalidation

| Trigger        | Mechanism                                              | Latency                                 |
| -------------- | ------------------------------------------------------ | --------------------------------------- |
| **Time-based** | `revalidate: REVALIDATE_SECONDS` (default 60s)         | Background regeneration after interval  |
| **On-demand**  | Contentful webhook → `POST /api/revalidate?secret=...` | Immediate cache invalidation on publish |

### What we did _not_ choose (and why — say this confidently)

| Alternative                    | Why not                                               | When you _would_ switch                                  |
| ------------------------------ | ----------------------------------------------------- | -------------------------------------------------------- |
| **SSR every request**          | Higher TTFB, Contentful API cost per page view        | Fully dynamic per-user content, no cacheability          |
| **Pure SSG (no revalidate)**   | Content changes need full rebuilds                    | Truly immutable marketing sites                          |
| **App Router + RSC**           | Pages Router starter; MUI JSS SSR pattern established | Greenfield or when PPR/streaming ROI is clear            |
| **Partial Prerendering (PPR)** | Not available in Pages Router                         | App Router: static shell streams while CMS body resolves |
| **Client-only fetch**          | Bad for SEO and slow perceived load                   | Dashboards behind auth                                   |

### Key files

- `src/pages/index.tsx`, `src/pages/[slug].tsx` — ISR + parallel prefetch
- `src/lib/prefetch-page-props.ts` — shared data loader
- `src/lib/isr-config.ts` — revalidate interval
- `src/pages/api/revalidate.ts` — on-demand invalidation
- `src/pages/api/preview.ts` — editor preview entry point
- `src/pages/_app.tsx` — `Hydrate` boundary
- `src/components/shared/component-resolver.tsx` — prefetched data vs lazy GQL fetch

### Sound bite

_"ISR is the sweet spot for CMS sites: users get edge-cached HTML for Core Web Vitals, Contentful API calls amortize across traffic, and on-demand revalidation means editors see publishes within seconds — not after a full redeploy."_

---

## 2. Caching and revalidation

### Current behaviour

1. **Next.js ISR page cache** — HTML served from Vercel edge until `REVALIDATE_SECONDS` elapses or `/api/revalidate` is called.
2. **React Query client cache** — hydrated from build/regeneration; `staleTime` aligned with ISR window; `refetchOnMount/windowFocus: false`.
3. **Per-generation server cache** — new `QueryClient` per `getStaticProps` invocation (no cross-user leakage).
4. **Contentful CDN** — images served from `images.ctfassets.net` with width/quality params.

### Contentful webhook setup

See **`docs/CONTENTFUL_WEBHOOK.md`** for full steps.

1. Webhook URL: `https://your-domain.com/api/revalidate?secret=YOUR_REVALIDATION_SECRET`
2. Triggers: Entry → **Publish** (no content-type filter — all entry types)
3. **Page** publish → revalidates that slug's paths
4. **Navigation / components** (no slug) → revalidates **all pages**

### Preview setup

1. In Contentful → Settings → Content preview, set preview URL:
   `https://your-domain.com/api/preview?secret=YOUR_CONTENTFUL_PREVIEW_SECRET&slug={entry.fields.slug}`
2. Editors get Next.js Preview Mode cookies → draft content, live updates, inspector mode.
3. Exit preview: `/api/exit-preview`

### Sound bite

_"Two-layer cache invalidation: time-based ISR is the safety net; on-demand revalidation is the editor experience guarantee. Nav and component publishes revalidate all pages; page publishes revalidate only that route."_

---

## 3. Core Web Vitals, SEO, and cost

### LCP (Largest Contentful Paint)

- ISR serves pre-rendered HTML from edge — **faster TTFB** than per-request SSR.
- Header logo uses `next/image` with **`priority`** — likely LCP element on interior pages.
- Hero images use `CtfImage` with **blur placeholder** + opacity transition.
- **Google Fonts via `<link>`** — render-blocking; `next/font` would improve LCP further.

### CLS (Cumulative Layout Shift)

- Fixed header height tokens (`HEADER_HEIGHT`, `HEADER_HEIGHT_MD`).
- Cliniko iframe starts at fixed 1000px, resized via `postMessage` — can cause CLS.
- `CtfImage` fade-in with explicit dimensions prevents image-driven shift.

### SEO

- Per-page meta from Contentful (`ctf-page-gql.tsx`): title, description, OG image.
- **Pre-launch**: global `noindex, nofollow` in `_document.tsx` — remove at go-live.
- ISR delivers full HTML — crawlers see content without executing JS.

### Cost connection

| Choice                               | Cost impact                                                         |
| ------------------------------------ | ------------------------------------------------------------------- |
| ISR vs SSR                           | ↓ Vercel serverless invocations, ↓ Contentful API calls per visitor |
| On-demand revalidation               | One regeneration per publish, not per page view                     |
| Parallel prefetch at generation time | ↑ API calls per regeneration, ↓ client waterfalls                   |
| Dynamic imports                      | ↓ JS bytes on mobile                                                |

### Sound bite

_"ISR shifts cost from per-request to per-publish plus occasional background refresh — the economics of a CMS site at scale."_

---

## 4. Dynamic, personalized, and real-time elements

| Feature                     | Mechanism                                                  | Audience                      |
| --------------------------- | ---------------------------------------------------------- | ----------------------------- |
| **Contentful Live Preview** | `/api/preview` → Preview Mode → `useContentfulLiveUpdates` | Editors                       |
| **Inspector mode**          | Click-to-edit overlays in Contentful iframe                | Editors                       |
| **Cliniko booking**         | Third-party iframe + `postMessage` resize/scroll           | Customers — real availability |
| **i18n**                    | `next-i18next` locale + Contentful `locale` param          | Multi-market                  |
| **Floating Book CTA**       | Client-side, mobile-only                                   | Conversion UX                 |

**Not implemented:** user personalization, A/B testing, AI — discuss **Vercel AI SDK** for streaming wellness Q&A.

---

## 5. Architectural boundaries

```
┌─────────────────────────────────────────────┐
│  CODE-OWNED SHELL                           │
│  Header, Footer, theme, Book CTAs, layout   │
├─────────────────────────────────────────────┤
│  CMS-DRIVEN BODY (ISR-generated)            │
│  Page sections via ComponentResolver        │
├─────────────────────────────────────────────┤
│  THIRD-PARTY REAL-TIME                      │
│  Cliniko embed                              │
├─────────────────────────────────────────────┤
│  DATA LAYER                                 │
│  GraphQL codegen + React Query + fetcher    │
├─────────────────────────────────────────────┤
│  CACHE INVALIDATION                         │
│  /api/revalidate (publish) + time-based ISR │
└─────────────────────────────────────────────┘
```

---

## 6. Production thinking

### Security

- `REVALIDATION_SECRET` and `CONTENTFUL_PREVIEW_SECRET` protect API routes.
- Contentful CDA tokens in client bundle — read-only; server-only fetcher would be tighter.
- CSP `frame-ancestors` allows Contentful editor iframe.

### Reliability and failure modes

- `getStaticProps` catch → `notFound: true`.
- React Query global `onError` → redirect to `/404`.
- Revalidation API returns 401 on bad secret, 500 on `res.revalidate` failure.
- Cliniko down → booking iframe fails; cached pages still serve.

### Observability gaps

- No Sentry / `reportWebVitals` / analytics.
- Propose: Vercel Speed Insights, log revalidation outcomes.

---

## 7. Vercel platform

### In use

- `vercel.json` — Next.js framework, build-time `NEXT_PUBLIC_BASE_URL`
- **ISR** — edge-cached static pages with background regeneration
- **On-demand revalidation** — `res.revalidate()` in API route
- Image Optimization API via `next/image`

### Not in use — good interview fodder

| Feature                  | Relevance                                    |
| ------------------------ | -------------------------------------------- |
| **Partial Prerendering** | App Router static shell + streaming CMS body |
| **Edge Middleware**      | Geo redirects, A/B                           |
| **Vercel Workflows**     | Stateful booking if replacing Cliniko        |
| **AI SDK**               | Streaming chat, editor assist                |
| **Speed Insights**       | CWV feedback loop                            |

---

## 8. Demo flow suggestion

1. Show **homepage View Source** — full HTML from ISR.
2. Explain **publish → webhook → /api/revalidate** flow.
3. Open **`/api/preview?secret=...&slug=home`** — editor preview bypasses cache.
4. Open **booking page** — Cliniko real-time boundary.
5. Walk **`prefetch-page-props.ts`** and **`component-resolver.tsx`**.
6. Close with **`next/font`**, nav-wide revalidation, go-live SEO.

---

## 9. Likely questions

**Why ISR over SSR?**  
CMS content is cacheable; ISR gives edge performance and lower API cost. Preview mode preserves editor experience.

**Why not App Router?**  
Pages Router starter; ISR + React Query hydration is production-proven here.

**What happens on publish?**  
Webhook calls `/api/revalidate` → `res.revalidate('/about')` for all locales → next request gets fresh HTML.

**What if webhook fails?**  
Time-based `revalidate: 60` is the fallback — content updates within 60s regardless.

---

## Quick reference — commented files

| Topic                    | File                                                                |
| ------------------------ | ------------------------------------------------------------------- |
| ISR pages                | `src/pages/index.tsx`, `src/pages/[slug].tsx`                       |
| Shared prefetch          | `src/lib/prefetch-page-props.ts`                                    |
| Revalidate interval      | `src/lib/isr-config.ts`                                             |
| On-demand revalidation   | `src/pages/api/revalidate.ts`                                       |
| Preview mode             | `src/pages/api/preview.ts`, `src/contentful-context.tsx`            |
| Client cache policy      | `src/lib/gql-client.ts`                                             |
| Hydration + live preview | `src/pages/_app.tsx`                                                |
| Component data path      | `src/components/shared/component-resolver.tsx`                      |
| Booking boundary         | `src/components/features/cliniko-booking/cliniko-booking-embed.tsx` |
