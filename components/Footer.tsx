import Link from 'next/link';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col brand-col">
          <Link href="/" className="footer-logo">OrderBuk</Link>
          <p className="footer-desc">
            India&apos;s best Restaurant POS Software. Fast, affordable, and cloud-based. Manage billing, tables, kitchen orders, inventory, and GST invoices seamlessly.
          </p>
          <p className="footer-desc" style={{ marginTop: '1rem' }}>
            Made for Indian Restaurants.
          </p>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-title">Products</h4>
          <Link href="/features">Restaurant POS Software</Link>
          <Link href="/features">Restaurant Billing Software</Link>
          <Link href="/features">Inventory Management</Link>
          <Link href="/features">Kitchen Order Ticket</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Demo</Link>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <Link href="/about">About</Link>
          <Link href="/">Blog</Link>
          <Link href="/contact">Contact</Link>
          
          <h4 className="footer-title" style={{ marginTop: '1rem' }}>Resources</h4>
          <Link href="/">Documentation</Link>
          <Link href="/">Help Center</Link>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-title">Legal</h4>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/refund-policy">Refund Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
          <Link href="/">Cancellation Policy</Link>
          <Link href="/">Cookie Policy</Link>
        </div>
      </div>
      
      <div className="container">
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} OrderBuk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
