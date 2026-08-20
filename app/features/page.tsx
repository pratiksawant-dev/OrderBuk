import { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTABanner from '@/components/CTABanner';
import styles from './page.module.css';
import { Check, Zap, LayoutGrid, ChefHat, PackageSearch, Users, BarChart3, Smartphone, Building2, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Restaurant Management Software Features | OrderBuk',
  description: 'Explore the features of OrderBuk, India\'s best Restaurant POS Software. Fast billing, inventory management, kitchen order tickets, and table management.',
  keywords: 'Restaurant Management Software, Restaurant KOT Software, Restaurant Inventory Management Software, Restaurant POS Billing System',
  openGraph: {
    title: 'OrderBuk Features | Restaurant POS Software',
    description: 'Discover how OrderBuk\'s cloud POS software can help you manage your restaurant operations effortlessly.',
    type: 'website',
  }
};

const featuresData = [
  {
    tag: "Core Operations",
    title: "Restaurant Billing Software",
    desc: "The best Restaurant Billing Software with GST Invoice generation in seconds. Effortlessly handle split bills, discount management, QR Payments, and full Thermal Printer support.",
    icon: <Zap size={48} strokeWidth={1} />,
    bullets: ["3-Second GST Invoicing", "Split Bills & Custom Discounts", "Multi-payment & Thermal Printing"],
    imagePath: "/Assets/Restaurant Billing Software.png"
  },
  {
    tag: "Dine-in Experience",
    title: "Restaurant Table Management",
    desc: "Smart Restaurant Table Management Software to visualize your entire floor plan. Easily manage reservations, track occupied tables, and merge tables for large groups.",
    icon: <LayoutGrid size={48} strokeWidth={1} />,
    bullets: ["Visual Drag-and-Drop Floor Plan", "Real-time Occupancy Status", "Instant Merge & Transfer Tables"],
    imagePath: "/Assets/Restaurant Table Management.png"
  },
  {
    tag: "Kitchen Efficiency",
    title: "Kitchen Order Ticket (KOT)",
    desc: "Eliminate delays with our Real-time Restaurant KOT Software. Orders are fired directly to the live kitchen display system. Track preparation times and ensure every order is dispatched hot.",
    icon: <ChefHat size={48} strokeWidth={1} />,
    bullets: ["Instant KOT Generation", "Live Kitchen Display System (KDS)", "Item-wise Prep Time Tracking"],
    imagePath: "/Assets/Kitchen Order Ticket (KOT).png"
  },
  {
    tag: "Stock Control",
    title: "Inventory Management",
    desc: "Never run out of stock with our powerful Restaurant Inventory Software. Includes granular ingredient tracking, automated low-stock alerts, supplier management, and purchase order generation.",
    icon: <PackageSearch size={48} strokeWidth={1} />,
    bullets: ["Recipe & Yield Management", "Automated Low-stock Alerts", "Vendor & PO Management"],
    imagePath: "/Assets/Inventory Management.png"
  },
  {
    tag: "Marketing",
    title: "Customer Management (CRM)",
    desc: "Build lasting relationships with built-in Restaurant CRM. Access detailed customer history, track repeat visits, and deploy personalized loyalty programs to turn first-time visitors into regulars.",
    icon: <Users size={48} strokeWidth={1} />,
    bullets: ["Detailed Customer Database", "Custom Loyalty Programs", "Automated SMS/WhatsApp Campaigns"],
    imagePath: "/Assets/Customer Management (CRM).png"
  },
  {
    tag: "Insights",
    title: "Reports & Analytics",
    desc: "Make data-driven decisions with advanced Restaurant Sales Analytics Software. Access real-time payment breakdowns, detailed inventory reports, and staff performance metrics directly from the cloud.",
    icon: <BarChart3 size={48} strokeWidth={1} />,
    bullets: ["Live Dashboard & Metrics", "Tax & GST Ready Reports", "Staff Performance Tracking"],
    imagePath: "/Assets/Report.png"
  },
  {
    tag: "Self-Service",
    title: "QR Menu Ordering",
    desc: "Speed up service with integrated QR Ordering. Customers can scan a code at their table, browse your digital menu, place their orders, and complete QR payments without waiting for a waiter.",
    icon: <Smartphone size={48} strokeWidth={1} />,
    bullets: ["Contactless Digital Menus", "Direct-to-Kitchen Ordering", "Integrated UPI/Card Payments"],
    imagePath: "/Assets/QR.png"
  },
  {
    tag: "Scale Up",
    title: "Multi Branch Management",
    desc: "Scaling up? Our Restaurant POS Software supports complete Multi-Branch Management. Control menus, track inventory, and analyze sales across all your locations from a single centralized dashboard.",
    icon: <Building2 size={48} strokeWidth={1} />,
    bullets: ["Centralized Menu Control", "Cross-branch Analytics", "Role-based Access Control"],
    imagePath: "/Assets/MultiBranch.png"
  }
];

export default function Features() {
  return (
    <>
      <Navbar />
      
      <main>
        <section className={styles.featuresHero}>
          <div className="container">
            <h1 className={`${styles.title} fade-up`}>Powerful Features for Modern Restaurants</h1>
            <p className={`${styles.subtitle} fade-up delay-100`}>
              Everything you need in a Restaurant Management Software. Designed to simplify your operations, increase speed, and grow your revenue.
            </p>
          </div>
        </section>

        <section className="container">
          <div className={styles.featuresList}>
            {featuresData.map((feature, index) => (
              <div key={index} className={`${styles.featureRow} fade-up`}>
                <div className={styles.featureContent}>
                  <div className={styles.tag}>{feature.tag}</div>
                  <h2 className={styles.featureTitle}>{feature.title}</h2>
                  <p className={styles.featureDesc}>{feature.desc}</p>
                  <ul className={styles.bulletList}>
                    {feature.bullets.map((bullet, i) => (
                      <li key={i}>
                        <Check size={20} strokeWidth={3} className={styles.checkIcon} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className={styles.featureImageWrapper}>
                  {feature.imagePath ? (
                    <div className={styles.featureImageContainer}>
                      <img src={feature.imagePath} alt={feature.title} className={styles.featureImage} />
                    </div>
                  ) : (
                    <div className={styles.imagePlaceholder}>
                      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--primary)' }}>
                        {feature.icon}
                        <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>{feature.title} Image</span>
                        <p style={{ fontSize: '0.9rem', color: '#6B7280', fontWeight: 'normal', margin: 0, maxWidth: '250px' }}>
                          Upload a screenshot or illustration for {feature.title} here!
                        </p>
                      </div>
                    </div>
                  )}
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
