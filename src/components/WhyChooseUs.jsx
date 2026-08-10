import React from 'react';
import { Leaf, UserCheck, Award, Calendar, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const trustPoints = [
    {
      id: 'eco',
      title: '100% Eco-Friendly Products',
      desc: 'Plant-based, non-toxic cleaning formulas safe for children, pets, and the environment without harsh fumes.',
      icon: Leaf,
      delayClass: 'reveal-delay-1',
    },
    {
      id: 'staff',
      title: 'Trained Professionals',
      desc: 'Every cleaner undergoes rigorous background checks, comprehensive training, and performance reviews.',
      icon: UserCheck,
      delayClass: 'reveal-delay-2',
    },
    {
      id: 'guarantee',
      title: 'Satisfaction Guarantee',
      desc: "If you aren't completely thrilled with any area, notify us within 24 hours and we re-clean it for free.",
      icon: Award,
      delayClass: 'reveal-delay-3',
    },
    {
      id: 'schedule',
      title: 'Flexible Scheduling',
      desc: 'Easy online booking with simple rescheduling, flexible appointment windows, and zero contract lock-ins.',
      icon: Calendar,
      delayClass: 'reveal-delay-1',
    },
  ];

  return (
    <section className="section section-alt" id="why-us">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-tag">
            <ShieldCheck className="w-4 h-4" />
            Why Cleananada
          </div>
          <h2 className="section-title">Built on Trust, Quality & Care</h2>
          <p className="section-subtitle">
            We don't just clean spaces — we create healthier, happier living environments across Canada.
          </p>
        </div>

        <div className="why-grid">
          {trustPoints.map((point) => {
            const IconComp = point.icon;
            return (
              <div key={point.id} className={`why-card reveal-on-scroll ${point.delayClass}`}>
                <div className="why-icon">
                  <IconComp className="w-7 h-7" />
                </div>
                <h3 className="why-title">{point.title}</h3>
                <p className="why-desc">{point.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Stat Counter Banner */}
        <div className="stats-banner reveal-on-scroll">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Rooms Cleaned</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">99.4%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Non-Toxic & Safe</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
