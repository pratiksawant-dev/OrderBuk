'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.contactHero}>
          <div className="container">
            <h1 className={`${styles.title} fade-up`}>Book a Free Demo</h1>
            <p className={`${styles.subtitle} fade-up delay-100`}>
              Book a free demo of India&apos;s best Restaurant POS Software. See how we can transform your operations today.
            </p>
          </div>
        </section>

        <section className="container" style={{ marginBottom: '8rem' }}>
          <div className={`${styles.contactContainer} fade-up delay-200`}>
            
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Request Your Demo</h2>
              
              {submitted ? (
                <div className={styles.successMessage}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Request Received!</h3>
                  <p>Our restaurant experts will contact you shortly to schedule your personalized demo.</p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formGroup}>
                    <label htmlFor="restaurantName">Restaurant Name</label>
                    <input type="text" id="restaurantName" required placeholder="e.g. The Spice Route" />
                  </div>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="ownerName">Owner Name</label>
                      <input type="text" id="ownerName" required placeholder="e.g. Rahul Sharma" />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone">Phone Number</label>
                      <input type="tel" id="phone" required placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" required placeholder="you@restaurant.com" />
                  </div>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="city">City</label>
                      <input type="text" id="city" required placeholder="e.g. Mumbai" />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="type">Restaurant Type</label>
                      <select id="type" required>
                        <option value="">Select Type...</option>
                        <option value="fine-dine">Fine Dine Restaurant</option>
                        <option value="cafe">Cafe / Coffee Shop</option>
                        <option value="cloud-kitchen">Cloud Kitchen</option>
                        <option value="qsr">QSR / Fast Food</option>
                        <option value="bakery">Bakery</option>
                        <option value="food-truck">Food Truck</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                    Schedule Live Demo
                  </button>
                </form>
              )}
            </div>

            <div className={styles.infoSection}>
              <div className={styles.infoBlock}>
                <h3>Sales Inquiries</h3>
                <p>Ready to upgrade your restaurant billing software?</p>
                <a href="mailto:sales@orderbuk.com">sales@orderbuk.com</a>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </div>
              
              <div className={styles.infoBlock}>
                <h3>Support</h3>
                <p>Current customer needing assistance with your POS?</p>
                <a href="mailto:support@orderbuk.com">support@orderbuk.com</a>
                <a href="tel:+919876543211">+91 98765 43211</a>
              </div>
              
              <div className={styles.whatsappCard}>
                <div className={styles.waIcon}>📱</div>
                <div>
                  <h4>Chat on WhatsApp</h4>
                  <p>Get instant answers from our sales team.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
