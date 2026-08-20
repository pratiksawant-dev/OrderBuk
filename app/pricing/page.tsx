import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingCard from '@/components/PricingCard';
import CTABanner from '@/components/CTABanner';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Pricing | Affordable Restaurant Billing Software | OrderBuk',
  description: 'View pricing for OrderBuk. Affordable Restaurant Billing Software for small restaurants, cafes, and multi-location chains. Start your 15-day free trial.',
  keywords: 'Affordable restaurant billing software, Restaurant billing software for small business, Restaurant POS software price, Cloud POS pricing',
  openGraph: {
    title: 'OrderBuk Pricing | Restaurant POS Software',
    description: 'Experience India\'s best Restaurant POS Software free for 15 days. Flexible pricing for every restaurant size.',
    type: 'website',
  }
};

export default function Pricing() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.pricingHero}>
          <div className="container">
            <h1 className={`${styles.title} fade-up`}>Simple Pricing for Every Restaurant</h1>
            <p className={`${styles.subtitle} fade-up delay-100`}>
              Experience India&apos;s best Restaurant POS Software free for 15 days. No setup costs, no hidden fees.
            </p>
          </div>
        </section>

        <section className="container" style={{ marginBottom: '8rem' }}>
          <div className={styles.pricingGrid}>
            <div className="fade-up delay-200">
              <PricingCard 
                title="Starter" 
                price="₹499/mo" 
                features={[
                  'Affordable Restaurant Billing Software',
                  'GST Invoice Generation',
                  'Thermal Printer Ready',
                  'Basic Reports',
                  'Email Support'
                ]} 
              />
            </div>
            <div className="fade-up delay-300">
              <PricingCard 
                title="Professional" 
                price="₹999/mo" 
                features={[
                  'Restaurant POS Software with Inventory',
                  'Kitchen Order Ticket (KOT) System',
                  'Advanced Restaurant Sales Reports',
                  'Table Management Software',
                  'QR Menu Ordering & Payments',
                  'Multi User Management'
                ]} 
                highlight={true} 
              />
            </div>
            <div className="fade-up delay-400">
              <PricingCard 
                title="Enterprise" 
                price="Custom" 
                features={[
                  'Complete Restaurant Management Software',
                  'Multi-Location / Branch Support',
                  'Advanced Custom Integrations',
                  'Dedicated Account Manager',
                  '24x7 Priority Phone Support',
                  'Custom Staff Roles & Permissions'
                ]} 
              />
            </div>
          </div>
        </section>

        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
