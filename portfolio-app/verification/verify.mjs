// Verification script. Run from the temp tools folder (puppeteer-core installed there), not part of the app bundle.
// usage: node verify.mjs  (server must be on :4300)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'c:/Users/NTBI54859/Downloads/sowmiya_portfolio-main-271126/portfolio-app/verification';
const BASE = 'http://localhost:4300/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const results = [];
const rec = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(ok ? 'PASS' : 'FAIL', name, detail); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
const consoleErrors = [];
const failedReqs = [];

async function newPage(w, theme) {
  const ctx = await browser.createBrowserContext();
  const p = await ctx.newPage();
  await p.setViewport({ width: w, height: 900, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
  await p.evaluateOnNewDocument((t) => { try { if (!localStorage.getItem('theme')) localStorage.setItem('theme', t); } catch {} }, theme);
  p.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`[${w}/${theme}] ${m.text()}`); });
  p.on('pageerror', (e) => consoleErrors.push(`[${w}/${theme}] pageerror ${e.message}`));
  p.on('response', (r) => { if (r.status() >= 400) failedReqs.push(`${r.status()} ${r.url()}`); });
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  return p;
}

async function scrollAll(p) {
  await p.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await sleep(500);
}

// 1. responsive screenshots + overflow
for (const theme of ['dark', 'light']) {
  for (const w of [360, 375, 390, 768, 1024, 1440]) {
    const p = await newPage(w, theme);
    const t = await p.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await scrollAll(p);
    // make reveal elements visible for screenshots
    const sw = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bsw: document.body.scrollWidth }));
    rec(`no horizontal scroll ${w}px ${theme}`, sw.sw <= sw.iw && sw.bsw <= sw.iw, JSON.stringify(sw));
    rec(`theme applied ${w}px ${theme}`, t === theme, t);
    await p.screenshot({ path: path.join(OUT, `full-${theme}-${w}.png`), fullPage: true });
    // small tap targets
    const small = await p.evaluate(() => [...document.querySelectorAll('button, .icon-btn, nav a')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 44 || r.width < 44) && getComputedStyle(e).visibility !== 'hidden'; }).map((e) => `${e.tagName}.${e.className}:${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`));
    if (w <= 390 && theme === 'dark') rec('touch targets >=44px (buttons/nav, mobile)', small.length === 0, small.slice(0, 8).join(' | '));
    await p.close();
  }
}

