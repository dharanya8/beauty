import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import { products, relatedProductsData } from "../components/products";
import RatingsAndReviews from "../components/RatingsandReviews";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    handleAddToCart,
    handleRemoveFromCart,
    handleToggleWishlist,
    cart = [],
    wishlist = []
  } = useShop();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [toastMsg, setToastMsg] = useState("");

  const allProducts = useMemo(() => {
    return [...products, ...relatedProductsData];
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2000);
  };

  useEffect(() => {
    const foundProduct = allProducts.find(
      (p) => String(p.id) === String(id)
    );

    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      console.log("Product not found:", id);
      console.log("Available:", allProducts);
      navigate("/");
    }
  }, [id, allProducts, navigate]);

  useEffect(() => {
    if (product) {
      window.scrollTo(0, 0);
      setSelectedImage(0);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return <div className="loading">Loading...</div>;
  }

  const images =
    product.images?.length > 0
      ? product.images
      : [product.displayImage || product.image || ""];

  const isInCart = cart.some((c) => String(c.id) === String(product.id));
  const isWishlisted = wishlist.some((w) => String(w.id) === String(product.id));

  const relatedProducts = allProducts
    .filter(
      (item) =>
        item.type === product.type &&
        String(item.id) !== String(product.id)
    )
    .slice(0, 5);

  const handleAddWithQuantity = () => {
    if (isInCart) {
      handleRemoveFromCart(product.id);
      showToast("❌ Removed from cart");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      handleAddToCart(product);
    }

    showToast(
      quantity > 1
        ? `🛒 ${quantity} items added to cart`
        : "🛒 Added to cart"
    );
  };

  const handleWishlistClick = () => {
    handleToggleWishlist(product);

    showToast(
      isWishlisted
        ? "❌ Removed from wishlist"
        : "❤️ Added to wishlist"
    );
  };

  return (
    <div className="product-detail-page">
      {toastMsg && (
        <div className="shortlist-toast">
          <div className="toast-bar"></div>

          <div className="toast-content">
            <strong>{toastMsg}</strong>
            <p>Action completed successfully</p>
          </div>

          <span
            className="toast-close"
            onClick={() => setToastMsg("")}
          >
            ✖
          </span>
        </div>
      )}

      <div className="product-detail-container">
        <button
          className="back-button"
          onClick={() => navigate(-1)}
          type="button"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>

        <div className="product-detail-grid">
          <div>
            <div className="main-image">
              <img
                src={images[selectedImage]}
                alt={product.name}
              />
            </div>

            <div className="thumbnail-row">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name}-${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>

            <div className="quantity-selector" style={{ marginTop: "0.95rem" }}>
              <label>Quantity</label>
              <div className="quantity-controls">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="product-info-detail">
            <div className="product-category">{product.category}</div>
            <h1 className="product-name-detail">{product.name}</h1>
            <div className="product-price-detail">
              ₹{Number(product.price || 0).toLocaleString()}
            </div>

            {product.offer && (
              <div
                style={{
                  background: "rgba(201, 168, 76, 0.1)",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  marginBottom: "1.5rem",
                  fontSize: "0.8rem",
                  color: "#C9A84C",
                  fontWeight: "500",
                  display: "inline-block"
                }}
              >
                {product.offer}
              </div>
            )}

            <div className="product-description">
              <p>{product.explanation}</p>
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-label">Type:</span>
                <span>{product.type}</span>
              </div>

              <div className="meta-item">
                <span className="meta-label">Shipping:</span>
                <span>Free shipping</span>
              </div>

              <div className="meta-item">
                <span className="meta-label">Returns:</span>
                <span>30-day returns</span>
              </div>

              <div className="product-actions" style={{ marginTop: "0.95rem" }}>
                <button
                  className={`btn-add-cart ${isInCart ? "in-cart" : ""}`}
                  onClick={handleAddWithQuantity}
                  type="button"
                >
                  {isInCart ? "Remove from Cart" : "Add to Cart"}
                </button>

                <button
                  className={`btn-wishlist ${isWishlisted ? "wishlisted" : ""}`}
                  onClick={handleWishlistClick}
                  type="button"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill={isWishlisted ? "#e53935" : "none"}
                    stroke="currentColor"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
                </button>
              </div>
            </div>
          </div>
        </div>
<div className="similar-products-section">
        <h2>Similar {product.type} Products</h2>

        <div className="similar-scroll">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
              onWishlist={handleToggleWishlist}
              isInCart={cart.some((c) => String(c.id) === String(item.id))}
              isWishlisted={wishlist.some((w) => String(w.id) === String(item.id))}
              showToast={showToast}
            />
          ))}
        </div>
      </div>
        <RatingsAndReviews productId={product.id} />
      </div>

      
    </div>
  );
}