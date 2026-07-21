import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="about-image">
        <img src="/warehouse_logistics_morning.png" alt="Warehouse Logistics" />
      </div>
      <div className="about-content">
        <span className="text-accent" style={{ fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>About Us</span>
        <h2 className="heading-secondary" style={{ marginTop: '10px' }}>Connecting Businesses. Delivering Success.</h2>
        <p style={{ color: '#fff', marginBottom: '20px' }}>
          Josan Logistics Pte. Ltd. was established with the vision of becoming a trusted logistics partner for businesses across Singapore and international markets. We provide comprehensive logistics solutions tailored to the unique needs of our clients.
        </p>

        <div className="list-item">
          <CheckCircle2 className="list-icon" size={24} />
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Our Vision</h4>
            <p style={{ color: '#fff', fontSize: '0.9rem' }}>To become a leading logistics and supply chain solutions provider in Singapore, recognized for reliability, innovation, and customer satisfaction.</p>
          </div>
        </div>

        <div className="list-item">
          <CheckCircle2 className="list-icon" size={24} />
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Our Mission</h4>
            <p style={{ color: '#fff', fontSize: '0.9rem' }}>Deliver dependable and efficient logistics services while building long-term partnerships based on trust and transparency.</p>
          </div>
        </div>
        
        <Link to="/about">
          <button className="btn-primary" style={{ marginTop: '20px', cursor: 'pointer' }}>Read More</button>
        </Link>
      </div>
    </section>
  );
};

export default About;
