# Portfolio Audit: Sowmiya Krishnan (read-only investigation)

Workspace: `c:\Users\NTBI54859\Downloads\sowmiya_portfolio-main-271126`. No existing file was modified. This is the only file written.

## 0. Summary answer

- The current site is a single `index.html` of 7 JS-toggled "tabs" (Home, About, Skills, Education, Projects, Experience, Contact), one 7 KB CSS file with fixed pixel/`vh` positioning, and a 653-byte JS file. It is not responsive. It has no company names, no project case studies and no resume text in the page.
- The resume PDF holds more content than `index.html`: employer names, project descriptions, metrics (20%, 90%, 60%), personal projects, and a different email. All of it must be carried into the new site. Details are in 1.6 and 3.
- **Angular version:** Node is v20.19.3. Angular **21** (CLI 21.2.x, engines `^20.19.0 || ^22.12.0 || >=24`) is feasible now. Angular 22.3.0 is npm `latest` but needs Node `^22.22.3 || ^24.15.0 || >=26`, so it is not feasible on this machine. A global `ng` 21.2.17 is already installed. Recommendation: Angular 21, or upgrade Node and use 22.
- The workspace is **not a git repository** (`fatal: not a git repository`), so there is no remote. GitHub Pages hints come from content: the resume lists the live site as `https://sowmiya-dev1.github.io/sowmiya_portfolio`, and `index.html` loads images from `raw.githubusercontent.com/Sowmiya-dev1/sowmiya_portfolio/main/...`. The deploy base-href is therefore `/sowmiya_portfolio/`.
- Items needing owner confirmation (section 3): two different emails, years of experience (resume says 4.4, brief says 6+), Bachelor's institution mismatch, the Master's status, the Healthcare Management Platform name versus the resume's "Denver Health Medical Plan", and the missing Enterprise Asset Management System and Digital Planner Engine.

---

## 1. Existing application audit

### 1.1 File inventory (sizes in bytes)

| File | Size | Notes |
|---|---|---|
| index.html | 16,322 | The live page |
| portfolio_css.css | 7,296 | Only custom stylesheet |
| portfolio_js.js | 653 | Tab switcher |
| portHtmlBackup_plainWebPage.txt | 2,472 | Older HTML draft |
| Portfolio documentation.docx | 3,245 | Personal HTML/GitHub Pages notes |
| SowmiyaKrishnan_Software_Developer_Resume.pdf | 167,744 | 2 pages (WPS Writer) |
| images and `graphic_designs/` | see section 2 | |

### 1.2 Sections in `index.html` (all content)

Head:
- Google Analytics gtag, ID `G-TLHMYK6PTK`.
- Bootstrap 5.3.0 CSS (jsDelivr).
- Font Awesome 6.0.0-beta3 (cdnjs).
- Devicon v2.15.1 CSS (jsDelivr).
- Local `portfolio_css.css`.
- No `<title>`, meta description, favicon or Open Graph tags.
- The `<body>` wrapper is a `div.container.main-block.bg-container` with inline `max-width:99vw; max-height:99vh`.

**Nav** (`.nav-div > nav`): 7 `<span class="btn menu-btn" onclick="showTab(...)">` items in this order: Home, About, Skills, Education, Projects, Experience, Contact. They are not links or buttons, so they are not keyboard accessible.

**Home** (`#home`):
- "Hi There, My name is" / H1 **Sowmiya Krishnan** / "I Am into Software Development".
- Three icon links:
  - LinkedIn `https://www.linkedin.com/in/sowmiya-krishnan-9b2a2a219`.
  - GitHub `https://github.com` (generic, with a stray `disabled` attribute). This is a placeholder, not her profile.
  - CV/Resume `https://raw.githubusercontent.com/Sowmiya-dev1/sowmiya_portfolio/main/SowmiyaKrishnan_Software_Developer_Resume.pdf`.
- Avatar: remote `avataaars.io` URL with these parameters: `avatarStyle=Transparent&topType=LongHairStraight2&accessoriesType=Prescription02&hairColor=Black&facialHairType=Blank&clotheType=BlazerShirt&eyeType=Default&eyebrowType=DefaultNatural&mouthType=Default&skinColor=Light`. The local `avataaars.png` (528x560) is presumably an export of this avatar.

**About** (`#about`): "About Me" / "I'm Sowmiya" / "Software Developer" / paragraph, verbatim-summarised:
> A dedicated software developer with experience spanning front-end development, UI design and backend foundations. Expertise in JavaScript, TypeScript and Elasticsearch. Versatile skill set, user-centred applications focused on performance and usability. Hands-on experience developing scalable web applications, managing data with Elasticsearch, and delivering interfaces that balance aesthetics and functionality. Known for adaptability and commitment to continuous learning; passionate about building impactful solutions and eager for new challenges.

The same avatar is repeated.

**Skills** (`#skills`, "My Skills & Abilities"): 21 icon images with no text labels and no alt text, so skills are communicated only visually. In DOM order:
1. JavaScript
2. TypeScript
3. Java
4. Angular
5. Angular Material
6. Bootstrap
7. jQuery
8. Spring
9. HTML5
10. CSS3
11. Elasticsearch
12. Canva
13. Photoshop
14. GitHub
15. Jenkins
16. JIRA
17. Swagger
18. JSON
19. `form_io.png` (Form.io)
20. `web_server.png`
21. `echart.png` (ECharts)

Icons 1-18 come from devicon (`@latest`). Icons 19-21 come from `raw.githubusercontent.com/Sowmiya-dev1/sowmiya_portfolio/main/`.

Skills NOT in the HTML but in the brief or resume: PrimeFaces, REST APIs, Query DSL, Git (as a tool), Angular 12/17/19 version labels, unit testing, Painless scripting. `jQuery` is in the HTML and the resume but not in the brief's list. **Keep it.**

**Education** (`#education`):
- Degree Education:
  - Master of Science in Computer Science, Annamalai University, Tamil Nadu, 2023 – 2025. Markup has a commented-out `<span class="status">(In Progress)</span>`.
  - Bachelor of Science in Mathematics, Government Arts College, Ooty, 2017 – 2020, "Graduated with First Class".
