# Content TODO (owner to confirm)

Nothing here is shown on the website. Each item is something the site states or assumes that needs your confirmation.

## Resolved by the newest resume and owner decisions
- [x] Current employer: Software Developer at Onward Technologies Ltd., June 2026 – Present. Added to the experience timeline and as a project card.
- [x] Education: B.Sc Mathematics is shown as "Government Arts College, Ooty (Bharathiar University)", 2017 – 2020, First Class. M.Sc Computer Science, Annamalai University, 2023 – 2025, completed.
- [x] Project names Healthcare Management Platform, Emerest and Service Application match the newest resume.
- [x] Shalomooty metric conflict (80% engagement vs 60% follower growth): owner chose "80% increase in social media engagement through strategic design". It is shown on the Shalomooty entry. The 60% follower-growth figure is removed everywhere.
- [x] Phone numbers in design artwork are blurred (see "Blurred design images" below).
- [x] Enterprise Asset Management System now has real content. The "details coming soon" placeholder is gone for that card.

## Open items
### Dates and titles
- [ ] Verify the month-level dates: Onward (June 2026 – Present), TDIT (Mar 2025 – June 2026), Sivisoft (June 2022 – August 2024), Shalomooty (June 2020 – June 2022), and every project period.
- [ ] Healthcare project: the older resume appears to name the client. The site shows only "Healthcare Management Platform" and never names a client. Keep it that way.
- [ ] Confirm the wording of the Service Application bullets stays generic and non-confidential.

### Current role (Onward Technologies Ltd.)
- [ ] The client and tool names from the resume are deliberately left out. The site says "automotive supply-chain planning application, multi-region (India and Japan)" and describes the work as development work. No screen IDs or internal tool names appear anywhere (site, meta tags, JSON-LD, README).
- [ ] Items that are still unconfirmed (open troubleshooting, proposed solutions) are phrased as investigated or proposed, not as achievements. Confirm this wording.
- [ ] The platform cutover (Jakarta/Java/EAP) is not claimed as your work. Confirm that is correct.

### Metrics and claims
- [ ] Removed pending confirmation: "20% performance increase" (Form.io and ECharts work) and "90% response-time reduction" (Elasticsearch). They are not in the newest resume. Add them back only if you can confirm them.
- [ ] "1,000+ users across India and Saudi Arabia" (About text, Asset Management System) is taken from your resume. Please confirm it. The experience entry says "25 property controllers", also from the resume.
- [ ] "10,000+ records" is used for the Sivisoft data tables. Confirm.
- [ ] Experience years: the newest resume says Angular 5+ years. The site keeps "6+ years overall (UI design about 2 + software development 4+)" and "Angular: 3+ years" per your earlier instruction. Decide whether to change the Angular figure.

### Projects
- [ ] Add real screenshots for the Healthcare Management Platform, Enterprise Asset Management System and Digital Planner Engine. They currently show clearly labelled illustrative mockups ("not a production screenshot"). The Automotive Supply-Chain Planning Application has no screenshot (and should have none, to keep the client private). See the README for how to add screenshots.
- [ ] Provide details for the Digital Planner Engine challenges and solutions if you want them shown.
- [ ] Confirm the E-commerce Website entry (Dec 2024 – Jan 2025, work in progress).

### Resume and files
- [ ] **Supply a sanitized, updated resume PDF.** `public/SowmiyaKrishnan_Software_Developer_Resume.pdf` is still the OLD file and was not replaced, because the newest resume contains a phone number and the client name. Remove both, then overwrite the file with the same name. The old PDF also says 4.4 years of experience.
- [ ] Confirm what `web_server.png` and `simple_web_server.jpeg` are meant to show. They are copied to `public/images/skills/` but unused.
- [ ] Confirm the title and description of the video (currently "Environmental Consultant", "Promotional video"), and add a poster image if wanted.
- [ ] Confirm the licence of `uifaces-cartoon-image.jpg` before using it anywhere. It is copied but unused.
- [ ] Design item descriptions are neutral one-liners derived from the titles. Tools are stated only at section level ("Canva / Photoshop"). Confirm or refine.

### Site settings
- [ ] Headline and tagline wording: "Software developer and UI designer building enterprise web applications." and "I build enterprise web applications with Angular and design the interfaces they run on."
- [ ] Analytics: Google Analytics `G-TLHMYK6PTK` loads without a consent banner. Decide whether you need consent handling.
- [ ] Canonical URL and og-image: the canonical is set to `https://sowmiya-dev1.github.io/sowmiya_portfolio/` as a placeholder. Confirm the final public URL and review `public/og-image.png`.
- [ ] Contact: only the two emails, LinkedIn and GitHub are shown. No phone, no location, no age, no form. Job locations were removed from the experience entries for the same reason.

## Blurred design images
Phone numbers printed inside the artwork are blurred (pixelated, then gaussian blur) in the copies under `public/images/design/`. The originals in `../graphic_designs` are untouched. The same file is used for the thumbnail and the lightbox, so both are blurred.

| Image | Blurred region |
|---|---|
| `shalom_banner.png` | the "Ph:" line with two numbers |
| `craft_bazaar_poster.jpg` | the contact line with two numbers |
| `wintercarnival_poster.png` | two numbers under "For contact" |
| `sanitizerholder_post.png` | one number under "Contact" |
| `wallhanging_post.png` | one number under "Contact" |
| `home_furnishings_banner-1600.webp` | two numbers next to "Contact" |

The other design files (logos, Christmas, Run to Win, Shalom illustration, Sign Board) contain no phone numbers and are unchanged. The email addresses and social handles printed in some designs are not blurred. Tell me if you want those blurred too.

To regenerate (for example after adjusting a region), edit the coordinates in `scripts/blur-phone-numbers.mjs`, then from `portfolio-app` run `npm i --no-save sharp` and `node scripts/blur-phone-numbers.mjs`. The script is not part of the production bundle.
