import { Card, Statistic, Row, Col } from 'antd';
import { FileTextOutlined, StarOutlined, ForkOutlined, EyeOutlined } from '@ant-design/icons';
import type { Stats, TranslationKeys } from '@/types';
import { formatNumber as formatNumberFn } from '@/services/github';
import type { Formatter } from 'antd/es/statistic/utils';

interface Props {
  stats: Stats;
  t: TranslationKeys['stats'];
}

export function StatsCard({ stats, t }: Props) {
  const formatValue: Formatter = (value) => formatNumberFn(value as number);

  const statItems = [
    {
      title: t.repos,
      value: stats.totalRepos,
      icon: FileTextOutlined,
      iconClass: 'stats-icon-file',
    },
    {
      title: t.stars,
      value: stats.totalStars,
      icon: StarOutlined,
      iconClass: 'stats-icon-star',
    },
    {
      title: t.forks,
      value: stats.totalForks,
      icon: ForkOutlined,
      iconClass: 'stats-icon-fork',
    },
    {
      title: t.watchers,
      value: stats.totalWatchers,
      icon: EyeOutlined,
      iconClass: 'stats-icon-eye',
    },
  ];

  return (
    <Card className="stats-card">
      <Row gutter={[16, 16]}>
        {statItems.map((item, index) => (
          <Col key={index} xs={12} sm={6}>
            <Statistic
              title={item.title}
              value={item.value}
              formatter={formatValue}
              prefix={<item.icon className={item.iconClass} />}
            />
          </Col>
        ))}
      </Row>
    </Card>
  );
}
