import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../legal.module.css';

export const metadata = {
  title: 'Refund Policy - OrderBuk',
  description: 'Refund Policy for OrderBuk services.',
};

export default function RefundPolicy() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.legalHero}>
          <div className="container">
            <h1 className={styles.title}>Refund & Cancellation Policy</h1>
            <p>Last updated: October 2023</p>
          </div>
        </section>

        <section className={styles.legalContainer}>
          <h2>1. Cancellation</h2>
          <p>You can cancel your subscription at any time. Your access to the software will remain active until the end of your current billing cycle.</p>
          
          <h2>2. Refunds</h2>
          <p>We do not offer refunds for partial months of service or for unused time in an annual subscription. All charges are non-refundable unless otherwise required by law.</p>
          
          <h2>3. Exceptions</h2>
          <p>If you believe you have been billed in error, please contact our support team at support@orderbuk.com within 7 days of the charge for review.</p>
        </section>
      </main>

      <Footer />
    </>
  );
}
