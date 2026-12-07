# Marlexing website

Bilingual (Spanish/English) landing page for Marlexing S.A., built with Astro and Tailwind CSS and deployed as a static site on Cloudflare Pages.

The design direction is "heritage industrial": navy, white and pale blue from the original logo, IBM Plex Serif headlines, IBM Plex Sans body copy. The four-point star stays in the logo and favicon rather than acting as decorative page furniture.

## Stack

| Piece        | Choice                                                            |
| ------------ | ----------------------------------------------------------------- |
| Framework    | Astro 7, static output, TypeScript                                |
| Styling      | Tailwind CSS 4 (CSS-first `@theme` tokens)                        |
| Fonts        | Self-hosted IBM Plex Sans / IBM Plex Serif via Fontsource         |
| Content      | Typed copy in `src/data/content.ts`, no CMS                       |
| Contact form | Cloudflare Pages Function + Resend + optional Turnstile           |
| Hosting      | Cloudflare Pages                                                  |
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

The contact form is a Pages Function. `astro dev` does not serve Functions, so use:

```bash
pnpm pages:dev  # builds, then wrangler pages dev dist
```

## Project structure

```
.
├─ functions/api/contact.ts     # form endpoint (Resend)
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

- **Do not** invent founding dates, certifications, client names, project counts or official representation claims. The copy currently says the company _represented_ brands in the past and uses “experience with” framing.
- **Contact details** are placeholders until confirmed: `info@marlexing.com` and “Montevideo · Buenos Aires”. No phone number or street address is published.
- **Brand names** are plain text. No third-party logos are used, and the footer carries a trademark notice.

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

1. Create a Resend account and add the sending domain. Prefer the `notifications.marlexing.com` subdomain so it does not collide with Purelymail's root-domain MX/SPF/DKIM records.
2. Add the DNS records Resend gives you in Cloudflare DNS.
3. Verify the domain in Resend.
4. Set `CONTACT_FROM` to an address on that verified domain (the default uses `web@notifications.marlexing.com`).
5. Send a test through the deployed form and confirm delivery and `Reply-To`.

### Turnstile

Turnstile is optional. If `PUBLIC_TURNSTILE_SITE_KEY` is set at build time, the widget renders. If `TURNSTILE_SECRET_KEY` is set at runtime, the Function rejects missing or invalid tokens.

### Rate limiting

The endpoint has a honeypot and validation but no per-IP rate limiter. Before or shortly after launch, add a Cloudflare WAF rate-limiting rule for `POST /api/contact` (for example, 5 requests per minute per IP).

## Deploy to Cloudflare Pages

1. Push this folder to a Git repository (GitHub/GitLab).
2. In Cloudflare Pages, create a project from the repo.
3. Build settings:
   - Framework preset: Astro
   - Build command: `pnpm build`
   - Build output directory: `dist`
   - Root directory: `marlexing-web` if the repo root is the parent folder
   - Node version: 24 (also pinned in `.node-version`)
4. Add the environment variables above to the Production environment (and Preview if you want the form to work there).
5. Add `marlexing.com` as a custom domain. Cloudflare will create the DNS record; make sure `www` redirects to the apex or vice versa.
6. Deploy, then test `/`, `/en/`, the form, the 404 path, and the security headers.

`wrangler.toml` only pins the local compatibility date. The Pages project settings drive production builds.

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
- Brand names (Sandvik, Normet, Rammer, Movax, Sleipner, Euromecc) are text references only. Do not add their logos without permission.

## Known placeholders / launch blockers

- `info@marlexing.com` is not yet confirmed to exist.
- Phone number and street address are intentionally omitted.
- Current brand representation agreements need confirmation.
- The company's legal status and domain ownership arrangement are unresolved.
- Privacy notice is a short form note; add a proper privacy page if the site collects data at scale.

See [`docs/launch-checklist.md`](docs/launch-checklist.md) for the operational checklist.
