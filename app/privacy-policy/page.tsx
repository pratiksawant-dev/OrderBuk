import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../legal.module.css';

export const metadata = {
  title: 'Privacy Policy - OrderBuk',
  description: 'Privacy Policy for OrderBuk services.',
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.legalHero}>
          <div className="container">
            <h1 className={styles.title}>Privacy Policy</h1>
            <p>Last updated: October 2023</p>
          </div>
        </section>

        <section className={styles.legalContainer}>
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us when using OrderBuk, such as your name, contact details, restaurant information, and billing details.</p>
          
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, to process transactions, and to communicate with you.</p>
          
          <h2>3. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect the security of your personal information. However, please note that no electronic transmission over the internet can be entirely secure.</p>
          
          <h2>4. Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please contact us at support@orderbuk.com.</p>
        </section>
      </main>

      <Footer />
    </>
  );
}
