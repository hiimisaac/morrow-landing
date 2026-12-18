# Morrow

Morrow 2.0 for iPhone and iPad. [Desktop and mobile previews](docs/previews/README.md).

Built with React, TypeScript, Vinext, and the Sites starter. The production build exports static HTML, CSS, JavaScript, and locally hosted assets for Cloudflare. No API keys or runtime services are required.

## Hosting

The `morrow-landing` Cloudflare Workers Builds integration builds the GitHub
repository. GitHub Pages is disabled. The changelog uses the same build and
static output as the homepage.

### Alternative Cloudflare Pages configuration

For a separate Pages deployment, use these settings:

| Setting                | Value                              |
| ---------------------- | ---------------------------------- |
| Production branch      | `main`                             |
| Framework preset       | `None`                             |
| Build command          | `npm run build`                    |
| Build output directory | `dist/client`                      |
| Root directory         | Leave blank (repository root)      |
| Node.js                | `22` (also set in `.node-version`) |

Pages installs dependencies from `package-lock.json`. Use the custom settings above instead of a Next.js preset: this project uses Vinext's static export, which writes to `dist/client`.

After the first deployment, add the purchased domain under the Pages project's **Custom domains** tab and follow Cloudflare's DNS instructions. The changelog links back to the production site at `hellomorrow.app`.

References: [Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/), [Node version configuration](https://developers.cloudflare.com/pages/configuration/build-image/), [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## Local development

```sh
npm ci
npm run dev
```

Use the local URL printed by the development server.

```sh
npm run build
npx tsc --noEmit
```

Deploy only `dist/client`, which contains the prerendered page and public assets. The other directories under `dist` contain build intermediates.

## Landing page

Move the hour slider or toggle the moon to preview an illustrative day. The local sample in `lib/sky.ts` drives the reading and temperature curve. The sky uses transparent cloud layers rendered from the app's cloud shading, with a CSS sun and moon. No forecast requests, browser location, cookies or credentials are needed to try it.

The app gallery uses [iOS Simulator captures](public/screenshots/README.md). Select Today, Lenses, 10 days, My Day or Watches to change the image and description. The gallery supports keyboard input, image alternatives and reduced motion. Both download links use the App Store URL in `lib/app-store.ts`.

- [/support](app/support/page.tsx) covers location, offline forecasts, preferences, widgets, Watches and purchases.
- [/terms](app/terms/page.tsx) links to the standard Apple agreement and describes the subscription terms.
- [/privacy](app/privacy/page.tsx) covers the app, support email and static website. See [operator checks](docs/privacy-review.md).
- `public/licenses` includes notices for the locally hosted Anton and Instrument Sans fonts.

The existing compiled sample in `public/app-demo` and its capture script are historical. The production build excludes that sample and its old screenshots. Only the new simulator captures appear in the gallery.

## Changelog

Edit [the release notes](lib/changelog.ts) in descending date order. A version
such as `2.0.1` gets a stable `#v2.0.1` link. Set `preview: true` while a
version is in testing. The date then means “Updated”. When a version ships,
remove the preview flag and use the date in [Apple’s version history](https://apps.apple.com/us/app/morrow-daily-weather/id6810489494).

The homepage footer links to `/changelog`. The canonical URL is
`https://hellomorrow.app/changelog`. For the plain file server use
`/changelog.html`. Check direct links such as `/changelog#v1.0.0`.

### Redirect the subdomain

Once the canonical page is live, configure the `hellomorrow.app` zone.

1. Add a [proxied DNS record](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/)
   for `changelog`. Use an A record pointing to `192.0.2.1` for this redirect-only hostname.
2. In [Redirect Rules](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/),
   match `(http.host eq "changelog.hellomorrow.app")`. Use a static 301 to
   `https://hellomorrow.app/changelog` and preserve the query string.
3. Check HTTP and HTTPS on the subdomain, confirm the final page loads
   and verify that `https://hellomorrow.app/` still shows the homepage.

## Verification

```sh
npm test
npx oxlint app/ components/app-store-link.tsx components/morrow-landing.tsx components/product-screen.tsx lib/sky.ts tests/sky.test.mjs scripts/prepare-export.mjs
npx tsc --noEmit
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist/client
```

Use `/support.html`, `/terms.html` and `/privacy.html` for the plain file server. Vinext and Cloudflare Pages serve those routes without the extension. Check the sky at sunrise and night, all five gallery buttons, both download links and the supporting pages on desktop and mobile. Before publication, confirm the public App Store listing and the US price, trial and regional availability of both Plus plans.

The original Sites association in `.openai/hosting.json` and Cloudflare Pages build settings are unchanged.
