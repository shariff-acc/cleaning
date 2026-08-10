import React, { useState, useRef } from 'react';
import { SlidersHorizontal, ChevronsLeftRight } from 'lucide-react';

function ComparisonSliderCard({ title, desc, beforeImg, afterImg, altBefore, altAfter, delayClass }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const updatePos = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let offsetX = clientX - rect.left;
    if (offsetX < 0) offsetX = 0;
    if (offsetX > rect.width) offsetX = rect.width;
    const percentage = (offsetX / rect.width) * 100;
    setSliderPos(percentage);
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    updatePos(e.clientX);
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updatePos(e.clientX);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    if (containerRef.current) {
      try {
        containerRef.current.releasePointerCapture(e.pointerId);
      } catch (err) {
        // Pointer capture released
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setSliderPos((prev) => Math.max(5, prev - 5));
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      setSliderPos((prev) => Math.min(95, prev + 5));
      e.preventDefault();
    }
  };

  return (
    <div className={`ba-card reveal-on-scroll ${delayClass}`}>
      <div
        ref={containerRef}
        className="ba-slider-container"
        tabIndex="0"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ '--slider-pos': `${sliderPos}%` }}
      >
        {/* Layer 1: BEFORE (Dirty) image on full 100% background */}
        <div className="ba-image ba-image-before">
          <img src={beforeImg} alt={altBefore} />
        </div>

        {/* Layer 2: AFTER (Clean) image clipped from sliderPos to 100% */}
        <div
          className="ba-image ba-image-after"
          style={{
            clipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)`,
            WebkitClipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)`,
          }}
        >
          <img src={afterImg} alt={altAfter} />
        </div>

        <span className="ba-badge ba-badge-before">BEFORE</span>
        <span className="ba-badge ba-badge-after">AFTER</span>

        <div className="ba-handle" style={{ left: `${sliderPos}%` }}>
          <div className="ba-handle-button">
            <ChevronsLeftRight className="w-5 h-5 text-sky-600" />
          </div>
        </div>
      </div>

      <div className="ba-card-info">
        <h3 className="ba-card-title">{title}</h3>
        <p className="ba-card-desc">{desc}</p>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const exampleCards = [
    {
      id: 'kitchen',
      title: 'Gleaming Kitchen Overhaul',
      desc: 'Stovetops, counters, and cabinets restored to showroom shine with non-toxic degreasers.',
      beforeImg: '/assets/images/kitchen-before.png',
      afterImg: '/assets/images/kitchen-after.png',
      altBefore: 'Kitchen before cleaning with food stains and dirty stovetop',
      altAfter: 'Kitchen after cleaning with spotless marble and shiny appliances',
      delayClass: 'reveal-delay-1',
    },
    {
      id: 'bathroom',
      title: 'Bathroom Tile & Grout Restore',
      desc: 'Soap scum and water spots eliminated for a streak-free, sanitized, spa-like finish.',
      beforeImg: '/assets/images/bathroom-before.svg',
      afterImg: '/assets/images/bathroom-after.svg',
      altBefore: 'Bathroom sink before cleaning with water spots',
      altAfter: 'Bathroom sink after cleaning with sparkling chrome and spotless tiles',
      delayClass: 'reveal-delay-2',
    },
    {
      id: 'living',
      title: 'Living Room Refresh',
      desc: 'Dust-free surfaces, fluffed cushions, and polished hardwood for total relaxation.',
      beforeImg: '/assets/images/living-before.svg',
      afterImg: '/assets/images/living-after.svg',
      altBefore: 'Living room before cleaning cluttered and dusty',
      altAfter: 'Living room after cleaning organized and spotless',
      delayClass: 'reveal-delay-3',
    },
  ];

  return (
    <section className="section" id="before-after">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="section-tag">
            <SlidersHorizontal className="w-4 h-4" />
            Interactive Transformation
          </div>
          <h2 className="section-title">See the Cleananada Difference</h2>
          <p className="section-subtitle">
            Drag the slider left and right to witness the sparkling results our certified professionals deliver.
          </p>
        </div>

        <div className="ba-grid">
          {exampleCards.map((card) => (
            <ComparisonSliderCard key={card.id} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
