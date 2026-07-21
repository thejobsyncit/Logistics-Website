import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const servicesData = [
    {
      title: "Transportation Services",
      desc: "Efficient transportation solutions for diverse business requirements.",
      img: "/inventory_truck_morning.png"
    },
    {
      title: "Freight Forwarding",
      desc: "Smooth movement of goods across international markets.",
      img: "/import_clearance_morning.png"
    },
    {
      title: "Warehousing & Distribution",
      desc: "Warehouse management to optimize inventory and distribution.",
      img: "/bulk_handling_morning.png"
    },
    {
      title: "Supply Chain Solutions",
      desc: "Integrated supply chain services to improve operational efficiency.",
      img: "/cement_delivery_morning.png"
    },
    {
      title: "E-Commerce Logistics",
      desc: "Supporting modern online businesses with reliable fulfilment.",
      img: "/tile_transport_morning.png"
    },
    {
      title: "Industries We Serve",
      desc: "Proudly serving Manufacturing, Retail, E-Commerce, and more.",
      img: "/tmt_rods_morning.png"
    }
  ];

  return (
    <section id="services" className="section-padding services-section" style={{ backgroundColor: '#fff', color: '#000' }}>
      <span className="text-accent" style={{ fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', color: '#000033' }}>
        <span style={{ color: '#000033', marginRight: '5px' }}>◇</span> WHAT WE DO
      </span>
      <h2 className="heading-secondary" style={{ marginTop: '10px', color: '#000', fontSize: '3rem' }}>Logistic & Transport</h2>
      
      <div className="services-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {servicesData.map((service, index) => (
          <Link to="/services" key={index} style={{ textDecoration: 'none' }}>
            <div className="service-card" style={{ position: 'relative', borderRadius: '0', border: 'none', height: '300px', overflow: 'hidden', cursor: 'pointer' }}>
              <img src={service.img} alt={service.title} className="service-img" style={{ height: '100%', width: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '20px', color: '#fff', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '5px', fontWeight: 'bold' }}>{service.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{service.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Services;
