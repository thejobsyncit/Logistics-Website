import React, { useState } from 'react';
import { MapPin, Mail, Phone, Send, ShieldCheck, Clock, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const ContactPage = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: 'General Inquiries', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: 'General Inquiries', message: '' });
    }, 4000);
  };

  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--bg-dark)', color: 'var(--text-light)', minHeight: '100vh', paddingBottom: '90px' }}>
      <PageBanner title="Contact Us & Instant Quote" path="Contact Us" />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%' }}>
        
        {/* Intro Banner */}
        <div style={{ textAlign: 'center', marginBottom: '70px', maxWidth: '780px', margin: '0 auto 70px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 153, 0, 0.15)', color: '#FF9900', padding: '6px 16px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '16px', border: '1px solid rgba(255, 153, 0, 0.35)' }}>
            <MessageSquare size={14} /> 24/7 SPECIALIST SUPPORT
          </div>
          <h2 className="heading-primary" style={{ fontSize: '3.2rem', marginBottom: '20px' }}>
            Let's Architect Your <br />
            <span style={{ background: 'linear-gradient(90deg, #FF9900, #FFC000)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Next Logistics Move
            </span>
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-gray)', lineHeight: '1.8' }}>
            Get in touch with our Singapore logistics desk for rapid freight rate estimates, customized warehousing tenders, or immediate cross-border shipping assistance.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '50px', alignItems: 'flex-start' }}>
          
          {/* Left Side: Interactive Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            <div className="glass-card" style={{ padding: '30px', display: 'flex', gap: '20px', alignItems: 'flex-start', borderLeft: '4px solid #00E5A0', background: 'linear-gradient(180deg, #0F172A 0%, #04070B 100%)' }}>
              <div style={{ background: 'rgba(0, 229, 160, 0.15)', padding: '14px', borderRadius: '14px', color: '#00E5A0', flexShrink: 0 }}>
                <MapPin size={26} />
              </div>
              <div>
                <span style={{ color: '#00E5A0', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Headquarters</span>
                <h3 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '4px 0 8px', fontWeight: '800' }}>Singapore Global Hub</h3>
                <p style={{ color: '#E2E8F0', margin: '0', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Josan Logistics Pte. Ltd.<br />
                  International Supply Chain Hub, Singapore
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '30px', display: 'flex', gap: '20px', alignItems: 'flex-start', borderLeft: '4px solid #FF9900', background: 'linear-gradient(180deg, #0F172A 0%, #04070B 100%)' }}>
              <div style={{ background: 'rgba(255, 153, 0, 0.15)', padding: '14px', borderRadius: '14px', color: '#FF9900', flexShrink: 0 }}>
                <Phone size={26} />
              </div>
              <div>
                <span style={{ color: '#FF9900', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Direct Dispatch Desk</span>
                <h3 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '4px 0 8px', fontWeight: '800' }}>+65 XXXX XXXX</h3>
                <p style={{ color: '#E2E8F0', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Available Monday - Saturday (08:00 - 20:00 SGT) for live cargo tracking & transport booking.
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '30px', display: 'flex', gap: '20px', alignItems: 'flex-start', borderLeft: '4px solid #FFB800', background: 'linear-gradient(180deg, #0F172A 0%, #04070B 100%)' }}>
              <div style={{ background: 'rgba(255, 184, 0, 0.15)', padding: '14px', borderRadius: '14px', color: '#FFB800', flexShrink: 0 }}>
                <Mail size={26} />
              </div>
              <div>
                <span style={{ color: '#FFB800', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Electronic Quotations</span>
                <h3 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '4px 0 8px', fontWeight: '800' }}>info@josanlogistics.com</h3>
                <p style={{ color: '#E2E8F0', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Send us your RFQs or tender documentation. Guaranteed response within 2 business hours.
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div style={{ padding: '25px', background: 'linear-gradient(135deg, #04070B 0%, #0F172A 100%)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', gap: '20px', alignItems: 'center' }}>
              <ShieldCheck size={36} color="#10B981" />
              <div>
                <h4 style={{ color: '#fff', fontSize: '1.05rem', margin: '0 0 4px', fontWeight: '700' }}>100% Confidential & Secure</h4>
                <p style={{ color: '#E2E8F0', fontSize: '0.85rem', margin: 0 }}>All cargo inquiries and corporate contracts are protected under strict Singapore commercial privacy laws.</p>
              </div>
            </div>

          </div>

          {/* Right Side: Ultra-Premium Glassmorphic Form */}
          <div className="glass-card" style={{ padding: '45px', borderRadius: '24px', background: 'linear-gradient(180deg, #0F172A 0%, #04070B 100%)', boxShadow: '0 25px 50px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ fontSize: '1.8rem', color: '#ffffff', margin: '0 0 8px', fontWeight: '800' }}>Request Instant Freight Estimate</h3>
              <p style={{ color: '#E2E8F0', fontSize: '0.95rem', margin: 0 }}>Fill out the parameters below and an executive will contact you shortly.</p>
            </div>

            {formSubmitted ? (
              <div style={{ padding: '40px', textAlign: 'center', background: 'rgba(16, 185, 129, 0.12)', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <CheckCircle2 size={48} color="#10B981" style={{ margin: '0 auto 16px' }} />
                <h4 style={{ color: '#ffffff', fontSize: '1.5rem', marginBottom: '8px', fontWeight: '800' }}>Inquiry Received Successfully!</h4>
                <p style={{ color: '#CBD5E1', fontSize: '0.95rem', margin: 0 }}>Thank you for reaching out to Josan Logistics. A senior freight coordinator is reviewing your request right now.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase' }}>Your Full Name *</label>
                    <input 
                      type="text" 
                      placeholder="e.g. John Doe" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      style={{ width: '100%', padding: '14px 18px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px', backgroundColor: 'rgba(2, 10, 8, 0.7)', color: '#fff', fontSize: '0.95rem', outline: 'none', transition: '0.3s' }} 
                      onFocus={(e) => e.target.style.borderColor = '#00E5A0'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase' }}>Corporate Email *</label>
                    <input 
                      type="email" 
                      placeholder="e.g. john@company.com" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      style={{ width: '100%', padding: '14px 18px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px', backgroundColor: 'rgba(2, 10, 8, 0.7)', color: '#fff', fontSize: '0.95rem', outline: 'none', transition: '0.3s' }} 
                      onFocus={(e) => e.target.style.borderColor = '#00E5A0'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                    />
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase' }}>Phone Number *</label>
                    <input 
                      type="tel" 
                      placeholder="+65 XXXX XXXX" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      style={{ width: '100%', padding: '14px 18px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px', backgroundColor: 'rgba(2, 10, 8, 0.7)', color: '#fff', fontSize: '0.95rem', outline: 'none', transition: '0.3s' }} 
                      onFocus={(e) => e.target.style.borderColor = '#00E5A0'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase' }}>Service Required</label>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      style={{ width: '100%', padding: '14px 18px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px', backgroundColor: 'rgba(2, 10, 8, 0.7)', color: '#fff', fontSize: '0.95rem', outline: 'none', cursor: 'pointer' }}
                    >
                      <option style={{ background: '#04120E', color: '#fff' }} value="General Inquiries">General Inquiries</option>
                      <option style={{ background: '#04120E', color: '#fff' }} value="Transportation & Haulage">Transportation & Haulage</option>
                      <option style={{ background: '#04120E', color: '#fff' }} value="International Freight Forwarding">International Freight Forwarding</option>
                      <option style={{ background: '#04120E', color: '#fff' }} value="Warehousing & Storage">Warehousing & Storage</option>
                      <option style={{ background: '#04120E', color: '#fff' }} value="3PL / 4PL Consulting">3PL / 4PL Consulting</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase' }}>Project & Cargo Specifications *</label>
                  <textarea 
                    placeholder="Please specify cargo type, estimated volume/weight, origin, destination, and desired timeline..." 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    style={{ width: '100%', padding: '14px 18px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px', backgroundColor: 'rgba(2, 10, 8, 0.7)', color: '#fff', fontSize: '0.95rem', resize: 'vertical', outline: 'none', transition: '0.3s' }} 
                    onFocus={(e) => e.target.style.borderColor = '#00E5A0'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
                  <input type="checkbox" id="terms" required style={{ width: '18px', height: '18px', accentColor: '#FF9900', cursor: 'pointer' }} />
                  <label htmlFor="terms" style={{ color: '#E2E8F0', fontSize: '0.9rem', cursor: 'pointer' }}>
                    I authorize Josan Logistics to process my data for quote generation in accordance with Singapore PDPA regulations.
                  </label>
                </div>

                <button 
                  type="submit" 
                  className="btn-primary"
                  style={{ 
                    marginTop: '15px',
                    padding: '16px 36px', 
                    fontSize: '1.05rem', 
                    width: '100%',
                    justifyContent: 'center',
                    boxShadow: '0 10px 30px rgba(255, 153, 0, 0.4)'
                  }}
                >
                  <Send size={18} />
                  Instant Quote ↗
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;

