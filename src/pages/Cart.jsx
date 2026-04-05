
import { Link } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cart, handleRemoveFromCart, handleQtyChange, handleToggleWishlist } = useShop();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
const navigate = useNavigate();
  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </div>
        <h2>Your cart is empty</h2>
        <p>Discover our exquisite collection and add your favourites</p>
        <Link to="/" className="btn-gold-outline">Browse Collection</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1 className="page-title">Shopping Cart</h1>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
          <img 
            src={item.images?.[0] || item.image || ""} 
            alt={item.name} 
            className="cart-item-img" 
          />              
          <div className="cart-item-details">
                <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                <div className="cart-item-price">₹{item.price.toLocaleString()}</div>
                <div className="quantity-control">
                  <button className="qty-btn" onClick={() => handleQtyChange(item.id, item.qty - 1)}>−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn" onClick={() => handleQtyChange(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
              <div className="cart-item-total">
                <div className="item-total">₹{(item.price * item.qty).toLocaleString()}</div>
                <button className="cart-item-remove" onClick={() => handleRemoveFromCart(item.id)}>
                  Remove
                </button>
                <button
                className="cart-item-wishlist"
                onClick={() => {
                  handleToggleWishlist(item);
                  handleRemoveFromCart(item.id);
                  navigate("/wishlist");
                }}
              >
                Move to Wishlist
              </button>

              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
          <button className="btn-checkout" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
