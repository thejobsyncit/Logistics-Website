import React from 'react';
import { MapPin, Mail, Phone, ArrowUpRight, ShieldCheck, Clock, Globe } from 'lucide-react';
import { FaFacebook, FaLinkedinIn, FaYoutube, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      {/* Grand Pre-Footer CTA Banner */}
      <section className="cta-banner">
        <div style={{ maxWidth: '640px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.15)', color: '#ffffff', padding: '6px 14px', borderRadius: '30px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px' }}>
            <span>⚡</span> READY TO PARTNER WITH US?
          </div>
          <h2 style={{ fontSize: '2.8rem', color: '#ffffff', marginBottom: '15px', lineHeight: '1.15', fontWeight: '900' }}>
            Upgrade Your Global Logistics Engine Today.
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.85)', margin: 0 }}>
            Connect with our logistics specialists for customized supply chain architecture, immediate freight quotes, and 24/7 dedicated support.
          </p>
        </div>
        <div>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <button className="btn-outline" style={{ background: '#ffffff', color: '#000000', borderColor: '#ffffff', padding: '18px 36px', fontSize: '1rem', fontWeight: '800', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
              Request Instant Quote <ArrowUpRight size={20} />
            </button>
          </Link>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="footer" id="contact">
        <div className="footer-grid">
          <div>
            <div className="nav-brand" style={{ marginBottom: '20px' }}>
              <img src="/logisticlogo.png" alt="Josan Logistics Logo" style={{ height: '48px', objectFit: 'contain' }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#ffffff', fontWeight: '900', fontSize: '1.35rem', lineHeight: '1' }}>JOSAN</span>
                <span style={{ color: '#FF9900', fontWeight: '700', fontSize: '0.7rem', letterSpacing: '0.12em', marginTop: '2px' }}>LOGISTICS PTE. LTD.</span>
              </div>
            </div>
            <p style={{ color: '#CBD5E1', marginBottom: '25px', maxWidth: '320px', fontSize: '0.95rem', lineHeight: '1.7' }}>
              Singapore's premier supply chain provider. Delivering operational excellence through reliability, digital innovation, and trust across international borders.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" className="social-icon-btn"><FaFacebook size={16} /></a>
              <a href="#" className="social-icon-btn"><FaLinkedinIn size={16} /></a>
              <a href="#" className="social-icon-btn"><FaYoutube size={16} /></a>
              <a href="#" className="social-icon-btn"><FaInstagram size={16} /></a>
            </div>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '22px', fontSize: '1.15rem', color: 'var(--white)', fontWeight: '800' }}>Quick Navigation</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#CBD5E1', fontSize: '0.95rem' }}>
              <li><Link to="/" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FF9900'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Home</Link></li>
              <li><Link to="/about" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FF9900'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>About Us</Link></li>
              <li><Link to="/services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FF9900'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Services</Link></li>
              <li><a href="/#services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FF9900'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Logistics Solutions</a></li>
              <li><Link to="/contact" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FF9900'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '22px', fontSize: '1.15rem', color: 'var(--white)', fontWeight: '800' }}>Services Catalog</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#CBD5E1', fontSize: '0.95rem' }}>
              <li><Link to="/services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00E5A0'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Freight Forwarding</Link></li>
              <li><Link to="/services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00E5A0'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Warehousing & Distribution</Link></li>
              <li><Link to="/services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00E5A0'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Supply Chain 3PL/4PL</Link></li>
              <li><Link to="/services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00E5A0'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>E-Commerce Fulfillment</Link></li>
              <li><Link to="/services" style={{ transition: '0.3s', color: '#CBD5E1' }} onMouseEnter={(e) => e.currentTarget.style.color = '#00E5A0'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Cross-Border Fleet</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '22px', fontSize: '1.15rem', color: 'var(--white)', fontWeight: '800' }}>Singapore Headquarters</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#CBD5E1', fontSize: '0.95rem' }}>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(0, 229, 160, 0.15)', padding: '8px', borderRadius: '8px', color: '#00E5A0', flexShrink: 0, marginTop: '2px' }}>
                  <MapPin size={18} />
                </div>
                <div>
                  <span style={{ color: '#fff', fontWeight: '700', display: 'block', marginBottom: '2px' }}>Singapore Office</span>
                  <span>Singapore International Logistics Hub</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ background: 'rgba(255, 153, 0, 0.15)', padding: '8px', borderRadius: '8px', color: '#FF9900', flexShrink: 0 }}>
                  <Phone size={18} />
                </div>
                <div>
                  <span style={{ color: '#fff', fontWeight: '700', display: 'block', marginBottom: '2px' }}>Direct Phone</span>
                  <span>+65 XXXX XXXX</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ background: 'rgba(255, 184, 0, 0.15)', padding: '8px', borderRadius: '8px', color: '#FFB800', flexShrink: 0 }}>
                  <Mail size={18} />
                </div>
                <div>
                  <span style={{ color: '#fff', fontWeight: '700', display: 'block', marginBottom: '2px' }}>General Inquiries</span>
                  <span>info@josanlogistics.com</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} JOSAN LOGISTICS PTE. LTD. All rights reserved. Registered in Singapore.</p>
          <div style={{ display: 'flex', gap: '25px' }}>
            <a href="#" style={{ color: '#CBD5E1', transition: '0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Privacy Policy</a>
            <a href="#" style={{ color: '#CBD5E1', transition: '0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Terms of Service</a>
            <a href="#" style={{ color: '#CBD5E1', transition: '0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#CBD5E1'}>Security & ISO</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

