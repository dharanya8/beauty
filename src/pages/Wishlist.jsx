
import { Link } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { wishlist, handleToggleWishlist, handleAddToCart, cart } = useShop();

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="empty-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <h2>No favourites yet</h2>
        <p>Heart the pieces that speak to you</p>
        <Link to="/" className="btn-gold-outline">Explore Collection</Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="page-header">
        <h1 className="page-title">My Wishlist</h1>
        <p className="page-subtitle">{wishlist.length} {wishlist.length === 1 ? "piece" : "pieces"} saved</p>
      </div>

      <div className="products-grid products-grid--4col">
        {wishlist.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onWishlist={handleToggleWishlist}
            onCart={handleAddToCart}
            isWishlisted={true}
            isInCart={cart.some(c => c.id === product.id)}
          />
        ))}
      </div>
    </div>
  );
}