// 2. interactions desktop
{
  const p = await newPage(1440, 'dark');
  await p.click('nav a[href="#skills"]');
  await sleep(1500);
  const act = await p.evaluate(() => document.querySelector('nav a.active')?.textContent.trim());
  const y = await p.evaluate(() => window.scrollY);
  rec('nav click scrolls and highlights Skills', act === 'Skills' && y > 300, `active=${act} y=${y}`);
  await p.click('nav a[href="#design"]');
  await sleep(1800);
  rec('scroll-spy Design Portfolio', (await p.evaluate(() => document.querySelector('nav a.active')?.textContent.trim())) === 'Design Portfolio');
  // theme switch
  const before = await p.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await p.click('.icon-btn:not(.menu-btn)');
  const after = await p.evaluate(() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('theme')]);
  rec('theme switch toggles + persists', after[0] !== before && after[1] === after[0], `${before}->${after}`);
  await p.reload({ waitUntil: 'networkidle0' });
  rec('theme persists after reload', (await p.evaluate(() => document.documentElement.getAttribute('data-theme'))) === after[0]);
  await p.click('.icon-btn:not(.menu-btn)');

  // filters
  await p.evaluate(() => document.getElementById('design').scrollIntoView());
  await sleep(600);
  const filters = await p.$$eval('app-filter-bar button', (b) => b.map((x) => x.textContent.trim()));
  rec('filters present', JSON.stringify(filters) === JSON.stringify(['All Designs', 'Branding', 'Graphic Design', 'Social Media', 'Video']), filters.join(','));
  const counts = {};
  for (const f of filters) {
    await p.evaluate((f) => [...document.querySelectorAll('app-filter-bar button')].find((b) => b.textContent.trim() === f).click(), f);
    await sleep(300);
    counts[f] = await p.$$eval('app-design-card', (c) => c.length);
  }
  rec('filter counts', counts['All Designs'] === 13 && counts['Branding'] === 4 && counts['Graphic Design'] === 5 && counts['Social Media'] === 3 && counts['Video'] === 1, JSON.stringify(counts));
  await p.evaluate(() => [...document.querySelectorAll('app-filter-bar button')][0].click());
  await sleep(300);

  // lightbox
  await p.evaluate(() => document.querySelector('app-design-card button.thumb').scrollIntoView({ block: 'center' }));
  await sleep(400);
  await p.click('app-design-card button.thumb');
  await sleep(500);
  const open1 = await p.$('app-lightbox [role=dialog]');
  rec('lightbox opens', !!open1);
  const c1 = await p.$eval('app-lightbox .count', (e) => e.textContent.trim());
  await p.keyboard.press('ArrowRight'); await sleep(300);
  const c2 = await p.$eval('app-lightbox .count', (e) => e.textContent.trim());
  await p.keyboard.press('ArrowLeft'); await sleep(300);
  const c3 = await p.$eval('app-lightbox .count', (e) => e.textContent.trim());
  rec('lightbox arrow keys', c1 !== c2 && c1 === c3, `${c1} ${c2} ${c3}`);
  await p.click('app-lightbox button[aria-label="Next image"]'); await sleep(300);
  const c4 = await p.$eval('app-lightbox .count', (e) => e.textContent.trim());
  rec('lightbox next button', c4 !== c1, c4);
  // focus trap
  for (let i = 0; i < 8; i++) await p.keyboard.press('Tab');
  const inside = await p.evaluate(() => !!document.activeElement.closest('app-lightbox'));
  rec('lightbox focus trap', inside);
  await p.screenshot({ path: path.join(OUT, 'lightbox-open-1440.png') });
  await p.keyboard.press('Escape'); await sleep(400);
  rec('lightbox Esc closes', !(await p.$('app-lightbox [role=dialog]')));
  await p.click('app-design-card button.thumb'); await sleep(400);
  await p.click('app-lightbox button[aria-label="Close image viewer"]'); await sleep(400);
  rec('lightbox close button', !(await p.$('app-lightbox [role=dialog]')));

  // project modal
  await p.evaluate(() => document.getElementById('projects').scrollIntoView());
  await sleep(500);
  const nProj = await p.$$eval('app-project-card', (c) => c.length);
  rec('8 project cards', nProj === 8, String(nProj));
  for (let i = 0; i < nProj; i++) {
    await p.evaluate((i) => document.querySelectorAll('app-project-card button.btn-app')[i].click(), i);
    await sleep(400);
    const m = await p.$('app-project-detail-modal [role=dialog]');
    if (i === 0) {
      rec('project modal opens', !!m);
      await p.screenshot({ path: path.join(OUT, 'modal-open-1440.png') });
      for (let k = 0; k < 12; k++) await p.keyboard.press('Tab');
      rec('project modal focus trap', await p.evaluate(() => !!document.activeElement.closest('app-project-detail-modal')));
    }
    if (!m) rec(`project ${i} modal opens`, false);
    await p.keyboard.press('Escape'); await sleep(300);
    if (i === 0) rec('project modal Esc closes', !(await p.$('app-project-detail-modal [role=dialog]')));
    else if (await p.$('app-project-detail-modal [role=dialog]')) rec(`project ${i} closes`, false);
  }
  await p.evaluate(() => document.querySelectorAll('app-project-card button.btn-app')[0].click()); await sleep(400);
  await p.click('app-project-detail-modal button[aria-label*="lose"]'); await sleep(400);
  rec('project modal close button', !(await p.$('app-project-detail-modal [role=dialog]')));
  await p.close();
}

