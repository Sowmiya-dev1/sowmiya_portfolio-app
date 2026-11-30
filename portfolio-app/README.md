# Sowmiya Krishnan Portfolio (Angular 21)

A single-page portfolio site. There is no router and no backend. All text and images come from typed data files, so most updates need no component changes.

Sections, in page order: Hero, About (with a Design + Engineering band), Experience, Skills, Featured Software Projects (with a detail modal), Design Portfolio (filters and lightbox), Engineering Capabilities, Education, Contact, Footer.

## Run and build

```bash
npm install
npm start                # dev server at http://localhost:4200
npm run build            # production build into dist/portfolio-app/browser
npm run build:gh-pages   # same, with base href /sowmiya_portfolio/
npm test                 # unit tests (Vitest)
```

## Deploy to GitHub Pages

1. Build with the repository name as the base href:
   `ng build --base-href /sowmiya_portfolio/`
2. Publish the contents of `dist/portfolio-app/browser` (for example to a `gh-pages` branch, or with a GitHub Actions workflow that uploads that folder).
3. There is no router, so no `404.html` copy is needed.

All image and file paths in the data files are relative (`images/...`, no leading slash). They resolve against the base href, so the same code works at `/` and at `/sowmiya_portfolio/`.

## Folder tour

```
public/                      Static files copied as-is (images, video, resume PDF, favicons)
src/index.html               Title, meta tags, JSON-LD, no-flash theme script, analytics tag
src/styles/                  SCSS: tokens, light and dark themes, mixins, base, Bootstrap parts
src/app/
  core/models/models.ts      Types used by the data files
  core/services/             theme, scroll-spy, seo
  data/                      All content (edit these first)
  layout/                    navbar, footer
  shared/components/         section-heading, tag-chip, timeline-item, project-card, design-card, back-to-top
  shared/directives/         reveal-on-scroll, focus-trap
  features/                  hero, about, experience, skills, projects (+ detail modal),
                             design-portfolio (+ filter-bar, lightbox), engineering-capabilities,
                             education, contact
```

## Angular 21 compared with Angular 12 / 17

| Before | In this project |
|---|---|
| NgModules | Standalone components; each one lists its own `imports` |
| `@Input()` and `ngOnChanges` | `input()` and `input.required()` signals |
| `@Output() x = new EventEmitter()` | `output<T>()` |
| `*ngIf`, `*ngFor` | `@if`, `@for (... ; track ...)` |
| Constructor injection | `inject(Service)` |
| zone.js change detection | Zoneless: state lives in signals (`signal`, `computed`) |
| `src/assets/` | `public/` |
| `app.component.ts` | `app.ts` (class `App`) |

## Updating content (src/app/data)

- **Profile text, headline, facts:** `profile.data.ts`
- **Experience:** `experience.data.ts`. Newest first.
- **Skills:** `skills.data.ts`. Add `{ name: 'Docker', icon: { kind: 'bi', src: 'bi-box' } }` to a group's `skills` array. Icons are Bootstrap Icons class names or local images. There are no percentages.
- **Projects:** `projects.data.ts`. Add an object to `PROJECTS`:
  ```ts
  { id: 'my-app', title: 'My App', kind: 'personal', status: 'complete', featured: false,
    summary: 'One sentence.', tech: ['Angular 21'], screenshots: [], links: [] }
  ```
  The detail modal only shows sections whose fields exist (`overview`, `problem`, `contribution`, `features`, `challenges`, `solutions`).
- **Design items:** `design-gallery.data.ts`. Copy the file into `public/images/design/`, then add:
  ```ts
  { id: 'my-poster', title: 'My Poster', category: 'Graphic Design', kind: 'image',
    src: 'images/design/my_poster.jpg', thumb: 'images/design/my_poster.jpg',
    width: 1200, height: 1600, alt: 'Describe the image', description: 'One line.' }
  ```
  Use the real pixel width and height so the page does not jump while loading. A filter button appears only for categories that have at least one item, so adding a `UI/UX` or `Website Design` item makes that filter appear.
- **Education and certificates:** `education.data.ts`
- **Contact links and emails:** `contact.data.ts`. There is no phone number, location, age or contact form by design.
- **Navbar links:** `nav.data.ts` (ids must match the section ids).

## Adding screenshots to a project

1. Put the image in `public/images/projects/`.
2. Add it to the project's `screenshots` array with `isMockup: false`:
   `{ src: 'images/projects/healthcare-1.webp', alt: '...', caption: '...', isMockup: false }`
3. Remove the illustrative mockup entry for that project. Never include patient data or client names.

## Current role

The current role (Onward Technologies Ltd., June 2026 – Present) is the first entry in experience.data.ts. The client is deliberately not named anywhere on the site. Keep the wording generic: "automotive supply-chain planning application, multi-region (India and Japan)". Do not add client names, screen IDs or internal tool names to any data file, meta tag or this README.

## Replacing the resume

Overwrite public/SowmiyaKrishnan_Software_Developer_Resume.pdf, keeping the file name. The current file is the old resume. The owner must supply a sanitized updated PDF (no phone number, no client name). See CONTENT_TODO.md.

## Blurred phone numbers in design images

Phone numbers printed in six design images are blurred in the copies under public/images/design/ (shalom_banner.png, craft_bazaar_poster.jpg, wintercarnival_poster.png, sanitizerholder_post.png, wallhanging_post.png, home_furnishings_banner-1600.webp). The originals in ../graphic_designs are never modified. To regenerate, edit the region coordinates in scripts/blur-phone-numbers.mjs, then run 
pm i --no-save sharp and 
ode scripts/blur-phone-numbers.mjs from this folder. The script reads the originals and overwrites only the copies. It is not part of the production bundle. When you add a new design image that contains a phone number, add it to the script's list.

## Theme

Dark is the default. The inline script in `index.html` sets `data-theme` before first paint from `localStorage('theme')`, then `prefers-color-scheme`, then dark. Colours live in `src/styles/themes/_dark.scss` and `_light.scss`.

## Notes

- The `.ogg` file next to the original video was not copied. It is byte-identical to the mp4, not a real Ogg file.
- `home_furnishings_banner.png` (6.9 MB) was not copied. A 1600 px WebP version is used instead. The original stays in the old `graphic_designs` folder.
- Accessibility: skip link, visible focus, `aria-current` in the navbar, focus trap and Esc in both dialogs, 44 px minimum touch targets, and `prefers-reduced-motion` is respected.
- Open items for the owner are listed in `CONTENT_TODO.md`.
