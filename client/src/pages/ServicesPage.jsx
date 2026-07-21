import React from 'react';
import PageBanner from '../components/PageBanner';

const ServicesPage = () => {
  const serviceCategories = [
    {
      title: "Transportation Services",
      desc: "We provide efficient transportation solutions designed to meet diverse business requirements.",
      items: ["Local Distribution", "Island-wide Delivery", "Dedicated Fleet Services", "Point-to-Point Delivery", "Scheduled Distribution", "Last-Mile Delivery", "Commercial Cargo Transportation", "Project Cargo Handling"]
    },
    {
      title: "Freight Forwarding",
      desc: "Our freight solutions ensure smooth movement of goods across international markets.",
      items: ["Air Freight", "Sea Freight", "Import & Export Logistics", "Customs Clearance Support", "Cargo Consolidation", "Door-to-Door Delivery", "International Shipping Coordination"]
    },
    {
      title: "Warehousing & Distribution",
      desc: "Our warehouse management services help businesses optimize inventory and distribution.",
      items: ["General Warehousing", "Inventory Management", "Pick & Pack Services", "Cross-Docking", "Distribution Centre Operations", "Storage Solutions", "Stock Control & Reporting"]
    },
    {
      title: "Supply Chain Solutions",
      desc: "We offer integrated supply chain services to improve operational efficiency.",
      items: ["Third-Party Logistics (3PL)", "Contract Logistics", "Distribution Management", "Reverse Logistics", "Order Fulfilment", "Procurement Logistics", "Supply Chain Consulting"]
    },
    {
      title: "E-Commerce Logistics",
      desc: "Supporting modern online businesses with reliable fulfilment services.",
      items: ["Order Processing", "Same-Day Delivery", "Next-Day Delivery", "Returns Management", "Parcel Distribution", "Marketplace Logistics Support"]
    }
  ];

  return (
    <div className="animate-fade-in" style={{ backgroundColor: '#fff', color: '#333' }}>
      <PageBanner title="Our Services" />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px 40px' }}>
        <p style={{ fontSize: '1.1rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px', color: '#666' }}>
          Explore our comprehensive range of logistics and transportation services designed to meet your business needs and optimize your supply chain.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px', marginBottom: '60px' }}>
          {serviceCategories.map((category, idx) => (
            <div key={idx} style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '10px', borderTop: '4px solid #E61C24', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: '1.8rem', color: '#000033', marginBottom: '15px' }}>{category.title}</h2>
              <p style={{ color: '#555', marginBottom: '20px' }}>{category.desc}</p>
              <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {category.items.map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
                    <span style={{ color: '#00AEEF', fontWeight: 'bold' }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: '#000033', color: '#fff', padding: '40px', borderRadius: '10px', textAlign: 'center' }}>
          <h2 style={{ color: '#00AEEF', marginBottom: '20px', fontSize: '2rem' }}>Industries We Serve</h2>
          <p style={{ marginBottom: '30px' }}>Josan Logistics proudly serves clients across multiple industries.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px' }}>
            {["Manufacturing", "Retail", "E-Commerce", "FMCG", "Food & Beverage", "Healthcare & Pharmaceuticals", "Electronics", "Automotive", "Construction", "Industrial Equipment", "Engineering", "Consumer Goods"].map((ind, i) => (
              <span key={i} style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '20px', fontSize: '0.9rem' }}>
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
