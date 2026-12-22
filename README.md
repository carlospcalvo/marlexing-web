# Marlexing website

Bilingual (Spanish/English) landing page for Marlexing, built with Astro and Tailwind CSS and deployed on Cloudflare Workers Static Assets, with a Pages-compatible adapter for the contact form.

The design direction is "heritage industrial": navy, white and pale blue from the original logo, IBM Plex Serif headlines, IBM Plex Sans body copy. The four-point star stays in the logo and favicon rather than acting as decorative page furniture.

## Stack

| Piece        | Choice                                                            |
| ------------ | ----------------------------------------------------------------- |
| Framework    | Astro 7, static output, TypeScript                                |
| Styling      | Tailwind CSS 4 (CSS-first `@theme` tokens)                        |
| Fonts        | Self-hosted IBM Plex Sans / IBM Plex Serif via Fontsource         |
| Content      | Typed copy in `src/data/content.ts`, no CMS                       |
| Contact form | Worker handler + Pages Function adapter + Resend + Turnstile      |
| Hosting      | Cloudflare Workers Static Assets (Pages alternative supported)    |
| Analytics    | Not installed. Cloudflare Web Analytics is the intended addition. |

## Local development

This project uses **pnpm 11**. `pnpm-workspace.yaml` explicitly allows the `esbuild` and `workerd` build scripts; without that, pnpm aborts with `ERR_PNPM_IGNORED_BUILDS`.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm preview    # preview the built site
pnpm check      # Astro/TypeScript diagnostics
pnpm test       # Vitest unit tests
pnpm format     # Prettier
pnpm format:check
```

`astro dev` serves the static site but not the contact endpoint. Use the full Worker stack locally:

```bash
pnpm worker:dev  # builds, then wrangler dev with assets + /api/contact
```

The Pages-specific adapter is still available:

```bash
pnpm pages:dev   # builds, then wrangler pages dev dist
```

## Project structure

```
.
├─ worker/index.ts              # Worker: API route + static assets
├─ worker/contact.ts            # shared form handler (Resend)
├─ functions/api/contact.ts     # Pages Function adapter
├─ public/
│  ├─ brand/                    # logo files used by the site
│  ├─ favicon.svg / .png
│  ├─ og-image.jpg
│  ├─ robots.txt
│  └─ _headers                 # security headers
├─ src/
│  ├─ assets/images/            # source photos, optimized at build
│  ├─ components/               # Header, Hero, About, Services, etc.
│  ├─ data/content.ts           # all ES/EN copy
│  ├─ layouts/Base.astro        # metadata, JSON-LD, skip link
│  ├─ lib/navigation.ts         # shared nav/language config
│  ├─ scripts/                  # header/dialog + contact form modules
│  ├─ pages/index.astro         # Spanish
│  ├─ pages/en/index.astro      # English
│  ├─ pages/404.astro           # branded 404
│  └─ styles/global.css         # tokens and components
├─ .github/workflows/ci.yml     # format, check, test, build
├─ astro.config.mjs
├─ wrangler.toml
└─ .env.example
```

## Editing content

All visible copy lives in [`src/data/content.ts`](src/data/content.ts), split into `es` and `en` objects with the same shape. Components receive the locale object, so adding or changing copy is a single-file edit.

- **Do not** invent founding dates, certifications, client names, project counts or official representation claims. The heritage statement is intentionally generic; the old brand list was removed.
- **Contact details:** `info@marlexing.com`, the four team contacts and “Montevideo · Buenos Aires” are published. No street address is published.
- **Robit** is the only third-party logo shown. It is used in the drilling-accessories section; keep confirmation of the representation and permission to use the mark on file.

### Design tokens

Defined in `src/styles/global.css` under `@theme`:

- `navy-950..700`: dark sections and headings
- `brand-700..50`: action blue, accents, pale bands
- `ink-600/500`: body and secondary text
- `mist`: light section background

To change the palette, edit the tokens; components use semantic names (`bg-navy-950`, `text-brand-700`, etc.).

## Contact form

Flow: form → `POST /api/contact` → validation + honeypot (`website` field) → optional Turnstile check → Resend API → email to `CONTACT_TO`, with the sender's address in `Reply-To`.

The endpoint accepts JSON from the enhanced form and `application/x-www-form-urlencoded` from the no-JS fallback. JSON errors are mapped to field-level messages; form posts return a small HTML confirmation or error page, so the form still works when JavaScript is unavailable. A 15-second abort guard prevents a hung request from leaving the button disabled forever.

### Environment variables

Copy `.env.example` to `.env` for local work. Astro reads `PUBLIC_TURNSTILE_SITE_KEY` at build time; `wrangler pages dev --env-file .env` reads the same file for local Pages Functions. In Cloudflare Pages, set every variable below in Settings → Environment variables; mark the API keys and Turnstile secret as encrypted.

| Variable                    | Scope             | Purpose                                                                         |
| --------------------------- | ----------------- | ------------------------------------------------------------------------------- |
| `RESEND_API_KEY`            | runtime secret    | Resend API key. Without it the endpoint returns `503`.                          |
| `CONTACT_TO`                | runtime           | Destination inbox, default `info@marlexing.com`.                                |
| `CONTACT_FROM`              | runtime           | Verified Resend sender, e.g. `Marlexing Web <web@notifications.marlexing.com>`. |
| `TURNSTILE_SECRET_KEY`      | runtime secret    | Optional. Enables server-side captcha validation.                               |
| `PUBLIC_TURNSTILE_SITE_KEY` | build-time public | Optional. Renders the Turnstile widget.                                         |

### Resend setup

1. Create a Resend account and add `notifications.marlexing.com` as the sending domain. Keeping it on a subdomain avoids colliding with Purelymail's root-domain MX, SPF and DMARC records.
2. Add the records Resend shows in Cloudflare DNS. For a standard setup, expect a DKIM record at `resend._domainkey.notifications`, plus an SPF TXT and bounce MX on `send.notifications`. Newer Resend domains may show CNAME records instead; copy exactly what the dashboard lists.
3. Add a temporary DMARC record at `_dmarc.notifications` with `v=DMARC1; p=none; rua=mailto:...` while testing. The root domain currently uses Purelymail's `p=reject`, and a subdomain policy keeps a misconfigured first send from being rejected.
4. Click **Verify DNS records** in Resend and wait for the domain to read **Verified**.
5. Set `CONTACT_FROM` to an address on that verified domain (the default is `web@notifications.marlexing.com`). This is a send-only address; it does not need a mailbox, because replies go to the visitor via `Reply-To`.
6. Make sure `CONTACT_TO` is a real, monitored inbox. Purelymail's MX is already live on `marlexing.com`, so `info@marlexing.com` can receive once the mailbox or alias exists.
7. Send a test through the deployed form and confirm delivery and `Reply-To`.

If Resend returns `send_failed`, check the domain status, the `from` address and the Resend logs. If the endpoint returns `email_not_configured`, `RESEND_API_KEY` is missing.

### Turnstile

1. In Cloudflare → Turnstile → **Add widget**, create a managed widget for `marlexing.com` and `www.marlexing.com`. If you want the form to work on Pages preview URLs, also add the stable project hostname `marlexing-web.pages.dev`; Turnstile automatically authorizes its deployment subdomains, and it does not accept a literal `*`. Keep localhost off the production widget.
2. Copy the **Site Key** into `PUBLIC_TURNSTILE_SITE_KEY` and the **Secret Key** into `TURNSTILE_SECRET_KEY`.
3. The site key is build-time. Restart `pnpm dev` or rebuild with `pnpm pages:dev`, and set both variables in Cloudflare Pages before rebuilding.
4. For local development, use Cloudflare's always-pass test pair instead of real keys:
   - `PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA`
   - `TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA`
5. Verify that the widget renders, that `challenges.cloudflare.com` loads, and that a submission reaches Resend. A `110200` widget error means the hostname is not allowed; `captcha_required` means the token never reached the server; `captcha_failed` means the site key and secret do not belong together or test/production keys were mixed.
6. The widget markup is only emitted when the site key exists at build time. After adding or changing `PUBLIC_TURNSTILE_SITE_KEY`, rebuild and hard-reload the page. An already-open tab keeps the old HTML with no widget, which then submits without a token and looks like Turnstile is blocking the form.

Keep both Turnstile variables set or both empty. Setting only the secret makes every submission fail; setting only the site key renders a widget whose token the server ignores.

### Rate limiting

The endpoint has a honeypot and validation but no per-IP rate limiter. Before or shortly after launch, add a Cloudflare WAF rate-limiting rule for `POST /api/contact` (for example, 5 requests per minute per IP).

## Deploy to Cloudflare

Cloudflare now presents Workers and Pages in one dashboard. This repo supports both, but the Worker path is the current default and matches Cloudflare's 2026 direction.

### Workers Static Assets (current project)

1. Push the repository to GitHub/GitLab.
2. Connect the repo to the Worker project.
3. Build settings:
   - Build command: `pnpm build`
   - Deploy command: `npx wrangler deploy`
   - Root directory: blank if the repo root is `marlexing-web`; otherwise `marlexing-web`
   - Node version: 24 (also pinned in `.node-version`)
4. Add the environment variables above to Production (and Preview if needed).
5. Add `marlexing.com` under the Worker's custom domains. Add `www` and redirect it to the apex.
6. Deploy, then test `/`, `/en/`, the form, the 404 path, and the security headers.

`wrangler.toml` is now the deployment configuration, not just a local compatibility file:

```toml
main = "worker/index.ts"

