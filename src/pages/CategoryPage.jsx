
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import { products } from "../components/products";

import makeupimage from "../assets/images/makeupimage.jpg";
import { CATEGORY_SUBCATEGORIES } from "../components/products";
import ProductCard from "../components/ProductCard";
import serum1 from "../assets/images/serum1.jpeg";
import serum2 from "../assets/images/serum2.webp";
import serum3 from "../assets/images/serum3.webp";
import serum4 from "../assets/images/serum4.webp";
import cream1 from "../assets/images/cream1.jpg";
import cream2 from "../assets/images/cream2.jpg";
import cream3 from "../assets/images/cream3.webp";
import cream4 from "../assets/images/cream4.webp";
import faceoil7 from "../assets/images/faceoil7.jpg";
import faceoil5 from "../assets/images/faceoil5.jpg";
import faceoil3 from "../assets/images/faceoil3.jpg";
import faceoil8 from "../assets/images/faceoil8.png";
import Hairoil1 from "../assets/images/hairoil1.webp";
import Hairoil2 from "../assets/images/hairoil2.jpg";
import Hairoil3 from "../assets/images/hairoil3.jpg";
import Hairoil4 from "../assets/images/hairoil4.jpg";
import lipstick1 from "../assets/images/lipstick1.jpg";
import lipstick2 from "../assets/images/lipstick2.png";
import lipstick3 from "../assets/images/lipstick3.webp";
import lipsticks from "../assets/images/lipsticks.jpg";

