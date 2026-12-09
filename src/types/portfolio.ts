export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn';
  url: string;
  isPlaceholder: boolean;
  placeholderNote: string;
}

export interface AboutFeature {
  title: string;
  description: string;
  tag: string;
}

export interface SkillItem {
  name: string;
  context: string;
  categoryType: 'foundational' | 'interest';
}

export interface SkillCategory {
  id: string;
  title: string;
  badge: string;
  description: string;
  categoryType: 'foundational' | 'interest';
  items: SkillItem[];
}

export interface ProjectLink {
  url: string;
  isPlaceholder: boolean;
  placeholderLabel: string;
}

export interface ProjectDemoMetric {
  label: string;
  value: string;
  status: 'safe' | 'attention' | 'info';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  classification: string;
  description: string;
  highlights: string[];
  tags: string[];
  visualType: 'dementia-care' | 'threat-detection';
  disclaimer: string;
  previewSummary: string;
  demoMetrics: ProjectDemoMetric[];
  links: {
    github: ProjectLink;
    liveDemo: ProjectLink;
  };
}

export interface EducationEntry {
  id: string;
  institution: string;
  shortName: string;
  domain: string;
  location: string;
  programPlaceholder: string;
  durationPlaceholder: string;
  departmentPlaceholder: string;
  notes: string;
  isEditablePlaceholder: boolean;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  credentialId: string;
  assetPath: string;
  verificationUrl: string;
  isPlaceholder: boolean;
}

export interface ResumeConfig {
  heading: string;
  subtitle: string;
  filePath: string;
  fileName: string;
  isPlaceholder: boolean;
  lastUpdatedNote: string;
}
