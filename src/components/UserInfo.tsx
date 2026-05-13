import { Card, Avatar } from 'antd';

interface Props {
  name: string;
  avatarUrl: string;
  htmlUrl: string;
  bio?: string;
  location?: string;
  company?: string;
}

export function UserInfo({ name, avatarUrl, htmlUrl, bio, location, company }: Props) {
  return (
    <Card className="user-info-card-horizontal">
      <div className="user-info-content">
        <a href={htmlUrl} target="_blank" rel="noopener noreferrer">
          <Avatar size={80} src={avatarUrl} className="user-info-avatar-horizontal" />
        </a>
        <div className="user-info-details">
          <h2 className="user-info-name-horizontal">{name}</h2>
          {bio && <p className="user-info-bio-horizontal">{bio}</p>}
          <div className="user-info-meta">
            {location && <span className="user-info-meta-item">📍 {location}</span>}
            {company && <span className="user-info-meta-item">🏢 {company}</span>}
          </div>
        </div>
      </div>
    </Card>
  );
}
