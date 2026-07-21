import React from 'react';
import { CreditCard, Link as LinkIcon, ShieldCheck, Box } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="animate-fade-in">
      <section className="hero" style={{ 
        position: 'relative', 
        height: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'flex-start',
        backgroundImage: 'url(/hero_truck_morning.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white'
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(45deg, rgba(0, 0, 0, 0.4) 0%, rgba(255, 220, 150, 0.15) 100%)',
          zIndex: 1
        }}></div>
        <div className="hero-content" style={{ zIndex: 2, padding: '0 5%', maxWidth: '900px' }}>
          <h1 className="heading-primary" style={{ fontSize: '4.5rem', lineHeight: '1.1', textShadow: '2px 4px 8px rgba(0,0,0,0.5)' }}>
            Reliable Logistics. <br /> Smart Supply Chains.
          </h1>
          <p style={{ marginBottom: '30px', color: '#f0f0f0', fontSize: '1.2rem', fontWeight: '500' }}>
            Josan Logistics Pte. Ltd. is a Singapore-based provider committed to delivering reliable, efficient, and cost-effective transportation and warehousing services.
          </p>
          <Link to="/about">
            <button className="btn-primary" style={{ backgroundColor: 'transparent', border: '2px solid #fff', borderRadius: '30px', padding: '12px 35px', fontSize: '1rem', cursor: 'pointer' }}>Read More ↗</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Hero;
