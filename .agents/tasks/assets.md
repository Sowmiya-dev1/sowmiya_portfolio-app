# Copied assets (originals untouched)

App root: portfolio-app. All paths are under portfolio-app/public/.

| Source (workspace root) | Destination |
|---|---|
| avataaars.png | images/avatar/avataaars.png |
| uifaces-cartoon-image.jpg | images/avatar/uifaces-cartoon-image.jpg |
| echart.png | images/skills/echart.png |
| form_io.png | images/skills/form_io.png |
| web_server.png | images/skills/web_server.png |
| simple_web_server.jpeg | images/skills/simple_web_server.jpeg |
| SowmiyaKrishnan_Software_Developer_Resume.pdf | SowmiyaKrishnan_Software_Developer_Resume.pdf |
| graphic_designs/ENVIRONMENTAL CONSULTANT (1).mp4 | video/environmental-consultant.mp4 |
| graphic_designs/christmas_greetings.png | images/design/christmas_greetings.png |
| graphic_designs/craft_bazaar_poster.jpg | images/design/craft_bazaar_poster.jpg |
| graphic_designs/home_furnishings_banner.png (6912x3456, 6.9 MB, resized) | images/design/home_furnishings_banner-1600.webp |
| graphic_designs/runtowin_poster.jpg | images/design/runtowin_poster.jpg |
| graphic_designs/sanitizerholder_post.png | images/design/sanitizerholder_post.png |
| graphic_designs/shalom_banner.png | images/design/shalom_banner.png |
| graphic_designs/shalom_illustration.jpg | images/design/shalom_illustration.jpg |
| graphic_designs/sign_board.png | images/design/sign_board.png |
| graphic_designs/soft_drink_logo.png | images/design/soft_drink_logo.png |
| graphic_designs/wallhanging_post.png | images/design/wallhanging_post.png |
| graphic_designs/wintercarnival_poster.png | images/design/wintercarnival_poster.png |
| graphic_designs/woody_logo.png | images/design/woody_logo.png |

Notes:
- home_furnishings_banner-1600.webp is 1600x800 WebP (quality 82), generated with sharp from a temp folder outside the app. The 6.9 MB PNG was NOT kept in public/; the original stays in graphic_designs/.
- shalom_illustration.jpg (1.2 MB) copied as-is. craft_bazaar_poster.jpg copied as-is.
- ENVIRONMENTAL CONSULTANT (1).ogg was not copied (identical to the mp4 per plan).
- Scaffold: Angular 21.2 (standalone, SCSS, no routing, no SSR, no git). Installed bootstrap ^5.3.9 and bootstrap-icons ^1.13.2 as dependencies. devicon is in node_modules via --no-save only (source of SVGs, 657 icon folders), not in package.json. A later plain 'npm install' may prune it; re-run 'npm install --no-save devicon' when copying SVGs.
- 'npx ng build' on the scaffold succeeded (dist/portfolio-app).
