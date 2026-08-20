import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Zap, Armchair, ChefHat, Package, Users, BarChart3, QrCode, Building2, TrendingUp, Clock, CreditCard, Utensils, CheckCircle2, Truck, Activity, Coffee, Cake, Store, Cloud, Star, Quote } from 'lucide-react';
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
                <div className={styles.imageMockup}>
                  <Image 
                    src="/images/Image1.png"
                    alt="OrderBuk POS Dashboard"
                    width={800}
                    height={600}
                    className={styles.heroImage}
                    priority
                  />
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
        <section id="features" className={`${styles.section} ${styles.featuresSection}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={`${styles.sectionBadge} fade-up`}>POWERFUL FEATURES</span>
              <h2 className={`${styles.sectionTitle} fade-up delay-100`}>Why Choose <span className={styles.highlight}>OrderBuk</span></h2>
              <p className={`${styles.sectionDesc} fade-up delay-200`}>
                The complete Restaurant Management Software that empowers you to scale effortlessly.
              </p>
            </div>
            
            <div className={styles.featuresGrid}>
              <FeatureCard 
                title="Lightning Fast Billing" 
                description="Best restaurant billing software that generates GST invoices in seconds." 
                icon={<Zap size={28} strokeWidth={2} />} delay={100} 
              />
              <FeatureCard 
                title="Table Management" 
                description="Smart table management software for dine-in restaurants to track occupancy." 
                icon={<Armchair size={28} strokeWidth={2} />} delay={200} 
              />
              <FeatureCard 
                title="Kitchen Order Ticket" 
                description="Real-time Kitchen Order Ticket software for restaurants to eliminate delays." 
                icon={<ChefHat size={28} strokeWidth={2} />} delay={300} 
              />
              <FeatureCard 
                title="Inventory Management" 
                description="Restaurant inventory management software with low-stock alerts and tracking." 
                icon={<Package size={28} strokeWidth={2} />} delay={400} 
              />
              <FeatureCard 
                title="Customer Management" 
                description="Restaurant CRM software for repeat customers, targeted offers, and loyalty." 
                icon={<Users size={28} strokeWidth={2} />} delay={500} 
              />
              <FeatureCard 
                title="Reports & Analytics" 
                description="Restaurant sales reporting software with daily, weekly and monthly analytics." 
                icon={<BarChart3 size={28} strokeWidth={2} />} delay={600} 
              />
              <FeatureCard 
                title="QR Ordering" 
                description="Restaurant POS software with QR menu ordering for faster table turnaround." 
                icon={<QrCode size={28} strokeWidth={2} />} delay={700} 
              />
              <FeatureCard 
                title="Multi Branch Management" 
                description="Restaurant POS software with multi-branch support to control all outlets." 
                icon={<Building2 size={28} strokeWidth={2} />} delay={800} 
              />
            </div>
          </div>
        </section>

        {/* Dashboard Showcase */}
        <section className={`${styles.section} ${styles.dashboardSection}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={`${styles.sectionBadge} fade-up`}>LIVE ANALYTICS</span>
              <h2 className={`${styles.sectionTitle} fade-up`}>Powerful Restaurant POS Dashboard</h2>
              <p className={`${styles.sectionDesc} fade-up delay-100`}>
                Experience the ultimate restaurant analytics software. Monitor your restaurant inventory dashboard, active tables, and sales chart in real-time.
              </p>
            </div>
            
            <div className={`${styles.dashboardAppWindow} fade-up delay-200`}>
              <div className={styles.appHeader}>
                <div className={styles.appDots}>
                  <span className={styles.dotRed}></span>
                  <span className={styles.dotYellow}></span>
                  <span className={styles.dotGreen}></span>
                </div>
                <div className={styles.appTitle}>OrderBuk Analytics - admin.orderbuk.com</div>
              </div>
              
              <div className={styles.dashboardShowcase}>
                {/* Revenue Widget */}
                <div className={styles.dashWidget}>
                  <div className={styles.widgetHeader}>
                    <div className={styles.widgetIcon}><TrendingUp size={20} /></div>
                    <h3>Today&apos;s Revenue</h3>
                  </div>
                  <div className={styles.dashNumber}>₹45,200 <span className={styles.trendUp}>+12.5%</span></div>
                  <div className={styles.dashGraph}>
                    <svg viewBox="0 0 100 30" className={styles.sparkline}>
                      <path d="M0,30 L10,25 L20,28 L30,15 L40,18 L50,8 L60,12 L70,5 L80,10 L90,2 L100,5" fill="none" stroke="#EA1527" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M0,30 L10,25 L20,28 L30,15 L40,18 L50,8 L60,12 L70,5 L80,10 L90,2 L100,5 L100,30 L0,30 Z" fill="url(#gradient)" stroke="none" opacity="0.2"/>
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#EA1527" />
                          <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>

                {/* Orders Widget */}
                <div className={styles.dashWidget}>
                  <div className={styles.widgetHeader}>
                    <div className={styles.widgetIcon}><Activity size={20} /></div>
                    <h3>Recent Orders</h3>
                  </div>
                  <div className={styles.dashNumber}>142 <span className={styles.subtext}>Total Orders Today</span></div>
                  <div className={styles.dashList}>
                    <div className={styles.dashListItem}>
                      <div className={styles.orderInfo}>
                        <Utensils size={14} className={styles.orderIcon} />
                        <span>Table 12</span>
                      </div>
                      <span className={styles.badgeWarning}>Preparing</span>
                    </div>
                    <div className={styles.dashListItem}>
                      <div className={styles.orderInfo}>
                        <Package size={14} className={styles.orderIcon} />
                        <span>Takeaway #45</span>
                      </div>
                      <span className={styles.badgeSuccess}>Ready</span>
                    </div>
                    <div className={styles.dashListItem}>
                      <div className={styles.orderInfo}>
                        <Truck size={14} className={styles.orderIcon} />
                        <span>Delivery #92</span>
                      </div>
                      <span className={styles.badgeInfo}>Dispatched</span>
                    </div>
                  </div>
                </div>

                {/* Payments Widget */}
                <div className={styles.dashWidget}>
                  <div className={styles.widgetHeader}>
                    <div className={styles.widgetIcon}><CreditCard size={20} /></div>
                    <h3>Payment Breakdown</h3>
                  </div>
                  <div className={styles.progressContainer}>
                    <div className={styles.progressBar} style={{ width: '55%', background: '#3B82F6' }}></div>
                    <div className={styles.progressBar} style={{ width: '33%', background: '#8B5CF6' }}></div>
                    <div className={styles.progressBar} style={{ width: '12%', background: '#10B981' }}></div>
                  </div>
                  <div className={styles.dashList}>
                    <div className={styles.dashListItem}>
                      <div className={styles.paymentType}>
                        <span className={styles.legendDot} style={{ background: '#3B82F6' }}></span> UPI / QR
                      </div>
                      <span className={styles.paymentAmount}>₹25,000</span>
                    </div>
                    <div className={styles.dashListItem}>
                      <div className={styles.paymentType}>
                        <span className={styles.legendDot} style={{ background: '#8B5CF6' }}></span> Card
                      </div>
                      <span className={styles.paymentAmount}>₹15,000</span>
                    </div>
                    <div className={styles.dashListItem}>
                      <div className={styles.paymentType}>
                        <span className={styles.legendDot} style={{ background: '#10B981' }}></span> Cash
                      </div>
                      <span className={styles.paymentAmount}>₹5,200</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries */}
        <section id="industries" className={`${styles.section} ${styles.industriesSection}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={`${styles.sectionBadge} fade-up`}>TAILORED SOLUTIONS</span>
              <h2 className={`${styles.sectionTitle} fade-up delay-100`}>Built for Every Food Business</h2>
              <p className={`${styles.sectionDesc} fade-up delay-200`}>
                Whether you need Cafe POS Software or POS software for hotels and restaurants, OrderBuk is perfectly tailored to your workflow.
              </p>
            </div>
            <div className={`${styles.industriesGrid} fade-up delay-300`}>
              
              <div className={styles.industryCard}>
                <div className={styles.industryImage}>
                  <Image src="/Assets/Restaurant POS.png" alt="Restaurant POS" fill style={{objectFit: 'contain', padding: '0.5rem'}} />
                </div>
                <div className={styles.industryContent}>
                  <h3>Restaurant POS</h3>
                  <p>Manage dine-in orders, real-time table tracking, and staff operations seamlessly.</p>
                </div>
              </div>

              <div className={styles.industryCard}>
                <div className={styles.industryImage}>
                  <Image src="/Assets/Cafe POS Software.png" alt="Cafe POS Software" fill style={{objectFit: 'contain', padding: '0.5rem'}} />
                </div>
                <div className={styles.industryContent}>
                  <h3>Cafe POS Software</h3>
                  <p>Lightning-fast billing, inventory for perishables, and customer loyalty tools.</p>
                </div>
              </div>

              <div className={styles.industryCard}>
                <div className={styles.industryImage}>
                  <Image src="/Assets/Bakery POS Software.png" alt="Bakery POS Software" fill style={{objectFit: 'contain', padding: '0.5rem'}} />
                </div>
                <div className={styles.industryContent}>
                  <h3>Bakery POS Software</h3>
                  <p>Pre-order management, expiry tracking, and custom cake order workflows.</p>
                </div>
              </div>

              <div className={styles.industryCard}>
                <div className={styles.industryImage}>
                  <Image src="/Assets/QSR POS Software.png" alt="QSR POS Software" fill style={{objectFit: 'contain', padding: '0.5rem'}} />
                </div>
                <div className={styles.industryContent}>
                  <h3>QSR POS Software</h3>
                  <p>High-volume billing, real-time KOT displays, and self-serve QR ordering.</p>
                </div>
              </div>

              <div className={styles.industryCard}>
                <div className={styles.industryImage}>
                  <Image src="/Assets/Cloud Kitchen POS.png" alt="Cloud Kitchen POS" fill style={{objectFit: 'contain', padding: '0.5rem'}} />
                </div>
                <div className={styles.industryContent}>
                  <h3>Cloud Kitchen POS</h3>
                  <p>Multi-brand support, food aggregator integrations, and precise delivery tracking.</p>
                </div>
              </div>

              <div className={styles.industryCard}>
                <div className={styles.industryImage}>
                  <Image src="/Assets/FoodTrunck.png" alt="Food Truck POS" fill style={{objectFit: 'contain', padding: '0.5rem'}} />
                </div>
                <div className={styles.industryContent}>
                  <h3>Food Truck POS</h3>
                  <p>Mobile-friendly quick billing, offline mode, and instant digital receipts.</p>
                </div>
              </div>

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
                features={[
                  'Affordable Restaurant Billing Software',
                  'GST Invoice Generation',
                  'Thermal Printer Ready',
                  'Basic Reports',
                  'Email Support'
                ]} 
                delay={100} 
              />
              <PricingCard 
                title="Professional" 
                price="₹999/mo" 
                features={[
                  'Restaurant POS Software with Inventory',
                  'Kitchen Order Ticket (KOT) System',
                  'Advanced Restaurant Sales Reports',
                  'Table Management Software',
                  'QR Menu Ordering & Payments',
                  'Multi User Management'
                ]} 
                highlight={true} 
                delay={200} 
              />
              <PricingCard 
                title="Enterprise" 
                price="Custom" 
                features={[
                  'Complete Restaurant Management Software',
                  'Multi-Location / Branch Support',
                  'Advanced Custom Integrations',
                  'Dedicated Account Manager',
                  '24x7 Priority Phone Support',
                  'Custom Staff Roles & Permissions'
                ]} 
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
          </div>
          <div className={styles.testimonialWrapper}>
            <div className={styles.testimonialTrack}>
              {[1, 2].map((setIndex) => (
                <div key={setIndex} className={styles.testimonialSet} aria-hidden={setIndex === 2}>
                  {[
                    {
                      quote: "OrderBuk is the best restaurant billing software we've used. Generating GST invoices is lightning fast, and it works perfectly for our cafe.",
                      name: "Rahul Sharma",
                      role: "Owner, The Spice Route",
                      initials: "RS",
                      color1: "#FF9A9E",
                      color2: "#FECFEF"
                    },
                    {
                      quote: "The restaurant inventory management software saved us from constant stockouts. The real-time reports on the cloud POS are incredible.",
                      name: "Anjali Desai",
                      role: "Founder, Cafe Bliss",
                      initials: "AD",
                      color1: "#A18CD1",
                      color2: "#FBC2EB"
                    },
                    {
                      quote: "Switching to OrderBuk was the best decision for our cloud kitchen. The KOT system is flawless and integrated perfectly with our workflow.",
                      name: "Vikram Singh",
                      role: "Manager, Burger Point",
                      initials: "VS",
                      color1: "#84FAB0",
                      color2: "#8FD3F4"
                    },
                    {
                      quote: "Multi-branch management used to be a nightmare before OrderBuk. Now I can track live sales across all 5 of my outlets from my phone.",
                      name: "Neha Gupta",
                      role: "Director, Urban Plates",
                      initials: "NG",
                      color1: "#FCCB90",
                      color2: "#D57EEB"
                    },
                    {
                      quote: "The QR Ordering feature completely changed our dine-in experience. Table turnaround is faster, and our customers love the convenience.",
                      name: "Rohan Mehta",
                      role: "Owner, The Coffee Co.",
                      initials: "RM",
                      color1: "#E0C3FC",
                      color2: "#8EC5FC"
                    },
                    {
                      quote: "Super affordable and zero setup cost! The thermal printer integration works out of the box. Highly recommended for any quick service restaurant.",
                      name: "Pooja Reddy",
                      role: "Founder, Fast Bites",
                      initials: "PR",
                      color1: "#4FACFE",
                      color2: "#00F2FE"
                    }
                  ].map((review, i) => (
                    <div key={i} className={styles.testiCard}>
                      <div className={styles.testiHeader}>
                        <div className={styles.stars}>
                          <Star fill="#FFBD2E" color="#FFBD2E" size={18} />
                          <Star fill="#FFBD2E" color="#FFBD2E" size={18} />
                          <Star fill="#FFBD2E" color="#FFBD2E" size={18} />
                          <Star fill="#FFBD2E" color="#FFBD2E" size={18} />
                          <Star fill="#FFBD2E" color="#FFBD2E" size={18} />
                        </div>
                        <Quote color="#E5E7EB" size={32} />
                      </div>
                      <p>&quot;{review.quote}&quot;</p>
                      <div className={styles.testiAuthor}>
                        <div className={styles.avatar} style={{ background: `linear-gradient(135deg, ${review.color1} 0%, ${review.color2} 100%)` }}>
                          {review.initials}
                        </div>
                        <div>
                          <h4>{review.name}</h4>
                          <span>{review.role}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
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

        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
