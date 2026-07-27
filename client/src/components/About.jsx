import React from 'react';
import { CheckCircle2, Shield, Target, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="about-image-container">
        <img src="/warehouse_logistics_morning.png" alt="Josan Warehouse Logistics" />
        <div className="about-badge-float animate-float">
          <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <Award size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.2rem', color: '#0F172A', margin: 0, fontWeight: '900' }}>15+ Years</h4>
            <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: '700', textTransform: 'uppercase' }}>Logistics Leadership</span>
          </div>
        </div>
      </div>

      <div className="about-content">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(5, 150, 105, 0.12)', color: '#059669', padding: '6px 14px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '20px', border: '1px solid rgba(5, 150, 105, 0.3)' }}>
          <span>◇</span> WHY CHOOSE JOSAN
        </div>
        
        <h2 className="heading-secondary">
          Connecting Businesses. <br />
          <span style={{ color: '#FF9900' }}>Delivering Success.</span>
        </h2>
        
        <p style={{ color: 'var(--text-gray)', marginBottom: '30px', fontSize: '1.1rem', lineHeight: '1.8' }}>
          Josan Logistics Pte. Ltd. was established with the vision of becoming Singapore's most trusted logistics partner. We engineer seamless, high-velocity supply chain solutions tailored to your enterprise's unique global demands.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '35px' }}>
          <div className="glass-card" style={{ padding: '24px', display: 'flex', gap: '18px', alignItems: 'flex-start', borderLeft: '4px solid #00E5A0' }}>
            <div style={{ background: 'rgba(0, 229, 160, 0.15)', padding: '12px', borderRadius: '12px', color: '#00E5A0', flexShrink: 0 }}>
              <Target size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '6px', fontWeight: '800' }}>Our Vision</h4>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', margin: 0, lineHeight: '1.6' }}>
                To set the benchmark as Singapore's premier logistics and supply chain provider, recognized globally for uncompromising reliability and digital innovation.
              </p>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '24px', display: 'flex', gap: '18px', alignItems: 'flex-start', borderLeft: '4px solid #FF9900' }}>
            <div style={{ background: 'rgba(255, 153, 0, 0.15)', padding: '12px', borderRadius: '12px', color: '#FF9900', flexShrink: 0 }}>
              <Shield size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '6px', fontWeight: '800' }}>Our Mission</h4>
              <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', margin: 0, lineHeight: '1.6' }}>
                Deliver dependable, high-efficiency cargo services while cultivating enduring client partnerships grounded in complete transparency and trust.
              </p>
            </div>
          </div>
        </div>
        
        <Link to="/about">
          <button className="btn-primary">
            About Us ↗ <ArrowRight size={18} />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default About;

