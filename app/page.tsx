import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FeatureCard from '@/components/FeatureCard';
import CTABanner from '@/components/CTABanner';
import PricingCard from '@/components/PricingCard';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Best Restaurant POS Software in India | GST Billing Software | OrderBuk',
  description: 'Manage billing, tables, kitchen orders, inventory, and GST invoices with India\'s best Restaurant POS Software. Start your free 15-day trial with OrderBuk today.',
  keywords: 'Restaurant POS Software India, Restaurant Billing Software, GST Billing Software Restaurant, Cloud POS Software India, Restaurant Inventory Management Software',
  openGraph: {
    title: 'India\'s Best Restaurant POS & Billing Software | OrderBuk',
    description: 'Cloud-based Restaurant POS Software for fast GST billing, inventory, table management, and real-time reports.',
    type: 'website',
  }
};

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroContainer}`}>
            <div className={styles.heroLeft}>
              <h1 className={`${styles.heroTitle} fade-up`}>
                India&apos;s Best <span className={styles.highlight}>Restaurant POS</span> <br/>
                & Billing Software
              </h1>
              <p className={`${styles.heroDesc} fade-up delay-100`}>
                Manage billing, tables, kitchen orders, GST invoices, inventory, customer management and business reports from one powerful cloud-based Restaurant POS Software built for Indian restaurants.
              </p>
              <div className={`${styles.heroActions} fade-up delay-200`}>
                <Link href="/contact" className="btn btn-primary">Start Free 15-Day Trial</Link>
                <Link href="/contact" className="btn btn-outline">Book Free Live Demo</Link>
              </div>
              <p className="fade-up delay-300" style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                No Credit Card Required. Fast setup.
              </p>
            </div>
            
            <div className={`${styles.heroRight} fade-up delay-300`}>
              <div className={styles.mockupContainer}>
                {/* CSS Based Dashboard Mockup */}
                <div className={styles.dashboardMockup}>
                  <div className={styles.mockupHeader}>
                    <div className={styles.mockupLogo}></div>
                    <div className={styles.mockupSearch}></div>
                  </div>
                  <div className={styles.mockupBody}>
                    <div className={styles.mockupSidebar}></div>
                    <div className={styles.mockupContent}>
                      <div className={styles.mockupGrid}>
                        <div className={styles.mockupCard}>
                          <span className={styles.mockupTextSm}>Today&apos;s Revenue</span>
                          <span className={styles.mockupTextLg}>₹1,24,500</span>
                          <div className={styles.mockupChart}></div>
                        </div>
                        <div className={styles.mockupCard}>
                          <span className={styles.mockupTextSm}>Active Orders</span>
                          <span className={styles.mockupTextLg}>42</span>
                          <div className={styles.mockupBar}></div>
                        </div>
                      </div>
                      <div className={styles.mockupLargeCard}>
                        <div className={styles.mockupTable}></div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating Elements */}
                <div className={`${styles.floatingCard} ${styles.float1}`}>🧾 GST Invoice Ready</div>
                <div className={`${styles.floatingCard} ${styles.float2}`}>⚡ KOT Dispatched</div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className={styles.trustStrip}>
          <div className="container">
            <div className={styles.trustHeader}>
              <span className={styles.trustSubtitle}>TRUSTED BY 50+ RESTAURANTS, CAFÉS & CLOUD KITCHENS ACROSS INDIA</span>
            </div>
            <div className={styles.trustGrid}>
              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA1527" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className={styles.trustTextGroup}>
                  <h4>GST Ready Billing</h4>
                  <p>100% Tax Compliant</p>
                </div>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA1527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                  </svg>
                </div>
                <div className={styles.trustTextGroup}>
                  <h4>Cloud Restaurant POS</h4>
                  <p>Access Anywhere</p>
                </div>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA1527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </div>
                <div className={styles.trustTextGroup}>
                  <h4>Secure & Encrypted</h4>
                  <p>Bank-Grade Security</p>
                </div>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA1527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 22V12a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10"></path>
                    <path d="M18 10V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v6"></path>
                    <path d="M12 6h.01"></path>
                    <path d="M12 10h.01"></path>
                    <path d="M12 14h.01"></path>
                    <path d="M12 18h.01"></path>
                  </svg>
                </div>
                <div className={styles.trustTextGroup}>
                  <h4>Multi-Branch POS</h4>
                  <p>Chain Management</p>
                </div>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA1527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 6 2 18 2 18 9"></polyline>
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                    <rect x="6" y="14" width="12" height="8"></rect>
                  </svg>
                </div>
                <div className={styles.trustTextGroup}>
                  <h4>Thermal Printer Ready</h4>
                  <p>Fast KOT Receipts</p>
                </div>
              </div>

              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA1527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                    <line x1="2" y1="10" x2="22" y2="10"></line>
                  </svg>
                </div>
                <div className={styles.trustTextGroup}>
                  <h4>UPI & QR Payments</h4>
                  <p>Instant Settlements</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} fade-up`}>Why Choose OrderBuk</h2>
              <p className={`${styles.sectionDesc} fade-up delay-100`}>
                The complete Restaurant Management Software that empowers you to scale effortlessly.
              </p>
            </div>
            
            <div className={styles.featuresGrid}>
              <FeatureCard 
                title="Lightning Fast Billing" 
                description="Best restaurant billing software that generates GST invoices in seconds." 
                icon="⚡" delay={100} 
              />
              <FeatureCard 
                title="Table Management" 
                description="Smart table management software for dine-in restaurants to track occupancy." 
                icon="🪑" delay={200} 
              />
              <FeatureCard 
                title="Kitchen Order Ticket" 
                description="Real-time Kitchen Order Ticket software for restaurants to eliminate delays." 
                icon="👨‍🍳" delay={300} 
              />
              <FeatureCard 
                title="Inventory Management" 
                description="Restaurant inventory management software with low-stock alerts and tracking." 
                icon="📦" delay={400} 
              />
              <FeatureCard 
                title="Customer Management" 
                description="Restaurant CRM software for repeat customers, targeted offers, and loyalty." 
                icon="👥" delay={500} 
              />
              <FeatureCard 
                title="Reports & Analytics" 
                description="Restaurant sales reporting software with daily, weekly and monthly analytics." 
                icon="📊" delay={600} 
              />
              <FeatureCard 
                title="QR Ordering" 
                description="Restaurant POS software with QR menu ordering for faster table turnaround." 
                icon="📱" delay={700} 
              />
              <FeatureCard 
                title="Multi Branch Management" 
                description="Restaurant POS software with multi-branch support to control all outlets." 
                icon="🏢" delay={800} 
              />
            </div>
          </div>
        </section>

        {/* Dashboard Showcase */}
        <section className={styles.dashboardSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} fade-up`}>Powerful Restaurant POS Dashboard</h2>
              <p className={`${styles.sectionDesc} fade-up delay-100`}>
                Experience the ultimate restaurant analytics software. Monitor your restaurant inventory dashboard, active tables, and sales chart in real-time.
              </p>
            </div>
            <div className={`${styles.dashboardShowcase} fade-up delay-200`}>
              <div className={styles.dashWidget}>
                <h3>Today&apos;s Revenue</h3>
                <div className={styles.dashNumber}>₹45,200 <span className={styles.trendUp}>+12%</span></div>
                <div className={styles.dashGraph}></div>
              </div>
              <div className={styles.dashWidget}>
                <h3>Active Orders & Kitchen Queue</h3>
                <div className={styles.dashNumber}>24</div>
                <div className={styles.dashList}>
                  <div className={styles.dashListItem}>Table 12 - Preparing</div>
                  <div className={styles.dashListItem}>Takeaway #45 - Ready</div>
                  <div className={styles.dashListItem}>Zomato #92 - Dispatched</div>
                </div>
              </div>
              <div className={styles.dashWidget}>
                <h3>Payment Breakdown</h3>
                <div className={styles.dashList}>
                  <div className={styles.dashListItem}>UPI / QR <span>₹25,000</span></div>
                  <div className={styles.dashListItem}>Card <span>₹15,000</span></div>
                  <div className={styles.dashListItem}>Cash <span>₹5,200</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section id="industries" className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} fade-up`}>Built for Every Food Business</h2>
              <p className={`${styles.sectionDesc} fade-up delay-100`}>
                Whether you need Cafe POS Software or POS software for hotels and restaurants, OrderBuk is perfectly tailored.
              </p>
            </div>
            <div className={styles.industriesGrid}>
              <div className={styles.industryCard}><span>🍽️</span> Restaurant POS Software</div>
              <div className={styles.industryCard}><span>☕</span> Cafe POS Software</div>
              <div className={styles.industryCard}><span>🥐</span> Bakery POS Software</div>
              <div className={styles.industryCard}><span>🍔</span> QSR POS Software</div>
              <div className={styles.industryCard}><span>🛵</span> Cloud Kitchen POS Software</div>
              <div className={styles.industryCard}><span>🚚</span> Food Truck POS Software</div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} fade-up`}>Affordable Restaurant Billing Software</h2>
              <p className={`${styles.sectionDesc} fade-up delay-100`}>
                Experience India&apos;s best Restaurant POS Software free for 15 days. No setup cost.
              </p>
            </div>
            <div className={styles.pricingGrid}>
              <PricingCard 
                title="Starter" 
                price="₹499/mo" 
                features={['Affordable Restaurant Billing Software', 'GST Invoice Ready', 'Thermal Printer Ready', 'Email Support']} 
                delay={100} 
              />
              <PricingCard 
                title="Professional" 
                price="₹999/mo" 
                features={['Restaurant POS Software with Inventory', 'Kitchen Order Ticket (KOT)', 'Restaurant Sales Reports', 'QR Payment Ready']} 
                highlight={true} 
                delay={200} 
              />
              <PricingCard 
                title="Enterprise" 
                price="Custom" 
                features={['Multi Branch Management', 'Complete Restaurant Management', 'Custom Integrations', '24x7 Priority Support']} 
                delay={300} 
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className={styles.testimonialSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} fade-up`}>Trusted by Restaurant Owners</h2>
            </div>
            <div className={styles.testimonialGrid}>
              <div className={styles.testiCard}>
                <p>&quot;OrderBuk is the best restaurant billing software we&apos;ve used. Generating GST invoices is lightning fast, and it works perfectly for our cafe.&quot;</p>
                <div className={styles.testiAuthor}>
                  <div className={styles.avatar}></div>
                  <div>
                    <h4>Rahul Sharma</h4>
                    <span>Owner, The Spice Route</span>
                  </div>
                </div>
              </div>
              <div className={styles.testiCard}>
                <p>&quot;The restaurant inventory management software saved us from constant stockouts. The real-time reports on the cloud POS are incredible.&quot;</p>
                <div className={styles.testiAuthor}>
                  <div className={styles.avatar}></div>
                  <div>
                    <h4>Anjali Desai</h4>
                    <span>Founder, Cafe Bliss</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={`${styles.sectionTitle} fade-up`}>Frequently Asked Questions</h2>
            </div>
            <div className={styles.faqList}>
              <div className={styles.faqItem}>
                <h3>What is the best Restaurant POS Software in India?</h3>
                <p>OrderBuk is widely considered the best Restaurant POS Software in India due to its fast GST billing, cloud-based reporting, and easy-to-use interface designed specifically for Indian restaurants, cafes, and cloud kitchens.</p>
              </div>
              <div className={styles.faqItem}>
                <h3>Does OrderBuk support GST Billing?</h3>
                <p>Yes, OrderBuk is complete GST Billing Software for restaurants. You can generate perfectly formatted GST invoices and print them directly to your thermal printers.</p>
              </div>
              <div className={styles.faqItem}>
                <h3>Does OrderBuk support inventory management?</h3>
                <p>Absolutely. Our Restaurant Inventory Management Software tracks ingredients in real-time and provides low-stock alerts before you run out of essential items.</p>
              </div>
              <div className={styles.faqItem}>
                <h3>Can I manage multiple branches?</h3>
                <p>Yes! OrderBuk is built for multi-branch restaurant management. You can track sales, inventory, and staff across all your locations from a single dashboard.</p>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href="/faq" className="btn btn-outline">View All FAQs</Link>
            </div>
          </div>
        </section>

        <section className="cta-banner fade-up delay-200">
          <div className="container cta-container">
            <h2 className="cta-title">Ready to grow your restaurant with the best Restaurant POS Software in India?</h2>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary" style={{ background: 'white', color: '#EA1527' }}>Start your free trial today</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
