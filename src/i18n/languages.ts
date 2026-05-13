import type { TranslationKeys, Language } from '@/types';

export const translations: Record<Language, TranslationKeys> = {
  'zh-CN': {
    header: {
      title: 'GitHub项目评分系统',
      subtitle: '输入GitHub用户名或仓库地址，分析项目指标',
    },
    search: {
      placeholder: '输入GitHub用户名或仓库地址（如：facebook/react）',
      button: '搜索',
    },
    stats: {
      repos: '仓库数',
      stars: 'Star数',
      forks: 'Fork数',
      watchers: '关注数',
    },
    language: {
      title: '语言分布',
    },
    repos: {
      title: '项目列表',
      noData: '暂无数据',
      name: '项目名称',
      stars: 'Stars',
      forks: 'Forks',
      issues: 'Issues',
      language: '语言',
      updated: '更新时间',
    },
    error: {
      invalidUrl: '请输入有效的GitHub用户名或仓库地址',
      fetchFailed: '获取数据失败，请稍后重试',
      noRepos: '该用户暂无公开仓库',
    },
  },
  'en-US': {
    header: {
      title: 'GitHub Project Analyzer',
      subtitle: 'Enter GitHub username or repo URL to analyze project metrics',
    },
    search: {
      placeholder: 'Enter GitHub username or repo URL (e.g., facebook/react)',
      button: 'Search',
    },
    stats: {
      repos: 'Repositories',
      stars: 'Stars',
      forks: 'Forks',
      watchers: 'Watchers',
    },
    language: {
      title: 'Language Distribution',
    },
    repos: {
      title: 'Repository List',
      noData: 'No data available',
      name: 'Repository',
      stars: 'Stars',
      forks: 'Forks',
      issues: 'Issues',
      language: 'Language',
      updated: 'Updated',
    },
    error: {
      invalidUrl: 'Please enter a valid GitHub username or repo URL',
      fetchFailed: 'Failed to fetch data, please try again later',
      noRepos: 'No public repositories found',
    },
  },
};

export const languageNames: Record<Language, string> = {
  'zh-CN': '中文',
  'en-US': 'English',
};
