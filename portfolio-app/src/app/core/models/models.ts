/** Shared types for all data files in src/app/data. */

export interface NavItem {
  id: string;
  label: string;
}

export interface Profile {
  name: string;
  roleLine: string;
  headline: string;
  tagline: string;
  bio: string[];
  facts: string[];
  avatar: { src: string; alt: string; width: number; height: number };
  siteUrl: string;
  resumePath: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tech: string[];
  /** Section id to link to, for example 'design'. */
  relatedLink?: { label: string; target: string };
}

export type SkillLabel = 'Current exposure' | 'Working knowledge';

export interface SkillIcon {
  kind: 'bi' | 'img';
  /** Bootstrap Icons class (kind 'bi') or relative image path (kind 'img'). */
  src: string;
}

export interface Skill {
  name: string;
  icon: SkillIcon;
  label?: SkillLabel;
}

export interface SkillGroup {
  id: string;
  title: string;
  note?: string;
  skills: Skill[];
}

export type ProjectStatus = 'complete' | 'in-progress' | 'details-coming-soon';

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  /** true for illustrative mockups, false for real application screenshots. */
  isMockup: boolean;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  kind: 'professional' | 'personal';
  period?: string;
  status: ProjectStatus;
  featured: boolean;
  summary: string;
  overview?: string;
  problem?: string;
  contribution?: string[];
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  tech: string[];
  /** Real screenshots go here with isMockup: false. */
  screenshots: Screenshot[];
  links: ProjectLink[];
  /** Resume-stated metric, shown only with its exact context. */
  metricNote?: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  place?: string;
  period: string;
  result: string;
}

export interface Certificate {
  id: string;
  title: string;
  detail: string;
}

export type DesignCategory =
  | 'Branding'
  | 'Graphic Design'
  | 'Social Media'
  | 'Video'
  | 'UI/UX'
  | 'Website Design';

export interface DesignItem {
  id: string;
  title: string;
  category: DesignCategory;
  kind: 'image' | 'video';
  /** Full-size file shown in the lightbox (or the video file). */
  src: string;
  /** Gallery thumbnail. */
  thumb: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  tools?: string;
  relatedExperienceId?: string;
}

export interface ContactInfo {
  primaryEmail: string;
  secondaryEmail: string;
  linkedin: string;
  github: string;
  resumePath: string;
}

export interface Capability {
  title: string;
  description: string;
  icon: string;
}
