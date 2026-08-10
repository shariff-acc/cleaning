import React from 'react';
import { Star, CheckCircle2, MessageSquareQuote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      location: 'Toronto, ON',
      role: 'Verified Homeowner',
      avatar: 'SM',
      avatarBg: 'var(--grad-primary)',
      quote:
        '"Cleananada transformed our home before our family gathering. The team was punctual, friendly, and left our kitchen and bathrooms looking brand new!"',
      delayClass: 'reveal-delay-1',
    },
    {
      id: 2,
      name: 'David Chen',
      location: 'Vancouver, BC',
      role: 'Office Manager',
      avatar: 'DC',
      avatarBg: 'var(--clr-secondary)',
      quote:
        '"We\'ve used Cleananada for our tech office in Vancouver for over a year. The eco-friendly products smell fantastic and our employees love coming into a spotless space."',
      delayClass: 'reveal-delay-2',
    },
    {
      id: 3,
      name: 'Elena Roy',
      location: 'Calgary, AB',
      role: 'Verified Homeowner',
      avatar: 'ER',
      avatarBg: 'var(--clr-accent)',
      quote:
        '"The deep cleaning service before our move-in was worth every penny. Every drawer, oven interior, and baseboard was pristine. Highly recommend!"',
      delayClass: 'reveal-delay-3',
    },
  ];

  return (
    <section className="section section-alt" id="testimonials">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-tag">
            <MessageSquareQuote className="w-4 h-4" />
            Client Reviews
          </div>
          <h2 className="section-title">Loved by Canadians Nationwide</h2>
          <p className="section-subtitle">
            Hear what our satisfied homeowners and business managers have to say about Cleananada.
          </p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((rev) => (
            <div key={rev.id} className={`testimonial-card reveal-on-scroll ${rev.delayClass}`}>
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="testimonial-quote">{rev.quote}</p>

              <div className="testimonial-user">
                <div className="testimonial-avatar" style={{ background: rev.avatarBg }}>
                  {rev.avatar}
                </div>
                <div className="testimonial-meta">
                  <strong>{rev.name}</strong>
                  <span>{rev.location}</span>
                  <div className="verified-badge">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {rev.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