- Certificate Courses:
  - Web Designing Training: 3-month course, 'A' grade, "core skills for building responsive and interactive web interfaces".
  - Typewriting (Tamil and English): Senior Grade, First Class with Distinction.

**Projects** (`#projects`, "My Works"): the only heading is "Graphic Design Projects". It holds 14 items, all graphic or video work. There are **no software projects** in `index.html`.

| # | Label shown | `alt` | File | Rendering |
|---|---|---|---|---|
| 1 | Woody Logo | Woody Logo | woody_logo.png | grid |
| 2 | Christmas Greetings | Christmas Greetings | christmas_greetings.png | grid |
| 3 | Corona Project | Corona Project | runtowin_poster.jpg | grid |
| 4 | Sanitizer Holder Post | same | sanitizerholder_post.png | grid |
| 5 | Sign Board | same | sign_board.png | grid |
| 6 | Winter Carnival Poster | same | wintercarnival_poster.png | grid |
| 7 | "Soft Dring Logo" (typo in label) | Soft Drink Logo | soft_drink_logo.png | grid |
| 8 | Wall Hanging Post | same | wallhanging_post.png | grid, forced 200x200 |
| 9 | Home Furnishings Banner | same | home_furnishings_banner.png | forced 486x269 |
| 10 | Shalom Banner | same | shalom_banner.png | forced 486x269 |
| 11 | Shalom Logo Illustration | same | shalom_illustration.jpg | forced 486x269 |
| 12 | "Video Making Project" | n/a | ENVIRONMENTAL CONSULTANT (1).mp4 (+ .ogg) | `<video controls>` |
| 13 | Craft Bazaar Poster | same | craft_bazaar_poster.jpg | width 311 |

Item 12 is a video, so the table counts 13 rows. Together with the video that is every file in `graphic_designs/` (13 files, with mp4 and ogg counted as the one video).

Facts about the grids:
- `.image-grid`, `.image-grid2` and `.image-grid3` all have `pointer-events: none`. Images cannot be clicked, enlarged or right-click-inspected, so there is no zoom.
- Item 3's label "Corona Project" belongs to `runtowin_poster.jpg` (file name suggests a "Run to Win" poster).

**Experience** (`#experience`, "My Experience"): the two-entry timeline below is everything the page says.
- 2022-2024: Software Developer
- 2020-2022: UI Designer and Social Media Curator

No company names, responsibilities or technologies appear on the page.

**Contact** (`#contact`, "Get In Touch"):
- Email `sowmiyak987@gmail.com` (mailto link).
- Phone `+91 9080730589` (`tel:+91 9080730589`; the space in the `tel:` URI should be removed).
- There is no contact form, no location and no social links in this section. CSS has an orphan `.contact-form button:hover` rule with no matching markup.

### 1.3 `portfolio_js.js` (653 bytes), all functionality

1. `DOMContentLoaded`: sets `#home` to `display:block`.
2. `showTab(tabId)`: hides every `.tab-content`, hides `#home` unless it is the target, shows `#tabId`.

There is no active-nav highlighting, no routing or hash handling, no theme logic, no form, no lightbox, no analytics events and no scroll behaviour. Deep links to sections are impossible.

### 1.4 CSS approach (`portfolio_css.css`)

- Colour palette: `#c8d6ed` container, `#406080` body, `#a4b2bf`, `#b2c1dd` education panels, `#48639c` headings, `#122d6c` frame gradient, `#e87924e0` contact icons, `#FF9F55` timeline dots.
- The font is Arial.
- Layout is brittle and non-responsive:
  - `.tab-container { height: 422px !important; overflow-y: auto }`
  - `.main-block { height: 579px; padding-top: 81px }`
  - `.content, .div1 { width: 40vw; margin-left: 310px }`
  - `.main-content { left: 160px }`, `.home-img { bottom: 274px; right: 97px }`
  - `.abt-img { left: 143vh; bottom: 299px }`, `.pro-summary { padding-right: 425px }`
  - `.ln-btn/.git-btn/.cv-btn` use `left: 150vh/142vh/135vh` and `bottom: 27vh/20vh/13vh`
  - `.image-grid { repeat(4, 1fr) }` with images fixed at 200px; inline widths of 486px and 311px
  - `.image-label2 { left: 51vw }`
- The only media query is `@media (max-width:600px)` for the timeline.
- Alternating left/right timeline CSS (a w3schools-style pattern) is present.
- A frame effect is made of four linear-gradient borders.
- Colour contrast is poor in places: white `strong` and `h3` text on `#b2c1dd`.

### 1.5 External dependencies

| Resource | URL / source | Used for |
|---|---|---|
| Bootstrap 5.3.0 CSS | cdn.jsdelivr.net | Layout and utility classes (`container`, `fs-3`, `btn`) |
| Font Awesome 6.0.0-beta3 | cdnjs | LinkedIn, GitHub, file, envelope and phone icons |
| Devicon 2.15.1 CSS (and `@latest` SVGs) | jsDelivr | Skill logos |
| avataaars.io | remote avatar URL | Hero/About avatar |
| raw.githubusercontent.com `Sowmiya-dev1/sowmiya_portfolio/main/` | all graphic designs, form_io, web_server, echart, resume | Images, video, resume |
| Google Analytics gtag | `G-TLHMYK6PTK` | Traffic analytics; no consent banner |

Several assets are loaded from GitHub raw URLs instead of relative paths, so the site depends on that repo existing. The Angular build must bundle all of these locally so nothing is lost if the repo changes.

### 1.6 Other documents: content not in `index.html`

**`portHtmlBackup_plainWebPage.txt`** (older draft of the page):
- Nav: About, Projects, Experience, Contact, as anchor links.
- Intro text **not in the current page**: "Hi, My name is Sowmiya Krishnan. I am a Frontend Developer specialising in developing web applications with a keen eye for creating an engaging UI bringing good applications."
- GitHub link: `https://github.com/Sowmiya-dev1`. This is the only place her real GitHub profile appears.
- Resume link is a local path `C:\Users\admin\Downloads\Sowmiya CV.pdf` (broken).
- Same LinkedIn URL.
- Uses local `avataaars.png`.

