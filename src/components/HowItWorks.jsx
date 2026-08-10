import React from 'react';
import { CalendarCheck, Sparkles, Smile, Clock } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: 1,
      title: 'Book Online',
      desc: 'Select your service, choose a convenient date, and customize your quote in under 60 seconds.',
      icon: CalendarCheck,
      delayClass: 'reveal-delay-1',
    },
    {
      num: 2,
      title: 'We Clean',
      desc: 'Our background-checked professionals arrive fully equipped with premium eco-friendly supplies.',
      icon: Sparkles,
      delayClass: 'reveal-delay-2',
    },
    {
      num: 3,
      title: 'You Relax',
      desc: 'Step into a fresh, spotless, healthy space and enjoy your well-deserved free time!',
      icon: Smile,
      delayClass: 'reveal-delay-3',
    },
  ];

  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-tag">
            <Clock className="w-4 h-4" />
            Simple Process
          </div>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Getting a sparkling clean space is quick and effortless in 3 easy steps.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div key={step.num} className={`step-card reveal-on-scroll ${step.delayClass}`}>
                <div className="step-number">{step.num}</div>
                <div className="step-icon">
                  <IconComp className="w-9 h-9" />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
