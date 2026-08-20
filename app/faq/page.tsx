'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTABanner from '@/components/CTABanner';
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
          <div className={styles.faqContainer}>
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
        </section>

        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
