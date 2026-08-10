import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Send } from 'lucide-react';

export default function QuoteForm() {
  const [sqft, setSqft] = useState(1200);
  const [serviceType, setServiceType] = useState('residential');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Rate tiers
  const rates = {
    residential: 0.10,
    commercial: 0.12,
    deep: 0.15,
    move: 0.14,
  };

  const minPrices = {
    residential: 99,
    commercial: 179,
    deep: 149,
    move: 149,
  };

  // Calculate live estimate
  const currentRate = rates[serviceType] || 0.10;
  let estimatedPrice = Math.round(sqft * currentRate);
  const minP = minPrices[serviceType] || 99;
  if (estimatedPrice < minP) estimatedPrice = minP;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      alert('Please fill in required fields (Name and Email).');
      return;
    }
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSqft(1200);
    setServiceType('residential');
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="quote-grid">
          {/* Left info column */}
          <div className="quote-info-box reveal-on-scroll">
            <div>
              <div className="section-tag">
                <Phone className="w-4 h-4" />
                Get In Touch
              </div>
              <h2 className="section-title">Request Your Free Instant Quote</h2>
              <p className="section-subtitle" style={{ textAlign: 'left' }}>
                Fill out the form to calculate an instant estimate and schedule your preferred cleaning slot.
              </p>
            </div>

            <div className="quote-info-card">
              <div className="quote-info-icon">
                <Phone className="w-6 h-6" />
              </div>
              <div className="quote-info-content">
                <h4>Call Us Toll-Free</h4>
                <p>1-800-CLEAN-CA (1-800-253-2622)</p>
              </div>
            </div>

            <div className="quote-info-card">
              <div className="quote-info-icon">
                <Mail className="w-6 h-6" />
              </div>
              <div className="quote-info-content">
                <h4>Email Inquiries</h4>
                <p>hello@cleananada.ca</p>
              </div>
            </div>

            <div className="quote-info-card">
              <div className="quote-info-icon">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="quote-info-content">
                <h4>Service Hubs</h4>
                <p>Toronto, Vancouver, Calgary, Montreal, Ottawa & Edmonton</p>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="quote-form-card reveal-on-scroll reveal-delay-1">
            <form onSubmit={handleSubmit}>
              {/* Estimator widget */}
              <div className="estimator-widget">
                <div className="estimator-header">
                  <span className="estimator-title">Estimated Cost</span>
                  <div className="estimator-price">${estimatedPrice}</div>
                </div>
                <div className="estimator-slider-wrap">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--clr-text-muted)' }}>
                    <span>Property Size</span>
                    <strong>{sqft.toLocaleString()} sq ft</strong>
                  </div>
                  <input
                    type="range"
                    className="estimator-range"
                    min="500"
                    max="4000"
                    step="100"
                    value={sqft}
                    onChange={(e) => setSqft(parseInt(e.target.value, 10))}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="full-name" className="form-label">Full Name *</label>
                  <input
                    type="text"
                    id="full-name"
                    className="form-control"
                    placeholder="e.g. Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email-address" className="form-label">Email Address *</label>
                  <input
                    type="email"
                    id="email-address"
                    className="form-control"
                    placeholder="e.g. jane@example.ca"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone-number" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phone-number"
                    className="form-control"
                    placeholder="(416) 555-0199"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service-type" className="form-label">Service Type *</label>
                  <select
                    id="service-type"
                    className="form-control"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    required
                  >
                    <option value="residential">Residential Cleaning</option>
                    <option value="commercial">Commercial Cleaning</option>
                    <option value="deep">Deep Cleaning</option>
                    <option value="move">Move-In / Move-Out</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message / Special Instructions</label>
                <textarea
                  id="message"
                  className="form-control"
                  placeholder="Tell us about any specific areas, pet details, or preferred dates..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-glow" style={{ width: '100%', marginTop: '0.5rem' }}>
                Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <div className={`modal-overlay ${modalOpen ? 'active' : ''}`} onClick={handleModalClose}>
        <div className="modal-card" onClick={(e) => e.stopPropagation()}>
          <div className="modal-icon">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="modal-title">Quote Request Received!</h3>
          <p className="modal-desc">
            Thank you for contacting Cleananada. Our team is preparing your personalized cleaning proposal and will reach out within 15 minutes.
          </p>
          <button className="btn btn-primary" onClick={handleModalClose}>
            Close & Continue
          </button>
        </div>
      </div>
    </section>
  );
}
