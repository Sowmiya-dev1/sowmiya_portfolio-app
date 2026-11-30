# Foundation notes

App: `portfolio-app` (Angular 21.2, standalone, signals, zoneless default, SCSS, Bootstrap 5.3 partial import, Bootstrap Icons).

## What was added
- **SCSS** (`src/styles/`): `_tokens`, `themes/_dark` (default), `themes/_light`, `_mixins`, `_bootstrap` (functions, variables, grid, containers, reboot, utilities only; no Bootstrap JS), `_base` (skip link, focus ring, `.btn-app`, `.reveal`, reduced-motion rules). `styles.scss` forwards them.
- **No-flash theme**: inline script in `index.html` sets `data-theme` and `data-bs-theme` from `localStorage('theme')`, then `prefers-color-scheme`, then dark.
- **Core services** (`src/app/core/services`): `ThemeService`, `ScrollSpyService` (IntersectionObserver, `activeId` signal, `scrollTo`), `SeoService` (title and description).
- **Models**: `src/app/core/models/models.ts`.
- **Data** (`src/app/data`): profile, nav, experience (commented current-role placeholder), skills (8 groups, no percentages), projects (7 projects, mockup screenshot slots with `isMockup`, how-to-add-screenshots comment), education (+ certificates), design-gallery (13 items, `DesignCategory` includes `UI/UX` and `Website Design`, `DESIGN_CATEGORY_ORDER` for filters), contact, capabilities.
- **Shared**: section-heading, tag-chip, timeline-item, project-card, design-card, back-to-top, `appReveal` directive.
- **Layout**: navbar (scroll-spy, mobile collapse, theme switch, resume download, Esc closes menu), footer (computed year).
- **Root app** (`app.ts/html`): skip link, navbar, placeholder `<section>`s with the ids `home, about, experience, skills, projects, design, capabilities, education, contact`, footer, back-to-top. Single H1 in `home`.
- **index.html**: title, description, canonical (placeholder, TODO), OG and Twitter tags, theme-color (light and dark), favicon SVG + 32 PNG + ICO + apple-touch-icon, JSON-LD Person (no phone or address), async GA `G-TLHMYK6PTK`.
- **Public assets created**: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.png` (1200x630, generated with sharp from SVG in a temp folder outside the repo), `robots.txt`, `images/mockups/{healthcare,asset-management,planner}-mockup.svg` (generic wireframes).
- **angular.json**: production `sourceMap: false`, `optimization: true`, `extractLicenses: false`, budgets (initial 600kB/1MB, component style 8kB/16kB), `baseHref: "/"` (override with `--base-href`), `stylePreprocessorOptions` (includePaths `src/styles`, silences Bootstrap's Sass deprecations), bootstrap-icons CSS added. `package.json` script `build:gh-pages`.
- Deleted `src/app/app.scss` (scaffold file, unused). Updated `app.spec.ts`.

## What was run and results
| Command | Result |
|---|---|
| `npx ng build` | Passed, no warnings after removing the obsolete `mixed-decls` silencing. Initial total 312 kB raw (59 kB transfer). |
| `npx ng build --base-href /sowmiya_portfolio/` | Passed. Built `index.html` has `<base href="/sowmiya_portfolio/">`. 0 `.map` files in `dist`. 0 `3rdpartylicenses.txt`. |
| `npx ng test --watch=false` | 1 file, 2 tests passed (App creates; single H1 contains the name). |

## Known gaps for later steps
- Feature sections are placeholders in `app.html` (hero, about, experience, skills, projects + modal, design portfolio + filter + lightbox, capabilities, education, contact).
- Skill icons use Bootstrap Icons plus local `echart.png` and `form_io.png`; devicon SVGs were not copied.
- Focus-trap directive not yet created (needed for modal and lightbox).
- Design item `thumb` equals `src` for every item (no `-640` derivatives were generated); the video item has no poster and assumed 1280x720.
- Design descriptions are neutral one-liners derived from titles; tools are stated only via `DESIGN_TOOLS_NOTE`.
- README, CONTENT_TODO.md and VERIFICATION.md are not written yet. `dist/` was rebuilt with `--base-href /sowmiya_portfolio/`; rebuild with `--base-href /` for local serving.
- Workspace is not a git repo, so nothing was committed.
