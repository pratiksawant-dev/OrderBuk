import Link from 'next/link';
import './CTABanner.css';

export default function CTABanner() {
  return (
    <section className="cta-banner fade-up delay-200">
      <div className="container cta-container">
        <h2 className="cta-title">Ready to Transform Your Restaurant?</h2>
        <p className="cta-subtitle">Join thousands of restaurants scaling their business.</p>
        <div className="cta-actions">
          <Link href="/contact" className="btn btn-primary">Start Free Trial</Link>
        </div>
      </div>
    </section>
  );
}
