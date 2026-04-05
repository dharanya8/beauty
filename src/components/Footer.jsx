const quickLinks = [
  "New Arrivals",
  "Best Sellers",
  "Skincare Collection",
  "Haircare Essentials",
  "Beauty & Wellness",
  "Book a Consultation"
];
const categories = ["Serum", "Creams", "Face oil", "Hair oil", "Lipstick"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-logo">Beauty and Personalcare</div>
            <p className="footer-tagline"style={{ fontSize: "0.70rem",gap: "0.5rem", display: "flex", flexDirection: "column", marginTop: "0.75rem"  }}>
              Creators of premium beauty and skincare products. 
              Crafted with the finest natural ingredients for those who believe 
              in healthy, radiant, and flawless skin.
            </p>
            <div className="footer-social">
              {/* Instagram */}
              <a href="#" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* Pinterest */}
              <a href="#" aria-label="Pinterest">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.17 1.22-5.17s-.31-.62-.31-1.54c0-1.45.84-2.53 1.88-2.53.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.48-.25 1.04.52 1.88 1.54 1.88 1.84 0 3.08-2.37 3.08-5.18 0-2.14-1.44-3.64-3.5-3.64-2.38 0-3.78 1.79-3.78 3.63 0 .72.28 1.49.62 1.91.07.08.08.15.06.24l-.23.95c-.04.15-.13.19-.29.11-1.08-.5-1.75-2.09-1.75-3.37 0-2.73 1.99-5.24 5.73-5.24 3.01 0 5.35 2.14 5.35 5 0 2.98-1.88 5.38-4.48 5.38-.88 0-1.7-.46-1.98-.99l-.54 2.01c-.2.76-.72 1.7-1.07 2.28.81.25 1.66.38 2.55.38 5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" aria-label="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" stroke="none" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((l) => <li style={{ fontSize: "0.70rem",marginTop: "0.60rem" }} key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Categories</h4>
            <ul className="footer-links">
              {categories.map((c) => <li style={{ fontSize: "0.70rem",marginTop: "0.60rem" }} key={c}><a href="#">{c}</a></li>)}
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-links">
              <li><a href="#"style={{ fontSize: "0.70rem", }}>+91 98765 43210</a></li>
              <li><a href="#"style={{ fontSize: "0.70rem", }}>hello@beautyandpersonalcare.com</a></li>
              <li><a href="#" style={{ fontSize: "0.70rem", }}>12 Heritage Lane, Mumbai 400001</a></li>
              <li style={{ marginTop: "1rem" }}>
                <span style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", display: "block", marginBottom: "0.5rem" }}>Newsletter</span>
              </li>
              <li>
                <div style={{ display: "flex", borderBottom: "1px solid rgba(201,168,76,0.35)" }}>
                  <input
                    placeholder="Your email"
                    style={{
                      background: "none",
                      border: "none",
                      outline: "none",
                      color: "var(--white)",
                      fontSize: "0.75rem",
                      letterSpacing: "0.06em",
                      flex: 1,
                      padding: "0.5rem 0",
                      fontFamily: "var(--font-body)"
                    }}
                  />
                  <button style={{ color: "var(--gold)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.5rem 0" }}>
                    Join
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom"style={{fontSize:"0.75rem"}}>
          <p className="footer-copy">© 2025 Beauty and Personalcare. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
