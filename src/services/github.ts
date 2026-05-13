import axios from 'axios';
import type { Repo, LanguageData } from '@/types';

const GITHUB_API = 'https://api.github.com';

let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1000;
let requestTimestamps: number[] = [];
const MAX_REQUESTS_PER_MINUTE = 30;

function sanitizeInput(input: string): string {
  if (!input) return '';
  let sanitized = input.trim();
  sanitized = sanitized.replace(/<[^>]*>/g, '');
  sanitized = sanitized.replace(/[\x00-\x1F\x7F]/g, '');
  if (sanitized.length > 200) {
    sanitized = sanitized.substring(0, 200);
  }
  return sanitized;
}

function isValidGitHubUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?$/;
  return usernameRegex.test(username) && username.length <= 39;
}

function isValidGitHubRepoName(repo: string): boolean {
  const repoRegex = /^[a-zA-Z0-9_.-]+$/;
  return repoRegex.test(repo) && repo.length <= 100;
}

async function checkRateLimit(): Promise<void> {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter(ts => now - ts < 60000);
  if (requestTimestamps.length >= MAX_REQUESTS_PER_MINUTE) {
    throw new Error('Rate limit exceeded');
  }
  const timeSinceLastRequest = now - lastRequestTime;
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest));
  }
  lastRequestTime = Date.now();
  requestTimestamps.push(lastRequestTime);
}

export function parseGitHubUrl(input: string): { type: 'user' | 'repo'; value: string } | null {
  const sanitized = sanitizeInput(input);
  if (!sanitized) return null;

  const urlRegex = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^\/\s]+)(?:\/([^\/\s#?]+))?/i;
  const urlMatch = sanitized.match(urlRegex);
  if (urlMatch) {
    const username = urlMatch[1];
    const repo = urlMatch[2];
    if (repo) {
      if (isValidGitHubUsername(username) && isValidGitHubRepoName(repo)) {
        return { type: 'repo', value: username + '/' + repo };
      }
    } else {
      if (isValidGitHubUsername(username)) {
        return { type: 'user', value: username };
      }
    }
  }

  const repoFormatRegex = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)\/([a-zA-Z0-9_.-]+)$/;
  const repoMatch = sanitized.match(repoFormatRegex);
  if (repoMatch) {
    if (isValidGitHubUsername(repoMatch[1]) && isValidGitHubRepoName(repoMatch[2])) {
      return { type: 'repo', value: repoMatch[1] + '/' + repoMatch[2] };
    }
  }

  if (isValidGitHubUsername(sanitized)) {
    return { type: 'user', value: sanitized };
  }

  return null;
}

export async function fetchUserRepos(username: string): Promise<Repo[]> {
  await checkRateLimit();
  if (!isValidGitHubUsername(username)) {
    throw new Error('Invalid username');
  }
  const response = await axios.get(GITHUB_API + '/users/' + encodeURIComponent(username) + '/repos', {
    params: { per_page: 100, sort: 'updated' },
    timeout: 10000,
  });
  return response.data;
}

export async function fetchRepo(fullName: string): Promise<Repo> {
  await checkRateLimit();
  const [username, repo] = fullName.split('/');
  if (!isValidGitHubUsername(username) || !isValidGitHubRepoName(repo)) {
    throw new Error('Invalid repository');
  }
  const response = await axios.get(GITHUB_API + '/repos/' + encodeURIComponent(username) + '/' + encodeURIComponent(repo), {
    timeout: 10000,
  });
  return response.data;
}

export async function fetchUserInfo(username: string) {
  await checkRateLimit();
  if (!isValidGitHubUsername(username)) {
    throw new Error('Invalid username');
  }
  const response = await axios.get(GITHUB_API + '/users/' + encodeURIComponent(username), {
    timeout: 10000,
  });
  return response.data;
}

export async function fetchRepoLanguages(owner: string, repo: string): Promise<Record<string, number>> {
  await checkRateLimit();
  if (!isValidGitHubUsername(owner) || !isValidGitHubRepoName(repo)) {
    return {};
  }
  try {
    const response = await axios.get(GITHUB_API + '/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo) + '/languages', {
      timeout: 10000,
    });
    return response.data;
  } catch {
    return {};
  }
}

export function calculateLanguageDistribution(languagesList: Record<string, number>[]): LanguageData[] {
  const languageMap = new Map<string, number>();
  
  languagesList.forEach(langs => {
    Object.entries(langs).forEach(([name, bytes]) => {
      languageMap.set(name, (languageMap.get(name) || 0) + bytes);
    });
  });

  const colors = [
    '#61dafb', '#7c3aed', '#f59e0b', '#10b981', '#ef4444',
    '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316'
  ];

  return Array.from(languageMap.entries())
    .map(([name, value], index) => ({
      name,
      value,
      color: colors[index % colors.length],
    }))
    .sort((a, b) => b.value - a.value);
}

export function calculateStats(repos: Repo[]) {
  return repos.reduce(
    (acc, repo) => ({
      totalRepos: acc.totalRepos + 1,
      totalStars: acc.totalStars + repo.stargazers_count,
      totalForks: acc.totalForks + repo.forks_count,
      totalWatchers: acc.totalWatchers + repo.watchers_count,
    }),
    { totalRepos: 0, totalStars: 0, totalForks: 0, totalWatchers: 0 }
  );
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}
