import { Profile } from '../core/models/models';

export const PROFILE: Profile = {
  name: 'Sowmiya Krishnan',
  roleLine: 'Software Developer | Angular Developer | Enterprise Application Development | UI Design',
  headline: 'Software developer and UI designer building enterprise web applications.',
  // CONTENT_TODO: confirm tagline wording.
  tagline:
    'I build enterprise web applications with Angular and design the interfaces they run on.',
  bio: [
    'A software developer with a UI design foundation, building enterprise and healthcare web applications with Angular, TypeScript and RxJS. I have worked on multi-region platforms for India, Saudi Arabia and Japan, including an asset management system for 1,000+ users across India and Saudi Arabia, and on runtime-configurable UIs that change features and layouts without redeployment.',
    'Day to day this means REST API integration, reactive forms, HTTP interceptors, route guards, and performance work with OnPush change detection, lazy loading and trackBy, plus Elasticsearch-backed search and data tables. I work in Agile/Scrum teams. My design background helps me deliver consistent, usable interfaces faster.',
    'I use Kiro AI for code analysis, debugging and QA workflows, and always review and refine the output myself. Known for adaptability and commitment to continuous learning.',
  ],
  facts: [
    '6+ years overall: UI design (about 2 years) + software development (4+ years)',
    'Angular: 3+ years',
    'Current exposure: PrimeFaces 13 and Java',
  ],
  avatar: {
    src: 'images/avatar/avataaars.png',
    alt: 'Illustrated avatar of Sowmiya Krishnan',
    width: 528,
    height: 560,
  },
  // CONTENT_TODO: confirm the final public URL (used for canonical and OG tags).
  siteUrl: 'https://sowmiya-dev1.github.io/sowmiya_portfolio/',
  resumePath: 'Sowmiya_Krishnan_Resume.pdf',
};
