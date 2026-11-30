import { Certificate, EducationEntry } from '../core/models/models';

export const EDUCATION: readonly EducationEntry[] = [
  {
    id: 'msc',
    degree: 'M.Sc Computer Science',
    institution: 'Annamalai University',
    period: '2023 – 2025',
    result: 'Completed',
  },
  {
    id: 'bsc',
    degree: 'B.Sc Mathematics',
    institution: 'Government Arts College, Ooty (Bharathiar University)',
    period: '2017 – 2020',
    result: 'First Class',
  },
];

export const CERTIFICATES: readonly Certificate[] = [
  {
    id: 'web-designing',
    title: 'Web Designing Training',
    detail: '3 months, grade A. Responsive and interactive web interfaces.',
  },
  {
    id: 'typewriting',
    title: 'Typewriting (Tamil and English)',
    detail: 'Senior Grade, First Class with Distinction.',
  },
];
