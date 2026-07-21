import React from 'react';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const ContactPage = () => {
  return (
    <div className="animate-fade-in" style={{ backgroundColor: '#fff', color: '#333', minHeight: '80vh' }}>
      <PageBanner title="Contact Us" path="Contact Us" />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px 60px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px' }}>
          
          {/* Left Side: Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            
            <div style={{ display: 'flex', gap: '25px', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: '#00AEEF', color: 'white', padding: '15px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <MapPin size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: '#000033', marginBottom: '5px', fontWeight: 'bold' }}>Singapore Office</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>Singapore</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '25px', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: '#00AEEF', color: 'white', padding: '15px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Phone size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: '#000033', marginBottom: '5px', fontWeight: 'bold' }}>Phone</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>+65 XXXX XXXX</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '25px', alignItems: 'flex-start' }}>
              <div style={{ backgroundColor: '#00AEEF', color: 'white', padding: '15px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Mail size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: '#000033', marginBottom: '5px', fontWeight: 'bold' }}>Mail Id</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>info@josanlogistics.com</p>
              </div>
            </div>

          </div>

          {/* Right Side: Form */}
          <div style={{ backgroundColor: '#fff', padding: '0' }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <input 
                  type="text" 
                  placeholder="Name" 
                  style={{ width: '100%', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '5px', backgroundColor: '#fafafa', fontSize: '1rem', outline: 'none' }} 
                />
                <input 
                  type="email" 
                  placeholder="Email*" 
                  required
                  style={{ width: '100%', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '5px', backgroundColor: '#fafafa', fontSize: '1rem', outline: 'none' }} 
                />
              </div>
              
              <input 
                type="tel" 
                placeholder="Phone" 
                style={{ width: '100%', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '5px', backgroundColor: '#fafafa', fontSize: '1rem', outline: 'none' }} 
              />
              
              <textarea 
                placeholder="Tell Us About Project *" 
                required
                rows={5}
                style={{ width: '100%', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '5px', backgroundColor: '#fafafa', fontSize: '1rem', resize: 'vertical', outline: 'none' }} 
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                <input type="checkbox" id="terms" required style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                <label htmlFor="terms" style={{ color: '#666', fontSize: '0.95rem', cursor: 'pointer' }}>I accept your Terms & Conditions</label>
              </div>

              <button 
                type="submit" 
                style={{ 
                  marginTop: '10px',
                  backgroundColor: '#00AEEF', 
                  color: 'white', 
                  border: 'none', 
                  padding: '15px 30px', 
                  borderRadius: '5px', 
                  fontSize: '1rem', 
                  fontWeight: 'bold', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  width: 'fit-content'
                }}
              >
                <Send size={18} />
                GET IN TOUCH
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
