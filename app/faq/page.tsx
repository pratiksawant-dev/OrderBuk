'use client';

import { useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  const faqs = [
    {
      question: "What is the best Restaurant POS Software in India?",
      answer: "OrderBuk is widely considered the best Restaurant POS Software in India because it is built specifically for the Indian F&B sector. It offers fast GST billing, cloud-based reporting, inventory management, and an incredibly easy-to-use interface."
    },
    {
      question: "How does Restaurant Billing Software work?",
      answer: "Our Restaurant Billing Software runs on the cloud. Waiters or cashiers input orders into the POS system, which automatically calculates totals, applies relevant discounts, adds GST, and fires the order directly to the Kitchen Order Ticket (KOT) display. It then generates a printed or digital invoice instantly."
    },
    {
      question: "Does OrderBuk support GST Billing?",
      answer: "Yes, OrderBuk is complete GST Billing Software for restaurants. You can generate perfectly formatted GST invoices, track SGST and CGST separately, and export ready-made tax reports for your accountant."
    },
    {
      question: "Does OrderBuk support inventory management?",
      answer: "Absolutely. Our Restaurant Inventory Management Software tracks ingredients in real-time. Every time a dish is billed, the corresponding raw materials are automatically deducted from your stock. You also get low-stock alerts and purchase order management."
    },
    {
      question: "Can I manage multiple branches?",
      answer: "Yes! OrderBuk is built for Multi-Branch Restaurant Management. You can track sales, manage inventory, and standardize menus across all your franchise locations from a single centralized admin dashboard."
    },
    {
      question: "Does OrderBuk work for cafes?",
      answer: "Yes, OrderBuk is the perfect Cafe POS Software. We support quick-service modes, takeaway counters, custom modifiers (like 'Extra Shot of Espresso'), and loyalty programs that cafes rely on."
    },
    {
      question: "Does OrderBuk support cloud kitchens?",
      answer: "Yes, our Cloud Kitchen POS Software is highly optimized for delivery-only models. It integrates directly with major delivery aggregators so all your Swiggy/Zomato orders flow directly into one dashboard and KOT screen."
    },
    {
      question: "Can I print GST invoices using thermal printers?",
      answer: "Yes, OrderBuk is fully compatible with all standard USB, Bluetooth, and LAN Thermal Printers used in restaurants for both receipt printing and Kitchen Order Ticket (KOT) printing."
    }
  ];

  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.faqHero}>
          <div className="container">
            <h1 className={`${styles.title} fade-up`}>Frequently Asked Questions</h1>
            <p className={`${styles.subtitle} fade-up delay-100`}>
              Everything you need to know about India&apos;s best Restaurant POS Software.
            </p>
          </div>
        </section>

        <section className="container" style={{ marginBottom: '8rem' }}>
          <div className={styles.faqLayout}>
            
            {/* Left Column: FAQ List */}
            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`${styles.faqItem} fade-up`}
                  style={{ animationDelay: `${200 + (index * 50)}ms` }}
                >
                  <button 
                    className={styles.faqQuestion} 
                    onClick={() => toggleAccordion(index)}
                  >
                    {faq.question}
                    <span className={styles.faqIcon}>
                      {openIndex === index ? '−' : '+'}
                    </span>
                  </button>
                  <div 
                    className={styles.faqAnswer}
                    style={{ 
                      maxHeight: openIndex === index ? '200px' : '0',
                      padding: openIndex === index ? '0 2rem 2rem' : '0 2rem'
                    }}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Image Section */}
            <div className={`${styles.imageSection} fade-up delay-200`}>
              <div className={styles.imagePlaceholder} style={{ background: 'none', border: 'none', height: '300px' }}>
                <Image src="/Assets/Frequently Asked Questions.png" alt="Frequently Asked Questions" fill style={{objectFit: 'contain'}} />
              </div>
              <div className={styles.supportCard}>
                <h3>Still have questions?</h3>
                <p>Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.</p>
                <a href="/contact" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Contact Support</a>
              </div>
              <div className={styles.supportCard} style={{ marginTop: '1.5rem', background: 'rgba(234, 21, 39, 0.03)', borderColor: 'rgba(234, 21, 39, 0.1)' }}>
                <h3>Ready to Transform Your Restaurant?</h3>
                <p>Join thousands of top restaurants running their entire operations seamlessly on OrderBuk.</p>
                <a href="/contact" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Book Free Demo</a>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
