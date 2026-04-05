import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Categoryslides } from "../components/products";
import { CATEGORY_SUBCATEGORIES } from "../components/products";

export default function Carousel() {
  const [offset, setOffset] = useState(0);
  const navigate = useNavigate();
  const visible = 4;
  const totalSlides = Categoryslides.length;
  const maxOffset = totalSlides - visible;

  const next = () => {
    setOffset((prev) => {
      if (prev >= maxOffset) {
        return 0;
      }
      return prev + 1;
    });
  };

  const prev = () => {
    setOffset((prev) => {
      if (prev <= 0) {
        return maxOffset;
      }
      return prev - 1;
    });
  };

  const getVisibleSlides = () => {
    const slides = [];
    for (let i = 0; i < visible; i++) {
      const index = (offset + i) % totalSlides;
      slides.push(Categoryslides[index]);
    }
    return slides;
  };

  const findCategoryForSubcategory = (subcategoryName) => {
    for (const [category, subcategories] of Object.entries(CATEGORY_SUBCATEGORIES)) {
      if (subcategories.some(sub => sub.toLowerCase() === subcategoryName.toLowerCase())) {
        return category.toLowerCase();
      }
    }
    return null;
  };

  const handleCarouselClick = (itemName) => {
    const category = findCategoryForSubcategory(itemName);
    if (category) {
      const subcategoryUrl = itemName.toLowerCase().replace(/\s+/g, '-');
      navigate(`/category/${category}/${subcategoryUrl}`);
    } else {
      navigate('/products');
    }
  };

  const visibleSlides = getVisibleSlides();
  const cardW = 100 / visible;

  return (
    <section className="category-carousel-section">
      <div className="category-carousel-inner">
        <div className="section-header" style={{ marginBottom: "2.5rem" }}>
          <div className="section-eyebrow" style={{ color: "var(--gold)" }}>Explore By</div>
          <h2 className="section-title" style={{ color: "var(--white)" }}>Shop by Category</h2>
        </div>

        <div className="category-carousel-track-wrap">
          <div className="category-carousel-track">
            {visibleSlides.map((cat, idx) => (
              <div 
                key={`${cat.id}-${idx}`} 
                className="category-card" 
                style={{ flex: `0 0 calc(${cardW}% - 1.125rem)`, cursor: "pointer" }}
                onClick={() => handleCarouselClick(cat.name)}
              >
                <img src={cat.image} alt={cat.name} />
                <div className="category-card-overlay" style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'flex-start',
                  justifyContent: 'flex-end',
                  padding: '1.25rem'
                }}>
                  <span className="category-card-name" style={{ marginBottom: '0.25rem' }}>{cat.name}</span>
                  {cat.offer && (
                    <div style={{
                      fontSize: '0.6rem',
                      fontWeight: '700',
                      color: '#C9A84C',
                      letterSpacing: '0.05em',
                      background: 'rgba(0, 0, 0, 0.6)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '20px',
                      display: 'inline-block',
                      backdropFilter: 'blur(4px)'
                    }}>
                      {cat.offer}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="category-carousel-arrows">
          <button className="carousel-btn" onClick={prev}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button className="carousel-btn" onClick={next}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