**`Portfolio documentation.docx`** (read via `word/document.xml`): personal how-to notes on linking CSS/JS, the Bootstrap and Font Awesome CDN links, `title` tooltips, `fa-lg`, `fs-3`, and GitHub Pages publishing steps (create repo, upload, Settings > Pages > publish by branch, choose main, root or /docs). It contains **no portfolio content** (no bio, dates or contacts). It is documentation only; retain the file but it is not website content.

**`SowmiyaKrishnan_Software_Developer_Resume.pdf`** (2 pages, WPS Writer). Text was extracted by inflating the content streams and decoding the glyph IDs. Body text is reliable. Bold heading lines use a different font subset and were decoded with a letter map, so those readings are marked "(decoded, verify)".

- **Header:** name and title line (decoded as "Sowmiya Krishnan", "Software Developer / Frontend Developer"; verify). Contact line: Ooty, Tamil Nadu | +91 9080730589 | **sowmiyak246@gmail.com** | `www.linkedin.com/sowmiya-krishnan-9b2a2a219` (no `/in/` segment).
- **Profile:** "A highly skilled Frontend Developer with **4.4 years** of professional experience in designing and developing responsive web applications using Angular (12+), JavaScript, TypeScript, and Elasticsearch." It adds a strong foundation in dynamic UIs, REST API integration and optimising UI/UX performance. It is also "experienced in UI designing and social media curation".
- **Education:**
  - Master of Computer Science, Annamalai University, Tamil Nadu, **2023 – 2025** (decoded; verify).
  - Bachelor of Mathematics, **Bharathiar University**, Tamil Nadu, First Class, **2017 – 2020** (decoded; verify). Compare with the Government Arts College, Ooty entry on the website.
- **Certificate courses:**
  - Web Designing Training [HTML, CSS, Javascript, **PHP, MySQL**, Photoshop].
  - Typewriting (Tamil and English), Senior Grade, First class with Distinction.
- **Skills:** HTML5, jQuery, Bootstrap, CSS3, Angular Material, REST APIs, Angular 12+, Springboot, TypeScript, JavaScript, Java, Elasticsearch.
- **Work experience:**
  1. **Software Developer, June 2022 – August 2024** (decoded; verify), **Sivisoft Solutions Private Limited, Chennai**.
     - Led development and maintenance of web applications and dynamic forms; improved performance and optimised UIs.
     - Created Form.io-based dynamic forms and ECharts visualisations, "achieving a 20% performance increase".
     - Optimised Elasticsearch indexing and query performance, "reducing response times by 90%" and ensuring high availability through cluster management.
     - Designed and implemented responsive UI using Angular Material components; unit-tested the application.
  2. **UI Designer and Social Media Curator, June 2020 – June 2022** (decoded; verify), **Shalomooty, Ooty**.
     - Created branding solutions for Shalomooty: logo design, banners, pamphlets and social media assets using Canva and Photoshop.
     - Executed new social media strategies, resulting in "a 60% follower growth".
- **Professional projects (page 2):**
  1. **"Denver Health Medical Plan"** (decoded; verify), March 2023 – August 2024. Dynamic web application in HTML5, CSS3, JavaScript, Angular 12, JSON, Bootstrap and jQuery.
     - Interactive data tables with advanced filtering and sorting, and tabbed views for patient medical records.
     - Responsive, user-friendly experience via front-end optimisation and modular design.
     - UI integrating REST APIs for advanced querying.
     - Expertise in Query DSL, data indexing and cluster management for data insertion, updates and object attribute management.
     - Painless scripting and runtime fields; shard management, cache tuning, efficient data ingestion.
     - Database migration from Cassandra to Elasticsearch using Java.
  2. **"Emerest"** (decoded; verify), August 2022 – March 2023. UI issue resolution using HTML, CSS, JavaScript, Angular Material, JSON, Apache ECharts and Bootstrap.
     - Dynamic tabs and optimised data tables with filtering.
     - Resolved UI issues reported by QA.
     - GitHub (version control), Jenkins (CI), JIRA (issue tracking).
     - Swagger UI for API documentation; deployed applications on web servers.
  3. **"Service Application"** (decoded as "Service DApplication"; verify), August 2022 – August 2024.
     - Dynamic Form.io-based forms with validation for collecting and managing "vaccination, education, and Ministry of Health details".
     - A custom UI tool for creating, editing and exporting column properties and dynamic data integrated with Elasticsearch indices.
     - Reduced backend dependency by letting users update data tables and chart tooltips directly in the application.
- **Personal projects:**
  1. **Personal Portfolio Website**, dated November 2024 (decoded; the date range looks garbled: verify). Description: personal portfolio to showcase skills, projects and achievements. Technologies: HTML, CSS, JavaScript, Bootstrap, Fontawesome, Github. Link: `https://sowmiya-dev1.github.io/sowmiya_portfolio`.
  2. **E-commerce Website**, December 2024 – January 2025. Designing and developing an e-commerce platform for online retail. Technologies: HTML, CSS, Bootstrap, **Angular 19**, Typescript, Springboot, MySQL.

Content in the resume, `.txt` and `.docx` not in `index.html`: employer names, all project/achievement text and metrics, personal projects (incl. e-commerce on Angular 19), both date ranges for projects, GitHub username, live site URL, second email, jQuery/PHP/MySQL/Cassandra/Painless/Query DSL, and the Frontend Developer headline.

---

## 2. Asset inventory

Sizes in bytes; dimensions measured from the files. Alt text is a suggestion only, to be confirmed by the owner.

