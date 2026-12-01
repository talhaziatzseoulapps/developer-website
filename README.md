# TZ Seoul Apps

Responsive, animated static marketing website. No framework, third-party fonts, analytics, cookies, or runtime dependencies.

## Local development

```sh
npm run dev
```

Open http://localhost:4173. Requires Python 3. Build/check commands require Node.js 22 or newer.

```sh
npm run check
npm run build
```

## Pages

- `/` — studio landing page
- `/privacy-policy/` — general privacy policy
- `/terms-of-service/` — general service terms
- `/eula/` — general application licensing terms and platform-license precedence
- `/support/` — support email and FAQs
- `/404.html` — not-found page

## Publish on Cloudflare Pages

Import `talhaziatzseoulapps/developer-website` with these settings:

- Production branch: `main`
- Framework preset: None
- Build command: `npm run check && npm run build`
- Build output directory: `dist`
- Root directory: leave blank
- Environment variable: `NODE_VERSION=22`
- Set `SITE_URL` to the final production URL after creation, then redeploy for the production sitemap.

The build accepts `SITE_URL`, falling back to `CF_PAGES_URL` on Cloudflare or `URL` on Netlify. Security headers are included in `public/_headers`. No backend, paid services or external packages are required. Git integration deploys future pushes automatically.

For a direct upload, run `npm run check && npm run build` and upload `dist`. Git integration is preferred for automatic updates. The existing Netlify configuration is retained as an optional alternative.

## Content

Public support address: ziatalha96@gmail.com. Edit page HTML under `public` and shared assets under `public/assets`. Keep contact details consistent across the site.

The legal pages adapt user-owned reference content for TZ Seoul Apps. All source app names, company identities, contact addresses and account URLs have been removed. Feature-specific statements are conditional; confirm each application's actual providers, data collection, retention, permissions, age eligibility and deletion controls before linking the policy from that application. Confirm the legal operator and any required regional details. The EULA page does not itself replace an App Store license; a custom App Store EULA needs separate platform configuration and applicable required terms.

No app titles, screenshots, store links, ratings, downloads or affiliations have been invented. Add verified app listings when available.

Motion respects the operating-system reduced-motion preference, pauses while the page is hidden, and can be paused with the footer control. With JavaScript disabled, page content and navigation remain accessible.


## App Store submission notes

The website now explains subscription management, restore eligibility, refunds, permission withdrawal, and deletion requests. App Store downloads default to Apple's Standard EULA unless a custom EULA is supplied through App Store Connect. This avoids presenting the general website text as a fully configured custom App Store agreement.

Before submission, verify each app's actual data categories, purposes, providers, sharing, retention periods and deletion behavior against this policy and its App Store privacy answers. Generic conditional wording alone is not a complete app-specific disclosure. Confirm the legal developer identity. If using a custom EULA, add the verified legal contact details and every required platform term before configuring it in App Store Connect.

Apps with account creation must let users initiate deletion within the app; an email support link alone does not implement that requirement. Check consent before sharing personal data with third-party AI, tracking authorization where applicable, accurate permission prompts, and access to privacy/license links from the app and purchase screen. These behaviors were not verified by editing this website.

Official references:
- https://developer.apple.com/app-store/review/guidelines/#privacy
- https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion
- https://www.apple.com/legal/internet-services/itunes/dev/minterms/
