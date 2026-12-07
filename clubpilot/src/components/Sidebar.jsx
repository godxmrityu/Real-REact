import React from 'react';
import { useAuth } from '../context/AuthContext';

function Sidebar({ setCurrentPage }) {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="logo-box">
        <div className="brand-name">Club<span>Pilot</span></div>
      </div>

      <a href="#" className="nav-link active" onClick={() => setCurrentPage('landing')}>
        <i className="fa-solid fa-layer-group"></i> Overview
      </a>

      <a href="#" className="nav-link">
        <i className="fa-solid fa-users"></i> Members
      </a>

      <a className="nav-link" onClick={() => setCurrentPage('events')}>
        <i className="fa-solid fa-calendar-check"></i> Events
      </a>

      <a href="#" className="nav-link">
        <i className="fa-solid fa-credit-card"></i> Features
      </a>

      <div className="divider"></div>

      <div className="section-label">Support</div>

      <a href="#about-section" className="nav-link">
        <i className="fa-regular fa-circle-question"></i> About Us
      </a>

      <div className="sidebar-bottom">
        <div className="sidebar-bottom-title">100% Free</div>
        <div className="sidebar-bottom-subtext">For Club Leaders</div>
        <button className="sidebar-bottom-button" onClick={() => setCurrentPage('landing')}>
          Launch Dashboard →
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;