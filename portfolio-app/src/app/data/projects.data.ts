import { Project, Screenshot } from '../core/models/models';

const MOCKUP_CAPTION = 'Illustrative mockup, not a production screenshot';

const mockup = (src: string, alt: string): Screenshot => ({ src, alt, caption: MOCKUP_CAPTION, isMockup: true });

/*
 * HOW TO ADD REAL SCREENSHOTS LATER
 * 1. Put the image in public/images/projects/ (for example healthcare-1.webp).
 * 2. Add it to the project's `screenshots` array:
 *    { src: 'images/projects/healthcare-1.webp', alt: 'What the screen shows', caption: 'Short caption', isMockup: false }
 * 3. Remove the mockup entry once a real screenshot exists.
 * Never include real patient data or client names in a screenshot.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'healthcare-platform',
    title: 'Healthcare Management Platform',
    kind: 'professional',
    period: 'Mar 2023 – Aug 2024',
    status: 'complete',
    featured: true,
    summary:
      'A responsive healthcare web application with interactive data tables, tabbed patient record views and Elasticsearch-backed search.',
    overview:
      'A responsive, modular web interface for healthcare management, integrated with REST APIs for advanced querying.',
    contribution: [
      'Built interactive data tables handling 10,000+ records with filtering, sorting, pagination and inline editing for clinical staff supporting Revenue Cycle Management.',
      'Built tabbed views for patient medical records.',
      'Integrated REST APIs for advanced querying.',
      'Worked on Elasticsearch Query DSL, data indexing and cluster management.',
      'Used Painless scripting and runtime fields for complex patient and claims data search.',
      'Built a runtime-configurable UI so feature and layout changes need no redeployment.',
      'Collaborated with US client teams in Agile sprints.',
      'Handled shard management, cache tuning and efficient ingestion.',
      'Migrated the database from Cassandra to Elasticsearch using Java.',
    ],
    features: [
      'Interactive data tables for 10,000+ records with filtering, sorting, pagination and inline editing',
      'Tabbed views for patient medical records',
      'Responsive, modular UI',
      'REST API integration for advanced querying',
    ],
    tech: [
      'HTML5', 'CSS3', 'JavaScript', 'Angular 12', 'Angular Material', 'JSON', 'Bootstrap', 'jQuery',
      'Elasticsearch', 'Form.io', 'REST APIs', 'Java', 'Spring Boot',
    ],
    screenshots: [mockup('images/mockups/healthcare-mockup.svg', 'Generic wireframe of a filterable data table with tabs')],
    links: [],
  },
  {
    id: 'emerest',
    // CONTENT_TODO: title was decoded from the resume PDF, please confirm.
    title: 'Emerest',
    kind: 'professional',
    period: 'Aug 2022 – Mar 2023',
    status: 'complete',
    featured: true,
    summary:
      'UI issue resolution and feature work with dynamic tabs, filterable data tables and Apache ECharts visualisations.',
    contribution: [
      'Resolved UI issues reported by QA.',
      'Built dynamic tabs and optimised filterable data tables.',
      'Documented APIs with Swagger UI.',
      'Used GitHub, Jenkins CI and JIRA, and deployed to web servers.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Angular Material', 'JSON', 'Apache ECharts', 'Bootstrap', 'GitHub', 'Jenkins', 'JIRA', 'Swagger UI'],
    screenshots: [],
    links: [],
  },
  {
    id: 'service-application',
    // CONTENT_TODO: confirm title and wording.
    title: 'Service Application',
    kind: 'professional',
    period: 'Aug 2022 – Aug 2024',
    status: 'complete',
    featured: true,
    summary:
      'Dynamic forms and an in-app data management tool, built so users can update data without relying on the backend team.',
    contribution: [
      'Built dynamic Form.io forms with validation for collecting and managing vaccination, education and health-ministry details.',
      'Built a custom UI tool to create, edit and export column properties and dynamic data integrated with Elasticsearch indices.',
      'Reduced backend dependency by letting users update data tables and chart tooltips in the application.',
    ],
    tech: ['Form.io', 'Elasticsearch'],
    screenshots: [],
    links: [],
  },
  {
    id: 'asset-management',
    title: 'Enterprise Asset Management System',
    kind: 'professional',
    period: 'Mar 2025 – Jun 2026',
    status: 'complete',
    featured: true,
    summary:
      'A standalone Angular 17 enterprise application for asset lifecycle management, with multilingual and RTL support, an AI chatbot, reports and real-time dashboards, used across India and Saudi Arabia.',
    overview:
      'A multi-region Asset Management System (India and Saudi Arabia), designed and built from scratch as a standalone enterprise application. It serves 25 property controllers with full i18n localization and language switching, and includes an AI-powered chatbot for user assistance and query resolution.',
    contribution: [
      'Designed and built the standalone enterprise application from scratch.',
      'Integrated an AI-powered chatbot for user assistance and query resolution.',
      'Implemented i18n localization with language switching for users in India and Saudi Arabia.',
      'Built an end-to-end workflow timeline engine covering the asset lifecycle and cross-project integration.',
      'Built a reporting module with export and download.',
      'Built real-time ECharts dashboards with computed KPI metrics.',
      'Delivered a fully responsive UI (desktop, tablet and mobile) with OnPush change detection and a modular component architecture.',
    ],
    features: [
      'Asset lifecycle workflow timeline engine',
      'Cross-project integration',
      'Multilingual and RTL support with language switching',
      'AI-powered chatbot for user assistance',
      'Reports with export and download',
      'Real-time dashboards with computed KPI metrics',
      'Responsive layout for desktop, tablet and mobile',
    ],
    tech: ['Angular 17', 'TypeScript', 'RxJS', 'ECharts', 'i18n', 'Standalone components', 'OnPush', 'REST APIs'],
    // Real screenshots go here (see the note at the top of this file).
    screenshots: [mockup('images/mockups/asset-management-mockup.svg', 'Generic wireframe of a dashboard with cards and a list')],
    links: [],
  },
  {
    id: 'automotive-planning',
    title: 'Automotive Supply-Chain Planning Application',
    kind: 'professional',
    period: 'Jun 2026 – Present',
    status: 'in-progress',
    featured: true,
    summary:
      'Development work on an automotive supply-chain planning application, multi-region (India and Japan), with AI-assisted PrimeFaces front-end development, QA validation and troubleshooting.',
    overview:
      'A multi-region (India and Japan) automotive supply-chain planning application. My work is AI-assisted with Kiro AI, and every generated change is reviewed and refined against project requirements.',
    contribution: [
      'AI-assisted front-end development with PrimeFaces 13: improved screen layouts and reusable CSS components.',
      'Worked on resource-loading issues and consistent UI rendering across environments.',
      'QA and parity validation using AI-assisted Playwright runs.',
      'Upload and runtime troubleshooting through log and stack-trace analysis (Hibernate queries, Excel uploads, memory consumption, request limits and transaction timeouts). Confirmed query and upload-handling improvements are implemented, and proposed solutions are documented for issues still open.',
    ],
    tech: ['PrimeFaces 13', 'Java', 'CSS', 'Kiro AI', 'Playwright'],
    screenshots: [],
    links: [],
  },
  {
    id: 'digital-planner-engine',
    title: 'Planner Sheets Engine – Reusable Digital Planner Builder',
    kind: 'personal',
    status: 'in-progress',
    featured: true,
    summary:
      'A modular, configuration-driven Angular application for building customizable digital planners from reusable modules, with live preview and PDF and Excel export.',
    overview:
      'A personal product development project. Users create planner projects, select and configure reusable modules, organise multiple pages, customise themes and layouts, and preview the complete planner before exporting it as PDF and Excel files. Projects are saved in the browser with Local Storage and JSON import/export, so no backend is needed.',
    problem:
      'Creating different planner products normally means designing every page and component separately, which is repetitive manual work. The goal was to design once, reuse modules and generate multiple planner products from a common set of modules.',
    contribution: [
      'Developed a reusable module architecture for productivity, tracking and planning functionality.',
      'Implemented dynamic page and module management with configurable layouts and themes.',
      'Developed project save, duplicate, reopen and JSON import/export functionality.',
      'Integrated PDF and Excel generation for downloadable planner products.',
      'Implemented browser-based persistence without requiring backend infrastructure.',
    ],
    features: [
      'Project management: create, rename, save, duplicate and reopen planner projects',
      'Reusable module library for productivity, tracking and planning modules',
      'Page management: add, duplicate, delete and reorder planner pages',
      'Module configuration: customise module content and settings dynamically',
      'Layout management: arrange modules using different page layouts',
      'Theme customisation with predefined themes such as Blue/Indigo, Soft Peach and Professional',
      'Live preview of the complete planner with actual module content',
      'Local Storage persistence and JSON import/export of planner configurations',
      'PDF export and structured Excel export',
    ],
    tech: [
      'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'JSON', 'pdfmake', 'SheetJS (xlsx)',
      'Local Storage', 'Git', 'GitHub',
    ],
    // Real screenshots go here (see the note at the top of this file).
    screenshots: [mockup('images/mockups/planner-mockup.svg', 'Generic wireframe of a calendar grid and a PDF page')],
    links: [],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Website',
    kind: 'personal',
    period: 'Dec 2024 – Jan 2025',
    status: 'in-progress',
    featured: false,
    summary: 'A personal, work-in-progress online retail platform.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'Angular 19', 'TypeScript', 'Spring Boot', 'MySQL'],
    screenshots: [],
    links: [],
  },
  {
    id: 'portfolio-v2',
    title: 'Portfolio v2 (Angular 21)',
    kind: 'personal',
    status: 'complete',
    featured: false,
    summary: 'This site: a redesign of the original personal portfolio, rebuilt with Angular 21.',
    tech: ['Angular 21', 'TypeScript', 'SCSS', 'Bootstrap'],
    screenshots: [],
    links: [{ label: 'Original portfolio (v1)', url: 'https://sowmiya-dev1.github.io/sowmiya_portfolio' }],
  },
];
