
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import Login from './components/Login';
import VisualOrderingSystem from './components/VisualOrderingSystem';
import RayBanOrdering from './components/RayBanOrdering';
import ChloeOrdering from './components/ChloeOrdering';
import BalenciagaOrdering from './components/BalenciagaOrdering';
import PumaOrdering from './components/PumaOrdering';
import BottegaOrdering from './components/BottegaOrdering';
import GucciOrdering from './components/GucciOrdering';
import ViewOrders from './components/ViewOrders';
import Reporting from './components/Reporting';
import Doors from './components/Doors';
import { Product, ViewState } from './types';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Handle navigation (clicks on Navbar or Footer links)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    
    if (targetId === 'visuals') {
        setView({ type: 'visuals' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (targetId === 'orders') {
        setView({ type: 'orders' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (targetId === 'reporting') {
        setView({ type: 'reporting' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (targetId === 'doors') {
        setView({ type: 'doors' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    // If we are not home, go home first
    if (view.type !== 'home') {
      setView({ type: 'home' });
      // Allow state update to render Home before scrolling
      setTimeout(() => scrollToSection(targetId), 0);
    } else {
      scrollToSection(targetId);
    }
  };

  const scrollToSection = (targetId: string) => {
    if (!targetId || targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    const element = document.getElementById(targetId);
    if (element) {
      // Manual scroll calculation to account for fixed header
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError in restricted environments
      }
    }
  };

  const addToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    const newItems = [...cartItems];
    newItems.splice(index, 1);
    setCartItems(newItems);
  };

  const handleOrderClick = (image: string, brand: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView({ type: 'visuals', initialImage: image, initialBrand: brand });
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => {
        setIsAuthenticated(true);
        setView({ type: 'home' });
    }} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F2EB] font-sans text-[#2C2A26] selection:bg-[#D6D1C7] selection:text-[#2C2A26] overflow-x-hidden">
      {view.type !== 'checkout' && (
        <Navbar 
            onNavClick={handleNavClick} 
            cartCount={cartItems.length}
            onOpenCart={() => setIsCartOpen(true)}
            onLogout={() => setIsAuthenticated(false)}
        />
      )}
      
      <main>
        {view.type === 'home' && (
          <>
            <Hero onLinkClick={(target) => {
               if (target === 'rayban') {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setView({ type: 'rayban' });
               } else if (target === 'chloe') {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setView({ type: 'chloe' });
               } else if (target === 'balenciaga') {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setView({ type: 'balenciaga' });
               } else if (target === 'puma') {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setView({ type: 'puma' });
               } else if (target === 'bottega') {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setView({ type: 'bottega' });
               } else if (target === 'gucci') {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setView({ type: 'gucci' });
               }
            }} />
          </>
        )}

        {view.type === 'product' && (
          <ProductDetail 
            product={view.product} 
            onBack={() => {
              setView({ type: 'home' });
              setTimeout(() => scrollToSection('products'), 50);
            }}
            onAddToCart={addToCart}
          />
        )}

        {view.type === 'visuals' && (
            <VisualOrderingSystem initialImage={view.initialImage} initialBrand={view.initialBrand} />
        )}

        {view.type === 'orders' && (
            <ViewOrders />
        )}

        {view.type === 'reporting' && (
            <Reporting />
        )}

        {view.type === 'doors' && (
            <Doors />
        )}

        {view.type === 'rayban' && (
            <RayBanOrdering onOrderClick={(image) => handleOrderClick(image, 'Ray-Ban')} />
        )}
        
        {view.type === 'chloe' && (
            <ChloeOrdering onOrderClick={(image) => handleOrderClick(image, 'Chloe')} />
        )}

        {view.type === 'balenciaga' && (
            <BalenciagaOrdering onOrderClick={(image) => handleOrderClick(image, 'Balenciaga')} />
        )}

        {view.type === 'puma' && (
            <PumaOrdering onOrderClick={(image) => handleOrderClick(image, 'Puma')} />
        )}

        {view.type === 'bottega' && (
            <BottegaOrdering onOrderClick={(image) => handleOrderClick(image, 'Bottega Veneta')} />
        )}

        {view.type === 'gucci' && (
            <GucciOrdering onOrderClick={(image) => handleOrderClick(image, 'Gucci')} />
        )}

        {view.type === 'checkout' && (
            <Checkout 
                items={cartItems}
                onBack={() => setView({ type: 'home' })}
            />
        )}
      </main>

      {view.type !== 'checkout' && <Footer onLinkClick={handleNavClick} />}
      
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
            setIsCartOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setView({ type: 'checkout' });
        }}
      />
    </div>
  );
}

export default App;
