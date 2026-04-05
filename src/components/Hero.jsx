
import { useState, useEffect } from "react";
import { heroSlides } from "./products";

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((c) => (c + 1) % heroSlides.length);

  return (
    <section className="hero">
      {heroSlides.map((slide, i) => (
        <div key={slide.id} className={`hero-slide${i === current ? " active" : ""}`}>
          <img src={slide.image} alt={slide.title} />
          <div className="hero-overlay" />
        </div>
      ))}

      <div className="hero-content">
        <h1 className="hero-title">{heroSlides[current].title}</h1>
        <p className="hero-subtitle">{heroSlides[current].subtitle}</p>
        
        {/* ADD OFFER TEXT */}
        <div style={{
          display: 'inline-block',
          background: '#C9A84C',
          color: '#0A0A0A',
          padding: '0.4rem 1.2rem',
          fontSize: '0.7rem',
          fontWeight: 'bold',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          borderRadius: '4px'
        }}>
          {heroSlides[current].offerText || "Special Offer Inside"}
        </div>
        
        <button className="hero-cta">
          <span>{heroSlides[current].cta}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
      </div>

      <div className="hero-dots">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? " active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      <div className="hero-arrows">
        <button className="hero-arrow" onClick={prev}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button className="hero-arrow" onClick={next}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </section>
  );
}
