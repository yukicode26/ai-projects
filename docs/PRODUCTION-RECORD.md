# Production deployment record

**Result: production matches the pushed build. No blocking defects found.** Verified 26 December 2026, Melbourne time.

| Item | Value |
| --- | --- |
| Address | https://ai-projects.yukicode26.workers.dev |
| Hosting | Cloudflare Workers, static assets only |
| Commit | `73d36e698f6518e9a69d46f00094db23741dc932` on `main` |
| GitHub CI | [Passed](https://github.com/yukicode26/ai-projects/actions/runs/51783872761), second attempt; the first was cancelled during a slow browser download |

## Checks on the live site

| Check | Result |
| --- | --- |
| Build | All 16 public files match a clean build of the commit, byte for byte |
| Gallery | Ten projects, in the approved order, with the correct titles and links |
| Detail pages | All ten open from the gallery, by direct address and after a refresh, with the correct text |
| Project live sites | All ten load over HTTPS with the expected page title |
| Layout | 12 pages at 320, 390, 820, 1024 and 1440px in Chromium, Firefox and WebKit; no overflow; 1, 2 and 3 columns with equal tiles |
| Touch | A tile opens its detail page in iPhone emulation |
| Keyboard | Tab order, opening a project, heading focus and Back to the same scroll position, in all three engines |
| Reduced motion | Image zoom is off |
| Accessibility | axe in Chromium found no violations on any page or width |
| Console and network | No errors, policy violations or requests to other origins |
| Security headers | All seven configured headers are present; hashed files are cached for one year |
| Certificate | Valid until 21 March 2027; TLS 1.3 supported |
| Exposure | 27 addresses for documentation, source, configuration, Git, environment, source map and Storybook files return only the website page |

## Known limitations

None of these are fixed at this stage.

- **HTTP is not redirected to HTTPS.** `http://` addresses return the page with status 200. Browsers switch to HTTPS only after one HTTPS visit, through HSTS. The site has no forms, accounts or personal data. A custom domain with "Always Use HTTPS", or a small redirect Worker, would fix it.
- **Legacy TLS versions are accepted.** TLS 1.0 and 1.1 connections succeed on the shared `workers.dev` domain. A custom domain would allow a higher minimum.
- **Unknown addresses return 200, not 404.** The page says "Page not found". This comes with single-page routing.
- **Two CSS rules are unused.** Tailwind also scans the documentation, and two ordinary words there match its class names. The extra rules are about 55 bytes and have no visual effect. Future documentation edits could change the CSS file in the same way.
- **Not tested on physical phones or tablets, in installed Safari, or with screen readers.** Mobile checks used emulation, and WebKit checks used Playwright.
- **Not confirmed:** the Cloudflare dashboard settings, deployment ID and exact deployment time.
- **The exposure check is not exhaustive.** It covers a list of likely addresses. The match with the clean build supports it.

Limitations that are not specific to this deployment are in [DEPLOYMENT.md](DEPLOYMENT.md#known-limitations).
