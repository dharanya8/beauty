import aleveragel from "../assets/images/alaveragel.jpg";
import  faceoil1 from "../assets/images/faceoil1.jpg";
export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div className="about-images">
          <img
            className="about-img-main"
            src={aleveragel}
            alt="Jewellery craftsmanship"
          />
          <img
            className="about-img-accent"
            src={faceoil1}
            alt="Diamond ring"
          />
          <div className="about-gold-frame" />
        </div>

        <div className="about-content">
          <div className="about-eyebrow">Our Heritage</div>
          <h2 className="about-title">
            A Legacy of Natural Beauty
          </h2>
          <p className="about-text">
            Since our beginning, Glowly has been dedicated to enhancing natural beauty with care, 
            purity, and innovation. Our journey is rooted in the belief that true beauty comes 
            from healthy skin, mindful ingredients, and self-love.
          </p>
          <p className="about-text">
           We use only high-quality, skin-friendly, and ethically sourced ingredients. 
           Inspired by nature’s richness — from botanical extracts to essential oils — our 
           formulations are designed to bring out your natural glow and confidence every day.
          </p>

          <div className="about-stats">
            <div>
              <div className="about-stat-number">100+</div>
              <div className="about-stat-label">Years of Legacy</div>
            </div>
            <div>
              <div className="about-stat-number">50K+</div>
              <div className="about-stat-label">Happy Clients</div>
            </div>
            <div>
              <div className="about-stat-number">18K</div>
              <div className="about-stat-label">Pure Gold Used</div>
            </div>
          </div>

          <button className="hero-cta" style={{ marginTop: "0.5rem" }}>
            <span>Our Story</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
