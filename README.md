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

## Publish on Netlify

Import this GitHub repository into the intended Netlify team. `netlify.toml` provides the build command and `dist` publish directory. Each push to the production branch triggers a new deployment once Git integration is connected. The Netlify `URL` environment variable is used to generate sitemap.xml and robots.txt during deployment.

For a manual deploy, run `npm run check && npm run build`, then upload `dist` to Netlify.

## Content

Public support address: ziatalha96@gmail.com. Edit page HTML under `public` and shared assets under `public/assets`. Keep contact details consistent across the site.

The legal pages adapt user-owned reference content for TZ Seoul Apps. All source app names, company identities, contact addresses and account URLs have been removed. Feature-specific statements are conditional; confirm each application's actual providers, data collection, retention, permissions, age eligibility and deletion controls before linking the policy from that application. Confirm the legal operator and any required regional details. The EULA page does not itself replace an App Store license; a custom App Store EULA needs separate platform configuration and applicable required terms.

No app titles, screenshots, store links, ratings, downloads or affiliations have been invented. Add verified app listings when available.

Motion respects the operating-system reduced-motion preference, pauses while the page is hidden, and can be paused with the footer control. With JavaScript disabled, page content and navigation remain accessible.