// 3. mobile menu
{
  const p = await newPage(375, 'dark');
  const visible = async () => p.evaluate(() => { const n = document.getElementById('primary-nav'); const r = n.getBoundingClientRect(); const cs = getComputedStyle(n); return cs.visibility !== 'hidden' && cs.display !== 'none' && r.height > 0 && r.bottom > 0; });
  rec('mobile menu hidden initially', !(await visible()));
  await p.click('.menu-btn'); await sleep(500);
  rec('mobile menu opens', (await visible()) && (await p.$eval('.menu-btn', (b) => b.getAttribute('aria-expanded'))) === 'true');
  await p.screenshot({ path: path.join(OUT, 'mobile-menu-open-375.png') });
  await p.click('#primary-nav a[href="#projects"]'); await sleep(1500);
  rec('mobile menu link scrolls & closes menu', (await p.evaluate(() => window.scrollY)) > 500 && !(await visible()));
  await p.click('.menu-btn'); await p.keyboard.press('Escape'); await sleep(400);
  rec('mobile menu Esc closes', !(await visible()));
  // lightbox on mobile
  await p.evaluate(() => document.getElementById('design').scrollIntoView()); await sleep(500);
  await p.evaluate(() => document.querySelector('app-design-card button.thumb').click()); await sleep(500);
  await p.screenshot({ path: path.join(OUT, 'lightbox-open-375.png') });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  rec('lightbox no overflow mobile', ov);
  await p.keyboard.press('Escape');
  await p.evaluate(() => document.querySelector('app-project-card button.btn-app').click()); await sleep(500);
  await p.screenshot({ path: path.join(OUT, 'modal-open-375.png') });
  rec('modal no overflow mobile', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await p.close();
}

// 4. assets and links, content retention
{
  const p = await newPage(1440, 'dark');
  const urls = await p.evaluate(() => {
    const s = new Set();
    document.querySelectorAll('img[src], video[src], source[src], link[href], a[download]').forEach((e) => { const u = e.currentSrc || e.src || e.href; if (u) s.add(u); });
    document.querySelectorAll('a[href]').forEach((a) => { if (/\.(pdf|mp4|png|jpe?g|webp|svg)$/i.test(a.getAttribute('href'))) s.add(a.href); });
    return [...s].filter((u) => u.startsWith('http://localhost:4300'));
  });
  const bad = [];
  for (const u of urls) { const r = await fetch(u); if (r.status !== 200) bad.push(`${r.status} ${u}`); }
  rec(`all ${urls.length} local asset URLs return 200`, bad.length === 0, bad.join(' | '));
  // lazy images loaded: broken images
  await scrollAll(p); await sleep(3000);
  const broken = await p.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
  rec('no broken <img> after scroll', broken.length === 0, broken.join(' | '));
  const noAlt = await p.evaluate(() => [...document.images].filter((i) => !i.hasAttribute('alt')).length);
  rec('all images have alt attr', noAlt === 0);
  const ext = await p.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].filter((a) => !a.href.startsWith(location.origin)).map((a) => ({ h: a.href, t: a.target, r: a.rel })));
  const badExt = ext.filter((a) => !(a.r.includes('noopener') && a.r.includes('noreferrer')));
  rec(`external links rel noopener noreferrer (${ext.length} links)`, badExt.length === 0, JSON.stringify(badExt));
  const blank = await p.evaluate(() => [...document.querySelectorAll('a[target=_blank]')].filter((a) => !(a.rel.includes('noopener') && a.rel.includes('noreferrer'))).length);
  rec('target=_blank links safe', blank === 0);
  const resume = await fetch(BASE + 'SowmiyaKrishnan_Software_Developer_Resume.pdf');
  rec('resume PDF 200 + pdf type', resume.status === 200 && (resume.headers.get('content-type') || '').includes('pdf'), resume.headers.get('content-type'));
  const hasResumeLink = await p.evaluate(() => [...document.querySelectorAll('a[download]')].some((a) => a.href.endsWith('.pdf')));
  rec('resume download link present', hasResumeLink);
  const vid = await p.evaluate(() => { const v = document.querySelector('video'); return v ? { c: v.controls, p: v.preload } : null; });
  rec('video has controls + preload metadata', vid && vid.c && vid.p === 'metadata', JSON.stringify(vid));

  // content retention (rendered text + hrefs)
  const text = await p.evaluate(() => document.body.innerText);
  const html = await p.evaluate(() => document.documentElement.outerHTML);
  const has = (s) => text.toLowerCase().includes(s.toLowerCase());
  const designs = ['Woody Logo', 'Soft Drink Logo', 'Shalom Logo Illustration', 'Shalom Banner', 'Home Furnishings Banner', 'Craft Bazaar Poster', 'Run to Win', 'Winter Carnival Poster', 'Christmas Greetings', 'Sanitizer Holder Post', 'Wall Hanging Post', 'Sign Board', 'Environmental Consultant'];
  rec('13 designs titles present', designs.every(has) , designs.filter((d) => !has(d)).join(','));
  rec('Corona Project label', has('Corona Project'));
  rec('no "Dring" typo', !has('Dring'));
  const edu = ['M.Sc', 'Annamalai University', '2023', '2025', 'Completed', 'B.Sc', 'Government Arts College', '2017', '2020', 'First Class', 'Web Designing Training', 'Typewriting', 'Senior Grade', 'Distinction'];
  rec('education + certificates', edu.every(has), edu.filter((d) => !has(d)).join(','));
  const skills = ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'JSON', 'Swagger', 'Angular Material', 'Bootstrap', 'PrimeFaces', 'Java', 'Spring Boot', 'REST', 'Elasticsearch', 'Query DSL', 'Painless', 'ECharts', 'Form.io', 'Git', 'GitHub', 'Jenkins', 'JIRA', 'Canva', 'Photoshop', 'ChatGPT'];
  rec('skills retained (jQuery/JSON/Swagger included)', skills.every(has), skills.filter((d) => !has(d)).join(','));
  const hrefs = await p.evaluate(() => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')));
  rec('primary email mailto', hrefs.includes('mailto:sowmiyak987@gmail.com'));
  rec('secondary email mailto', hrefs.includes('mailto:sowmiyak246@gmail.com'));
  rec('emails visible as text', has('sowmiyak987@gmail.com') && has('sowmiyak246@gmail.com'));
  rec('LinkedIn link', hrefs.includes('https://www.linkedin.com/in/sowmiya-krishnan-9b2a2a219'));
  rec('GitHub link', hrefs.some((h) => h && h.startsWith('https://github.com/Sowmiya-dev1')));
  rec('6+ years positioning', has('6+') && /UI design/i.test(text));
  rec('no phone / location', !/\+?\d[\d\s-]{8,}\d/.test(text.replace(/20\d\d/g, '')) && !/chennai|ooty|tamil nadu/i.test(text.replace(/Sivisoft[^\n]*|Shalomooty[^\n]*|Annamalai[^\n]*|Government Arts[^\n]*/gi, '')) , 'text scan (employer/institution locations excluded)');
  rec('phone not in html/meta/json-ld', !/\b\d{10}\b|\+91/.test(html));
  rec('client name not shown', !/denver/i.test(html));
  rec('forbidden strings absent (client, tool, phones, old figures)', !/nissan|car ?flow|carflow|9080730589|50,000|9486022164|9500824968|60%|follower growth|20% performance|90% response/i.test(html + text));
  rec('80% engagement shown on Shalomooty entry', has('80% increase in social media engagement'));
  rec('no coming-soon placeholder', !has('coming soon'));
  rec('GA tag present', html.includes('G-TLHMYK6PTK'));
  const h1 = await p.$$eval('h1', (h) => h.length);
  rec('single H1', h1 === 1);
  const sectionIds = await p.evaluate(() => [...document.querySelectorAll('main > * section, main section')].map((s) => s.id));
  rec('section order', ['home','about','experience','skills','projects','design','capabilities','education','contact'].every((id, i) => sectionIds.indexOf(id) === i || sectionIds.filter(Boolean).indexOf(id) === i), sectionIds.join(','));
  await p.close();
}

