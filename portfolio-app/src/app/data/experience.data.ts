import { ExperienceEntry } from '../core/models/models';

// Newest first. Dates are month-level from the resume (see CONTENT_TODO.md to verify).
export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: 'onward',
    role: 'Software Developer',
    company: 'Onward Technologies Ltd.',
    start: 'June 2026',
    end: 'Present',
    summary:
      'Development work on an automotive supply-chain planning application, multi-region (India and Japan), using AI-assisted engineering with Kiro AI and human review.',
    highlights: [
      'AI-assisted development and prompt engineering with Kiro AI to analyse complex enterprise codebases, trace workflows, identify dependencies and propose implementation approaches, reviewing and refining the generated changes against project requirements.',
      'Enterprise UI development with JSF/PrimeFaces 13: improved screen layouts, built reusable CSS components, and worked on resource-loading issues and consistent UI rendering across environments.',
      'AI-assisted debugging through log and stack-trace analysis (Hibernate queries, Excel uploads, memory consumption, request limits and transaction timeouts). Implemented confirmed query and upload-handling improvements and documented proposed solutions for the issues still open.',
      'AI-driven QA with Playwright to validate functionality and UI consistency across screens.',
    ],
    tech: ['PrimeFaces 13', 'Java', 'Kiro AI', 'Playwright', 'CSS'],
  },
  {
    id: 'tdit',
    role: 'Software Developer (Angular)',
    company: 'TDIT Solution Pvt. Ltd.',
    start: 'March 2025',
    end: 'June 2026',
    summary:
      'Asset Management System (AMS), multi-region (India and Saudi Arabia): designed and built a standalone enterprise application from scratch.',
    highlights: [
      'Integrated an AI-powered chatbot for user assistance and query resolution.',
      'Serves 25 property controllers across India and Saudi Arabia, with full i18n localization and language switching.',
      'Built an end-to-end workflow timeline engine covering the asset lifecycle, cross-project integration, and a reporting module with export and download.',
      'Built real-time ECharts dashboards with computed KPI metrics.',
      'Delivered a fully responsive UI (desktop, tablet and mobile) using OnPush change detection and a modular component architecture.',
    ],
    tech: ['Angular 17', 'TypeScript', 'RxJS', 'ECharts', 'i18n'],
  },
  {
    id: 'sivisoft',
    role: 'Software Developer (Angular)',
    company: 'Sivisoft Solutions Private Limited',
    start: 'June 2022',
    end: 'August 2024',
    summary:
      'Led development and maintenance of web applications and dynamic forms, and optimised user interfaces.',
    highlights: [
      'Created Form.io-based dynamic forms and Apache ECharts visualisations.',
      'Optimised Elasticsearch indexing and query performance, and managed clusters for high availability.',
      'Built responsive user interfaces with Angular Material.',
      'Built data tables handling 10,000+ records with filtering, sorting, pagination and inline editing for clinical staff supporting Revenue Cycle Management.',
      'Used Elasticsearch Query DSL, indexing and runtime fields for complex patient and claims data search.',
      'Built a runtime-configurable UI so feature and layout changes need no redeployment, and optimised rendering with OnPush.',
      'Collaborated with US client teams in Agile sprints.',
      'Unit-tested the application.',
    ],
    tech: [
      'Angular 12',
      'Angular Material',
      'TypeScript',
      'JavaScript',
      'Elasticsearch',
      'Form.io',
      'ECharts',
      'Bootstrap',
      'jQuery',
      'REST APIs',
      'Spring Boot',
      'Java',
      'Git/GitHub',
      'Jenkins',
      'JIRA',
      'Swagger',
    ],
  },
  {
    id: 'shalomooty',
    role: 'UI Designer and Social Media Curator',
    company: 'Shalomooty',
    start: 'June 2020',
    end: 'June 2022',
    summary:
      'Designed logos, banners, pamphlets and digital creatives, including social media assets.',
    highlights: [
      'Designed with Canva and Photoshop.',
      'Delivered an 80% increase in social media engagement through strategic design.',
    ],
    tech: ['Canva', 'Photoshop'],
    relatedLink: { label: 'See the design work', target: 'design' },
  },
];
