
import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import { products } from "../components/products";

export default function Products() {
  const location = useLocation();
  const { handleAddToCart, handleToggleWishlist, wishlist, cart } = useShop();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 20;

  // Get search query from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("search") || "";
    setSearchQuery(query);
  }, [location.search]);

  // Filter products based ONLY on product name
  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts([]);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase();
    const filtered = products.filter(product => 
      product.name.toLowerCase().includes(lowerQuery)
    );

    // Apply sorting
    let sorted = [...filtered];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    }
    
    setFilteredProducts(sorted);
  }, [searchQuery, sortBy]);

  // Reset page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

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

  return (
    <div className="products-page">
      <div className="products-page-header">
        <div className="products-page-header-inner">
          <h1 className="products-page-title">
            {searchQuery ? (
              <>Search results for "<span className="search-highlight">{searchQuery}</span>"</>
            ) : (
              "All Products"
            )}
          </h1>
          <p className="products-page-subtitle">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
          </p>
        </div>
      </div>

      <div className="products-page-content">
        {/* Sorting Section - Clean and Minimal */}
        <div className="products-sorting-bar">
          <div className="sorting-container">
            <label className="sorting-label">Sort by Price</label>
            <select className="sorting-select" value={sortBy} onChange={handleSortChange}>
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-main">
          {filteredProducts.length === 0 && searchQuery ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3 className="no-results-title">No products found</h3>
              <p className="no-results-text">
                We couldn't find any products matching "{searchQuery}".<br />
                Try checking your spelling or searching for something else.
              </p>
              <Link to="/" className="no-results-btn">Back to Home</Link>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">✨</div>
              <h3 className="no-results-title">Start searching</h3>
              <p className="no-results-text">
                Enter a product name in the search bar to find your perfect piece.
              </p>
            </div>
          ) : (
            <>
              <div className="products-grid products-grid--4col">
                {currentProducts.map((product, index) => (
                  <div key={product.id} className="product-card" style={{ animationDelay: `${index * 0.05}s` }}>
                    <Link to={`/product/${product.id}`} className="product-image-link">
                      <div className="product-image-wrap">
                        <img src={product.image} alt={product.name} loading="lazy" />
                        <span className="product-badge">New</span>
                      </div>
                    </Link>
                    
                    <button
                      className={`product-wishlist-btn${wishlist.some(w => w.id === product.id) ? " wishlisted" : ""}`}
                      onClick={() => handleToggleWishlist(product)}
                      title={wishlist.some(w => w.id === product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill={wishlist.some(w => w.id === product.id) ? "#e53935" : "none"} stroke={wishlist.some(w => w.id === product.id) ? "#e53935" : "currentColor"} strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </button>
                    
                    <div className="product-info">
                      <div className="product-category">{product.category}</div>
                      <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
                      <div className="product-price-row">
                        <span className="product-price">${product.price.toLocaleString()}</span>
                        <button
                          className={`product-cart-btn${cart.some(c => c.id === product.id) ? " in-cart" : ""}`}
                          onClick={() => handleAddToCart(product)}
                          title="Add to Cart"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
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
                        {page}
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}