import { ReactNode } from 'react';
import './FeatureCard.css';

interface FeatureCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  delay?: number;
}

export default function FeatureCard({ title, description, icon, delay = 0 }: FeatureCardProps) {
  return (
    <div className={`feature-card card-premium fade-up`} style={{ animationDelay: `${delay}ms` }}>
      {icon && <div className="feature-icon-wrapper">{icon}</div>}
      <h3 className="feature-title">{title}</h3>
      {description && <p className="feature-desc">{description}</p>}
    </div>
  );
}
