# D3X website

The D3X agency site: **Two paths. One release.** Built from Art Director's approved v3 “Merge” concept (Variant A: Geist + Geist Mono, signal green and brass on onyx, dark only).

- **Stack:** [Astro](https://astro.build) (static output) · GSAP for motion · self-hosted Geist fonts · no backend.
- **Portable:** the same build runs on GitHub Pages under `/d3x-website/` or at the root of any static host (e.g. Hostinger `public_html`).

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero + merge graph, Build / Grow, 07 deployment, services index, proof, process, selected work, stack, founder, Book a call |
| `/services/it/` … `/services/end-to-end-deployment/` | Seven service pages, generated from `src/data/services.ts` through one template (`src/pages/services/[slug].astro`) |
| `/work/` | Work index (EMR + iVote featured, founder’s record, LinkedIn projects) |
| `/work/advanced-emr/` | Advanced EMR case study (labelled placeholders until AdventEHR approves) |
| `/founder/` | Zeeshan Ahmad, Founder & CTO |
| `/book-a-call/` | Book a call (static; booking method is a labelled placeholder) |
| `/404.html`, `/robots.txt`, `/sitemap-index.xml` | Generated |

## Local development

Requires Node 20.3+ (see `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:4321/d3x-website/
```

## Build

```bash
npm run build        # → dist/ (defaults: BASE_PATH=/d3x-website/)
npm run serve        # serves dist/ at http://localhost:4321/d3x-website/
```

### Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `BASE_PATH` | `/d3x-website/` | Path the site is served from. Every internal link and asset goes through it (`src/lib/url.ts`). |
| `SITE_URL` | `http://localhost:4321` | Public origin for canonical URLs, Open Graph, sitemap and robots.txt. |

No host name is hard-coded anywhere. On GitHub Pages, the deploy workflow reads both values from `actions/configure-pages`.

### Build for root hosting (e.g. Hostinger)

```bash
BASE_PATH=/ SITE_URL=https://your-domain.example npm run build
# or: SITE_URL=https://your-domain.example npm run build:root
```

Upload the contents of `dist/` to the web root (`public_html`). The build is plain static files: HTML, CSS, JS, images and fonts. To check it locally: `BASE_PATH=/ npm run serve`. Point the host’s 404 page at `/404.html` if it doesn’t pick it up automatically.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys with the official Pages actions on every push to `main`. It does nothing until the repo is pushed to GitHub. One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Quality checks

`.github/workflows/ci.yml` builds the site, runs **axe** on every page at desktop and mobile widths (`scripts/axe.mjs`), then runs **Lighthouse CI** (`lighthouserc.json`; reports kept as a workflow artifact).

Locally:

```bash
npm run build && npm run serve &
npx playwright install chromium   # once (or set PW_CHANNEL=chrome to use an installed Chrome)
npm run test:a11y
```

## Motion

`src/scripts/motion.ts` follows the concept’s motion spec: cubic-bezier(.22,1,.36,1) easing; the merge graph draws left to right with commits popping in sequence; headlines rise behind a mask; terminals type once; slow image parallax; a hairline page transition in the path colour.

- **No JS:** every word and image is in the HTML. Hidden start states only apply after an inline script adds `html.motion`, and a 2.5s fallback removes that class if the motion script never runs.
- **`prefers-reduced-motion`:** no drawing, typing, parallax or transitions; content fades in over 300ms.

## Content rules

- Facts come only from Zeeshan’s LinkedIn and his portfolio/CV, with a source tag (CV, Site, LinkedIn, Repo, DOI, Play).
- No invented metrics, client names, testimonials or logos.
- No real AdventEHR repo names, repo trees or internal stack details.
- Anything missing is a visible, labelled placeholder. `PLACEHOLDERS` in `src/data/site.ts` is the list to fill.

### Placeholders waiting on Zeeshan

1. Booking: scheduling link / calendar URL, and the studio email.
2. Scope for 05 Marketing (graphic & photo design) and 06 User acquisition (lead generation).
3. Engagement terms: scope and pricing per service.
4. Advanced EMR: publication permission, dates and brief, components, outcome figures, de-identified approved screenshots, and the real architecture.
5. Client case studies for each service page and the Work page.
6. A professional portrait of Zeeshan.
7. Photography: all images are generated stand-ins, labelled “Stand-in imagery”, to be replaced by a real shoot in the same grade.

## Assets

- Fonts: Geist and Geist Mono variable woff2 (SIL OFL, `src/assets/fonts/LICENSE.txt`), from the `geist` npm package.
- Images: `src/assets/img/` (stand-ins from the concept; iVote screen is the real Google Play screenshot). Astro generates responsive WebP.
- Icons and the Open Graph card: `public/`, regenerated with `node scripts/gen-assets.mjs`.
