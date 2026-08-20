'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
          <div className={`${styles.contactLayout} fade-up delay-200`}>
            
            {/* Left Column: Form */}
            <div className={styles.formCard}>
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
                    <input type="text" id="restaurantName" className={styles.formInput} required placeholder="e.g. The Spice Route" />
                  </div>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="ownerName">Owner Name</label>
                      <input type="text" id="ownerName" className={styles.formInput} required placeholder="e.g. Rahul Sharma" />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone">Phone Number</label>
                      <input type="tel" id="phone" className={styles.formInput} required placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" className={styles.formInput} required placeholder="you@restaurant.com" />
                  </div>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="city">City</label>
                      <input type="text" id="city" className={styles.formInput} required placeholder="e.g. Mumbai" />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="type">Restaurant Type</label>
                      <select id="type" className={styles.formSelect} required>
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
                  
                  <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                    Schedule Live Demo
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Image & Info */}
            <div className={styles.imageSection}>
              <div className={styles.imagePlaceholder} style={{ background: 'none', border: 'none' }}>
                <Image src="/Assets/Book a Free Demo.png" alt="Book a Free Demo" fill style={{objectFit: 'contain'}} />
              </div>

              <div className={styles.infoCards}>
                <div className={styles.infoBlock}>
                  <h3>Sales Inquiries</h3>
                  <p>Ready to upgrade your restaurant software?</p>
                  <a href="mailto:sales@orderbuk.com">sales@orderbuk.com</a>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
                
                <div className={styles.infoBlock}>
                  <h3>Support</h3>
                  <p>Need assistance with your POS?</p>
                  <a href="mailto:support@orderbuk.com">support@orderbuk.com</a>
                  <a href="tel:+919876543211">+91 98765 43211</a>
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