[assets]
directory = "./dist"
binding = "ASSETS"
run_worker_first = ["/api/*"]
not_found_handling = "404-page"
```

`run_worker_first` ensures `/api/contact` reaches the Worker instead of being treated as a missing static asset. If the build logs report “Missing entry-point to Worker script or to assets directory,” confirm this file and `worker/index.ts` are committed.

### Pages (alternative)

If you use a Pages project instead:

```bash
pnpm pages:deploy  # builds, then wrangler pages deploy dist
```

Pages reads `functions/api/contact.ts`, which imports the same handler from `worker/contact.ts`. It does not read `wrangler.toml`'s `[assets]` block, so the two deployment modes can coexist.

## Email and DNS

The corporate mailbox plan is separate from the website. See the parent [`README.md`](../README.md) for the Purelymail/Migadu/Zoho discussion.

At the root domain, Purelymail will need MX, SPF, DKIM and DMARC records. Resend should use a dedicated subdomain (`notifications.marlexing.com`) so its records do not fight the mailbox provider. Keep DMARC at `p=none` while testing, then tighten it.

Before launch, confirm that `info@marlexing.com` exists and who monitors it. The old site used `ventas@marlexing.com`; decide whether `info@` is an alias, a shared mailbox, or a forwarding address.

## SEO

- Per-locale title, description, canonical and `hreflang` (`es`, `en`, `x-default`).
- `@astrojs/sitemap` generates `sitemap-index.xml`; `robots.txt` points to it.
- Open Graph and Twitter cards use `/og-image.jpg`.
- `Organization` JSON-LD uses only verified facts (name, URL, email, countries, city). No phone, founding date or address street is claimed.

## Assets and credits

- Hero photo: [Ricardo Gomez Angel](https://unsplash.com/@rgaleriacom) on Unsplash — “A construction truck inside a dark tunnel…”. Used under the Unsplash License.
- About photo: [Munkh-Erdene Eenee](https://unsplash.com/@eenee007) on Unsplash — “A person standing in a tunnel”. Used under the Unsplash License.
- Logo: reconstructed from the archived Marlexing logo (Argentina Mining, 2010). The source JPEG is kept at `src/assets/brand/logo-source.jpg`.
  - The site uses a white silhouette (`public/brand/logo-white.png`) and a colour/transparent version (`public/brand/logo-color.png`).
  - **TODO:** trace the logo to a clean SVG (or obtain the original vector file) before printing or large-format use. The current files are raster and slightly soft.
- Robit logo: supplied by the company and sourced from the official Robit media kit. Processed into `public/brand/robit.png`; original kept at `src/assets/brand/robit-source.jpg`.
- Team names, roles, phone numbers and emails were supplied by the company for publication. Keep them in sync with `src/data/content.ts`.

## Known placeholders / launch blockers

- Street address is intentionally omitted.
- Current brand representation agreements, especially Robit, need confirmation on file.
- The company's legal status and domain ownership arrangement are unresolved.
- Privacy notice is a short form note; add a proper privacy page if the site collects data at scale.

See [`docs/launch-checklist.md`](docs/launch-checklist.md) for the operational checklist.
