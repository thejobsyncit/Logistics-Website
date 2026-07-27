import React from 'react';
import { Truck, Ship, Warehouse, RefreshCw, ShoppingCart, ShieldCheck, Clock, CheckCircle2, ArrowRight, Layers, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const allServices = [
    {
      title: "Transportation Services",
      desc: "Our transportation division provides comprehensive overland freight capabilities designed for speed, safety, and strict schedule adherence across Singapore and regional cross-border routes.",
      img: "/inventory_truck_morning.png",
      features: [
        "Local container haulage & direct distribution",
        "Cross-border trucking to West Malaysia & Thailand",
        "Dedicated GPS-tracked container & box-truck fleet",
        "Express same-day & scheduled time-definite delivery"
      ]
    },
    {
      title: "International Freight Forwarding",
      desc: "We coordinate complex international cargo movements across air, sea, and land networks, managing all documentation, customs clearance, and multi-modal transfers.",
      img: "/import_clearance_morning.png",
      features: [
        "Air Freight (Priority Express, Consolidated & Charter)",
        "Sea Freight (FCL Full Container & LCL Groupage)",
        "Automated customs clearance & regulatory compliance",
        "End-to-end door-to-door global forwarding"
      ]
    },
    {
      title: "Warehousing & Distribution",
      desc: "Our modern, climate-controlled warehousing facilities provide secure storage and intelligent inventory control to optimize your supply chain responsiveness.",
      img: "/bulk_handling_morning.png",
      features: [
        "Ambient, bonded, and climate-controlled storage",
        "Precision Pick, Pack & Labeling operations",
        "Real-time cloud WMS inventory tracking",
        "Cross-docking & rapid consolidation services"
      ]
    },
    {
      title: "3PL & 4PL Supply Chain Solutions",
      desc: "We act as your strategic supply chain engineering partner, designing integrated logistics architectures that eliminate bottlenecks and minimize operational spend.",
      img: "/cement_delivery_morning.png",
      features: [
        "End-to-end logistics workflow redesign",
        "Dedicated warehouse & transport management",
        "Route optimization & freight cost auditing",
        "Vendor management & KPI performance reporting"
      ]
    },
    {
      title: "E-Commerce & Retail Logistics",
      desc: "Engineered specifically for high-volume modern digital brands, providing high-velocity order fulfillment, automated inventory sync, and reverse logistics.",
      img: "/tile_transport_morning.png",
      features: [
        "Seamless API integration with Shopify, WooCommerce & marketplaces",
        "Same-day & next-day B2C parcel dispatch",
        "Automated reverse logistics & returns inspection",
        "Custom branded packaging & promotional kitting"
      ]
    },
    {
      title: "Specialized Industry Logistics",
      desc: "Tailored transport and storage protocols for mission-critical industries requiring specialized handling, temperature control, and high-security escorts.",
      img: "/tmt_rods_morning.png",
      features: [
        "Healthcare, Pharmaceuticals & Medical Devices",
        "Electronics, Semiconductors & High-Value Tech",
        "Heavy Manufacturing, Industrial & Automotive Parts",
        "Fast-Moving Consumer Goods (FMCG) & Retail"
      ]
    }
  ];

  return (
    <div className="animate-fade-in" style={{ backgroundColor: 'var(--bg-dark)', color: 'var(--text-light)', minHeight: '100vh', paddingBottom: '80px' }}>
      <PageBanner title="Services" path="Services" />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%' }}>
        
        {/* Header Intro */}
        <div style={{ textAlign: 'center', marginBottom: '70px', maxWidth: '800px', margin: '0 auto 70px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(5, 150, 105, 0.1)', color: '#059669', padding: '6px 16px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '16px', border: '1px solid rgba(5, 150, 105, 0.25)' }}>
            <Layers size={14} /> COMPLETE SUPPLY CHAIN PORTFOLIO
          </div>
          <h2 className="heading-primary" style={{ fontSize: '3.2rem', marginBottom: '20px' }}>
            Comprehensive Logistics <br />
            <span style={{ background: 'linear-gradient(90deg, #059669, #0284C7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Engineered for Enterprise
            </span>
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-gray)', lineHeight: '1.8' }}>
            From high-speed local container transport to intricate global freight forwarding and automated 3PL fulfillment, Josan Logistics delivers reliability at every link of your supply chain.
          </p>
        </div>

        {/* Detailed Services List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '50px', marginBottom: '100px' }}>
          {allServices.map((service, index) => (
            <div key={index} className="glass-card" style={{ 
              display: 'flex', 
              flexDirection: index % 2 === 1 ? 'row-reverse' : 'row', 
              flexWrap: 'wrap',
              gap: '40px', 
              padding: '40px',
              alignItems: 'center',
              borderLeft: index % 2 === 0 ? '4px solid #00E5A0' : '4px solid #FF9900'
            }}>
              <div style={{ flex: '1 1 420px', borderRadius: '18px', overflow: 'hidden', position: 'relative', minHeight: '320px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                <img src={service.img} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, transition: '0.5s' }} className="service-img" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(4, 18, 14, 0.8), transparent)' }}></div>
              </div>

              <div style={{ flex: '1 1 450px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: index % 2 === 0 ? '#00E5A0' : '#FF9900', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '10px' }}>
                  <Sparkles size={14} /> SERVICE DIVISION {index + 1}
                </div>
                <h3 style={{ fontSize: '2.2rem', color: 'var(--text-light)', marginBottom: '16px', fontWeight: '800', lineHeight: '1.2' }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-gray)', lineHeight: '1.8', marginBottom: '25px' }}>
                  {service.desc}
                </p>
                
                <h4 style={{ fontSize: '1rem', color: 'var(--text-light)', marginBottom: '16px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Key Operational Capabilities:
                </h4>
                <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', listStyle: 'none', padding: 0, margin: '0 0 30px' }}>
                  {service.features.map((feat, fIdx) => (
                    <li key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem', color: 'var(--text-gray)', lineHeight: '1.5' }}>
                      <CheckCircle2 color={index % 2 === 0 ? '#00E5A0' : '#FF9900'} size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact">
                  <button className="btn-primary" style={{ padding: '12px 28px', fontSize: '0.9rem' }}>
                    Request Service Quote <ArrowRight size={16} />
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Our Services Banner */}
        <div style={{ background: 'linear-gradient(135deg, #04070B 0%, #0F172A 100%)', padding: '60px', borderRadius: '30px', textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.12)', boxShadow: '0 30px 60px rgba(0,0,0,0.2)' }}>
          <h2 className="heading-secondary" style={{ fontSize: '2.6rem', marginBottom: '16px', color: '#FFFFFF' }}>Need a Custom Supply Chain Solution?</h2>
          <p style={{ color: '#CBD5E1', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto 35px', lineHeight: '1.7' }}>
            Our logistics engineers analyze your specific freight volumes, routes, and delivery timelines to construct a highly cost-effective, custom-tailored logistics package.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact">
              <button className="btn-primary" style={{ padding: '18px 36px', fontSize: '1.05rem' }}>
                Consult an Engineer Today <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;

