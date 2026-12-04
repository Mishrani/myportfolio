export type ProjectCategory =
  | 'All'
  | 'UI Architecture'
  | 'Performance'
  | 'Design Systems';

export interface ProjectLink {
  label: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface ProjectEntry {
  id: string;
  year: string;
  title: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  stack: string[];
  built: string;
  tradeoff: string;
  role: string;
  outcome: string;
  links: ProjectLink[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  location?: string;
  role: string;
  tenure: string;
  projectDetails: string;
  stack?: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  shortcut: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface StackRow {
  area: string;
  tools: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  company: string;
  location: string;
  origin: string;
  headline: string;
  intro: string;
  about: string[];
  stack: StackRow[];
  nav: NavItem[];
  contactLead: string;
  contacts: ContactLink[];
}
