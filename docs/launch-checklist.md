# Marlexing launch checklist

Internal checklist. Nothing here is legal advice. Confirm ownership, brand permissions and company status before publishing claims or entering contracts.

## 0. Urgent: domain status

- [ ] **Confirm who registered `marlexing.com`.** WHOIS shows a creation date of **2026-12-07**, registrar **Cloudflare**, nameservers `garret.ns.cloudflare.com` / `ziggy.ns.cloudflare.com`. If this was not your sister, treat it as an ownership/security issue immediately.
- [ ] Confirm the registrant contact and account email belong to your sister, not to you or a temporary address.
- [ ] Enable MFA on the Cloudflare account and store recovery codes offline.
- [ ] Write a short internal note: the domain is held for the Marlexing project and will be transferred to the company once its legal status is regularized.
- [ ] Confirm whether `www.marlexing.com` should redirect to the apex, or the reverse.

## 1. Legal and ownership

- [ ] Establish the current legal status of Marlexing S.A. and whether it can contract, own assets and operate.
- [ ] Decide whether the domain stays personal (interim) or moves to the company.
- [ ] Confirm who owns the Cloudflare account, billing method and recovery email.
- [ ] Confirm how the company name should appear publicly; the footer currently uses `Marlexing` without `S.A.`.
- [ ] Confirm permission to use the Robit logo and representation wording. The old Sandvik/Normet/Rammer/Movax/Sleipner/Euromecc list has been removed from the site.
- [ ] Decide whether a privacy policy is required for the contact form (Uruguay/Argentina, plus any EU visitors).

## 2. Content to verify before publishing

The site currently uses conservative copy. Verify each item:

- [ ] Founding year / history. Public sources conflict: Movax says the company was founded in 2006; a Panorama Minero interview snippet says activity began in 1987 with Tamrock equipment. Do not publish a date until the family confirms it.
- [ ] Current brand representations and territories.
- [ ] Whether the company still operates from Montevideo and Buenos Aires.
- [ ] Contact email (`info@marlexing.com`) and who monitors it.
- [ ] Confirm the four team names, roles, phone numbers and emails in `src/data/content.ts`.
- [ ] Whether to publish a street address.
- [ ] Spanish/English copy review by a native English reviewer.
- [ ] Any real project photos, equipment photos or old catalogues that can replace stock imagery.

### Contact details found in public sources (for verification only)

These are historical and must not be published until confirmed:

- Uruguay: Rambla 25 de Agosto de 1825 Nº 508, 11000 Montevideo.
- Argentina: San Miguel de Tucumán 1450, Polo Industrial Ezeiza, Carlos Spegazzini, Ezeiza 1812, Buenos Aires.
- Phone: +598 2 914 7243 (old published number; verify before use).
- Argentina mobiles: +54 9 11 3786 9331 / +54 9 11 4035 3790.
- Email: `ventas@marlexing.com` (old site). The new plan uses `info@marlexing.com`.

Sources:

- Mining Press, 2016: <https://miningpress.com/nota/294179/marlexing-equipamientos-para-mineria-de-superficie-y-subterranea>
- Argentina Mining, 2010: <https://argentinamining.com/en/marlexing-s-a>
- Movax dealer announcement, 2015: <https://www.movax.com/en-GB/news-events/news/movax-dealer-in-uruguay-and-argentina/>
- Archived site: <https://web.archive.org/web/20220316033959/http://www.marlexing.com/>

## 3. Email

- [ ] Choose the provider (Purelymail is the current preference).
- [ ] Create the account under your sister's ownership, with MFA and recovery codes.
- [ ] Create five individual mailboxes.
- [ ] Decide how `info@` works: alias, forwarding address, or shared mailbox with send-as.
- [ ] Verify IMAP/SMTP on Outlook desktop, Apple Mail and the provider's webmail.
- [ ] Publish MX, SPF, DKIM and DMARC in Cloudflare DNS.
- [ ] Start DMARC at `p=none`; review reports; tighten later.
- [ ] Send test messages to Gmail, Outlook and a corporate domain; check spam placement.
- [ ] Confirm the provider's marketing restriction does not conflict with planned communication. Keep bulk newsletters off this provider.

## 4. Contact form

- [ ] Create a Resend account owned by your sister or the company.
- [ ] Add `notifications.marlexing.com` as the sending domain.
- [ ] Add the Resend DNS records in Cloudflare.
- [ ] Verify the domain.
- [ ] Set `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` in Cloudflare Pages.
- [ ] Set `PUBLIC_TURNSTILE_SITE_KEY` at build time and `TURNSTILE_SECRET_KEY` at runtime.
- [ ] Deploy and send a real test from the production domain.
- [ ] Confirm the message arrives at `info@`, the visitor's address is in `Reply-To`, and replies work.
- [ ] Test the error path (temporarily remove the key in a preview environment).
- [ ] Add a Cloudflare WAF rate-limit rule for `POST /api/contact`.
- [ ] Check the honeypot does not affect real users or accessibility tools.

## 5. Deploy

- [ ] Create a Git repository and push `marlexing-web/`.
- [ ] Create the Cloudflare Worker project (or a Pages project if using the adapter).
- [ ] Build command `pnpm build`; deploy command `npx wrangler deploy`; assets from `dist`; Node 24; pnpm 11 (detected from `pnpm-lock.yaml`, or set `PNPM_VERSION`).
- [ ] Confirm `wrangler.toml` and `worker/index.ts` are committed.
- [ ] Add environment variables for Production and Preview.
- [ ] Add the custom domain and confirm HTTPS.
- [ ] Confirm `www` redirects correctly.
- [ ] Test `/` and `/en/` on mobile and desktop.
- [ ] Test anchor navigation (`#empresa`, `#servicios`, `#contacto`).
- [ ] Test the mobile menu, Escape key and focus behaviour.
- [ ] Test the contact form with the production Turnstile widget and verify the Resend log.
- [ ] Test with JavaScript disabled: content and the no-JS form fallback should work.
- [ ] Check `robots.txt`, `sitemap-index.xml`, canonical and `hreflang`.
- [ ] Validate the Open Graph image in a social preview tool.
- [ ] Run Lighthouse (target 95+ accessibility, best practices, SEO).
- [ ] Add Cloudflare Web Analytics (cookieless) if desired.
- [ ] Confirm the branded 404 page is served.

## 6. After launch

- [ ] Monitor form submissions and Resend delivery for the first weeks.
- [ ] Monitor DMARC reports and adjust DNS if needed.
- [ ] Add real photography when available.
- [ ] Replace raster logo files with a vector version.
- [ ] Review the site copy once the legal status and brand agreements are confirmed.
- [ ] Keep dependencies updated (`pnpm outdated`, Astro/Tailwind security releases).
- [ ] Document account ownership and recovery procedures for your sister.
