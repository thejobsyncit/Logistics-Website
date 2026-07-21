import React, { useState } from 'react';
import { Truck, Menu, X } from 'lucide-react';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: '600' }}>Phone : +65 XXXX XXXX</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: '600' }}>Mail : info@josanlogistics.com</span>
        </div>
      </div>
      
      <nav className="navbar animate-fade-in">
        <Link to="/" style={{ textDecoration: 'none' }} onClick={closeMobileMenu}>
          <div className="nav-brand">
            <img src="/logisticlogo.png" alt="Logo" style={{ height: '45px', objectFit: 'contain' }} />
            <span style={{ color: '#ffffff', fontWeight: '900', fontSize: '1.5rem', lineHeight: '1' }}>JOSAN <span style={{ fontSize: '1rem', display: 'block', color: '#E61C24', fontWeight: '600' }}>LOGISTICS PTE.LTD.</span></span>
          </div>
        </Link>
        
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`} style={{ color: '#fff' }}>
          <li><Link to="/" className="text-accent" style={{ color: '#fff', fontWeight: 'bold' }} onClick={closeMobileMenu}>Home</Link></li>
          <li><Link to="/about" style={{ color: '#fff', fontWeight: '600' }} onClick={closeMobileMenu}>About Us</Link></li>
          <li><Link to="/services" style={{ color: '#fff', fontWeight: '600' }} onClick={closeMobileMenu}>Service</Link></li>
          <li><a href="#gallery" style={{ color: '#fff', fontWeight: '600' }} onClick={closeMobileMenu}>Gallery</a></li>
          <li><Link to="/contact" style={{ color: '#fff', fontWeight: '600' }} onClick={closeMobileMenu}>Contact</Link></li>
          <li className="mobile-only-actions">
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', marginTop: '20px' }}>
              <a href="#" style={{ color: '#fff' }}><FaFacebook size={22} /></a>
              <a href="#" style={{ color: '#fff' }}><FaInstagram size={22} /></a>
              <a href="#" style={{ color: '#fff' }}><FaTwitter size={22} /></a>
              <a href="#" style={{ color: '#fff' }}><FaYoutube size={22} /></a>
            </div>
          </li>
        </ul>

        <div className="nav-actions" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <a href="#" style={{ color: '#fff' }}><FaFacebook size={22} /></a>
          <a href="#" style={{ color: '#fff' }}><FaInstagram size={22} /></a>
          <a href="#" style={{ color: '#fff' }}><FaTwitter size={22} /></a>
          <a href="#" style={{ color: '#fff' }}><FaYoutube size={22} /></a>
        </div>

        <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={28} color="#fff" /> : <Menu size={28} color="#fff" />}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
