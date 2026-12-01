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
- `/privacy-policy/` — website and support privacy policy
- `/terms-of-service/` — website terms
- `/eula/` — reference to Apple's official Standard EULA
- `/support/` — support email and FAQs
- `/404.html` — not-found page

## Publish on Netlify

Import this GitHub repository into the intended Netlify team. `netlify.toml` provides the build command and `dist` publish directory. Each push to the production branch triggers a new deployment once Git integration is connected. The Netlify `URL` environment variable is used to generate sitemap.xml and robots.txt during deployment.

For a manual deploy, run `npm run check && npm run build`, then upload `dist` to Netlify.

## Content

Public support address: ziatalha96@gmail.com. Edit page HTML under `public` and shared assets under `public/assets`. Keep contact details consistent across the site.

The privacy policy covers this website and support correspondence only. Before using a privacy URL for an individual App Store app, document that app's actual collection, SDKs, permissions, retention, children-related practices and deletion controls. Confirm legal operator details and regional requirements before using the documents for a specific app. The EULA page links Apple's Standard EULA, not a newly drafted custom app license.

No app titles, screenshots, store links, ratings, downloads or affiliations have been invented. Add verified app listings when available.

Motion respects the operating-system reduced-motion preference, pauses while the page is hidden, and can be paused with the footer control. With JavaScript disabled, page content and navigation remain accessible.
