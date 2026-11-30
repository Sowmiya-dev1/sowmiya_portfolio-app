# Features notes

## What was added (all under `portfolio-app/`)
- `src/app/features/`: `hero`, `about` (with Design + Engineering band), `experience` (timeline, Shalomooty links to `#design`), `skills`, `projects`, `project-detail-modal`, `design-portfolio`, `filter-bar`, `lightbox`, `engineering-capabilities`, `education`, `contact`. Flat files with inline templates and styles, matching `shared/components`.
- `src/app/shared/directives/focus-trap.directive.ts`: Tab trap, Esc output, focus into the dialog on open, focus back to the opener on close, body scroll lock.
- Project modal: `role="dialog"`, `aria-modal`, `aria-labelledby`, backdrop click, 44 px close button. Sections render only when the data field exists. Mockups carry the caption "Illustrative mockup, not a production screenshot".
- Design portfolio: filter buttons built from `DESIGN_CATEGORY_ORDER` for categories with items (All Designs, Branding, Graphic Design, Social Media, Video), `aria-pressed`, CSS-columns masonry, video with `controls preload="metadata" playsinline`. Lightbox covers only the image items in the current filter, with arrows, Esc, focus trap, 50 px pointer swipe, counter and 44 px controls. Shalom cards show "Created at Shalomooty" (scrolls to Experience).
- Image rules: lazy and async decoding with explicit width/height everywhere except the hero, which is eager with `fetchpriority="high"`.
- `app.ts` / `app.html` now render the components in the required order. Scroll-spy observe moved to `afterNextRender`.
- `design-card.ts`: added `related` output, "Created at Shalomooty" link, 16:9 video box.
- `README.md` (replaced the scaffold default) and `CONTENT_TODO.md` (every brief item).

## What was run and results
| Command | Result |
|---|---|
| `npx ng build` (in `portfolio-app`) | Passed, no warnings. Initial total 369 kB raw (71 kB transfer). |
| `npx ng test --watch=false` | 1 file, 2 tests passed. |
| Headless browser smoke check | Attempted, produced no output (shell quoting issue). Not run. Responsive, console, interaction and Lighthouse checks are left to the verification step. |

## Known gaps
- Not a git repo, so nothing was committed.
- `thumb` still equals `src` for design items (no `-640` derivatives), so `shalom_illustration.jpg` (1.2 MB) is loaded lazily at full size.
- Skill icons are Bootstrap Icons plus the two local PNGs (no devicon SVGs).
- Layout at 360 px, focus return, swipe and the dialogs are untested in a browser.
- `dist/` currently holds a `--base-href /` build from the last `ng build`; rebuild with `--base-href /sowmiya_portfolio/` for deploy.
