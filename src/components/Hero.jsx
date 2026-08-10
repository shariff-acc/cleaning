import React from 'react';
import { Star, ShieldCheck, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">
        <div className="hero-content reveal-on-scroll">
          <div className="hero-pill">
            <span className="hero-pill-sparkle">✦</span> Premier Cleaning Services in Canada
          </div>
          <h1 className="hero-title">
            Spotless Spaces, <br /><span className="hero-title-highlight">Every Single Time.</span>
          </h1>
          <p className="hero-subtitle">
            Experience pristine homes and gleaming workspaces with Cleananada. Trusted by 500+ Canadian families and commercial spaces for eco-friendly, reliable, and thorough cleaning services.
          </p>
          <div className="hero-actions">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="btn btn-primary btn-glow"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, 'services')}
              className="btn btn-secondary"
            >
              Explore Services
            </a>
          </div>

          <div className="hero-trust-bar">
            <div className="trust-item">
              <div className="trust-item-icon">
                <Star className="w-4 h-4 fill-current text-amber-500" />
              </div>
              <div className="trust-item-text">
                <strong>4.9 / 5 Rating</strong>
                <span>Over 500+ Reviews</span>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-item-icon">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="trust-item-text">
                <strong>100% Insured</strong>
                <span>Bonded & Vetted</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal-on-scroll reveal-delay-1">
          <div className="hero-image-frame">
            <img
              src="/assets/images/hero-bg.png"
              alt="Cleananada spotless residential living room interior"
              width="600"
              height="480"
            />
          </div>
          <div className="hero-floating-card floating-card-1">
            <div className="floating-icon">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="floating-info">
              <strong>100% Non-Toxic</strong>
              <span>Eco-friendly products</span>
            </div>
          </div>
          <div className="hero-floating-card floating-card-2">
            <div className="floating-icon">
              <Clock className="w-5 h-5" />
            </div>
            <div className="floating-info">
              <strong>Instant Booking</strong>
              <span>Fast 60s quote</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
