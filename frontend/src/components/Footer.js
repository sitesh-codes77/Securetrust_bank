import React from 'react';
import '../styles/Footer.css';

/**
 * Footer Component
 * Displays footer with contact information
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>SecureTrust Bank</h4>
          <p>Your trusted banking partner since 2024</p>
        </div>
        <div className="footer-section">
          <h5>Contact</h5>
          <p>📧 Email: support@securetrust.com</p>
          <p>📞 Phone: 1-800-123-4567</p>
          <p>📍 Address: 123 Finance Street, New York, NY 10001</p>
        </div>
        <div className="footer-section">
          <h5>Quick Links</h5>
          <p><a href="#home">Home</a></p>
          <p><a href="#about">About</a></p>
          <p><a href="#services">Services</a></p>
        </div>
        <div className="footer-section">
          <h5>Follow Us</h5>
          <p>
            <a href="#facebook">Facebook</a> | 
            <a href="#twitter"> Twitter</a> | 
            <a href="#linkedin"> LinkedIn</a>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 SecureTrust Bank. All rights reserved. | 
          <a href="#privacy"> Privacy Policy</a> | 
          <a href="#terms"> Terms of Service</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