export default function CategoryPage() {
  const { categoryName, subCategoryName } = useParams();
  const { handleAddToCart, handleToggleWishlist, wishlist, cart } = useShop();
  
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 20;
const subCategoryImages = {
  Serum: [{ image: serum1,name:"Hydrating Hyaluronic Serum",explanation:"Deeply hydrates and locks moisture in skin." },
     { image: serum2,name:"Anti-Aging Repair Serum",explanation:"Fights signs of aging and improves skin elasticity." }, 
     { image: serum3,name:"Brightening Vitamin C Serum",explanation:"Luminizes the skin and reduces dark spots." }, 
     { image: serum4,name:"Resurfacing Retinol Serum",explanation:"Promotes cell turnover and reduces fine lines." }],
  Creams: [{ image: cream1,name:"Moisturizing Cream",explanation:"Provides long-lasting hydration for dry skin." },
     { image: cream2,name:"Nourishing Cream",explanation:"Delivers essential nutrients to keep skin healthy and radiant." },
     { image: cream3,name:"Repairing Cream",explanation:"Helps repair and restore damaged skin." },
     { image: cream4,name:"Anti-Aging Cream",explanation:"Reduces the appearance of wrinkles and fine lines." }],
  "Face Oil": [{ image: faceoil7,name:"Natural Face Oil",explanation:"Gently nourishes and hydrates the skin." },
     { image: faceoil5,name:"Vitamin E Face Oil",explanation:"Protects against environmental damage and promotes skin health." },
     { image: faceoil8,name:"Rosehip Face Oil",explanation:"Improves skin texture and reduces the appearance of scars." },
     { image: faceoil3,name:"Jojoba Face Oil",explanation:"Balances oil production and provides lightweight hydration." }],
  "Hair Oil": [{ image: Hairoil1,name:"Argan Hair Oil",explanation:"Deeply conditions and strengthens hair." },
     { image: Hairoil2,name:"Coconut Hair Oil",explanation:"Moisturizes and protects hair from heat damage." },
     { image: Hairoil3,name:"Olive Hair Oil",explanation:"Promotes hair growth and adds shine to dull hair." },
     { image: Hairoil4,name:"Almond Hair Oil",explanation:"Nourishes the scalp and helps prevent hair fall." }],
  Lipsticks: [{ image: lipstick1,name:"Matte Lipstick",explanation:"Provides long-lasting color with a smooth, matte finish." },
     { image: lipstick2,name:"Creamy Lipstick",explanation:"Offers rich, pigmented color with a comfortable, creamy texture." },
     { image: lipstick3,name:"Glossy Lipstick",explanation:"Adds a shiny, plumping effect to the lips." },
     { image: lipsticks,name:"Classic Lipstick",explanation:"A timeless favorite for a bold, confident look." }],
};
  // Format category name for display
  const formatCategoryName = (name) => {
    return name.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
  };

  // Get category display name
  const getDisplayCategory = () => {
    return formatCategoryName(categoryName);
  };

  const getDisplaySubcategory = () => {
    return subCategoryName ? formatCategoryName(subCategoryName) : null;
  };
  // Filter products based on category and subcategory
  useEffect(() => {
    setIsLoading(true);
    
    // Small delay to show loading animation
    setTimeout(() => {
      let filtered = products.filter(product => {
        // Match category (case insensitive)
        const matchesCategory = product.category.toLowerCase() === categoryName.toLowerCase();
        
        if (!matchesCategory) return false;
        
        // If subcategory exists, match subcategory
        if (subCategoryName) {
          const subUrlFormatted = subCategoryName.toLowerCase().replace(/-/g, ' ');
          return product.subcategory && 
                 product.subcategory.toLowerCase() === subUrlFormatted;
        }
        
        return true;
      });

      // Apply sorting
      let sorted = [...filtered];
      if (sortBy === "price-low") {
        sorted.sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-high") {
        sorted.sort((a, b) => b.price - a.price);
      }
      
      setFilteredProducts(sorted);
      setIsLoading(false);
    }, 300);
  }, [categoryName, subCategoryName, sortBy]);

  // Reset page when category/subcategory changes
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryName, subCategoryName]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Pagination handlers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  // Get page title and description
  const getPageTitle = () => {
    if (subCategoryName) {
      return getDisplaySubcategory();
    }
    return getDisplayCategory();
  };

  const getPageDescription = () => {
    if (subCategoryName) {
      return `Discover our exquisite ${getDisplaySubcategory()} collection, masterfully crafted for the discerning connoisseur.`;
    }
    return `Explore the timeless elegance of our ${getDisplayCategory()} collection, where each piece tells a story of unparalleled craftsmanship.`;
  };

  const getHeroImage = () => {
    // Return different hero images based on category
    const heroImages = {
      
      default: makeupimage,
    };
    return heroImages[categoryName.toLowerCase()] || heroImages.default;
  };

  return (
    <div className="category-page">
      {/* Hero Section with Parallax Effect */}
      <div className="category-hero" style={{ backgroundImage: `url(${getHeroImage()})` }}>
        <div className="category-hero-overlay"></div>
        <div className="category-hero-content">
          <div className="hero-badge">{subCategoryName ? 'Subcategory' : 'Collection'}</div>
          <h1 className="category-hero-title">{getPageTitle()}</h1>
          <p className="category-hero-description">{getPageDescription()}</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">{filteredProducts.length}</span>
              <span className="stat-label">Exquisite Pieces</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="stat-number">100+</span>
              <span className="stat-label">Happy Collectors</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <span>Explore Collection</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>

      <div className="category-page-content">
        {/* Breadcrumb Navigation */}
        <div className="category-breadcrumb">
         
        </div>

        {/* Filter and Sort Bar */}
        <div className="category-controls">
      
          
          <div className="sorting-container">
            <svg className="sort-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {/* <path d="M3 6h18M6 12h12M10 18h4"/> */}
            </svg>
            <select className="sorting-select" value={sortBy} onChange={handleSortChange}>
              <option value="relevance">Sort by: Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid with Loading Animation */}
        {isLoading ? (
          <div className="loading-products">
            <div className="loading-spinner"></div>
            <p>Curating the finest pieces for you...</p>
          </div>
       ) : currentProducts.length === 0 ? (
<div>
  {Object.entries(CATEGORY_SUBCATEGORIES).map(([category, subs]) => {
    if (category.toLowerCase() !== categoryName.toLowerCase()) return null;

    return subs
      .filter(sub => 
        sub.toLowerCase().replace(/\s+/g, '-') === subCategoryName
      )
      .map((sub, index) => (
        <div key={index}>
          <h2>{sub}</h2>

          <div className="products-grid products-grid--4col">
            {subCategoryImages[sub]?.map((img, i) => {

              // 🔥 fake product (IMPORTANT)
              const fakeProduct = {
                id: `${sub}-${i}`,
                name: `${sub} `,
                image: img.image,
                category: sub,
                price: 499 + i * 100, // different
                explanation: img.explanation,
              };
           

              return (
                <ProductCard
                  key={i}
                  product={fakeProduct}
                  onWishlist={handleToggleWishlist}
                  onCart={handleAddToCart}
                  isWishlisted={wishlist.some(w => w.id === fakeProduct.id)}
                  isInCart={cart.some(c => c.id === fakeProduct.id)}
                />
              );
            })}
          </div>
        </div>
      ));
  })}
</div>
)        : (
          <>
            <div className="products-grid products-grid--4col">
              {currentProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className="product-card premium-card" 
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <Link to={`/product/${product.id}`} className="product-image-link">
                    <div className="product-image-wrap">
                      <img src={product.image} alt={product.name} loading="lazy" />
                      <span className="product-badge premium-badge">New Arrival</span>
                      {/* <div className="product-overlay">
                        <span className="quick-view">Quick View</span>
                      </div> */}
                    </div>
                  </Link>
                  
                  <button
                    className={`product-wishlist-btn premium-wishlist${wishlist.some(w => w.id === product.id) ? " wishlisted" : ""}`}
                    onClick={() => handleToggleWishlist(product)}
                    title={wishlist.some(w => w.id === product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlist.some(w => w.id === product.id) ? "#e53935" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                  
                  <div className="product-info premium-info">
                    <div className="product-category premium-category">{product.category}</div>
                    <Link to={`/product/${product.id}`} className="product-name premium-name">{product.name}</Link>
                    <div className="product-description premium-description">{product.explanation}</div>
                    <div className="product-price-row premium-price-row">
                      <span className="product-price premium-price">${product.price.toLocaleString()}</span>
                      <button
                        className={`product-cart-btn premium-cart-btn${cart.some(c => c.id === product.id) ? " in-cart" : ""}`}
                        onClick={() => handleAddToCart(product)}
                        title="Add to Cart"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          {cart.some(c => c.id === product.id) ? (
                            <polyline points="20 6 9 17 4 12"/>
                          ) : (
                            <>
                              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                            </>
                          )}
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <button 
                  className="pagination-btn pagination-prev"
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="15 18 9 12 15 6"/>
                  </svg>
                  Previous
                </button>

                <div className="pagination-pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                      onClick={() => goToPage(page)}
                    >
                      {/* {page} */}
                    </button>
                  ))}
                </div>

                <button 
                  className="pagination-btn pagination-next"
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </button>
              </div>
            )}
            
            {/* View More Section */}
            {filteredProducts.length > 8 && (
              <div className="view-more">
                <button className="view-more-btn">
                  Load More Pieces
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}