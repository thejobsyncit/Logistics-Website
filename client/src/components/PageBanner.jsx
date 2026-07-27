import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Sparkles } from 'lucide-react';

const PageBanner = ({ title, path }) => {
  return (
    <div className="page-banner animate-fade-in">
      <div style={{ position: 'relative', zIndex: 5, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(0, 229, 160, 0.2)', color: '#00E5A0', padding: '5px 14px', borderRadius: '30px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '16px', border: '1px solid rgba(0, 229, 160, 0.5)' }}>
          <Sparkles size={12} /> JOSAN LOGISTICS PORTAL
        </div>
        
        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: '900', 
          marginBottom: '15px',
          color: '#ffffff',
          letterSpacing: '-0.02em',
          lineHeight: '1.1'
        }}>
          {title}
        </h1>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px',
          fontSize: '0.95rem',
          fontWeight: '600',
          color: '#E2E8F0'
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', color: '#F4F7FB', transition: '0.3s' }} 
                onMouseEnter={(e) => e.currentTarget.style.color = '#FF9900'} 
                onMouseLeave={(e) => e.currentTarget.style.color = '#F4F7FB'}>
            <Home size={16} color="#FF9900" />
            Home
          </Link>
          <ChevronRight size={16} color="#647087" />
          <span style={{ color: '#00E5A0' }}>{path || title}</span>
        </div>
      </div>
    </div>
  );
};

export default PageBanner;

