import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

/**
 * Navigation Component
 * Displays header with bank logo and navigation links
 */
const Navigation = ({ isAuthenticated }) => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🏦 SecureTrust Bank
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <a href="#about" className="nav-link">About</a>
          </li>
          <li className="nav-item">
            <a href="#services" className="nav-link">Services</a>
          </li>
          <li className="nav-item">
            {isAuthenticated ? (
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            ) : (
              <Link to="/login" className="nav-link login-link">Login</Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
