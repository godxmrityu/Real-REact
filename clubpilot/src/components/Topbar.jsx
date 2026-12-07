import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

function Topbar() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className={`topbar ${darkMode ? 'dark' : ''}`}>
      <button className={`theme-toggle ${darkMode ? 'dark' : ''}`} onClick={toggleDarkMode}>
        {darkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
      
      {user ? (
        <>
          <span className="user-name">👋 {user.name}</span>
          <button className="topbar-btn" onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <a href="/login" className="topbar-btn">Login</a>
          <a href="/signup" className="topbar-btn">Sign-Up</a>
        </>
      )}
    </div>
  );
}

export default Topbar;