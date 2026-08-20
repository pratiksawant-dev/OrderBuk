import Link from 'next/link';
import { Check } from 'lucide-react';
import './PricingCard.css';

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  highlight?: boolean;
  delay?: number;
}

export default function PricingCard({ title, price, features, highlight, delay = 0 }: PricingCardProps) {
  return (
    <div className={`pricing-card card-premium fade-up ${highlight ? 'highlight' : ''}`} style={{ animationDelay: `${delay}ms` }}>
      {highlight && <div className="pricing-badge">Most Popular</div>}
      <h3 className="pricing-title">{title}</h3>
      <div className="pricing-price">{price}</div>
      <ul className="pricing-features">
        {features.map((feature, idx) => (
          <li key={idx}>
            <span className="pricing-check"><Check size={14} strokeWidth={4} /></span> 
            <span className="pricing-text">{feature}</span>
          </li>
        ))}
      </ul>
      <Link href="/contact" className={`btn ${highlight ? 'btn-primary' : 'btn-outline'} pricing-btn`}>
        Book Demo
      </Link>
    </div>
  );
}
