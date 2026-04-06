import { Link } from "react-router-dom";

export default function ProductCard({
  product,
  onWishlist,
  onCart,
  onRemoveFromCart,
  isWishlisted = false,
  isInCart = false,
  showToast
}) {
  if (!product) return null;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image-wrap">
          <img
            src={product.images?.[0] || product.image || ""}
            alt={product.name}
          />

          {product.offer && (
            <div
              style={{
                position: "absolute",
                top: "0.75rem",
                right: "0.75rem",
                background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                color: "#0A0A0A",
                fontSize: "0.65rem",
                fontWeight: "bold",
                padding: "0.25rem 0.75rem",
                borderRadius: "20px",
                zIndex: 2,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              {product.offer}
            </div>
          )}
        </div>
      </Link>

      <button
        className={`product-wishlist-btn${isWishlisted ? " wishlisted" : ""}`}
        onClick={() => {
          onWishlist(product);

          if (showToast) {
            showToast(
              isWishlisted
                ? "❌ Removed from wishlist"
                : "❤️ Added to wishlist"
            );
          }
        }}
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        type="button"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={isWishlisted ? "#e53935" : "none"}
          stroke={isWishlisted ? "#e53935" : "currentColor"}
          strokeWidth="2"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <div className="product-info">
        <div className="product-category">{product.category}</div>

        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        {product?.explanation && product.explanation.trim() !== "" && (
          <p className="product-description">
            {product.explanation.slice(0, 70)}
          </p>
        )}

        <div className="product-price-row">
          <span className="product-price">
            ₹{Number(product.price || 0).toLocaleString()}
          </span>

          <button
            className={`product-cart-btn${isInCart ? " in-cart" : ""}`}
            onClick={() => {
              if (isInCart) {
                onRemoveFromCart(product.id);
                if (showToast) showToast("❌ Removed from cart");
              } else {
                onCart(product);
                if (showToast) showToast("🛒 Added to cart");
              }
            }}
            title={isInCart ? "Remove from Cart" : "Add to Cart"}
            type="button"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              {isInCart ? (
                <polyline points="20 6 9 17 4 12" />
              ) : (
                <>
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}