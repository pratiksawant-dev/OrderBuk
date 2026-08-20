'use client';

import { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import styles from './DemoPopup.module.css';

export default function DemoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the popup
    const hasSeenPopup = localStorage.getItem('orderbuk_demo_seen');
    
    if (!hasSeenPopup) {
      // Show popup after 3 seconds of landing
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('orderbuk_demo_seen', 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      closePopup();
    }, 2000);
  };

  return (
    <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`}>
      <div className={styles.modal}>
        <button onClick={closePopup} className={styles.closeButton} aria-label="Close">
          <X size={20} strokeWidth={2.5} />
        </button>

        <div className={styles.leftPanel}>
          <h2>Grow Your Restaurant Faster</h2>
          <p>Join thousands of restaurants upgrading their billing, KOT, and inventory with OrderBuk.</p>
          <ul className={styles.featureList}>
            <li><CheckCircle2 size={18} className={styles.check} /> 15-Day Free Trial</li>
            <li><CheckCircle2 size={18} className={styles.check} /> Zero Setup Cost</li>
            <li><CheckCircle2 size={18} className={styles.check} /> Free Onboarding Support</li>
          </ul>
        </div>

        <div className={styles.rightPanel}>
          {isSubmitted ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(34, 197, 94, 0.1)', color: '#22C55E', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#111827' }}>Demo Requested!</h3>
              <p style={{ color: '#6B7280' }}>Our team will contact you shortly to schedule your personalized demo.</p>
            </div>
          ) : (
            <>
              <h3>Book Your Free Demo</h3>
              <p>See exactly how OrderBuk fits your restaurant.</p>
              
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="demo-name">Full Name</label>
                  <input type="text" id="demo-name" className={styles.input} placeholder="Rahul Sharma" required />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="demo-phone">Phone Number</label>
                  <input type="tel" id="demo-phone" className={styles.input} placeholder="+91 98765 43210" required />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="demo-restaurant">Restaurant Name</label>
                  <input type="text" id="demo-restaurant" className={styles.input} placeholder="The Spice Route" required />
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Claim My Free Demo
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
