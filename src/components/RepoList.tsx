import { Card, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { StarOutlined, ForkOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { Repo, TranslationKeys } from '@/types';
import { formatDate, formatNumber } from '@/services/github';

interface Props {
  repos: Repo[];
  t: TranslationKeys['repos'];
}

export function RepoList({ repos, t }: Props) {
  const columns: ColumnsType<Repo> = [
    {
      title: t.name,
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Repo) => (
        <a href={record.html_url} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      ),
    },
    {
      title: t.stars,
      dataIndex: 'stargazers_count',
      key: 'stars',
      align: 'center',
      render: (value: number) => (
        <span className="icon-wrapper">
          <StarOutlined className="icon-star" />
          {formatNumber(value)}
        </span>
      ),
    },
    {
      title: t.forks,
      dataIndex: 'forks_count',
      key: 'forks',
      align: 'center',
      render: (value: number) => (
        <span className="icon-wrapper">
          <ForkOutlined className="icon-fork" />
          {formatNumber(value)}
        </span>
      ),
    },
    {
      title: t.issues,
      dataIndex: 'open_issues_count',
      key: 'issues',
      align: 'center',
      render: (value: number) => (
        <span className="icon-wrapper">
          <ExclamationCircleOutlined className="icon-issue" />
          {formatNumber(value)}
        </span>
      ),
    },
    {
      title: t.language,
      dataIndex: 'language',
      key: 'language',
    },
    {
      title: t.updated,
      dataIndex: 'updated_at',
      key: 'updated',
      render: (value: string) => formatDate(value),
    },
  ];

  return (
    <Card title={t.title}>
      {repos.length === 0 ? (
        <div className="no-data-container">
          {t.noData}
        </div>
      ) : (
        <Table
          dataSource={repos}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 600 }}
        />
      )}
    </Card>
  );
}
