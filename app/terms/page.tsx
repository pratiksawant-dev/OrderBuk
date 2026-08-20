import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../legal.module.css';

export const metadata = {
  title: 'Terms & Conditions - OrderBuk',
  description: 'Terms and Conditions for using OrderBuk services.',
};

export default function Terms() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.legalHero}>
          <div className="container">
            <h1 className={styles.title}>Terms & Conditions</h1>
            <p>Last updated: October 2023</p>
          </div>
        </section>

        <section className={styles.legalContainer}>
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using OrderBuk, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our services.</p>
          
          <h2>2. Service Description</h2>
          <p>OrderBuk provides a cloud-based point-of-sale and restaurant management software for businesses in India. The features available depend on your subscription plan.</p>
          
          <h2>3. User Responsibilities</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
          
          <h2>4. Subscription and Billing</h2>
          <p>Subscription fees are billed in advance on a monthly or annual basis. You agree to pay all charges associated with your selected plan.</p>
        </section>
      </main>

      <Footer />
    </>
  );
}
