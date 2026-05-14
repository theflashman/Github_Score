import { useState, useEffect } from 'react';
import { Layout, Select, Spin, Alert, Row, Col } from 'antd';
import { GlobalOutlined } from '@ant-design/icons';
import type { Repo, Language } from '@/types';
import { translations, languageNames } from '@/i18n/languages';
import { SearchBar } from '@/components/SearchBar';
import { StatsCard } from '@/components/StatsCard';
import { LanguageChart } from '@/components/LanguageChart';
import { RepoList } from '@/components/RepoList';
import { UserInfo } from '@/components/UserInfo';
import {
  fetchUserRepos,
  fetchRepo,
  fetchUserInfo,
  fetchRepoLanguages,
  parseGitHubUrl,
  calculateLanguageDistribution,
  calculateStats,
} from '@/services/github';

const { Header, Content, Footer } = Layout;

const DEFAULT_TEST_URL = 'https://github.com/abhisheknaiidu/abhisheknaiidu';

declare const __DEV__: boolean | undefined;

export default function App() {
  const [language, setLanguage] = useState<Language>('zh-CN');
  const [repos, setRepos] = useState<Repo[]>([]);
  const [userInfo, setUserInfo] = useState<any>(null);
  const [languagesData, setLanguagesData] = useState<Record<string, number>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const t = translations[language];

  useEffect(() => {
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      handleSearch(DEFAULT_TEST_URL);
    }
  }, []);

  const handleSearch = async (input: string) => {
    setLoading(true);
    setError('');
    setRepos([]);
    setUserInfo(null);
    setLanguagesData([]);

    try {
      const parsed = parseGitHubUrl(input);
      if (!parsed) {
        setError(t.error.invalidUrl);
        return;
      }

      let fetchedRepos: Repo[];

      if (parsed.type === 'user') {
        const [userData, reposData] = await Promise.all([
          fetchUserInfo(parsed.value),
          fetchUserRepos(parsed.value),
        ]);
        setUserInfo(userData);
        fetchedRepos = reposData;
      } else {
        const repoData = await fetchRepo(parsed.value);
        const [userData] = await Promise.all([
          fetchUserInfo(parsed.value.split('/')[0]),
        ]);
        setUserInfo(userData);
        fetchedRepos = [repoData];
      }

      setRepos(fetchedRepos);

      const languagesPromises = fetchedRepos.map(repo =>
        fetchRepoLanguages(repo.owner.login, repo.name)
      );
      const languagesList = await Promise.all(languagesPromises);
      setLanguagesData(languagesList);

    } catch {
      setError(t.error.fetchFailed);
    } finally {
      setLoading(false);
    }
  };

  const stats = calculateStats(repos);
  const languageData = calculateLanguageDistribution(languagesData);

  return (
    <Layout>
      <Header className="ant-layout-header">
        <div className="header-wrapper">
          <div className="header-content">
            <h1 className="header-title">{t.header.title}</h1>
            <p className="header-subtitle">{t.header.subtitle}</p>
          </div>
          <Select
            value={language}
            onChange={(value) => setLanguage(value)}
            style={{ width: 120 }}
            prefix={<GlobalOutlined />}
            options={Object.entries(languageNames).map(([key, label]) => ({ value: key, label }))}
          />
        </div>
      </Header>

      <Content className="ant-layout-content">
        <div className="search-section">
          <SearchBar t={t.search} onSearch={handleSearch} />
        </div>

        {loading && (
          <div className="loading-container">
            <Spin size="large" />
          </div>
        )}
        {error && <Alert message={error} type="error" showIcon className="alert-wrapper" />}
        {repos.length > 0 && !loading && !error && (
          <>
            {userInfo && (
              <>
                <Row gutter={[16, 16]} className="user-info-row">
                  <Col xs={24}>
                    <UserInfo
                      name={userInfo.name}
                      avatarUrl={userInfo.avatar_url}
                      htmlUrl={userInfo.html_url}
                      bio={userInfo.bio}
                      location={userInfo.location}
                      company={userInfo.company}
                    />
                  </Col>
                </Row>
                <Row gutter={[16, 16]} className="stats-row">
                  <Col xs={24}>
                    <StatsCard stats={stats} t={t.stats} />
                  </Col>
                </Row>
              </>
            )}

            <Row gutter={[16, 16]} className="chart-row">
              <Col xs={24}>
                <LanguageChart data={languageData} t={t.language} />
              </Col>
            </Row>

            <Row gutter={[16, 16]} className="info-row">
              <Col xs={24} md={12}>
                <div className="info-card">
                  <h3 className="info-card-title">{t.stats.stars}</h3>
                  <div className="info-card-links-container">
                    {repos
                      .sort((a, b) => b.stargazers_count - a.stargazers_count)
                      .slice(0, 5)
                      .map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="info-card-link-blue"
                        >
                          {repo.name} ({repo.stargazers_count})
                        </a>
                      ))}
                  </div>
                </div>
              </Col>
              <Col xs={24} md={12}>
                <div className="info-card">
                  <h3 className="info-card-title">{t.repos.name}</h3>
                  <div className="info-card-links-container">
                    {repos
                      .slice(0, 5)
                      .map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="info-card-link-gray"
                        >
                          {repo.name}
                        </a>
                      ))}
                  </div>
                </div>
              </Col>
            </Row>

            <RepoList repos={repos} t={t.repos} />
          </>
        )}
      </Content>

      <Footer className="ant-layout-footer">
        GitHub Project Analyzer ©2024
      </Footer>
    </Layout>
  );
}