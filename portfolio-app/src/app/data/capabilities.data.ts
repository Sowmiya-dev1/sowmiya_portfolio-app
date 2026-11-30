import { Capability } from '../core/models/models';

export const CAPABILITIES: readonly Capability[] = [
  { title: 'Responsive application development', icon: 'bi-phone', description: 'Interfaces that adapt to phones, tablets and desktops.' },
  { title: 'Reusable component development', icon: 'bi-puzzle', description: 'Shared building blocks that keep screens consistent.' },
  { title: 'REST API integration', icon: 'bi-plug', description: 'Connecting front-end screens to back-end services.' },
  { title: 'Dynamic forms', icon: 'bi-ui-checks', description: 'Forms built with Form.io, with validation.' },
  { title: 'Data tables', icon: 'bi-table', description: 'Interactive tables with sorting and filtering.' },
  { title: 'Search and filtering', icon: 'bi-funnel', description: 'Query-driven search backed by Elasticsearch.' },
  { title: 'Pagination', icon: 'bi-collection', description: 'Handling large result sets page by page.' },
  { title: 'Performance optimisation', icon: 'bi-speedometer2', description: 'Improving load time and query response.' },
  { title: 'Debugging', icon: 'bi-bug', description: 'Tracing and fixing UI issues reported by QA.' },
  { title: 'Application maintenance', icon: 'bi-tools', description: 'Keeping existing applications stable and up to date.' },
  { title: 'Multilingual interfaces', icon: 'bi-translate', description: 'Interfaces that support multiple languages, including right-to-left.' },
  { title: 'Enterprise workflows', icon: 'bi-diagram-2', description: 'Screens that support business processes end to end.' },
  { title: 'AI-assisted development', icon: 'bi-stars', description: 'Using AI tools to speed up drafting, review and learning.' },
];
