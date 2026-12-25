# Cloudflare Workers deployment

The site is live at https://ai-projects.yukicode26.workers.dev, hosted as static assets on Cloudflare Workers. See the [production record](PRODUCTION-RECORD.md) for the live checks.

## Configuration

- `wrangler.jsonc`: static assets only. No Worker script, bindings, variables or secrets. Unknown paths serve `index.html`, so detail pages open directly. Preview URLs are off.
- `public/_headers`: content security policy limited to the site's own files, HSTS, no framing, no MIME sniffing, and camera, microphone, location, payment and USB disabled. Hashed files under `/assets/` are cached for one year.

| Setting | Value |
| --- | --- |
| Worker name | `ai-projects` |
| Address | `https://ai-projects.yukicode26.workers.dev` |
| Production branch | `main` |
| Root directory | repository root (leave empty) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler@4.177.0 deploy` |
| Builds for other branches | off |
| Node | 24, from `.nvmrc` |
| Variables and secrets | none |

## Results before deployment, 25 December 2026

| Check | Result |
| --- | --- |
| Lint before and after builds, TypeScript | Passed |
| Production build | Passed; JavaScript 85 kB and CSS 4 kB compressed |
| Storybook build | Passed |
| `wrangler deploy --dry-run` 4.177.0 | Passed; no bindings |
| Headers and SPA routing in the local Workers runtime | Passed |
| `npm run verify` in Chromium, Firefox and WebKit | Passed: 12 pages at 320, 390, 820, 1024 and 1440px, with no overflow, console, policy or external requests; grid, keyboard, focus, reduced motion and Back |
| axe, Chromium | No violations on any page at any width |
| Project live sites | All 10 responded |
| Production dependency audit | 0 vulnerabilities |

The first verify run stopped on a WebKit notice that `SharedArrayBuffer` is unavailable. The site does not use it, so the script now ignores that one message.

To repeat the browser checks, run `npm run build`, then `npx wrangler@4.177.0 dev`, then `npm run verify -- <address>`. Add `--live` to check the project sites too. Install browsers once with `npx playwright install`.

## Known limitations

- Unknown addresses show "Page not found" but return HTTP 200, not 404. This comes with SPA routing.
- Every page shares one description, and there is no social preview image or canonical address. Page titles are set in the browser, so some link previews show only the gallery title.
- The site needs JavaScript.
- Development tools have two moderate audit findings (`glob`, `minimatch`). They are not in production dependencies and were not updated.
- GitHub Actions runs lint, type checks, both builds and the browser tests against Vite's preview server. The Workers headers and the Wrangler dry run are checked locally only.
- `http://` addresses are not redirected to HTTPS.
- The shared `workers.dev` domain still accepts TLS 1.0 and 1.1.
- The CSS file has two unused rules, because Tailwind also scans the documentation.
- Not tested: physical phones and tablets, installed Safari, and screen readers.
- Project screenshots are fixed images and do not update when a live site changes.

## After deploying

Check the live address, the headers and a direct detail-page link. Run `npm run verify -- https://ai-projects.yukicode26.workers.dev --live`, then update the production record.
