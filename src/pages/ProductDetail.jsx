
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import { products } from "../components/products";
import RatingsAndReviews from "../components/RatingsandReviews";
import ProductCard from "../components/ProductCard";
import { relatedProductsData } from "../components/products";
export default function ProductDetail() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { handleAddToCart, handleToggleWishlist, cart, wishlist } = useShop();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const found = products.find(p => p.id === parseInt(id));
    if (found) {
      setProduct(found);
    } else {
      navigate("/");
    }
  }, [id, navigate]);

  useEffect(() => {
  if (product) {
    window.scrollTo(0, 0);
  }
}, [product]);

  if (!product) {
    return <div className="loading">Loading...</div>;
  }
   const images = product?.images?.length
  ? product.images
  : [product.image];

  const isInCart = cart.some(c => c.id === product.id);
  const isWishlisted = wishlist.some(w => w.id === product.id);

  const handleAddWithQuantity = () => {
    for (let i = 0; i < quantity; i++) {
      handleAddToCart(product);
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

const currentProduct = products.find(p => p.id === Number(id));
    const relatedProducts = relatedProductsData.filter(
  item => item.category === currentProduct.category && item.id !== currentProduct.id
);


  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <button className="back-button" onClick={handleGoBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back
        </button>

        <div className="product-detail-grid">
          {/* <div className="product-gallery"> */}
           
<div className="">

  {/* MAIN IMAGE */}
  <div className="main-image">
    <img
      src={images[selectedImage]}
      alt={product.name}
    />
  </div>

  {/* 👇 SMALL IMAGES BELOW (HORIZONTAL) */}
  <div className="thumbnail-row">
    {images.map((img, index) => (
      <img
        key={index}
        src={img}
        className={`thumbnail ${selectedImage === index ? "active" : ""}`}
        onClick={() => setSelectedImage(index)}
      />
    ))}
  </div>

            <div className="quantity-selector"style={{marginTop:"0.95rem"}}>
              <label>Quantity</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
           
          </div>

          <div className="product-info-detail">
            <div className="product-category">{product.category}</div>
            <h1 className="product-name-detail">{product.name}</h1>
            <div className="product-price-detail">₹{product.price.toLocaleString()}</div>
            
            {/* ADD OFFER CODE */}
            {product.offer && (
              <div style={{
                background: 'rgba(201, 168, 76, 0.1)',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                marginBottom: '1.5rem',
                fontSize: '0.8rem',
                color: '#C9A84C',
                fontWeight: '500',
                display: 'inline-block'
              }}>
                 {product.offer}  • Use code: {Math.floor(Math.random() * 90 + 10)}
              </div>
            )}
            
            <div className="product-description">
              <p>
                Experience the epitome of luxury with this exquisite piece from our {product.category} collection. 
                Meticulously crafted by our master artisans, this piece embodies timeless elegance and superior craftsmanship.
              </p>
              <p>
                Each detail is carefully considered to create a piece that will be treasured for generations. 
                Made with ethically sourced materials and finished to perfection.
              </p>
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-label">Material:</span>
                <span>Premium 18K serum / Oil</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Shipping:</span>
                <span>Free worldwide shipping</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Returns:</span>
                <span>30-day returns</span>
              </div>
               <div className="product-actions"style={{marginTop:"0.95rem"}}>
              <button 
                className={`btn-add-cart ${isInCart ? "in-cart" : ""}`}
                onClick={handleAddWithQuantity}
              >
                {isInCart ? "✓ Added to Cart" : `Add to Cart `}
              </button>
              <button 
                className={`btn-wishlist ${isWishlisted ? "wishlisted" : ""}`}
                onClick={() => handleToggleWishlist(product)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? "#e53935" : "none"} stroke="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
              </button>
            </div>
            </div>
          </div>
        </div>

        <RatingsAndReviews productId={product.id} />
      </div>
<div className="similar-products-section">
  <h2>Similar Products</h2>

  <div className="similar-scroll">
    {relatedProducts.map((item) => (
      <ProductCard
        key={item.id}
        product={{ ...item, displayImage: item.newImage }}
        onCart={handleAddToCart}
        onWishlist={handleToggleWishlist}
        isInCart={cart.some(c => c.id === item.id)}
        isWishlisted={wishlist.some(w => w.id === item.id)}
      />
    ))}
  </div>
</div>
</div>
   
  );
}