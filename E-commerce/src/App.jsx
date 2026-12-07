import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css'; 

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null); 
  
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('shopping_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('shopping_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((product) => {
    setCart(prevCart => [...prevCart, product]); 
    alert(`${product.title.substring(0, 20)}... added to cart!`);
  }, []);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar 
          cartCount={cart.length} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          user={user}
          setUser={setUser}
        />
        <main>
          <Routes>
            <Route path="/" element={
              <ProductList addToCart={addToCart} searchQuery={searchQuery} />
            } />
            
            <Route path="/product/:id" element={
              <ProductDetail addToCart={addToCart} />
            } />
            
            <Route path="/cart" element={
              <Cart cart={cart} setCart={setCart} />
            } />
            
            <Route path="/checkout" element={
              <ProtectedRoute isAuthenticated={!!user}>
                <Checkout />
              </ProtectedRoute>
            } />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer>
          <p>&copy; {new Date().getFullYear()} ShopPro - Built for Front End Engineering-II</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
