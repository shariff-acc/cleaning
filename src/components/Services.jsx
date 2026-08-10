import React from 'react';
import { Home, Building2, Sparkles, Check, ShieldCheck } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      id: 'residential',
      title: 'Residential Cleaning',
      icon: Home,
      desc: 'Complete home cleaning designed to give you your free time back. Flexible weekly, bi-weekly, or monthly schedules.',
      price: '$89 / visit',
      features: [
        'Kitchen & Bathroom Sanitization',
        'Dusting, Vacuuming & Floor Mopping',
        'Trash Removal & Linen Change',
      ],
      delayClass: 'reveal-delay-1',
    },
    {
      id: 'commercial',
      title: 'Commercial Cleaning',
      icon: Building2,
      desc: 'Immaculate office spaces, retail outlets, and commercial facilities that boost employee productivity and impress clients.',
      price: '$149 / visit',
      features: [
        'Workstation & Desk Disinfection',
        'High-Traffic Common Area Care',
        'Flexible After-Hours Scheduling',
      ],
      delayClass: 'reveal-delay-2',
    },
    {
      id: 'deep',
      title: 'Deep Cleaning',
      icon: Sparkles,
      desc: 'An intensive top-to-bottom scrub targeting hidden grime, appliance interiors, tile grout, and hard-to-reach spaces.',
      price: '$179 / visit',
      features: [
        'Oven, Fridge & Cabinet Interiors',
        'Grout Scrub & Baseboard Polish',
        'Move-In / Move-Out Readiness',
      ],
      delayClass: 'reveal-delay-3',
    },
  ];

  const handleBookClick = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section section-alt" id="services">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-tag">
            <ShieldCheck className="w-4 h-4" />
            What We Do
          </div>
          <h2 className="section-title">Professional Cleaning Services</h2>
          <p className="section-subtitle">
            Tailored cleaning solutions for every home, office, and deep detail requirement across Canada.
          </p>
        </div>

        <div className="services-grid">
          {servicesList.map((service) => {
            const IconComponent = service.icon;
            return (
              <div key={service.id} className={`service-card reveal-on-scroll ${service.delayClass}`}>
                <div className="service-icon-wrap">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>

                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <Check className="w-4 h-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="service-footer">
                  <div className="service-price">
                    <span>Starting From</span>
                    <strong>{service.price}</strong>
                  </div>
                  <a
                    href="#contact"
                    onClick={handleBookClick}
                    className="btn btn-secondary"
                    style={{ padding: '0.6rem 1.2rem', fontSize: '0.875rem' }}
                  >
                    Book Now
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
