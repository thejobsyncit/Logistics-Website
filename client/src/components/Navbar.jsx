import React, { useState } from 'react';
import { Truck, Menu, X, PhoneCall, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { FaFacebook, FaYoutube, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Premium Top Bar */}
      <div className="top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span className="top-bar-badge">
            <span className="status-dot"></span>
            Global Logistics Network Active
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} color="#00E5A0" /> 24/7 Real-Time Cargo Tracking Available
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <a href="tel:+6500000000" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F4F7FB' }}>
            <PhoneCall size={14} color="#FF9900" />
            <span style={{ fontWeight: '600' }}>+65 XXXX XXXX</span>
          </a>
          <a href="mailto:info@josanlogistics.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F4F7FB' }}>
            <Mail size={14} color="#00E5A0" />
            <span style={{ fontWeight: '600' }}>info@josanlogistics.com</span>
          </a>
        </div>
      </div>
      
      {/* Glassmorphic Sticky Navbar */}
      <nav className="navbar">
        <Link to="/" style={{ textDecoration: 'none' }} onClick={closeMobileMenu}>
          <div className="nav-brand">
            <img src="/logisticlogo.png" alt="Josan Logistics Logo" style={{ height: '48px', objectFit: 'contain', filter: 'drop-shadow(0 0 10px rgba(255, 153, 0, 0.3))' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#ffffff', fontWeight: '900', fontSize: '1.45rem', lineHeight: '1', letterSpacing: '-0.03em' }}>
                JOSAN
              </span>
              <span style={{ color: '#FF9900', fontWeight: '700', fontSize: '0.75rem', letterSpacing: '0.12em', marginTop: '3px' }}>
                LOGISTICS PTE. LTD.
              </span>
            </div>
          </div>
        </Link>
        
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className={isActive('/') ? 'active-link' : ''} onClick={closeMobileMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className={isActive('/about') ? 'active-link' : ''} onClick={closeMobileMenu}>
              About Us
            </Link>
          </li>
          <li>
            <Link to="/services" className={isActive('/services') ? 'active-link' : ''} onClick={closeMobileMenu}>
              Services
            </Link>
          </li>
          <li>
            <a href="/#services" onClick={closeMobileMenu}>
              Solutions
            </a>
          </li>
          <li>
            <Link to="/contact" className={isActive('/contact') ? 'active-link' : ''} onClick={closeMobileMenu}>
              Contact Us
            </Link>
          </li>
          
          <li className="mobile-only-actions">
            <Link to="/contact" onClick={closeMobileMenu} style={{ width: '100%', display: 'block', marginBottom: '20px' }}>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Instant Quote ↗
              </button>
            </Link>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', justifyContent: 'center' }}>
              <a href="#" className="social-icon-btn"><FaFacebook size={18} /></a>
              <a href="#" className="social-icon-btn"><FaLinkedinIn size={18} /></a>
              <a href="#" className="social-icon-btn"><FaYoutube size={18} /></a>
              <a href="#" className="social-icon-btn"><FaInstagram size={18} /></a>
            </div>
          </li>
        </ul>

        <div className="nav-actions">
          <div style={{ display: 'flex', gap: '10px', marginRight: '10px' }}>
            <a href="#" className="social-icon-btn"><FaFacebook size={16} /></a>
            <a href="#" className="social-icon-btn"><FaLinkedinIn size={16} /></a>
            <a href="#" className="social-icon-btn"><FaYoutube size={16} /></a>
            <a href="#" className="social-icon-btn"><FaInstagram size={16} /></a>
          </div>
          <Link to="/contact">
            <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }}>
              Instant Quote ↗
            </button>
          </Link>
        </div>

        <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={28} color="#FF9900" /> : <Menu size={28} color="#ffffff" />}
        </div>
      </nav>
    </>
  );
};

export default Navbar;

