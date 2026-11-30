import { SkillGroup } from '../core/models/models';

// No percentages. Every icon is shown next to a visible text label.
// Icons: Bootstrap Icons class ('bi') or a local image ('img', path relative to the site root).
export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'Angular (17, 12)', icon: { kind: 'bi', src: 'bi-code-slash' } },
      { name: 'RxJS', icon: { kind: 'bi', src: 'bi-broadcast' } },
      { name: 'TypeScript', icon: { kind: 'bi', src: 'bi-filetype-tsx' } },
      { name: 'JavaScript', icon: { kind: 'bi', src: 'bi-filetype-js' } },
      { name: 'HTML5', icon: { kind: 'bi', src: 'bi-filetype-html' } },
      { name: 'CSS3', icon: { kind: 'bi', src: 'bi-filetype-css' } },
      { name: 'jQuery', icon: { kind: 'bi', src: 'bi-braces' } },
      { name: 'JSON', icon: { kind: 'bi', src: 'bi-filetype-json' } },
      { name: 'i18n (internationalization)', icon: { kind: 'bi', src: 'bi-translate' } },
      { name: 'Role-based rendering', icon: { kind: 'bi', src: 'bi-person-lock' } },
      { name: 'Dynamic UI rendering', icon: { kind: 'bi', src: 'bi-window-stack' } },
      { name: 'OnPush change detection', icon: { kind: 'bi', src: 'bi-lightning-charge' } },
      { name: 'Lazy loading', icon: { kind: 'bi', src: 'bi-hourglass-split' } },
      { name: 'HTTP interceptors', icon: { kind: 'bi', src: 'bi-arrow-left-right' } },
      { name: 'Route guards', icon: { kind: 'bi', src: 'bi-shield-check' } },
      { name: 'Reactive forms', icon: { kind: 'bi', src: 'bi-input-cursor-text' } },
    ],
  },
  {
    id: 'ui-frameworks',
    title: 'UI Frameworks',
    skills: [
      { name: 'Angular Material', icon: { kind: 'bi', src: 'bi-layout-wtf' } },
      { name: 'Bootstrap', icon: { kind: 'bi', src: 'bi-bootstrap' } },
      { name: 'PrimeFaces 13', icon: { kind: 'bi', src: 'bi-ui-checks-grid' }, label: 'Current exposure' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    note: 'Working and supporting knowledge',
    skills: [
      { name: 'Java', icon: { kind: 'bi', src: 'bi-cup-hot' }, label: 'Working knowledge' },
      { name: 'Spring Boot', icon: { kind: 'bi', src: 'bi-hdd-network' }, label: 'Working knowledge' },
      { name: 'REST APIs', icon: { kind: 'bi', src: 'bi-diagram-3' }, label: 'Working knowledge' },
    ],
  },
  {
    id: 'data-search',
    title: 'Data and Search',
    skills: [
      { name: 'Elasticsearch', icon: { kind: 'bi', src: 'bi-search' } },
      { name: 'Query DSL', icon: { kind: 'bi', src: 'bi-funnel' } },
      { name: 'Painless scripting', icon: { kind: 'bi', src: 'bi-terminal' } },
    ],
  },
  {
    id: 'charts-forms',
    title: 'Charts and Forms',
    skills: [
      { name: 'ECharts', icon: { kind: 'img', src: 'images/skills/echart.png' } },
      { name: 'Form.io', icon: { kind: 'img', src: 'images/skills/form_io.png' } },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', icon: { kind: 'bi', src: 'bi-git' } },
      { name: 'GitHub', icon: { kind: 'bi', src: 'bi-github' } },
      { name: 'Jenkins', icon: { kind: 'bi', src: 'bi-gear-wide-connected' } },
      { name: 'JIRA', icon: { kind: 'bi', src: 'bi-kanban' } },
      { name: 'Swagger', icon: { kind: 'bi', src: 'bi-file-earmark-code' } },
      { name: 'Bitbucket', icon: { kind: 'bi', src: 'bi-bucket' } },
      { name: 'Maven', icon: { kind: 'bi', src: 'bi-box-seam' } },
      { name: 'Postman', icon: { kind: 'bi', src: 'bi-send' } },
      { name: 'Oracle Cloud (CI/CD)', icon: { kind: 'bi', src: 'bi-cloud-arrow-up' } },
      { name: 'VS Code', icon: { kind: 'bi', src: 'bi-code-square' } },
      { name: 'IntelliJ IDEA', icon: { kind: 'bi', src: 'bi-terminal-fill' } },
      { name: 'Agile/Scrum', icon: { kind: 'bi', src: 'bi-arrow-repeat' } },
    ],
  },
  {
    id: 'testing',
    title: 'Testing and Validation',
    skills: [
      { name: 'Playwright', icon: { kind: 'bi', src: 'bi-play-circle' } },
      { name: 'Functional testing', icon: { kind: 'bi', src: 'bi-check2-square' } },
      { name: 'UI regression testing', icon: { kind: 'bi', src: 'bi-bug' } },
      { name: 'Cross-environment UI validation', icon: { kind: 'bi', src: 'bi-display' } },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    skills: [
      { name: 'UI Design', icon: { kind: 'bi', src: 'bi-palette' } },
      { name: 'Canva', icon: { kind: 'bi', src: 'bi-brush' } },
      { name: 'Photoshop', icon: { kind: 'bi', src: 'bi-image' } },
    ],
  },
  {
    id: 'ai',
    title: 'AI and Productivity',
    skills: [
      { name: 'Kiro AI', icon: { kind: 'bi', src: 'bi-robot' } },
      { name: 'AI-assisted coding', icon: { kind: 'bi', src: 'bi-stars' } },
      { name: 'AI-assisted debugging and code analysis', icon: { kind: 'bi', src: 'bi-search-heart' } },
      { name: 'AI-driven test workflows', icon: { kind: 'bi', src: 'bi-clipboard-check' } },
      { name: 'ChatGPT', icon: { kind: 'bi', src: 'bi-chat-dots' } },
      { name: 'Prompt engineering', icon: { kind: 'bi', src: 'bi-chat-square-text' } },
    ],
  },
];
