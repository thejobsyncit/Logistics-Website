import React from 'react';
import { Shield, Clock, Star, Lightbulb, CheckCircle2, Users, Leaf, HeartHandshake, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const AboutPage = () => {
  const coreValues = [
    { title: "Integrity", desc: "We operate with honesty, transparency, and professionalism.", icon: <Shield color="#E61C24" size={32} /> },
    { title: "Reliability", desc: "Delivering consistent logistics solutions that clients can depend on.", icon: <Clock color="#E61C24" size={32} /> },
    { title: "Customer Excellence", desc: "Putting customer satisfaction at the center of every service.", icon: <Star color="#E61C24" size={32} /> },
    { title: "Innovation", desc: "Leveraging modern technology to improve efficiency.", icon: <Lightbulb color="#E61C24" size={32} /> },
    { title: "Accountability", desc: "Taking ownership of every shipment and customer commitment.", icon: <CheckCircle2 color="#E61C24" size={32} /> },
    { title: "Teamwork", desc: "Working together to deliver exceptional logistics experiences.", icon: <Users color="#E61C24" size={32} /> }
  ];

  const commitmentSections = [
    { title: "Our Commitment", desc: "At Josan Logistics, every shipment represents a promise. We are committed to delivering logistics solutions that enhance operational efficiency, reduce costs, and create lasting value for our customers. Our goal is to become an extension of your business by providing dependable transportation, warehousing, and supply chain services that help you succeed in today's competitive marketplace.", icon: <HeartHandshake color="#00AEEF" size={40} /> },
    { title: "Sustainability", desc: "Josan Logistics is committed to environmentally responsible business practices by promoting efficient route planning, reducing operational waste, and continuously improving logistics processes that contribute to a greener future.", icon: <Leaf color="#00AEEF" size={40} /> },
    { title: "Health, Safety & Quality", desc: "Safety is at the heart of everything we do. We maintain strict quality standards, ensure regulatory compliance, and continuously train our team to provide secure cargo handling and safe transportation services.", icon: <ShieldCheck color="#00AEEF" size={40} /> }
  ];

  return (
    <div className="animate-fade-in" style={{ backgroundColor: '#f9f9f9', color: '#333' }}>
      <PageBanner title="About Us" />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px 40px' }}>
        
        {/* Intro Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '900px', margin: '0 auto 60px' }}>
          <h1 style={{ fontSize: '3rem', color: '#000033', marginBottom: '20px', fontWeight: '900' }}>About Josan Logistics</h1>
          <div style={{ width: '80px', height: '4px', backgroundColor: '#E61C24', margin: '0 auto 30px' }}></div>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px', color: '#555' }}>
            Josan Logistics Pte. Ltd. was established with the vision of becoming a trusted logistics partner for businesses across Singapore and international markets. We provide comprehensive logistics solutions tailored to the unique needs of manufacturers, retailers, e-commerce businesses, importers, exporters, and industrial enterprises.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555' }}>
            Our commitment to operational excellence, customer satisfaction, and continuous innovation enables us to deliver seamless logistics services that support business growth and improve supply chain efficiency. With a professional team, reliable logistics network, and technology-driven processes, we simplify transportation and logistics so our clients can focus on growing their business.
          </p>
        </div>

        {/* Vision & Mission */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px', marginBottom: '80px' }}>
          <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderTop: '5px solid #00AEEF' }}>
            <h2 style={{ fontSize: '2rem', color: '#000033', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ backgroundColor: 'rgba(0,174,239,0.1)', padding: '10px', borderRadius: '50%', color: '#00AEEF' }}><Star size={28} /></span>
              Our Vision
            </h2>
            <p style={{ lineHeight: '1.8', color: '#666', fontSize: '1.05rem' }}>
              To become a leading logistics and supply chain solutions provider in Singapore, recognized for reliability, innovation, operational excellence, and customer satisfaction.
            </p>
          </div>
          <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderTop: '5px solid #E61C24' }}>
            <h2 style={{ fontSize: '2rem', color: '#000033', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ backgroundColor: 'rgba(230,28,36,0.1)', padding: '10px', borderRadius: '50%', color: '#E61C24' }}><CheckCircle2 size={28} /></span>
              Our Mission
            </h2>
            <ul style={{ lineHeight: '1.8', color: '#666', fontSize: '1.05rem', listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}><CheckCircle2 color="#00AEEF" size={20} style={{ flexShrink: 0, marginTop: '5px' }} /> Deliver dependable and efficient logistics services.</li>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}><CheckCircle2 color="#00AEEF" size={20} style={{ flexShrink: 0, marginTop: '5px' }} /> Build long-term partnerships based on trust and transparency.</li>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}><CheckCircle2 color="#00AEEF" size={20} style={{ flexShrink: 0, marginTop: '5px' }} /> Provide customized supply chain solutions for every client.</li>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}><CheckCircle2 color="#00AEEF" size={20} style={{ flexShrink: 0, marginTop: '5px' }} /> Continuously invest in technology and operational improvements.</li>
              <li style={{ display: 'flex', gap: '10px' }}><CheckCircle2 color="#00AEEF" size={20} style={{ flexShrink: 0, marginTop: '5px' }} /> Promote safe, sustainable, and environmentally responsible logistics practices.</li>
            </ul>
          </div>
        </div>

        {/* Core Values */}
        <div style={{ marginBottom: '80px' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#000033', marginBottom: '40px', textAlign: 'center', fontWeight: 'bold' }}>Our Core Values</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {coreValues.map((val, i) => (
              <div key={i} style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }} 
                   onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'; }}
                   onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.03)'; }}>
                <div style={{ backgroundColor: 'rgba(230,28,36,0.1)', padding: '15px', borderRadius: '50%', marginBottom: '20px' }}>
                  {val.icon}
                </div>
                <h3 style={{ color: '#000033', marginBottom: '15px', fontSize: '1.4rem' }}>{val.title}</h3>
                <p style={{ color: '#666', fontSize: '1rem', lineHeight: '1.6' }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment & Sustainability */}
        <div style={{ backgroundColor: '#000033', padding: '60px 40px', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-10%', right: '-5%', opacity: '0.05' }}>
            <HeartHandshake size={400} color="#fff" />
          </div>
          
          <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '50px', textAlign: 'center', position: 'relative', zIndex: '1' }}>Our Commitment & Sustainability</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', position: 'relative', zIndex: '1' }}>
            {commitmentSections.map((section, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '30px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
                <div style={{ marginBottom: '20px' }}>{section.icon}</div>
                <h3 style={{ color: '#00AEEF', marginBottom: '15px', fontSize: '1.5rem' }}>{section.title}</h3>
                <p style={{ color: '#e0e0e0', lineHeight: '1.8', fontSize: '1rem' }}>{section.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
