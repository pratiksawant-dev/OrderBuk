'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Prominent Logo */}
          <Link href="/" className="navbar-logo-link" onClick={closeMobileMenu}>
            <Image 
              src="/logo/OrderBukLogo.png" 
              alt="OrderBuk POS Software" 
              width={260} 
              height={72} 
              className="navbar-logo-img"
              priority
            />
          </Link>

          {/* Clean Desktop Navigation Links */}
          <nav className="desktop-nav-menu">
            <Link 
              href="/features" 
              className={`nav-link-item ${pathname === '/features' ? 'active' : ''}`}
            >
              Features
            </Link>
            <Link 
              href="/pricing" 
              className={`nav-link-item ${pathname === '/pricing' ? 'active' : ''}`}
            >
              Pricing
            </Link>
            <Link 
              href="/about" 
              className={`nav-link-item ${pathname === '/about' ? 'active' : ''}`}
            >
              About
            </Link>
            <Link 
              href="/faq" 
              className={`nav-link-item ${pathname === '/faq' ? 'active' : ''}`}
            >
              FAQ
            </Link>
            <Link 
              href="/contact" 
              className={`nav-link-item ${pathname === '/contact' ? 'active' : ''}`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right CTA Actions */}
          <div className="desktop-action-group">
            <Link href="/contact" className="login-link">
              Login
            </Link>
            <Link href="/contact" className="btn btn-primary nav-cta-button">
              Book Free Demo
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button 
            className={`hamburger-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`mobile-dropdown ${mobileMenuOpen ? 'show' : ''}`}>
          <div className="container">
            <nav className="mobile-menu-list">
              <Link href="/" className="mobile-link" onClick={closeMobileMenu}>
                Home
              </Link>
              <Link href="/features" className="mobile-link" onClick={closeMobileMenu}>
                Features
              </Link>
              <Link href="/pricing" className="mobile-link" onClick={closeMobileMenu}>
                Pricing
              </Link>
              <Link href="/about" className="mobile-link" onClick={closeMobileMenu}>
                About
              </Link>
              <Link href="/faq" className="mobile-link" onClick={closeMobileMenu}>
                FAQ
              </Link>
              <Link href="/contact" className="mobile-link" onClick={closeMobileMenu}>
                Contact
              </Link>
              
              <div className="mobile-cta-wrapper">
                <Link href="/contact" className="btn btn-primary full-width-cta" onClick={closeMobileMenu}>
                  Book Free Demo
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Clean Navbar Spacer */}
      <div className="navbar-fixed-spacer"></div>
    </>
  );
}
