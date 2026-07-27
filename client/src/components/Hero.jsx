import React from 'react';
import { Truck, ShieldCheck, Globe, Clock, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero animate-fade-in">
      <div className="hero-bg-image" style={{ backgroundImage: 'url(/hero_truck_morning.png)' }}></div>
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <div className="hero-badge animate-float">
          <Zap size={14} color="#FF9900" fill="#FF9900" />
          <span>Next-Gen Logistics & Supply Chain</span>
        </div>
        
        <h1 className="heading-primary">
          Reliable Logistics. <br />
          <span style={{ background: 'linear-gradient(90deg, #FF9900, #FFC000)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Smart Supply Chains.
          </span>
        </h1>
        
        <p style={{ marginBottom: '35px', color: '#F8FAFC', fontSize: '1.2rem', fontWeight: '400', lineHeight: '1.8', maxWidth: '640px' }}>
          Josan Logistics Pte. Ltd. is Singapore's premier supply chain provider committed to delivering ultra-reliable, technology-driven transportation and warehousing solutions worldwide.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="/contact">
            <button className="btn-primary">
              Instant Quote ↗ <ArrowUpRight size={18} />
            </button>
          </Link>
          <Link to="/services">
            <button className="btn-outline">
              Services ↗ <Globe size={18} />
            </button>
          </Link>
        </div>

        <div style={{ display: 'flex', gap: '25px', marginTop: '45px', paddingTop: '30px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} color="#00E5A0" />
            <span style={{ fontSize: '0.9rem', color: '#E2E8F0', fontWeight: '500' }}>ISO Certified Quality</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} color="#00E5A0" />
            <span style={{ fontSize: '0.9rem', color: '#E2E8F0', fontWeight: '500' }}>Zero-Delay Guarantee</span>
          </div>
        </div>
      </div>

      {/* Floating Glassmorphism Statistics */}
      <div className="hero-stats-floating">
        <div className="stat-card-glass" style={{ animationDelay: '0s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255, 153, 0, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Clock size={20} color="#FF9900" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.6rem', color: '#ffffff', lineHeight: '1', fontWeight: '900' }}>99.8%</h3>
              <span style={{ fontSize: '0.75rem', color: '#00E5A0', fontWeight: '700', textTransform: 'uppercase' }}>On-Time Ratio</span>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#E2E8F0', margin: 0 }}>Precision scheduled deliveries across Singapore & borders.</p>
        </div>

        <div className="stat-card-glass" style={{ borderLeftColor: '#00E5A0', animationDelay: '0.2s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(0, 229, 160, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Globe size={20} color="#00E5A0" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.6rem', color: '#ffffff', lineHeight: '1', fontWeight: '900' }}>150+</h3>
              <span style={{ fontSize: '0.75rem', color: '#FFB800', fontWeight: '700', textTransform: 'uppercase' }}>Global Ports</span>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#E2E8F0', margin: 0 }}>Seamless sea, air, and ground freight forwarding network.</p>
        </div>

        <div className="stat-card-glass" style={{ borderLeftColor: '#FFB800', animationDelay: '0.4s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255, 184, 0, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={20} color="#FFB800" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.6rem', color: '#ffffff', lineHeight: '1', fontWeight: '900' }}>24/7</h3>
              <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: '700', textTransform: 'uppercase' }}>Live Satellite</span>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#E2E8F0', margin: 0 }}>Real-time GPS visibility for complete peace of mind.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

