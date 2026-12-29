export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface NccCampEntry {
  id: string;
  title: string;
  badge: string;
  summary: string;
  focusAreas: string[];
  isPlaceholder?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "technical" | "soft";
  tag: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface MilestoneOrCert {
  id: string;
  title: string;
  kind: "achievement" | "certification";
  issuerOrContext: string;
  badge: string;
  description: string;
  isPlaceholder?: boolean;
}
