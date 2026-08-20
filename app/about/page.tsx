import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTABanner from '@/components/CTABanner';
import { Target, Eye } from 'lucide-react';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About Us | OrderBuk Restaurant POS Software',
  description: 'Learn about OrderBuk, the company behind India\'s best Restaurant POS Software. Built to help Indian restaurants simplify operations through smart restaurant technology.',
  keywords: 'Restaurant POS software India, About OrderBuk, Restaurant technology company, Restaurant billing machine software',
  openGraph: {
    title: 'About OrderBuk | India\'s Best Restaurant POS Software',
    description: 'OrderBuk is built to help Indian restaurants simplify operations through smart, cloud-based restaurant technology.',
    type: 'website',
  }
};

export default function About() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.aboutHero}>
          <div className="container">
            <h1 className={`${styles.title} fade-up`}>About OrderBuk</h1>
            <p className={`${styles.subtitle} fade-up delay-100`}>
              OrderBuk is built to help Indian restaurants simplify operations through smart, cloud-based restaurant technology.
            </p>
          </div>
        </section>

        <section className="container">
          <div className={styles.missionVision}>
            <div className={`${styles.card} fade-up delay-200`}>
              <div className={styles.cardIcon}><Target size={36} /></div>
              <h2 className={styles.cardTitle}>Our Mission</h2>
              <p className={styles.cardText}>
                To provide the most affordable, fastest, and most reliable <strong>Restaurant POS Software in India</strong>. We believe that every restaurant, from a small food truck to a massive multi-branch fine dining establishment, deserves access to world-class <strong>Restaurant Management Software</strong>.
              </p>
            </div>
            
            <div className={`${styles.card} fade-up delay-300`}>
              <div className={styles.cardIcon}><Eye size={36} /></div>
              <h2 className={styles.cardTitle}>Our Vision</h2>
              <p className={styles.cardText}>
                To become the central operating system for all restaurants across India. By offering seamless <strong>GST Billing Software</strong>, integrated <strong>Kitchen Order Tickets</strong>, and intelligent <strong>Restaurant Inventory Management</strong>, we aim to eliminate the chaos of the hospitality industry so owners can focus on serving great food.
              </p>
            </div>
          </div>

          <div className={`${styles.whyChooseBlock} fade-up delay-400`}>
            <h2 className={styles.sectionTitle}>Why Thousands of Restaurants Choose OrderBuk</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureItem}>
                <h4>Made for Indian Restaurants</h4>
                <p>Built specifically to handle the unique workflows, tax structures, and high volumes of the Indian F&B sector.</p>
              </div>
              <div className={styles.featureItem}>
                <h4>Cloud-Based & Secure</h4>
                <p>100% cloud Restaurant POS software ensures your data is secure and accessible from anywhere, on any device.</p>
              </div>
              <div className={styles.featureItem}>
                <h4>Lightning Fast Billing</h4>
                <p>Replace your slow legacy restaurant billing machine software with our rapid digital billing system.</p>
              </div>
              <div className={styles.featureItem}>
                <h4>24x7 Support</h4>
                <p>We know restaurants don&apos;t sleep, and neither does our dedicated support team.</p>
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
