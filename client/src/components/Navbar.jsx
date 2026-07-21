import React from 'react';
import { Truck } from 'lucide-react';
import { FaFacebook, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      {/* Top Bar */}
      <div style={{ backgroundColor: '#000033', padding: '10px 5%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '30px', fontSize: '0.9rem', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: '600' }}>Phone : +65 XXXX XXXX</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: '600' }}>Mail : info@josanlogistics.com</span>
        </div>
      </div>
      
      <nav className="navbar animate-fade-in">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div className="nav-brand">
            <img src="/logisticlogo.png" alt="Logo" style={{ height: '45px', objectFit: 'contain' }} />
            <span style={{ color: '#ffffff', fontWeight: '900', fontSize: '1.5rem', lineHeight: '1' }}>JOSAN <span style={{ fontSize: '1rem', display: 'block', color: '#E61C24', fontWeight: '600' }}>LOGISTICS PTE.LTD.</span></span>
          </div>
        </Link>
        
        <ul className="nav-links" style={{ color: '#fff' }}>
          <li><Link to="/" className="text-accent" style={{ color: '#fff', fontWeight: 'bold' }}>Home</Link></li>
          <li><Link to="/about" style={{ color: '#fff', fontWeight: '600' }}>About Us</Link></li>
          <li><Link to="/services" style={{ color: '#fff', fontWeight: '600' }}>Service</Link></li>
          <li><a href="#gallery" style={{ color: '#fff', fontWeight: '600' }}>Gallery</a></li>
          <li><Link to="/contact" style={{ color: '#fff', fontWeight: '600' }}>Contact</Link></li>
        </ul>

        <div className="nav-actions" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <a href="#" style={{ color: '#fff' }}><FaFacebook size={22} /></a>
          <a href="#" style={{ color: '#fff' }}><FaInstagram size={22} /></a>
          <a href="#" style={{ color: '#fff' }}><FaTwitter size={22} /></a>
          <a href="#" style={{ color: '#fff' }}><FaYoutube size={22} /></a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
