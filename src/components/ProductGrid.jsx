import { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "./ProductCard";
import { useShop } from "../contexts/ShopContext";
import { products } from "../components/products";

export default function ProductGrid() {
  const location = useLocation();

  const {
    wishlist,
    cart,
    handleToggleWishlist,
    handleAddToCart,
    searchQuery,
    selectedCategory,
    selectedSubcategory
  } = useShop();

  const [toastMsg, setToastMsg] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 20;
  const isHomePage = location.pathname === "/";

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2000);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;

      const matchesSubcategory =
        !selectedSubcategory || p.subcategory === selectedSubcategory;

      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subcategory?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSubcategory && matchesSearch;
    });
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredProducts.slice(start, end);
  }, [filteredProducts, currentPage]);

  useEffect(() => {
    if (!isHomePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage, isHomePage]);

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

  const gridClass =
    selectedCategory === "All" && !selectedSubcategory && !searchQuery
      ? "products-grid products-grid--5col"
      : "products-grid products-grid--4col";

  return (
    <section className="products-section" id="products">
      {toastMsg && (
        <div className="shortlist-toast">
          <div className="toast-bar"></div>

          <div className="toast-content">
            <strong>{toastMsg}</strong>
            <p>Action completed successfully</p>
          </div>

          <span className="toast-close" onClick={() => setToastMsg("")}>
            ✖
          </span>
        </div>
      )}

      <div className="section-header">
        <div className="section-eyebrow">Our Collection</div>
        <h2 className="section-title">Skincare and Haircare Products</h2>
        <p className="section-subtitle"></p>
      </div>

      {(selectedCategory !== "All" || selectedSubcategory || searchQuery) && (
        <div className="filter-breadcrumb">
          {selectedCategory !== "All" && (
            <span className="filter-chip">{selectedCategory}</span>
          )}

          {selectedSubcategory && (
            <>
              <span className="filter-breadcrumb-sep">›</span>
              <span className="filter-chip filter-chip--sub">
                {selectedSubcategory}
              </span>
            </>
          )}

          {searchQuery && (
            <>
              <span className="filter-breadcrumb-sep">›</span>
              <span className="filter-chip filter-chip--sub">
                Search: "{searchQuery}"
              </span>
            </>
          )}

          <span className="filter-breadcrumb-count">
            ({filteredProducts.length} pieces)
          </span>
        </div>
      )}

      {currentItems.length === 0 ? (
        <div className="products-empty">
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}></div>
          <p className="products-empty-title">No pieces found</p>
          <p className="products-empty-sub">
            {selectedSubcategory
              ? `No items in ${selectedSubcategory}`
              : selectedCategory !== "All"
              ? `No items in ${selectedCategory} category`
              : "Try adjusting your search"}
          </p>
        </div>
      ) : (
        <>
          <div className={gridClass}>
            {currentItems.map((product) => (
              <div
                key={product.id}
                className="product-card-anim"
                style={{ animationDelay: `${(product.id % 8) * 0.07}s` }}
              >
                <ProductCard
                  product={product}
                  onCart={handleAddToCart}
                  onWishlist={handleToggleWishlist}
                  isInCart={cart.some(
                    (c) => String(c.id) === String(product.id)
                  )}
                  isWishlisted={wishlist.some(
                    (w) => String(w.id) === String(product.id)
                  )}
                  showToast={showToast}
                />
              </div>
            ))}
          </div>

          {!isHomePage &&
            filteredProducts.length > itemsPerPage &&
            totalPages > 1 && (
              <div className="pagination-container">
                <button
                  className="pagination-btn pagination-prev"
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  Previous
                </button>

                <div className="pagination-pages">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        className={`pagination-number ${
                          currentPage === page ? "active" : ""
                        }`}
                        onClick={() => goToPage(page)}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>

                <button
                  className="pagination-btn pagination-next"
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            )}
        </>
      )}
    </section>
  );
}