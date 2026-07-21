import React from 'react';
import { Truck, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <section style={{ backgroundColor: '#000033', color: 'white', padding: '60px 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ maxWidth: '600px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', lineHeight: '1.2' }}>Would you Like to get The Best Logistics Services?</h2>
          <p style={{ fontSize: '1rem', color: '#e0e0e0' }}>Partner with us for fast, safe, and reliable logistics solutions tailored to your business needs. Get in touch now for a free quote!</p>
        </div>
        <div>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <button style={{ backgroundColor: 'transparent', color: '#fff', border: 'none', fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
              Contact Us <ArrowUpRight />
            </button>
          </Link>
        </div>
      </section>

      <footer className="footer" id="contact" style={{ backgroundColor: '#000033' }}>
        <div className="footer-grid">
          <div>
            <div className="nav-brand" style={{ marginBottom: '20px', color: 'white' }}>
              <img src="/logisticlogo.png" alt="Logo" style={{ height: '45px', objectFit: 'contain' }} />
              <span style={{ fontWeight: '900', fontSize: '1.2rem', lineHeight: '1.1' }}>JOSAN <span style={{ display: 'block', fontSize: '0.9rem', color: '#E61C24' }}>LOGISTICS PTE.LTD.</span></span>
            </div>
            <p style={{ color: 'var(--text-gray)', marginBottom: '20px', maxWidth: '300px' }}>
              Delivering Logistics Excellence Through Reliability, Innovation, and Trust. Your Trusted Logistics Partner in Singapore.
            </p>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem', color: 'white' }}>Contact Info</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px', color: 'var(--text-gray)' }}>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin className="text-accent" size={20} style={{ flexShrink: 0, color: '#00AEEF' }} />
                <span>Singapore</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone className="text-accent" size={20} style={{ color: '#00AEEF' }} />
                <span>+65 XXXX XXXX</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail className="text-accent" size={20} style={{ color: '#00AEEF' }} />
                <span>info@josanlogistics.com</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem', color: 'white' }}>Quick Links</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-gray)' }}>
              <li><Link to="/about" className="hover-link">About Us</Link></li>
              <li><Link to="/services" className="hover-link">Our Services</Link></li>
              <li><a href="#gallery" className="hover-link">Gallery</a></li>
              <li><Link to="/contact" className="hover-link">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} JOSAN LOGISTICS PTE.LTD. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
