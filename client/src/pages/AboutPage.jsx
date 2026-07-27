import React from 'react';
import { Shield, Clock, Star, Lightbulb, CheckCircle2, Users, Leaf, HeartHandshake, ShieldCheck, Award, Zap } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const AboutPage = () => {
  const coreValues = [
    { title: "Integrity", desc: "We operate with uncompromising honesty, transparency, and international corporate governance.", icon: <Shield color="#FF9900" size={28} /> },
    { title: "Reliability", desc: "Delivering consistent, precision-scheduled logistics solutions that global enterprises depend on.", icon: <Clock color="#00E5A0" size={28} /> },
    { title: "Customer Excellence", desc: "Putting customer satisfaction and proactive communication at the center of every shipment.", icon: <Star color="#FFB800" size={28} /> },
    { title: "Digital Innovation", desc: "Leveraging AI-driven route optimization, GPS telemetry, and automated supply chain workflows.", icon: <Lightbulb color="#00E5A0" size={28} /> },
    { title: "Accountability", desc: "Taking total ownership of every cargo transit from warehouse origin to final destination.", icon: <CheckCircle2 color="#10B981" size={28} /> },
    { title: "Global Teamwork", desc: "Collaborating across cross-border hubs to deliver seamless logistics experiences.", icon: <Users color="#FF9900" size={28} /> }
  ];

  const commitmentSections = [
    { title: "Our Enterprise Commitment", desc: "At Josan Logistics, every shipment represents a binding promise. We are dedicated to delivering high-velocity logistics architecture that reduces operational friction, optimizes customs lead times, and creates measurable bottom-line value for our clients. We serve as an agile extension of your supply chain operations.", icon: <HeartHandshake color="#FF9900" size={36} /> },
    { title: "Environmental Sustainability", desc: "We are aggressively pioneering green logistics by implementing low-emission route planning, electric warehouse machinery, paperless automated documentation, and sustainable packaging initiatives that contribute to a carbon-neutral future.", icon: <Leaf color="#10B981" size={36} /> },
    { title: "Health, Safety & ISO Compliance", desc: "Safety and security govern every operational protocol. We enforce rigorous ISO-standard quality controls, full dangerous-goods (DG) compliance, and continuous driver and warehouse training to ensure zero cargo damage and maximum workplace safety.", icon: <ShieldCheck color="#00E5A0" size={36} /> }
  ];

  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--bg-dark)', color: 'var(--text-light)', minHeight: '100vh', paddingBottom: '80px' }}>
      <PageBanner title="About Us" path="About Us" />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%' }}>
        
        {/* Intro Section */}
        <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '860px', margin: '0 auto 80px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 153, 0, 0.15)', color: '#FF9900', padding: '6px 16px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '20px', border: '1px solid rgba(255, 153, 0, 0.35)' }}>
            <Award size={14} /> SINGAPORE LOGISTICS LEADER
          </div>
          <h2 className="heading-primary" style={{ fontSize: '3.5rem', marginBottom: '25px' }}>
            Engineering the Future of <br />
            <span style={{ background: 'linear-gradient(90deg, #FF9900, #FFC000)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Global Supply Chains
            </span>
          </h2>
          <p style={{ fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '20px', color: 'var(--text-gray)' }}>
            Josan Logistics Pte. Ltd. was established in Singapore with an unwavering mission to empower enterprises with intelligent, ultra-reliable logistics infrastructure. We provide tailored multi-modal transport, warehousing, and customs brokerage for manufacturing, e-commerce, and industrial leaders worldwide.
          </p>
          <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-gray)' }}>
            Our competitive edge lies in merging decades of physical freight expertise with next-generation digital visibility. When you partner with Josan Logistics, your supply chain becomes faster, more resilient, and completely transparent.
          </p>
        </div>

        {/* Vision & Mission Split Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', marginBottom: '90px' }}>
          <div className="glass-card" style={{ padding: '45px', borderRadius: '24px', borderTop: '4px solid #00E5A0', background: 'linear-gradient(180deg, #0F172A 0%, #04070B 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
              <div style={{ background: 'rgba(0, 229, 160, 0.15)', padding: '14px', borderRadius: '14px', color: '#00E5A0' }}>
                <Star size={28} />
              </div>
              <h3 style={{ fontSize: '2rem', color: '#ffffff', margin: 0, fontWeight: '800' }}>Our Corporate Vision</h3>
            </div>
            <p style={{ lineHeight: '1.8', color: '#CBD5E1', fontSize: '1.1rem', margin: 0 }}>
              To serve as Southeast Asia's most trusted logistics orchestrator, universally recognized for operational precision, zero-delay execution, and transformative supply chain innovations that accelerate global trade.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '45px', borderRadius: '24px', borderTop: '4px solid #FF9900', background: 'linear-gradient(180deg, #0F172A 0%, #04070B 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
              <div style={{ background: 'rgba(255, 153, 0, 0.15)', padding: '14px', borderRadius: '14px', color: '#FF9900' }}>
                <CheckCircle2 size={28} />
              </div>
              <h3 style={{ fontSize: '2rem', color: '#ffffff', margin: 0, fontWeight: '800' }}>Our Mission & Values</h3>
            </div>
            <ul style={{ lineHeight: '1.8', color: '#CBD5E1', fontSize: '1.05rem', listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}><CheckCircle2 color="#00E5A0" size={20} style={{ flexShrink: 0, marginTop: '4px' }} /> <span>Deliver zero-defect transportation and warehousing services.</span></li>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}><CheckCircle2 color="#00E5A0" size={20} style={{ flexShrink: 0, marginTop: '4px' }} /> <span>Cultivate enduring client relationships based on radical honesty.</span></li>
              <li style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}><CheckCircle2 color="#00E5A0" size={20} style={{ flexShrink: 0, marginTop: '4px' }} /> <span>Deploy intelligent telemetry for 24/7 real-time cargo visibility.</span></li>
              <li style={{ display: 'flex', gap: '12px' }}><CheckCircle2 color="#00E5A0" size={20} style={{ flexShrink: 0, marginTop: '4px' }} /> <span>Champion eco-friendly logistics and sustainable supply chains.</span></li>
            </ul>
          </div>
        </div>

        {/* Core Values Grid */}
        <div style={{ marginBottom: '100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="heading-secondary" style={{ fontSize: '2.8rem', marginBottom: '15px' }}>The Core Values That Drive Us</h2>
            <p style={{ color: 'var(--text-gray)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>Every decision at Josan Logistics is guided by these six foundational principles.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {coreValues.map((val, i) => (
              <div key={i} className="glass-card" style={{ padding: '35px 30px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(15, 23, 42, 0.05)', padding: '16px', borderRadius: '16px', marginBottom: '22px', border: '1px solid var(--border-glass)' }}>
                  {val.icon}
                </div>
                <h3 style={{ color: 'var(--text-light)', marginBottom: '12px', fontSize: '1.4rem', fontWeight: '800' }}>{val.title}</h3>
                <p style={{ color: 'var(--text-gray)', fontSize: '0.98rem', lineHeight: '1.7', margin: 0 }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment & Sustainability Deep Dive */}
        <div style={{ background: 'linear-gradient(135deg, #04070B 0%, #0F172A 100%)', padding: '70px 50px', borderRadius: '30px', border: '1px solid rgba(255, 255, 255, 0.12)', boxShadow: '0 30px 60px rgba(0,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-10%', right: '-5%', opacity: '0.03', pointerEvents: 'none' }}>
            <HeartHandshake size={450} color="#fff" />
          </div>
          
          <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: '1' }}>
            <h2 className="heading-secondary" style={{ fontSize: '2.8rem', marginBottom: '15px' }}>Our Enterprise Commitment</h2>
            <p style={{ color: '#CBD5E1', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>Delivering excellence across sustainability, safety, and client success.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', position: 'relative', zIndex: '1' }}>
            {commitmentSections.map((section, idx) => (
              <div key={idx} style={{ background: 'rgba(2, 10, 8, 0.6)', padding: '35px', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(12px)' }}>
                <div style={{ marginBottom: '24px', background: 'rgba(255, 255, 255, 0.05)', width: '65px', height: '65px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  {section.icon}
                </div>
                <h3 style={{ color: '#ffffff', marginBottom: '16px', fontSize: '1.4rem', fontWeight: '800' }}>{section.title}</h3>
                <p style={{ color: '#E2E8F0', lineHeight: '1.8', fontSize: '0.98rem', margin: 0 }}>{section.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;