// 5. sections + blurred images in lightbox (thumbnail and full-size use the same blurred file)
{
  const p = await newPage(1440, 'dark');
  await scrollAll(p);
  for (const id of ['experience', 'projects', 'skills', 'design']) {
    const el = await p.$('#' + id);
    await el.screenshot({ path: path.join(OUT, `section-${id}-1440.png`) });
  }
  const blurred = ['Shalom Banner', 'Home Furnishings Banner', 'Craft Bazaar Poster', 'Winter Carnival Poster', 'Sanitizer Holder Post', 'Wall Hanging Post'];
  for (const title of blurred) {
    const thumbSrc = await p.evaluate((t) => { const c = [...document.querySelectorAll('app-design-card')].find((x) => x.textContent.includes(t)); const b = c.querySelector('button.thumb'); b.scrollIntoView({ block: 'center' }); return c.querySelector('img').getAttribute('src'); }, title);
    await sleep(300);
    await p.evaluate((t) => [...document.querySelectorAll('app-design-card')].find((x) => x.textContent.includes(t)).querySelector('button.thumb').click(), title);
    await sleep(900);
    const fullSrc = await p.$eval('app-lightbox img', (i) => i.getAttribute('src'));
    rec(`lightbox and thumbnail share one (blurred) file: ${title}`, thumbSrc === fullSrc, `${thumbSrc} | ${fullSrc}`);
    const slug = title.toLowerCase().replace(/[^a-z]+/g, '-');
    await p.screenshot({ path: path.join(OUT, `blur-lightbox-${slug}.png`) });
    await p.keyboard.press('Escape'); await sleep(300);
  }
  await p.close();
}
rec('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 5).join(' | '));
rec('no failed (>=400) requests', failedReqs.length === 0, [...new Set(failedReqs)].slice(0, 5).join(' | '));
await browser.close();
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} passed`);
