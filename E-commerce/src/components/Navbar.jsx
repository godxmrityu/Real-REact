import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ cartCount, searchQuery, setSearchQuery, user, setUser }) => {
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <header>
      <nav className="nav-container">
        <h1 style={{ cursor: 'pointer', color: '#0066cc' }} onClick={() => navigate('/')}>
          ShopPro
        </h1>
        
        <input 
          ref={searchInputRef}
          type="text" 
          placeholder="Search products..." 
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="nav-links">
          <Link to="/" className="nav-btn">Home</Link>
          <Link to="/cart" className="nav-btn">Cart ({cartCount})</Link>
          {user ? (
            <button className="nav-btn" onClick={() => setUser(null)}>Logout</button>
          ) : (
            <button className="nav-btn" onClick={() => setUser({ name: 'Student' })}>Login</button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
