import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import Products from './pages/Products';
import SizeGuide from './pages/SizeGuide';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import ReviewPage from './pages/ReviewPage';
import PageTransition from './components/PageTransition';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark'); // 'dark' or 'light'
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // Custom router state
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Firebase Auth Observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Theme Class Toggle Hook
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-theme');
    } else {
      root.classList.remove('light-theme');
    }
  }, [theme]);

  // Handle route change history popstates (back/forward browser buttons) and hash changes
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const handleNavigate = (path) => {
    if (path === -1) {
      window.history.back();
      return;
    }
    window.history.pushState(null, null, path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Cart operations
  const handleAddToCart = (newItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === newItem.id);
      if (existingItem) {
        return prevItems.map((item) => 
          item.id === newItem.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, newItem];
    });
  };

  const handleUpdateQty = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prevItems) => 
      prevItems.map((item) => 
        item.id === itemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Route Render Switcher
  const renderPageContent = () => {
    const basePath = currentPath.split('?')[0];
    const hashPath = window.location.hash;

    // ── Product Detail Route Matching (Path or Hash) ──
    let productId = '';
    let isProductPage = false;
    if (basePath.startsWith('/product/')) {
      productId = basePath.split('/product/')[1];
      isProductPage = true;
    } else if (hashPath.startsWith('#/product/')) {
      productId = hashPath.split('#/product/')[1];
      isProductPage = true;
    }

    if (isProductPage && productId) {
      const cleanProductId = productId.split('?')[0].replace(/\/$/, '');
      return <ProductDetail productId={cleanProductId} onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
    }

    // ── Review Page Route Matching (Path or Hash) ──
    let orderId = '';
    let isReviewPage = false;
    if (basePath.startsWith('/review/')) {
      orderId = basePath.split('/review/')[1];
      isReviewPage = true;
    } else if (hashPath.startsWith('#/review/')) {
      orderId = hashPath.split('#/review/')[1];
      isReviewPage = true;
    }

    if (isReviewPage && orderId) {
      const cleanOrderId = orderId.split('?')[0].replace(/\/$/, '');
      return <ReviewPage orderId={cleanOrderId} onNavigate={handleNavigate} />;
    }

    switch (basePath) {
      case '/':
      case '/home':
        return <Home onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
      case '/products':
        return <Products onAddToCart={handleAddToCart} currentPath={currentPath} onNavigate={handleNavigate} />;
      case '/checkout':
        return <Checkout cartItems={cartItems} onClearCart={handleClearCart} onNavigate={handleNavigate} user={user} />;
      case '/profile':
        return <Profile user={user} onNavigate={handleNavigate} />;
      case '/about':
      case '/size-guide':
        return <SizeGuide />;
      case '/contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-theme-bg text-theme-text selection:bg-gold selection:text-black transition-colors duration-500 flex flex-col justify-between">
      <div>
        {/* Sticky Glass Navbar */}
        <Navbar 
          cartCount={cartCount} 
          onCartClick={() => setIsCartOpen(true)} 
          theme={theme}
          onThemeToggle={handleThemeToggle}
          user={user}
          isAuthModalOpen={isAuthModalOpen}
          setIsAuthModalOpen={setIsAuthModalOpen}
          currentPath={currentPath}
          onNavigate={handleNavigate}
        />

        {/* Dynamic Route Content */}
        <main className="pt-20">
          <PageTransition routeKey={currentPath.split('?')[0]}>
            {renderPageContent()}
          </PageTransition>
        </main>
      </div>

      {/* Minimalist Footer */}
      <Footer 
        onNavigate={handleNavigate} 
        onLoginClick={() => setIsAuthModalOpen(true)}
        user={user}
      />

      {/* Slide-Over Cart Drawer */}
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        user={user}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
