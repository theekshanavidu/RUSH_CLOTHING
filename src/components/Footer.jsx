import React from 'react';

export default function Footer({ onNavigate, onLoginClick, user }) {
  const handleLinkClick = (e, link) => {
    e.preventDefault();
    onNavigate(link);
    window.scrollTo(0, 0);
  };

  const handleAuthLink = (e) => {
    e.preventDefault();
    if (!user) {
      onLoginClick();
    }
  };

  return (
    <footer className="bg-black text-gray-400 py-16 px-6 border-t border-theme-border relative overflow-hidden">
      {/* Texture Background Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 pointer-events-none"
        style={{ backgroundImage: `url('/fabric_bg.png')` }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 relative z-10 text-left">

        {/* Column 1: Brand Logo */}
        <div className="col-span-2 md:col-span-4 space-y-4">
          <div className="flex flex-col items-start">
            <img src="/logo.png" alt="RUSH" className="w-28 h-auto object-contain logo-invert-on-light mb-2" />
          </div>
        </div>

        {/* Column 2: Shop */}
        <div className="col-span-1 md:col-span-2.5 space-y-4">
          <h4 className="font-display font-bold text-theme-text text-xs uppercase tracking-[0.2em]">
            SHOP
          </h4>
          <ul className="space-y-2 text-xs font-light">
            <li>
              <a href="/products" onClick={(e) => handleLinkClick(e, '/products')} className="hover:text-theme-text transition-colors">
                New Arrivals
              </a>
            </li>
            <li>
              <a href="/products" onClick={(e) => handleLinkClick(e, '/products')} className="hover:text-theme-text transition-colors">
                Apparel
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div className="col-span-1 md:col-span-2.5 space-y-4">
          <h4 className="font-display font-bold text-theme-text text-xs uppercase tracking-[0.2em]">
            SUPPORT
          </h4>
          <ul className="space-y-2 text-xs font-light">
            <li>
              <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-theme-text transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:text-theme-text transition-colors">
                Size Guide
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Account */}
        <div className="col-span-1 md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-theme-text text-xs uppercase tracking-[0.2em]">
            ACCOUNT
          </h4>
          <ul className="space-y-2 text-xs font-light">
            <li>
              {user ? (
                <span className="text-theme-muted truncate block max-w-xs">
                  Logged in: {user.displayName || user.email}
                </span>
              ) : (
                <a href="#signin" onClick={handleAuthLink} className="hover:text-theme-text transition-colors">
                  Sign In
                </a>
              )}
            </li>
            <li>
              {!user && (
                <a href="#signup" onClick={handleAuthLink} className="hover:text-theme-text transition-colors">
                  Sign Up
                </a>
              )}
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-theme-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest uppercase text-theme-muted">
        <span>© 2026 RUSH CLOTHING. All rights reserved.</span>
        <span>Devaloper © 2026 Theekshana Viduranga &lt;/&gt;</span>
      </div>
    </footer>
  );
}
