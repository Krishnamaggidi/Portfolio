// Core types for the Cloud SOC Portfolio

export interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  architecture: string;
  infrastructure: string;
  cicd: string;
  security: string;
  challenges: string;
  results: string;
  metrics: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  thumbnail: string;
  category: 'cloud' | 'devops' | 'security' | 'platform';
  tags: ('cloud' | 'devops' | 'security' | 'platform')[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number; // 1-100
  icon?: string;
}

export type SkillCategory =
  | 'cloud'
  | 'devops'
  | 'security'
  | 'containers'
  | 'programming'
  | 'monitoring'
  | 'networking';

export interface ExperienceMetric {
  label: string;
  value: string;
  delta?: 'up' | 'down' | 'neutral';
}

export interface ExperienceHighlight {
  title: string;
  body: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  /** Narrative chapter label, e.g. "01 · Foundations" */
  chapter: string;
  /** One-line story hook shown as the card's eyebrow */
  tagline: string;
  /** 2–3 sentence summary of the chapter */
  description: string;
  achievements: string[];
  metrics: ExperienceMetric[];
  techStack: string[];
  /** Expandable detail sections (problem / approach / impact) */
  highlights: ExperienceHighlight[];
  accent: 'blue' | 'purple' | 'cyan' | 'emerald' | 'orange';
  logo: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiry?: string;
  credentialId: string;
  verificationUrl: string;
  icon?: string;
  category: string;
}

export interface MetricCard {
  id: string;
  label: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  icon: React.ReactNode;
  color: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  duration?: string;
  logs?: string[];
  icon: React.ReactNode;
}

export interface SecurityMetric {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  category: string;
  issues: number;
  trend: 'up' | 'down';
}

export interface AttackData {
  id: string;
  sourceCountry: string;
  targetCountry: string;
  attackType: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  blocked: boolean;
}

export interface KubernetesNode {
  id: string;
  name: string;
  status: 'ready' | 'not-ready' | 'unknown';
  cpu: number;
  memory: number;
  pods: number;
  maxPods: number;
  role: 'master' | 'worker';
}

export interface KubernetesPod {
  id: string;
  name: string;
  namespace: string;
  status: 'running' | 'pending' | 'failed' | 'unknown';
  restarts: number;
  cpu: number;
  memory: number;
  ready: boolean;
}

export interface CloudCost {
  provider: 'aws' | 'azure' | 'gcp';
  total: number;
  compute: number;
  storage: number;
  networking: number;
  dataTransfer: number;
  services: {
    name: string;
    cost: number;
  }[];
}

export interface Incident {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'detection' | 'alert' | 'investigation' | 'containment' | 'remediation' | 'recovery' | 'resolved';
  timestamp: Date;
  duration: string;
  description: string;
  timeline: {
    status: string;
    timestamp: Date;
    description: string;
  }[];
}

export interface GitHubStats {
  stars: number;
  followers: number;
  following: number;
  publicRepos: number;
  contributions: number;
  streak: number;
}

export interface GitHubRepo {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
}

export interface TerminalCommand {
  name: string;
  description: string;
  usage: string;
}

export interface TerminalOutput {
  type: 'input' | 'output' | 'error' | 'success';
  content: string;
}