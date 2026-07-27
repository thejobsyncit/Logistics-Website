import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';

const Services = () => {
  const servicesData = [
    {
      title: "Transportation Services",
      desc: "High-velocity local & cross-border freight transport designed for demanding enterprise timelines.",
      img: "/inventory_truck_morning.png",
      tag: "Fleet Management"
    },
    {
      title: "Freight Forwarding",
      desc: "Seamless air, sea, and land cargo forwarding with full customs clearance and tracking.",
      img: "/import_clearance_morning.png",
      tag: "Global Transit"
    },
    {
      title: "Warehousing & Distribution",
      desc: "State-of-the-art climate-controlled storage, pick-pack operations, and inventory control.",
      img: "/bulk_handling_morning.png",
      tag: "Smart Storage"
    },
    {
      title: "Supply Chain Solutions",
      desc: "Integrated 3PL & 4PL consulting to eliminate bottlenecks and optimize operational spend.",
      img: "/cement_delivery_morning.png",
      tag: "Enterprise 3PL"
    },
    {
      title: "E-Commerce Logistics",
      desc: "Rapid same-day fulfillment, automated returns management, and API-driven marketplace sync.",
      img: "/tile_transport_morning.png",
      tag: "Next-Day Delivery"
    },
    {
      title: "Industries We Serve",
      desc: "Proudly supporting Manufacturing, Retail, FMCG, Electronics, Healthcare, and Automotive.",
      img: "/tmt_rods_morning.png",
      tag: "Multi-Sector"
    }
  ];

  return (
    <section id="services" className="section-padding services-section">
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 20px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 153, 0, 0.15)', color: '#FF9900', padding: '6px 16px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '15px', border: '1px solid rgba(255, 153, 0, 0.35)' }}>
          <Layers size={14} /> WHAT WE DO
        </div>
        
        <h2 className="heading-secondary" style={{ fontSize: '3.2rem', marginBottom: '20px' }}>
          World-Class <span style={{ background: 'linear-gradient(90deg, #059669, #0284C7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Logistics Solutions</span>
        </h2>
        
        <p style={{ color: 'var(--text-gray)', fontSize: '1.1rem', lineHeight: '1.7' }}>
          We provide end-to-end supply chain engineering. Explore our comprehensive portfolio of specialized transportation and warehousing capabilities.
        </p>
      </div>
      
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <Link to="/services" key={index} style={{ textDecoration: 'none' }}>
            <div className="service-card">
              <img src={service.img} alt={service.title} className="service-img" />
              <div className="service-card-overlay"></div>
              
              <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
                <span style={{ background: 'rgba(4, 18, 14, 0.85)', backdropFilter: 'blur(8px)', color: '#00E5A0', padding: '5px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', border: '1px solid rgba(0, 229, 160, 0.3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {service.tag}
                </span>
              </div>

              <div className="service-card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontWeight: '800', margin: 0 }}>{service.title}</h3>
                  <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: '0.3s' }}>
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                <p style={{ fontSize: '0.95rem', color: '#CBD5E1', lineHeight: '1.6', margin: 0, opacity: '0.9' }}>
                  {service.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px', color: '#FF9900', fontSize: '0.85rem', fontWeight: '700' }}>
                  <span>Services ↗</span> <ArrowUpRight size={14} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <Link to="/services">
          <button className="btn-outline" style={{ padding: '16px 36px' }}>
            View All Services ↗
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Services;