| Path | Size | Dimensions | Used in index.html | Suggested category | Suggested alt text |
|---|---|---|---|---|---|
| avataaars.png | 42,457 | 528x560 | No (remote avataaars.io URL used; used in .txt backup) | Hero avatar | "Illustrated avatar of Sowmiya Krishnan" |
| uifaces-cartoon-image.jpg | 116,790 | 1024x1024 | **No, unused** | Possible alternate avatar (source unknown) | "Cartoon portrait" (confirm origin and licence) |
| echart.png | 4,277 | 472x107 | Skills icon (via raw URL) | Software skill logo | "Apache ECharts" |
| form_io.png | 2,735 | 377x134 | Skills icon (via raw URL) | Software skill logo | "Form.io" |
| web_server.png | 76,042 | 512x512 | Skills icon (via raw URL) | Software skill logo (purpose unclear: web server / deployment) | "Web server" (confirm meaning) |
| simple_web_server.jpeg | 15,001 | not determinable with GDI (`Out of memory`); JPEG header parsing also failed | **No, unused** | Possible web-server icon (confirm) | "Simple web server" |
| SowmiyaKrishnan_Software_Developer_Resume.pdf | 167,744 | 2 pages | Resume link (raw GitHub URL) | Downloadable resume | n/a |
| Portfolio documentation.docx | 3,245 | n/a | No | Personal notes, not site content | n/a |
| portHtmlBackup_plainWebPage.txt | 2,472 | n/a | No | Old draft backup | n/a |
| graphic_designs/woody_logo.png | 20,262 | 500x500 | Yes (#1) | Branding | "Woody logo design" |
| graphic_designs/soft_drink_logo.png | 23,753 | 500x500 | Yes (#7) | Branding | "Soft drink logo design" |
| graphic_designs/shalom_illustration.jpg | 1,236,612 | 3320x1920 | Yes (#11) | Branding | "Shalom logo illustration" |
| graphic_designs/shalom_banner.png | 86,566 | 596x335 | Yes (#10) | Branding / Graphic Design | "Shalom banner design" |
| graphic_designs/home_furnishings_banner.png | 6,957,852 | 6912x3456 | Yes (#9) | Graphic Design | "Home furnishings banner" |
| graphic_designs/craft_bazaar_poster.jpg | 352,475 | 1587x2245 | Yes (#13) | Graphic Design (poster) | "Craft Bazaar poster" |
| graphic_designs/runtowin_poster.jpg | 111,647 | 1200x1200 | Yes (#3, labelled "Corona Project") | Graphic Design (poster) | "Run to Win Corona awareness poster" (confirm) |
| graphic_designs/wintercarnival_poster.png | 107,056 | 447x447 | Yes (#6) | Graphic Design (poster) | "Winter Carnival poster" |
| graphic_designs/christmas_greetings.png | 157,055 | 447x447 | Yes (#2) | Social Media | "Christmas greetings post" |
| graphic_designs/sanitizerholder_post.png | 85,046 | 447x447 | Yes (#4) | Social Media | "Sanitizer holder social media post" |
| graphic_designs/wallhanging_post.png | 63,621 | 488x409 | Yes (#8) | Social Media | "Wall hanging social media post" |
| graphic_designs/sign_board.png | 30,520 | 250x250 | Yes (#5) | Graphic Design | "Sign board design" |
| graphic_designs/ENVIRONMENTAL CONSULTANT (1).mp4 | 3,646,074 | not determined (no ffprobe) | Yes (#12, `<video>`) | Video / Motion | "Environmental consultant promotional video" |
| graphic_designs/ENVIRONMENTAL CONSULTANT (1).ogg | 3,646,074 | not determined | Yes (fallback `<source>`) | Video fallback | n/a |

Asset findings:
- The `.mp4` and `.ogg` have the same MD5 (`087C8F0DA4AF780FA7AD3DCE1F30D062`). The `.ogg` is a byte-identical copy of the MP4 with a different extension, so it is **not a real Ogg file**. Keep both files, but the new page needs only the MP4 source. The `.ogg` is retained in the repo as an archive copy.
- The file names contain spaces and parentheses (`ENVIRONMENTAL CONSULTANT (1)`). The URL needs encoding or the file needs a clean copy name. Do not delete the original.
- `home_furnishings_banner.png` is 6.9 MB at 6912x3456. It needs a web-optimised derivative (WebP/AVIF at about 1600px wide) while the original stays on disk.
- Several PNGs are small (250 to 500px). Show them at their native size or smaller in the gallery to avoid blur.
- Category columns are suggestions. The brief's UI/UX and Website Design categories have **no existing asset** (none of the files in `graphic_designs/` is a UI mock-up or website design). Do not invent entries for them.
- No screenshot exists for any software project.

---

## 3. Content gaps, conflicts and items for owner confirmation

Nothing below has been resolved or replaced. All of it needs the owner's answer.

| # | Item | Evidence | Question |
|---|---|---|---|
| 1 | **Two different email addresses** | index.html: `sowmiyak987@gmail.com`; resume PDF: `sowmiyak246@gmail.com` | Which is current? Show both? |
| 2 | **Years of experience** | Brief: 6+ years overall, 3+ years Angular. Resume: 4.4 years professional. Timeline: UI/social-media 2020-2022 plus software 2022-2024 (about 4 years to Aug 2024, about 6 years if counting to the present) | Confirm how "6+" is counted (design plus development, to today?). Resume appears outdated. |
| 3 | **Employment after August 2024** | Resume and site show the software role ended August 2024. The brief says current exposure to PrimeFaces and Java | What is the current employer, designation and start date? None is recorded anywhere. |
| 4 | **Angular versions** | Brief: Angular 12 and 17. Resume: Angular 12+ and, for the personal e-commerce project, Angular 19. Angular 17 appears in no document | Confirm 17 and 19 usage |
| 5 | **Bachelor's institution** | index: Government Arts College, Ooty. Resume: Bharathiar University | Presumably a college affiliated to the university. Confirm wording. |
| 6 | **Master's status** | index (2023 – 2025, "In Progress" commented out). Resume: 2023 – 2025 | Completed? Completion year 2025? Degree title: "MSc Computer Science" (index) versus "Master of Computer Science" (resume) |
| 7 | **Missing GitHub URL** | index GitHub icon links to `https://github.com`. The `.txt` backup has `https://github.com/Sowmiya-dev1` | Confirm `github.com/Sowmiya-dev1` |
| 8 | **LinkedIn URL variants** | index: `/in/sowmiya-krishnan-9b2a2a219`. Resume: `linkedin.com/sowmiya-krishnan-9b2a2a219` (no `/in/`) | Use the `/in/` form; confirm it resolves |
| 9 | **Healthcare Management Platform** | Brief names it. Resume's closest match is a healthcare project decoded as "Denver Health Medical Plan" (Mar 2023 – Aug 2024) with "Ministry of Health" forms in the Service Application project | Is "Healthcare Management Platform" the public name for this project? Is the client name allowed on the site? |
| 10 | **Enterprise Asset Management System, Digital Planner Engine** | The brief lists them. **Neither appears** in index.html, the resume, the .txt or the .docx | Provide descriptions, dates, roles, technologies. Not invented in the plan. |
| 11 | **Missing screenshots** | No screenshot exists for any software project, including Healthcare Management Platform, Enterprise Asset Management System and Digital Planner Engine | Provide sanitised screenshots, or approve illustrated/code-style placeholders |
| 12 | **Confidentiality** | Enterprise and healthcare client work (patient records, Ministry of Health data, Sivisoft client projects) | Confirm which names, screenshots and metrics (20%, 90%) may be public; avoid real patient data in screenshots |
| 13 | **Project names decoded from the PDF** | "Denver Health Medical Plan", "Emerest", "Service Application" were decoded from bold heading fonts | Verify exact titles from the original resume file |
| 14 | **Metrics** | 20% performance, 90% response time reduction, 60% follower growth | Confirm each and what it was measured against |
| 15 | **Headline wording** | .txt: "Frontend Developer"; index: "I Am into Software Development"; resume: "Frontend Developer" | Brief positions her as "Software Developer | Angular Developer | Enterprise Application Development | UI Design". Confirm title. |
| 16 | **Job dates only year-level on the site** | index "2022-2024", "2020-2022"; resume has months (decoded June 2022 – Aug 2024, June 2020 – June 2022) | Confirm months |
| 17 | **Employers missing from the site** | index shows no companies. Resume: Sivisoft Solutions Private Limited, Chennai; Shalomooty, Ooty | Approve naming them |
| 18 | **Shalom assets** | Shalom banner and logo illustration, plus the Shalomooty employer | Confirm these are the Shalomooty brand work so they link to the right job |
| 19 | **Asset origin and labels** | "Corona Project" label vs file `runtowin_poster.jpg`; "Video Making Project" (video is named "Environmental Consultant"); `uifaces-cartoon-image.jpg` and `simple_web_server.jpeg` unused; the site's typo "Soft Dring Logo" | Confirm titles and client names for each design; confirm the uifaces image licence |
| 20 | **Profile photograph** | Only cartoon avatars exist. The brief says "photograph or existing avatar" | Use the avatar unless a photo is supplied |
| 21 | **Certifications / skills proficiency** | Resume lists "Web Designing Training" with PHP, MySQL. The site says 3 months, A grade | Confirm; also whether PHP and MySQL should be listed as skills, and proficiency levels. The brief says do not claim expert level everywhere |
| 22 | **Google Analytics** | gtag `G-TLHMYK6PTK` | Keep it? If kept, consider a consent notice |
| 23 | **Phone/location display** | Phone and Ooty, Tamil Nadu come from the contact line of the PDF; location is not on the site | Confirm both may be shown publicly (spam risk) |
| 24 | **Resume file link** | The site links to a raw GitHub URL; resume has no file date | Confirm the PDF is current; the 4.4-year profile suggests it is outdated and a new PDF may follow |

---

## 4. Environment check

| Check | Result |
|---|---|
| `node -v` | v20.19.3 |
| `npm -v` | 10.8.2 |
| Global `ng version` | Angular CLI 21.2.17, Node 20.19.3, npm 10.8.2 |
| `npm view @angular/cli version` | 22.3.0 (dist-tag `latest`; `next` = 22.3.0-rc.0) |
| Angular 22 engines | Node `^22.22.3 \|\| ^24.15.0 \|\| >=26`. **Node v20.19.3 does not satisfy this.** |
| Angular 21 engines (21.2.31) | Node `^20.19.0 \|\| ^22.12.0 \|\| >=24`. **Satisfied.** |
| Angular 20 engines (20.3.43) | Same range as 21. Satisfied. |
| `bootstrap` on npm | 5.3.9 |
| Python / pdftotext | Not installed. PDF text was extracted with PowerShell. |
| Git | The workspace is **not a git repository**; no remote. |
| `.agents` folder | Did not exist before this report (created to hold the report) |

Conclusion: the latest Angular supported by the current environment is **Angular 21.x** (CLI 21.2.x; the global CLI is already 21.2.17). If the owner wants Angular 22, Node must first be upgraded to 22.22.3+ or 24.15+; that is an environment change for the owner to approve.

GitHub Pages hints (no local git data): the existing site is deployed from the `main` branch root of the repo `Sowmiya-dev1/sowmiya_portfolio`, with the live URL `https://sowmiya-dev1.github.io/sowmiya_portfolio` (resume), per the `.docx` notes. A project-site deploy uses base href `/sowmiya_portfolio/`. The owner must confirm whether the new site replaces the root of that repo or lives in a new repo; an Angular build needs either a `gh-pages` branch or a GitHub Actions workflow publishing `dist/.../browser`.

---

## 5. Proposed architecture

Targets Angular 21, standalone components, signals, Bootstrap 5 and SCSS, with data held in typed files. This is a proposal for the owner and the planner; nothing has been built.

### 5.1 Folder structure

```
src/
  index.html                  (title, meta description, OG tags, theme-colour, favicon links, inline no-flash theme script)
  main.ts, styles.scss
  assets/ (or public/)
    images/avatar/            avataaars.png, uifaces-cartoon-image.jpg (kept)
    images/skills/            echart.png, form_io.png, web_server.png, simple_web_server.jpeg
    images/design/            originals + optimised WebP derivatives
    video/                    ENVIRONMENTAL CONSULTANT (1).mp4 (+ poster frame), .ogg archived
    docs/                     SowmiyaKrishnan_Software_Developer_Resume.pdf
    favicon, og-image
  app/
    app.component.ts, app.config.ts (provideRouter only if needed, provideZonelessChangeDetection or default)
    core/
      services/ theme.service.ts, scroll-spy.service.ts, seo.service.ts
      models/   project.model.ts, skill.model.ts, experience.model.ts, education.model.ts, design-item.model.ts
    data/       profile.data.ts, experience.data.ts, skills.data.ts, projects.data.ts, education.data.ts, design-gallery.data.ts, contact.data.ts, nav.data.ts
    shared/
      components/ section-heading, tag-chip, skill-badge, project-card, design-card, timeline-item, icon-link, back-to-top
      directives/ reveal-on-scroll.directive.ts
      pipes/
    layout/     navbar, footer
    features/
      hero/, about/, experience/, skills/, projects/ (project-detail-modal), design-portfolio/ (filter-bar, lightbox), education/, contact/
  styles/
    abstracts/  _tokens.scss, _mixins.scss, _breakpoints.scss
    themes/     _dark.scss, _light.scss (CSS custom properties)
    base/       _reset.scss, _typography.scss, _utilities.scss
```

**Single page with sections.** The brief asks for a scrolling portfolio, so there is no Angular Router for sections. The case-study view is a modal, not a route. This avoids GitHub Pages deep-link 404s (`404.html` copy of `index.html` is still advisable as a safety net).

### 5.2 Standalone components

`AppComponent`, `NavbarComponent`, `FooterComponent`, `HeroComponent`, `AboutComponent`, `ExperienceComponent` (timeline), `SkillsComponent`, `ProjectsComponent`, `ProjectCardComponent`, `ProjectDetailModalComponent`, `DesignPortfolioComponent`, `DesignFilterComponent`, `LightboxComponent`, `EducationComponent`, `ContactComponent`, `ThemeToggleComponent`, `SectionHeadingComponent`, `TagChipComponent`, `BackToTopComponent`.

### 5.3 Centralised typed data files

All content lives in `src/app/data/*.ts`, typed by interfaces in `core/models`. Components contain no content text.

| File | Content | Source |
|---|---|---|
| `profile.data.ts` | name, titles, intro, experience summary, avatar, links, resume path | index, resume, brief |
| `experience.data.ts` | Software Developer (Sivisoft) and UI Designer and Social Media Curator (Shalomooty), plus current role when supplied; each with period, technologies, responsibilities, achievements | resume |
| `projects.data.ts` | Denver/Healthcare project, Emerest, Service Application, E-commerce Website, Personal Portfolio, plus Enterprise Asset Management System and Digital Planner Engine once the owner supplies details; fields: title, period, role, summary, highlights, technologies, image (optional), links, `confidential` flag | resume |
| `skills.data.ts` | categories with a proficiency/"level" field only where the owner confirms; devicon/local logo | index, brief |
| `education.data.ts` | 2 degrees + 2 certificate courses with years | index, resume |
| `design-gallery.data.ts` | all 13 design files + video, with category, title, original and optimised path, width/height, alt | section 2 |
| `contact.data.ts` | email(s), phone, LinkedIn, GitHub | index, .txt, resume |
| `nav.data.ts` | section ids and labels | brief |

### 5.4 SCSS structure

- `_tokens.scss`: spacing scale, radii (one consistent radius set), type scale (`clamp()` fluid sizes), z-index, motion durations.
- `themes/_dark.scss` and `_light.scss`: CSS custom properties under `[data-bs-theme="dark"]` and `[data-bs-theme="light"]`. They also override Bootstrap CSS variables (`--bs-body-bg`, `--bs-body-color`), which uses Bootstrap 5.3's built-in colour-mode support.
- Dark palette: deep navy/charcoal backgrounds, light-grey text, indigo/violet accent (per brief). Light palette checked for WCAG AA contrast.
- `_mixins.scss`: `respond-up($bp)`, `card-surface`, `focus-ring`, `gradient-text` (used sparingly).
- Import only the needed Bootstrap SCSS (functions, variables, mixins, grid, utilities, navbar, collapse, buttons, modal, forms) to cut CSS size. Use component-scoped SCSS and one global `styles.scss`.
- Font: a self-hosted variable font (for example Inter plus a display font), with no Google Fonts dependency. This is a design choice for the owner.
- Icons: Bootstrap Icons or Font Awesome packages from npm (brand icons for LinkedIn/GitHub). Skill logos are local SVGs copied from devicon; do not rely on `@latest` CDN URLs.

### 5.5 Theme service

`ThemeService` (root provided) holds `theme = signal<'light'|'dark'>`. Initial value: saved `localStorage['theme']`, else `prefers-color-scheme`, default dark. An effect sets `document.documentElement.setAttribute('data-bs-theme', ...)` and `<meta name="theme-color">`. An inline script in `index.html` sets the attribute before paint to avoid a flash. `ThemeToggleComponent` is a button with `aria-pressed` and a text label for screen readers.

### 5.6 Scroll-spy and navigation

- `ScrollSpyService` uses a single `IntersectionObserver` (rootMargin about `-45% 0px -50% 0px`) over all `<section id>` elements and exposes `activeSection = signal<string>`.
- Navbar highlights from that signal (`aria-current="true"`).
- Smooth scroll: CSS `scroll-behavior: smooth` plus `scroll-margin-top` equal to the sticky navbar height; handled with `scrollIntoView` in click handlers so the hash also updates. Respect `prefers-reduced-motion` (see 5.12).
- Sticky navbar: Bootstrap `navbar` with `sticky-top`; collapses with the Bootstrap collapse behaviour. Prefer a small Angular-driven toggle over `bootstrap.js` to avoid jQuery-era JS. The collapse closes on link click.
- Nav items per brief: Home, About, Experience, Skills, Projects, Design Portfolio, Contact, Resume download, theme switch. **Education** has no slot in the brief's nav; it is kept as its own section (or inside About) and also in nav or footer. This is a decision for the owner so the existing Education section is not lost.

### 5.7 Lightbox and filter

- `DesignFilterComponent`: filter chips by category (All, Branding, Graphic Design, Social Media, Video; UI/UX and Website Design appear only when real items exist). Uses a signal and a computed filtered list. Real `<button>` elements with `aria-pressed`.
- `LightboxComponent`: full-screen overlay opened from a card; shows the optimised full image (or the original on demand); keyboard support (Esc to close, left/right to navigate), focus trap, return focus to the trigger, `role="dialog"` and `aria-modal`. The video opens inline with native controls.
- Gallery cards use CSS grid with `aspect-ratio` (so layout does not jump) and native `loading="lazy"`, `decoding="async"` and explicit `width`/`height`. Use `NgOptimizedImage` for static assets where it fits.
- Fixes the current `pointer-events: none` problem: images become clickable.

### 5.8 Project case-study modal

`ProjectCardComponent` (summary: title, period, tags, short text). Clicking opens `ProjectDetailModalComponent`: problem or context, role, technologies, responsibilities, achievements and (when available) screenshots. Without screenshots, show a text-only case study layout with no empty image box. The `confidential` flag controls anonymised wording. Content is limited to what the resume states.

### 5.9 Contact form on static hosting

- Primary: visible email, phone, LinkedIn and GitHub links (as today).
- Form: **Formspree** (or Web3Forms/Getform) through a plain `fetch` POST to the form endpoint. The form ID is not a secret (it is meant to be public); no API keys or secrets in the repo. Add a honeypot field and client-side validation with Angular reactive forms. Fall back to `mailto:` if the request fails or if the owner prefers no third party. Needs owner choice of provider and an account.
- Expose email in a `mailto:` link only; consider the spam trade-off (item 23).

### 5.10 SEO, Open Graph, favicon, images

- `index.html`: `<title>Sowmiya Krishnan | Software Developer, Angular Developer, UI Designer</title>`, meta description, canonical URL, Open Graph and Twitter card tags, `theme-color`, JSON-LD `Person` schema. OG image: a generated 1200x630 PNG.
- Favicon: an SVG/PNG set from the avatar or initials ("SK"), plus `apple-touch-icon`. Needs the owner's approval of the design.
- Add `robots.txt` and `sitemap.xml` (single URL).
- Image optimisation: keep originals untouched; generate WebP derivatives (about 480/960/1600 wide) with a build-time script (for example `sharp`) or a one-off conversion committed to the repo; serve with `srcset`/`sizes`. Poster frame for the video with `preload="metadata"`.
- Self-host all assets so nothing depends on `raw.githubusercontent.com` or `@latest` CDN URLs.

### 5.11 Production build and deployment

- `angular.json` production configuration: `optimization: true`, `sourceMap: false`, `outputHashing: "all"`, `namedChunks: false`, budgets (initial about 500 kB warning / 1 MB error; `anyComponentStyle` 4 kB warning), `extractLicenses: true`. Because the build is static, there is no backend and no environment secrets. `environment` files hold only public values (contact endpoint ID, GA measurement ID if kept).
- Deploy: `ng build --configuration production --base-href /sowmiya_portfolio/`. Publish `dist/<project>/browser` using either the `angular-cli-ghpages` package or a GitHub Actions workflow (`actions/configure-pages`, `upload-pages-artifact`, `deploy-pages`). Copy `index.html` to `404.html` and add an empty `.nojekyll`.
- If the owner chooses a user-site (`<user>.github.io`) or a custom domain, use base href `/`.
- Use a `docs/` or `gh-pages` target only if the Pages source setting is changed; the old site is served from the `main` root, so cutover needs an owner decision on branch layout.
- Keep the original static files in an `archive/legacy/` folder (index.html, CSS, JS, txt, docx) so nothing is lost.
- Analytics: only if kept (item 22), load gtag in `index.html` with the same measurement ID.

### 5.12 Reduced motion and accessibility

- Global `@media (prefers-reduced-motion: reduce)`: disable smooth scrolling, reveal/slide animations and hover transforms, and stop video autoplay (the video never autoplays).
- A `reveal-on-scroll` directive checks `matchMedia('(prefers-reduced-motion: reduce)')` and shows elements immediately when set.
- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`), skip link, visible focus rings, 44x44 px touch targets, alt text on every image, `lang="en"`, and AA contrast in both themes.

---

## 6. Content mapping (old to new), with retention confirmation

| Old content (source) | New location | Retained? |
|---|---|---|
| H1 "Sowmiya Krishnan" (index Home) | Hero + navbar logo + `<title>` | Yes |
| "Hi There, My name is" / "I Am into Software Development" | Hero eyebrow and headline (headline rewritten to the brief's positioning; old phrases kept in the data file as alternates for approval) | Yes, owner to approve final wording |
| Backup text: "Frontend Developer specialising in...engaging UI" (.txt) | Hero/About intro option | Yes, kept in `profile.data.ts` |
| LinkedIn link | Hero, Contact, Footer | Yes |
| GitHub link (placeholder in index; real in .txt) | Hero, Contact, Footer using `https://github.com/Sowmiya-dev1` after confirmation | Yes (item 7) |
| Resume link | Navbar "Resume", Hero CTA, Contact, local PDF in `assets/docs` | Yes |
| Avatar (avataaars.io / avataaars.png) | Hero and About | Yes |
| `uifaces-cartoon-image.jpg` | Kept in `assets/images/avatar` (alternate avatar) | Yes (file kept; use TBD) |
| About paragraph and "I'm Sowmiya / Software Developer" | About (expanded per brief, original paragraph preserved in data) | Yes |
| 18 devicon skill icons | Skills grouped by category, with text labels | Yes |
| `form_io.png`, `echart.png`, `web_server.png` skill icons | Skills (Form.io, ECharts, web server/deployment) | Yes |
| `simple_web_server.jpeg` (unused) | Skills or asset library; kept on disk | Yes (file kept) |
| jQuery, JSON icons | Skills (Frontend / Data) | Yes |
| Canva, Photoshop icons | Skills (Design tools) | Yes |
| GitHub, Jenkins, JIRA, Swagger icons | Skills (Tools and DevOps) | Yes |
| Master of Science in Computer Science, Annamalai Univ., 2023-2025 | Education | Yes (status per item 6) |
| BSc Mathematics, Govt Arts College Ooty, 2017-2020, First Class | Education | Yes (item 5) |
| Web Designing Training (3 months, 'A') | Education / Certificates | Yes |
| Typewriting Tamil and English, Senior Grade, First Class with Distinction | Education / Certificates | Yes |
| "My Works / Graphic Design Projects", 13 designs | Design Portfolio gallery with filter + lightbox; all 13 files plus video | Yes, all items |
| Video Making Project (mp4/ogg) | Design Portfolio (Video), native `<video>` with MP4 source | Yes |
| Timeline: 2022-2024 Software Developer | Experience (+ company, tech, responsibilities, achievements from resume) | Yes |
| Timeline: 2020-2022 UI Designer and Social Media Curator | Experience (Shalomooty) | Yes |
| Resume: employer names, metrics (20%, 90%, 60%) | Experience achievements | Yes, after confirmation (items 14, 17) |
| Resume: Professional projects (3) | Projects (cards + case-study modal) | Yes |
| Resume: Personal projects (Portfolio website, E-commerce on Angular 19) | Projects (Personal) | Yes |
| Resume: Cassandra-to-Elasticsearch migration, Query DSL, Painless scripting | Project details and Skills (Data and Search) | Yes |
| Email `sowmiyak987@gmail.com` and phone `+91 9080730589` | Contact, Footer | Yes |
| Email `sowmiyak246@gmail.com` (resume) | Contact, after owner decision | Pending (item 1) |
| Location "Ooty, Tamil Nadu" (resume) | Contact | Pending (item 23) |
| Google Analytics `G-TLHMYK6PTK` | `index.html` (if kept) | Pending (item 22) |
| Portfolio documentation.docx | Archived with the legacy files (not website content) | File kept |
| portHtmlBackup_plainWebPage.txt | Archived with the legacy files | File kept |
| Original `index.html`, CSS, JS | Archived in `archive/legacy/` | File kept |
| Brief: Healthcare Management Platform | Projects (from the resume healthcare project) | Pending (items 9, 11, 12) |
| Brief: Enterprise Asset Management System, Digital Planner Engine | Projects | **Blocked: no source content (item 10)** |
| Brief: UI/UX and Website Design categories | Design Portfolio filter | No existing assets (section 2) |

---

## 7. Responsive plan

Mobile-first. Bootstrap breakpoints: base (below 576), sm 576, md 768, lg 992, xl 1200, xxl 1400. Container: Bootstrap `.container` (no fixed widths); fluid type via `clamp()`; `overflow-x: clip` is not used to mask problems, so check each section for real overflow.

| Width | Layout decisions |
|---|---|
| **360** (smallest) | One column everywhere. Navbar collapses to a hamburger with a full-width menu; theme toggle and Resume sit inside the menu (or toggle stays in the bar). Hero: avatar above text, centred; three CTAs stacked full width (min 44 px tall). Experience timeline: single-column with the rail at the left (as the existing 600 px rule does). Skills: 2 chips/badges per row, wrapped. Projects: 1 card per row; modal full-screen (`modal-fullscreen-sm-down`). Design gallery: 2-column grid of thumbnails (1 column for the portrait poster if needed); filter chips scroll horizontally or wrap; lightbox full-screen with large touch arrows. Contact form fields stacked. Body font about 16 px; no text below 14 px. |
| **375 / 390** (iPhone sizes) | Same as 360 with slightly larger gutters (`px-3`). Check iOS Safari: use `100dvh` rather than `100vh` for the hero, apply `env(safe-area-inset-*)` on the sticky navbar and footer, and ensure inputs are 16 px to avoid zoom on focus. Verify the 6912 px banner derivative does not stretch layout. |
| **768** (tablet) | Navbar still collapsed or compact (decide at design time; 7 items plus actions may not fit under 992). Hero in 2 columns (text left, avatar right) or stacked with larger avatar. Skills: 3 to 4 per row. Projects: 2-column cards. Design gallery: 3 columns. Timeline: single rail or alternating, with cards at least 300 px wide. Modal `modal-lg`. Education: 2 columns. |
| **1024** | Full horizontal navbar (lg and up) with the active section highlighted. Hero 2 columns. Projects 2 or 3 columns. Gallery 3 to 4 columns with masonry-style `aspect-ratio` handling. Timeline alternating left/right at 992 and up. Contact info and form side by side. |
| **1440** | Container capped (about 1320 px) and centred; avoid stretched lines (`max-width: 65ch` on prose). Projects 3 columns, gallery 4 columns, generous section spacing. Hero visual scales up. Test that large images use `sizes` to avoid fetching oversized files. |

Verification procedure for the later implementation: run the production build, serve it, and check each of the six widths in Chrome DevTools device mode for (1) no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), (2) navbar collapse and active-link behaviour, (3) every section's layout, (4) lightbox, filter and modal usability by keyboard and touch, (5) both themes, (6) `prefers-reduced-motion` emulation. Lighthouse for accessibility, SEO and performance.

---

## 8. Conclusions and recommendations

1. Do not delete or rename any existing file. Copy assets into the Angular project and archive the legacy site.
2. Build on **Angular 21** now (Node 20.19.3 is sufficient). Offer Angular 22 only after a Node upgrade the owner approves.
3. Ask the owner the open questions in section 3 before final content is published. The highest-impact ones are items 1, 2, 3, 9, 10 and 12. Until answered, use only text found in the existing files and mark the rest as placeholders in the data files, not on the live page.
4. Keep Design Portfolio prominent: all 13 designs and the video are carried over with working click-to-zoom (a fix over the current `pointer-events: none`).
5. Treat the resume as the source of truth for employers, projects and metrics, since the site omits them, but get the owner to verify the headings that were decoded from the bold fonts (item 13).
6. Replace remote hot-linking with local, optimised copies. The 6.9 MB banner needs a web derivative.
7. Use Formspree (or `mailto:` fallback) for the contact form; no secrets are required.
