import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const PageBanner = ({ title, path }) => {
  return (
    <div className="page-banner" style={{
      backgroundColor: '#000033', // Deep blue consistent with the rest of the site
      color: 'white',
      padding: '30px 5%', // Reduced padding for less height
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      marginBottom: '40px'
    }}>
      <h1 style={{ 
        fontSize: '2.5rem', // Slightly smaller title for shorter banner
        fontWeight: 'bold', 
        marginBottom: '10px' 
      }}>
        {title}
      </h1>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px',
        fontSize: '1.1rem',
        fontWeight: '500'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none', color: '#d0d0d0', transition: 'color 0.3s' }} 
              onMouseEnter={(e) => e.currentTarget.style.color = 'white'} 
              onMouseLeave={(e) => e.currentTarget.style.color = '#d0d0d0'}>
          <Home size={18} />
          Home
        </Link>
        <span style={{ color: '#d0d0d0' }}>&gt;</span>
        <span>{path || title}</span>
      </div>
    </div>
  );
};

export default PageBanner;
