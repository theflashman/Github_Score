export interface Repo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
  open_issues_count: number;
  license: { name: string } | null;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
}

export interface LanguageData {
  name: string;
  value: number;
  color: string;
}

export interface Stats {
  totalRepos: number;
  totalStars: number;
  totalForks: number;
  totalWatchers: number;
}

export interface TranslationKeys {
  header: {
    title: string;
    subtitle: string;
  };
  search: {
    placeholder: string;
    button: string;
  };
  stats: {
    repos: string;
    stars: string;
    forks: string;
    watchers: string;
  };
  language: {
    title: string;
  };
  repos: {
    title: string;
    noData: string;
    name: string;
    stars: string;
    forks: string;
    issues: string;
    language: string;
    updated: string;
  };
  error: {
    invalidUrl: string;
    fetchFailed: string;
    noRepos: string;
  };
}

export type Language = 'zh-CN' | 'en-US';
