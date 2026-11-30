# Verification

Run on the production build of `portfolio-app` (Angular 21.2, base href `/`). Test tooling (puppeteer-core, lighthouse, http-server) was installed in a temp folder outside the repo (`%TEMP%\vtools`). `package.json` has no test tooling added, and `dist` has no references to it.

## Update: content refresh and blurred phone numbers (latest run)

Production build served with `http-server -g` on port 4300, checked with `verification/verify.mjs` (puppeteer-core, headless Chrome, run from the temp tools folder).

| Check | Result |
|---|---|
| `npx ng build` | Passed. Initial total 378.25 kB raw (72.93 kB transfer). |
| Source maps in `dist` | 0 `.map` files. |
| `node verify.mjs` | 86/86 checks passed. |
| No horizontal scroll at 360, 375, 390, 768, 1024, 1440 px (dark and light) | Passed. |
| Console errors and requests with status 400 or higher | None. |
| Search of `src`, `dist`, README and CONTENT_TODO for the client name, the tool names, the old phone numbers, `+91`, `50,000`, `60%`, `Denver` | No matches. The remaining `20%` hits in `dist` are CSS values, not text. |
| Page text and HTML scan for phone numbers, client name and removed metrics | Clean. "80% increase in social media engagement" is shown on the Shalomooty entry. No "coming soon" text remains. |
| Project cards | 8 cards (the Automotive Supply-Chain Planning Application is new). All 8 modals open, trap focus and close. |
| Lightbox, thumbnail and full-size file | For the six blurred designs the card thumbnail and the lightbox use the same blurred file (6 checks passed). |

Blurred images, checked by eye in the lightbox screenshots (`verification/blur-lightbox-*.png`): Shalom Banner, Home Furnishings Banner, Craft Bazaar Poster, Winter Carnival Poster, Sanitizer Holder Post and Wall Hanging Post. The digits are unreadable and the rest of each design is intact. The Shalom Banner first came out misplaced and was corrected in `scripts/blur-phone-numbers.mjs` before the final run. Regeneration steps are in the README and `CONTENT_TODO.md`.

Section screenshots: `verification/section-{experience,projects,skills,design}-1440.png`.

Cleanup: the static server on port 4300 was stopped. The `sharp` package was installed with `npm i --no-save`, so `package.json` and the lockfile are unchanged.

The "Findings that need the owner" entry below about phone numbers in the artwork is resolved by the blur. The earlier results below (7 project cards, 77 checks) describe the first run.
## Commands run
| Command | Result |
|---|---|
| `npx ng build` | Passed, no warnings. Initial total 369.37 kB raw (70.86 kB transfer). |
| `Get-ChildItem dist -Recurse -Filter *.map` | 0 source map files. |
| Static server on port 4300 (a small Node server with gzip and range support, matching what GitHub Pages does) | Served `dist/portfolio-app/browser`. |
| `node verify.mjs` (puppeteer-core, headless Chrome; script is `verification/verify.mjs`) | 77/77 checks passed. Details in `verification/results.json`. |
| `npx lighthouse http://localhost:4300/` (mobile preset, headless Chrome) | See scores below. |

## Lighthouse (mobile, served with gzip)
| Category | Score |
|---|---|
| Performance | 96 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

FCP 1.8 s, LCP 2.4 s, TBT 100 ms, CLS 0. Reports: `verification/lighthouse-mobile.report.html` and `.json`.

Notes on the numbers:
- The first run used a server without compression and scored Performance 80 (the audit flagged 283 KiB of uncompressed text). Serving with gzip, as GitHub Pages does, gave 96.
- Desktop preset on the uncompressed server scored Performance 99, Accessibility 100, Best Practices 100, SEO 100.

## Assertions (all PASS)
- No horizontal scroll (`scrollWidth <= innerWidth`) at 360, 375, 390, 768, 1024 and 1440 px, in dark and light themes (12 combinations). The correct theme was applied in each.
- Full-page screenshots for all 12 combinations are in `verification/full-{dark|light}-{width}.png`. I viewed the 375 px dark page and found no layout defects.
- No console errors or page errors. No request returned 400 or higher across all runs.
- Touch targets are at least 44 px for buttons and nav links at 360, 375 and 390 px.
- Nav click scrolls to the section and highlights it (Skills and Design Portfolio checked). Scroll-spy `aria-current` follows.
- Mobile menu: hidden at first, opens (`aria-expanded=true`), closes on link click and on Esc. Screenshot: `mobile-menu-open-375.png`.
- Theme switch toggles `data-theme`, saves it to localStorage and keeps it after a reload.
- Design filters are All Designs, Branding, Graphic Design, Social Media and Video. They show 13, 4, 5, 3 and 1 items. No UI/UX or Website Design filter appears.
- Lightbox opens, ArrowRight and ArrowLeft change the image, the Next button works, Tab stays inside the dialog, Esc closes, and the close button closes. Screenshots: `lightbox-open-1440.png` and `lightbox-open-375.png`.
- Project modal opens for all 7 cards, Tab stays inside, Esc and the close button close it. No overflow at 375 px. Screenshots: `modal-open-1440.png` and `modal-open-375.png`.
- Every local image, PDF and video URL returns 200 (`all N local asset URLs return 200`). After scrolling, no `<img>` is broken and every image has an `alt` attribute.
- The resume PDF returns 200 with a PDF content type, and the download link is present.
- The video has `controls` and `preload="metadata"`.
- Every external link has `rel` containing `noopener noreferrer`, and every `target=_blank` link does too.
- Single H1. Section order is home, about, experience, skills, projects, design, capabilities, education, contact.

## Content retention (all PASS)
- All 13 design titles are present. "Corona Project" label is kept and "Dring" typo is gone.
- Education: M.Sc Computer Science, Annamalai University, 2023 to 2025, Completed. B.Sc Mathematics, Government Arts College, 2017 to 2020, First Class.
- Certificates: Web Designing Training, and Typewriting Senior Grade with Distinction.
- Skills include jQuery, JSON, Swagger, Angular Material, Bootstrap, PrimeFaces, Java, Spring Boot, REST, Elasticsearch, Query DSL, Painless, ECharts, Form.io, Git, GitHub, Jenkins, JIRA, Canva, Photoshop and ChatGPT.
- `mailto:` links and visible text for sowmiyak987@gmail.com and sowmiyak246@gmail.com. LinkedIn and GitHub links. Resume download. 6+ years positioning.
- No phone number or location pattern in the page text or HTML. The healthcare client name does not appear. GA tag `G-TLHMYK6PTK` is present.

## Findings that need the owner (not changed)
- Some original design artwork contains the Shalomooty business phone numbers and address inside the image pixels. Examples are the Shalom Banner, Craft Bazaar, Winter Carnival, Sanitizer Holder and Wall Hanging posts. The brief says to keep all 13 designs unchanged, and I did not edit them. If the owner wants no phone numbers visible anywhere, those images would need to be retouched. That changes what visitors see, so it is the owner's decision.
- `shalom_illustration.jpg` is 1.2 MB and loads lazily at full size. Lighthouse still scored Performance 96 on mobile.

## Cleanup
The static server and headless browsers were stopped. Port 4300 has no listener.
