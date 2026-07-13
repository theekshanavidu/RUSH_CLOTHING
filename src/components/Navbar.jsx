import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Sun, Moon, User, LogOut, Mail, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

export default function Navbar({ cartCount, onCartClick, theme, onThemeToggle, user, isAuthModalOpen, setIsAuthModalOpen, currentPath, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Auth Modal States
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
      setIsAuthModalOpen(false);
    } catch (error) {
      console.error(error);
      setAuthError('Google Sign-In failed. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: name
        });
      }
      setIsAuthModalOpen(false);
      setEmail('');
      setPassword('');
      setName('');
    } catch (error) {
      console.error(error);
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        setAuthError('Invalid email or password.');
      } else if (error.code === 'auth/email-already-in-use') {
        setAuthError('This email is already in use.');
      } else if (error.code === 'auth/weak-password') {
        setAuthError('Password should be at least 6 characters.');
      } else {
        setAuthError('Authentication failed. Please check details.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setIsProfileDropdownOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const menuItems = [
    { name: 'Home', link: '/' },
    { name: 'Products', link: '/products' },
    { name: 'About', link: '/about' },
    { name: 'Contact', link: '/contact' }
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    onNavigate(link);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled 
            ? 'py-4 glass-panel border-b border-theme-border' 
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Brand Name / Logo */}
          <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="flex items-center group">
            <img 
              src="/logo.png" 
              alt="RUSH" 
              className="w-24 h-auto object-contain group-hover:scale-105 transition-transform duration-300 logo-invert-on-light" 
            />
          </a>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex gap-8 items-center">
            {menuItems.map((item) => {
              const isActive = currentPath === item.link;
              return (
                <a 
                  key={item.name} 
                  href={item.link} 
                  onClick={(e) => handleLinkClick(e, item.link)}
                  className={`text-[11px] tracking-[0.25em] uppercase transition-all duration-300 relative py-1 ${
                    isActive 
                      ? 'text-theme-text font-extrabold font-display border-b-2 border-gold' 
                      : 'text-theme-muted hover:text-theme-text font-medium'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            
            {/* Search */}
            <button className="text-theme-muted hover:text-theme-text transition-colors duration-300 cursor-pointer">
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Theme Toggle Button */}
            <button 
              onClick={onThemeToggle}
              className="text-theme-muted hover:text-theme-text transition-colors duration-300 cursor-pointer p-1"
              title={theme === 'dark' ? 'Activate Light Theme' : 'Activate Dark Theme'}
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Shopping Cart Trigger */}
            <button 
              onClick={onCartClick}
              className="relative text-theme-muted hover:text-theme-text transition-colors duration-300 p-1 cursor-pointer"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gold text-black text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center font-body"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Firebase Auth Trigger */}
            <div className="relative">
              {user ? (
                <>
                  <button 
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="w-7 h-7 rounded-full overflow-hidden border border-gold/40 flex items-center justify-center bg-gold/10 text-gold text-xs font-bold uppercase cursor-pointer hover:border-gold transition-colors"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover" />
                    ) : (
                      <span>{user.displayName?.[0] || user.email?.[0]}</span>
                    )}
                  </button>

                  {/* Profile Dropdown */}
                  <AnimatePresence>
                    {isProfileDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-48 glass-panel-light p-2 rounded-xl border border-theme-border shadow-xl z-50 text-left"
                      >
                        <div className="px-3 py-2 border-b border-theme-border">
                          <p className="text-[10px] text-theme-muted uppercase tracking-widest">Logged In As</p>
                          <p className="text-xs font-bold text-theme-text truncate">{user.displayName || 'Streetwear Fan'}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            setIsProfileDropdownOpen(false);
                            handleLinkClick(e, '/profile');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-theme-text hover:bg-white/5 rounded-lg transition-colors cursor-pointer mt-1 font-semibold"
                        >
                          <User className="w-3.5 h-3.5" /> My Profile
                        </button>
                        <button
                          onClick={(e) => {
                            setIsProfileDropdownOpen(false);
                            handleLinkClick(e, '/profile?tab=orders');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-theme-text hover:bg-white/5 rounded-lg transition-colors cursor-pointer mt-0.5 font-semibold"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" /> My Orders
                        </button>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer mt-0.5 font-semibold"
                        >
                          <LogOut className="w-3.5 h-3.5" /> Log Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="text-theme-muted hover:text-theme-text transition-colors duration-300 p-1 cursor-pointer flex items-center gap-1.5"
                  title="Sign In / Register"
                >
                  <User className="w-4.5 h-4.5" />
                  <span className="hidden lg:inline text-[10px] tracking-widest uppercase font-bold">Sign In</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-theme-muted hover:text-theme-text transition-colors duration-300 p-1 cursor-pointer"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 glass-panel flex flex-col justify-center items-center gap-8 md:hidden"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-theme-muted hover:text-theme-text transition-colors duration-300 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Logo */}
            <div className="flex items-center mb-4">
              <img src="/logo.png" alt="RUSH" className="w-32 h-auto object-contain logo-invert-on-light" />
            </div>

            {/* Mobile Nav Links */}
            {menuItems.map((item) => {
              const isActive = currentPath === item.link;
              return (
                <a 
                  key={item.name} 
                  href={item.link} 
                  onClick={(e) => handleLinkClick(e, item.link)}
                  className={`text-lg tracking-[0.3em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-gold font-extrabold' : 'text-theme-text hover:text-gold'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Authentication Modal */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-theme-bg border border-theme-border rounded-2xl overflow-hidden shadow-2xl p-8 z-10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsAuthModalOpen(false)}
                className="absolute top-4 right-4 text-theme-muted hover:text-theme-text transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Logo / Header */}
              <div className="flex flex-col items-center mb-6">
                <img src="/logo.png" alt="RUSH" className="w-24 h-auto object-contain mb-3 logo-invert-on-light" />
                <h3 className="font-display font-extrabold text-xl tracking-wider uppercase text-theme-text">
                  {authMode === 'login' ? 'Welcome to RUSH' : 'Create Account'}
                </h3>
                <p className="text-[10px] text-theme-muted uppercase tracking-widest mt-1">
                  {authMode === 'login' ? 'Streetwear Legacy Awaits' : 'Join the Vanguard'}
                </p>
              </div>

              {/* Email Form */}
              <form onSubmit={handleEmailAuth} className="space-y-4">
                {authMode === 'register' && (
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-theme-muted block mb-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full bg-theme-card border border-theme-border rounded px-3.5 py-2.5 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                )}
                
                <div>
                  <label className="text-[9px] uppercase tracking-widest text-theme-muted block mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@email.com"
                      className="w-full bg-theme-card border border-theme-border rounded pl-10 pr-4 py-2.5 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] uppercase tracking-widest text-theme-muted block mb-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-theme-card border border-theme-border rounded pl-10 pr-4 py-2.5 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                {authError && (
                  <p className="text-[10px] font-bold text-red-500 tracking-wider">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-xs transition-all duration-300 rounded cursor-pointer disabled:opacity-50"
                >
                  {authLoading ? 'Loading...' : authMode === 'login' ? 'Sign In' : 'Sign Up'}
                </button>
              </form>

              {/* Separator */}
              <div className="flex items-center my-6">
                <div className="flex-1 h-[1px] bg-theme-border"></div>
                <span className="px-3 text-[9px] text-theme-muted uppercase tracking-widest">Or Continue With</span>
                <div className="flex-1 h-[1px] bg-theme-border"></div>
              </div>

              {/* Google Button */}
              <button
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="w-full py-3 bg-theme-card hover:bg-theme-bg/50 border border-theme-border text-theme-text font-bold uppercase tracking-widest text-xs transition-all duration-300 rounded flex items-center justify-center gap-2 cursor-pointer"
              >
                {/* Google Icon SVG */}
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                </svg>
                Google
              </button>

              {/* Mode Switcher */}
              <p className="text-center text-[10px] text-theme-muted mt-6 uppercase tracking-wider">
                {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => {
                    setAuthMode(authMode === 'login' ? 'register' : 'login');
                    setAuthError('');
                  }}
                  className="text-gold font-bold underline ml-1 cursor-pointer"
                >
                  {authMode === 'login' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
