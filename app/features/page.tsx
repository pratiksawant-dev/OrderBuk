import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTABanner from '@/components/CTABanner';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Restaurant Management Software Features | OrderBuk',
  description: 'Explore the features of OrderBuk, India\'s best Restaurant POS Software. Fast billing, inventory management, kitchen order tickets, and table management.',
  keywords: 'Restaurant Management Software, Restaurant KOT Software, Restaurant Inventory Management Software, Restaurant POS Billing System',
  openGraph: {
    title: 'OrderBuk Features | Restaurant POS Software',
    description: 'Discover how OrderBuk\'s cloud POS software can help you manage your restaurant operations effortlessly.',
    type: 'website',
  }
};

export default function Features() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.featuresHero}>
          <div className="container">
            <h1 className={`${styles.title} fade-up`}>Powerful Features for Modern Restaurants</h1>
            <p className={`${styles.subtitle} fade-up delay-100`}>
              Everything you need in a Restaurant Management Software. Designed to simplify your operations, increase speed, and grow your revenue.
            </p>
          </div>
        </section>

        <section className="container">
          <div className={styles.featuresList}>
            <div className={`${styles.featureRow} fade-up delay-200`}>
              <div className={styles.featureImage}>⚡</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Restaurant Billing Software</h2>
                <p className={styles.featureDesc}>
                  The best Restaurant Billing Software with GST Invoice generation in seconds. Effortlessly handle split bills, discount management, QR Payments, and full Thermal Printer support for both dine-in and takeaway orders.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>🪑</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Restaurant Table Management</h2>
                <p className={styles.featureDesc}>
                  Smart Restaurant Table Management Software to visualize your entire floor plan. Easily manage reservations, track occupied tables, handle instant table transfers, and merge tables for large groups seamlessly.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>👨‍🍳</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Kitchen Order Ticket (KOT)</h2>
                <p className={styles.featureDesc}>
                  Eliminate delays with our Real-time Restaurant KOT Software. Orders are fired directly to the live kitchen display system. Track preparation times and ensure every order is dispatched hot and fast.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>📦</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Inventory Management</h2>
                <p className={styles.featureDesc}>
                  Never run out of stock with our powerful Restaurant Inventory Software. Includes granular ingredient tracking, automated low-stock alerts, supplier management, and instant purchase order generation.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>👥</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Customer Management (CRM)</h2>
                <p className={styles.featureDesc}>
                  Build lasting relationships with built-in Restaurant CRM. Access detailed customer history, track repeat visits, and deploy personalized loyalty programs to turn first-time visitors into regulars.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>📊</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Reports & Analytics</h2>
                <p className={styles.featureDesc}>
                  Make data-driven decisions with advanced Restaurant Sales Analytics Software. Access real-time payment breakdowns, detailed inventory reports, and staff performance metrics directly from the cloud POS dashboard.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>📱</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>QR Menu Ordering</h2>
                <p className={styles.featureDesc}>
                  Speed up service with integrated QR Ordering. Customers can scan a code at their table, browse your digital menu, place their orders, and complete QR payments without waiting for a waiter.
                </p>
              </div>
            </div>

            <div className={`${styles.featureRow} fade-up`}>
              <div className={styles.featureImage}>🏢</div>
              <div className={styles.featureContent}>
                <h2 className={styles.featureTitle}>Multi Branch Management</h2>
                <p className={styles.featureDesc}>
                  Scaling up? Our Restaurant POS Software supports complete Multi-Branch Management. Control menus, track inventory, and analyze sales across all your locations from a single centralized dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
