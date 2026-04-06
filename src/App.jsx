
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ShopProvider } from "./contexts/ShopContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import Account from "./pages/Account";
// import Orders from "./pages/Orders";
import Products from "./pages/Products";
import CategoryPage from "./pages/CategoryPage"; // Add this import
import "./main.css";
import CheckoutPage from "./components/CheckoutPage";
import AdminDashboard from "./dashboards/AdminDashboard";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
const [showOfferStrip, setShowOfferStrip] = useState(true);


  // Load cart and wishlist from localStorage on mount
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever cart/wishlist changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Cart handlers
  const handleAddToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.map(p => 
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const handleQtyChange = (id, newQty) => {
    if (newQty < 1) {
      handleRemoveFromCart(id);
      return;
    }
    setCart(prev => prev.map(p => 
      p.id === id ? { ...p, qty: newQty } : p
    ));
  };

  // Wishlist handlers
  const handleToggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlist(prev => prev.filter(p => p.id !== id));
  };

  const handleMoveToCart = (product) => {
    handleAddToCart(product);
    handleRemoveFromWishlist(product.id);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null);
  };

  const handleSubcategoryChange = (sub) => {
    setSelectedSubcategory(sub);
  };

  return (
    <ShopProvider value={{
  cart,
  setCart,
  wishlist,
  handleAddToCart,
  handleRemoveFromCart,
  handleQtyChange,
  handleToggleWishlist,
  handleRemoveFromWishlist,
  handleMoveToCart,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  selectedSubcategory,
  handleCategoryChange,
  handleSubcategoryChange,
}}>
      <BrowserRouter>
        <div className="app">
          <Navbar />
          <main className="page-wrap">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/category/:categoryName" element={<CategoryPage />} />
              <Route path="/category/:categoryName/:subCategoryName" element={<CategoryPage />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/account" element={<Account />} />
              {/* <Route path="/orders" element={<Orders />} /> */}
              <Route path="*" element={<Navigate to="/" />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/admin/*" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ShopProvider>
  );
}
