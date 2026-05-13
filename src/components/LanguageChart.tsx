import { Card } from 'antd';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { LanguageData, TranslationKeys } from '@/types';

interface Props {
  data: LanguageData[];
  t: TranslationKeys['language'];
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function LanguageChart({ data, t }: Props) {
  if (data.length === 0) {
    return (
      <Card title={t.title}>
        <div className="chart-no-data">
          {t.title} - {data.length}
        </div>
      </Card>
    );
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  const chartData = data.map(item => ({
    ...item,
    percentage: ((item.value / total) * 100).toFixed(2),
  }));

  return (
    <Card title={t.title}>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData} layout="vertical">
          <XAxis type="number" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
          <YAxis type="category" dataKey="name" width={100} />
          <Tooltip
            formatter={(value: string) => [`${value}%`, '占比']}
          />
          <Bar dataKey="percentage" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="language-legend">
        {chartData.map((item, index) => (
          <div key={index} className="language-item">
            <span className="language-color" style={{ backgroundColor: item.color }}></span>
            <span className="language-name">{item.name}</span>
            <span className="language-percent">{item.percentage}%</span>
            <span className="language-count">({formatBytes(item.value)})</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
