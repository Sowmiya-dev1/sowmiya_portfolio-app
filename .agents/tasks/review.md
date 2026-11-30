# Review: portfolio-app

Verdict: APPROVED. No blockers.

Basis: VERIFICATION.md, results.json (all checks ok), verification/ screenshots and Lighthouse reports present, plus source spot-checks. Build, servers and Lighthouse were not re-run.

## Checks
- Verification evidence exists: 12 full-page screenshots (6 widths, dark and light), modal, lightbox and mobile-menu shots, Lighthouse mobile and desktop JSON and HTML, verify.mjs and results.json.
- Lighthouse mobile: Performance 96, Accessibility 100, Best Practices 100, SEO 100. This meets the brief (>= 90 on every category).
- Source maps: angular.json production `sourceMap: false`. A directory scan of dist found 0 `.map` files.
- Dependencies: only Angular, bootstrap, bootstrap-icons, rxjs and tslib at runtime. No test tooling in package.json.
- Phone and location: a source search found no phone number, address or telephone in index.html or JSON-LD. contact.data.ts shows only the two emails, LinkedIn and GitHub. No form in app.html or the sources.
- Client name: "Denver" appears only in CONTENT_TODO.md, not in src.
- Designs: public/images/design has 11 images, including the home furnishings WebP. The video is in public/video. Together they cover the 13 items. The data file carries the titles and the "Corona Project" label. A search for "Dring" in src found nothing.
- Section order in app.html: Hero, About, Experience, Skills, Projects, Design Portfolio, Capabilities, Education, Contact. Design Portfolio comes right after Projects.
- Metrics: 20%, 90% and 60% appear only in experience.data.ts, inside their own sentences. Skills data has a "no percentages" note and no level fields.
- Originals: all files in the root and graphic_designs keep their 27-11 16:19 timestamps. All 13 designs plus the .ogg are still in graphic_designs. Nothing was deleted or modified.
- Accessibility basics are in place: skip link, single H1, focus trap and Esc in both dialogs, aria-current, 44 px targets. All were asserted in results.json.
- README covers structure, data updates, build and deploy, and the Angular 12/17 to 21 comparison. CONTENT_TODO.md covers dates, titles, client, current role, metrics, Bachelor's wording, screenshots, project details, resume, analytics, headline and canonical.

## Non-blocking notes (not findings)
- The experience timeline shows employer cities ("Chennai", "Ooty") via `location` in experience.data.ts, and the education entry shows Ooty. The brief's own content spec lists these. I read the user's "don't show location" as the candidate's own location, so I did not block. VERIFICATION.md says "no location pattern" without noting these. The owner may want to confirm.
- Some design images contain Shalomooty phone numbers and an address in the pixels. The brief says to keep all designs as they are. The coder flagged this for the owner.
- shalom_illustration.jpg is 1.2 MB. Lighthouse still scored well.
