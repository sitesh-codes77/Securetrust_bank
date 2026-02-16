import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import '../styles/HomePage.css';

/**
 * Home Page Component
 * Landing page with hero section and banking services overview
 */
const HomePage = ({ isAuthenticated }) => {
  return (
    <div className="home-page">
      <Navigation isAuthenticated={isAuthenticated} />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to SecureTrust Bank</h1>
          <p className="hero-tagline">Your Secure Banking Partner</p>
          <p className="hero-description">
            Experience secure, fast, and convenient banking services designed for your financial success.
          </p>
          {!isAuthenticated && (
            <Link to="/login" className="cta-button">
              Get Started Now
            </Link>
          )}
          {isAuthenticated && (
            <Link to="/dashboard" className="cta-button">
              Go to Dashboard
            </Link>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">💳</div>
            <h3>Digital Banking</h3>
            <p>Access your accounts anytime, anywhere with our secure digital platform.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔒</div>
            <h3>Secure Transactions</h3>
            <p>Advanced encryption and security measures to protect your financial data.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💰</div>
            <h3>Savings Accounts</h3>
            <p>Earn competitive interest rates on your savings with flexible terms.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📊</div>
            <h3>Investment Services</h3>
            <p>Professional guidance for your investment and wealth management needs.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About SecureTrust Bank</h2>
        <p>
          SecureTrust Bank is a leading financial institution committed to providing 
          secure, innovative, and customer-focused banking services. With over a decade of experience, 
          we have earned the trust of thousands of customers worldwide.
        </p>
        <div className="about-features">
          <div className="feature">
            <h4>✓ Secure</h4>
            <p>Bank-grade security with SSL encryption</p>
          </div>
          <div className="feature">
            <h4>✓ Fast</h4>
            <p>Quick transactions and instant updates</p>
          </div>
          <div className="feature">
            <h4>✓ Reliable</h4>
            <p>99.9% uptime guarantee</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
