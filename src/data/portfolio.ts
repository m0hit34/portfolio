import {
  Server,
  Monitor,
  Cloud,
  Layers,
  Database,
  Shield,
  FlaskConical,
  Code2,
} from 'lucide-react';
import type React from 'react';
import data from './portfolio.json';

// ─── Icon lookup (string name → Lucide component) ────────────────────────────
// When adding a new skill category, import its icon above and add it here.

const iconMap: Record<string, React.ElementType> = {
  Server,
  Monitor,
  Cloud,
  Layers,
  Database,
  Shield,
  FlaskConical,
  Code2,
};

// ─── Types ────────────────────────────────────────────────────────────────────

export type SkillData = {
  name: string;
  confidence: number;
  years: string;
};

export type SkillCategory = {
  id: string;
  label: string;
  color: string;
  Icon: React.ElementType;
  skills: SkillData[];
};

export type ExperienceProject = {
  name: string;
  tags: string[];
  bullets: string[];
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets?: string[];
  projects?: ExperienceProject[];
};

export type PortfolioProject = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: string;
  metrics: string[];
};

// ─── Re-exports (pass-through from JSON) ─────────────────────────────────────

export const nav         = data.nav;
export const hero        = data.hero;
export const personal    = data.personal;
export const about       = data.about;
export const stats       = data.stats;
export const awards      = data.awards;
export const contact     = data.contact;
export const skillsSection     = data.skills;
export const projectsSection   = data.projects;
export const experienceSection = data.experience;

// ─── Typed arrays consumed by page.tsx and orbital-skills.tsx ────────────────

export const portfolioProjects: PortfolioProject[] = data.projects.items;

export const experience: ExperienceEntry[] = data.experience.items;

export const skillCategories: SkillCategory[] = data.skills.categories.map(
  (cat) => ({
    id:     cat.id,
    label:  cat.label,
    color:  cat.color,
    Icon:   iconMap[cat.icon] ?? Server,
    skills: cat.skills,
  }),
);
