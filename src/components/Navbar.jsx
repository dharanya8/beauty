import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useShop } from "../contexts/ShopContext";
import { CATEGORY_SUBCATEGORIES } from "../components/products";

const CATEGORIES = ["Categories"];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { 
    cart, 
    wishlist, 
    searchQuery, 
    setSearchQuery,
    selectedCategory,
    selectedSubcategory,
    handleCategoryChange,
    handleSubcategoryChange
  } = useShop();
  
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false); // Check if user is admin

  const fileInputRef = useRef(null);
  const profileRef = useRef(null);
  const navRef = useRef(null);

  // Check if user is admin (you can modify this based on your auth logic)
  useEffect(() => {
    // Example: Check if user has admin role from localStorage or context
    const userRole = localStorage.getItem('userRole');
    setIsAdmin(userRole === 'admin');
  }, []);

  // Handle search on Enter key
  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Close profile on outside click
  useEffect(() => {
    function handler(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mega-menu on outside click
  useEffect(() => {
    function handler(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mega-menu on Escape key
  useEffect(() => {
    function handler(e) {
      if (e.key === "Escape") setActiveDropdown(null);
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProfileImage(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleCategoryClick = (cat, e) => {
    e.preventDefault();
    const hasSubs = !!CATEGORY_SUBCATEGORIES[cat];

    if (!hasSubs) {
      navigate(`/category/${cat.toLowerCase()}`);
      handleCategoryChange(cat);
      handleSubcategoryChange(null);
      setActiveDropdown(null);
      setMobileNavOpen(false);
      return;
    }

    setActiveDropdown((prev) => (prev === cat ? null : cat));
  };

  const handleAllInCategory = (cat, e) => {
    e.preventDefault();
    navigate(`/category/${cat.toLowerCase()}`);
    handleCategoryChange(cat);
    handleSubcategoryChange(null);
    setActiveDropdown(null);
  };

  const handleSubcategoryClick = (cat, sub, e) => {
    e.preventDefault();
    const subUrl = sub.toLowerCase().replace(/\s+/g, '-');
    navigate(`/category/${cat.toLowerCase()}/${subUrl}`);
    handleCategoryChange(cat);
    handleSubcategoryChange(sub);
    setActiveDropdown(null);
    setMobileNavOpen(false);
    setMobileExpanded(null);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleLogoClick = () => {
    navigate("/");
    handleCategoryChange("All");
    handleSubcategoryChange(null);
    setSearchQuery("");
    setActiveDropdown(null);
  };

  // Navigate to admin dashboard
  const handleAdminDashboard = () => {
    setProfileOpen(false);
    navigate("/admin");
  };

  return (
    <>
      {activeDropdown && (
        <div className="dropdown-backdrop" onClick={() => setActiveDropdown(null)} />
      )}

      <nav className="navbar" ref={navRef}>
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={handleLogoClick}>
            <span>Beauty and Personalcare</span>
            <span>Premium Beauty & Skincare</span>
          </Link>

          {/* Desktop Categories */}
          <ul className="navbar-categories">
            {CATEGORIES.map((cat) => {
              const hasSubs = !!CATEGORY_SUBCATEGORIES[cat];
              const isSelected = selectedCategory === cat;
              const isDropOpen = activeDropdown === cat;

              return (
                <li key={cat} className="nav-cat-item">
                  <a
                    href="#"
                    onClick={(e) => handleCategoryClick(cat, e)}
                    className={[
                      "nav-cat-link",
                      isSelected ? "nav-cat-active" : "",
                      isDropOpen ? "nav-cat-expanded" : "",
                    ].filter(Boolean).join(" ")}
                    aria-expanded={hasSubs ? isDropOpen : undefined}
                    aria-haspopup={hasSubs ? "true" : undefined}
                  >
                    {cat}
                    {hasSubs && (
                      <svg
                        className={"nav-cat-chevron" + (isDropOpen ? " nav-cat-chevron--up" : "")}
                        width="10" height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    )}
                  </a>

                  {hasSubs && isDropOpen && (
                    <div className="mega-dropdown mega-dropdown--open">
                      <div className="mega-dropdown-inner">
                        <div className="mega-col">
                          <div className="mega-col-title">{cat} Collections</div>
                          <ul className="mega-links">
                            <li>
                              <a
                                href="#"
                                className={"mega-link mega-link--all" + (isSelected && !selectedSubcategory ? " mega-link--active" : "")}
                                onClick={(e) => handleAllInCategory(cat, e)}
                              >
                                All {cat}s
                              </a>
                            </li>
                            {CATEGORY_SUBCATEGORIES[cat].map((sub) => (
                              <li key={sub}>
                                <a
                                  href="#"
                                  className={"mega-link" + (selectedSubcategory === sub ? " mega-link--active" : "")}
                                  onClick={(e) => handleSubcategoryClick(cat, sub, e)}
                                >
                                  {sub}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mega-accent">
                          <div className="mega-accent-label">Explore</div>
                          <div className="mega-accent-name">{cat}<br />Collection</div>
                          <div className="mega-accent-line" />
                          <div className="mega-accent-tagline">Handcrafted · Timeless · Luxurious</div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Search */}
          <div className="navbar-search">
            <input
              type="text"
              placeholder="Search jewellery..."
              value={searchQuery}
              onChange={handleSearch}
              onKeyDown={handleSearchSubmit}
            />
            <span className="search-icon">&#9906;</span>
          </div>

          {/* Actions */}
          <div className="navbar-actions">
            {/* Wishlist */}
            <button className="navbar-action-btn" onClick={() => navigate("/wishlist")} title="Wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </button>

            {/* Cart */}
            <button className="navbar-action-btn" onClick={() => navigate("/cart")} title="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cart.length > 0 && <span className="badge">{cart.reduce((sum, item) => sum + item.qty, 0)}</span>}
            </button>

            {/* Profile Dropdown */}
            <div style={{ position: "relative" }} ref={profileRef}>
              <button className="navbar-action-btn" onClick={() => setProfileOpen((v) => !v)} title="Profile">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="profile-avatar" style={{ width: 30, height: 30 }} />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-avatar-wrap">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="profile-avatar" />
                    ) : (
                      <div className="profile-avatar-placeholder">👤</div>
                    )}
                    <label className="profile-upload-label">
                      {profileImage ? "Change Photo" : "Upload Photo"}
                      <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} style={{ display: "none" }} />
                    </label>
                  </div>
                  <div className="profile-divider" />
                  <div className="profile-links">
                      {isAdmin && (
                      <Link to="/admin" onClick={() => setProfileOpen(false)} className="admin-link">
                        <i className="fas fa-chart-line"></i> Admin Dashboard
                      </Link>
                    )}
                    <Link to="/account" onClick={() => setProfileOpen(false)}>My Account</Link>
                    <Link to="/orders" onClick={() => setProfileOpen(false)}>Order History</Link>
                    
                    {/* Admin Dashboard Link - Only show if user is admin */}
                  
                    
                    <Link to="#" style={{ color: "#e53935" }}>Sign Out</Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button className="navbar-action-btn navbar-mobile-toggle" onClick={() => setMobileNavOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      {mobileNavOpen && (
        <div className="mobile-nav">
          <button className="mobile-nav-close navbar-action-btn" onClick={() => setMobileNavOpen(false)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="mobile-search-wrap">
            <input
              type="text"
              placeholder="Search jewellery..."
              value={searchQuery}
              onChange={handleSearch}
              onKeyDown={handleSearchSubmit}
              className="mobile-search-input"
            />
          </div>

          {CATEGORIES.map((cat) => {
            const hasSubs = !!CATEGORY_SUBCATEGORIES[cat];
            const isActive = selectedCategory === cat;
            const expanded = mobileExpanded === cat;

            return (
              <div key={cat} className="mobile-cat-block">
                <div className="mobile-cat-row">
                  <a
                    href="#"
                    className={"mobile-cat-link" + (isActive ? " mobile-cat-active" : "")}
                    onClick={(e) => {
                      e.preventDefault();
                      if (!hasSubs) {
                        navigate(`/category/${cat.toLowerCase()}`);
                        handleCategoryChange(cat);
                        handleSubcategoryChange(null);
                        setMobileNavOpen(false);
                      } else {
                        setMobileExpanded(expanded ? null : cat);
                      }
                    }}
                  >
                    {cat}
                  </a>
                  {hasSubs && (
                    <button className="mobile-cat-toggle" onClick={() => setMobileExpanded(expanded ? null : cat)}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                        style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.25s ease" }}>
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  )}
                </div>

                {hasSubs && expanded && (
                  <div className="mobile-sub-list">
                    <a
                      href="#"
                      className={"mobile-sub-link mobile-sub-link--all" + (isActive && !selectedSubcategory ? " mobile-sub-active" : "")}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/category/${cat.toLowerCase()}`);
                        handleCategoryChange(cat);
                        handleSubcategoryChange(null);
                        setMobileNavOpen(false);
                        setMobileExpanded(null);
                      }}
                    >
                      — All {cat}s
                    </a>
                    {CATEGORY_SUBCATEGORIES[cat].map((sub) => (
                      <a
                        key={sub}
                        href="#"
                        className={"mobile-sub-link" + (selectedSubcategory === sub ? " mobile-sub-active" : "")}
                        onClick={(e) => {
                          e.preventDefault();
                          const subUrl = sub.toLowerCase().replace(/\s+/g, '-');
                          navigate(`/category/${cat.toLowerCase()}/${subUrl}`);
                          handleCategoryChange(cat);
                          handleSubcategoryChange(sub);
                          setMobileNavOpen(false);
                          setMobileExpanded(null);
                        }}
                      >
                        — {sub}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}