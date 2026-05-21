// Navbar component
// Shows the app name, navigation links, and logout button

import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          💰 Finance Manager
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>

        {/* Navigation Links */}
        <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link
            to="/dashboard"
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            📊 Dashboard
          </Link>

          <Link
            to="/transactions"
            className={`nav-link ${isActive('/transactions') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            💳 Transactions
          </Link>

          <Link
            to="/budget"
            className={`nav-link ${isActive('/budget') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            💰 Budget
          </Link>

          <Link
            to="/analytics"
            className={`nav-link ${isActive('/analytics') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            📈 Analytics
          </Link>

          <Link
            to="/ai-insights"
            className={`nav-link ${isActive('/ai-insights') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            🤖 AI Insights
          </Link>

          <Link
            to="/chatbot"
            className={`nav-link ${isActive('/chatbot') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            💬 Chatbot
          </Link>
        </div>

        {/* Right Side Menu */}
        <div className="nav-right">
          {user && <span className="user-name">👤 {user.name}</span>}
          <Link to="/profile" className="nav-link profile-link">
            ⚙️ Profile
          </Link>
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
