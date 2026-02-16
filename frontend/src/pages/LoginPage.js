import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import '../styles/LoginPage.css';

/**
 * Login Page Component
 * Handles user authentication with form validation
 */
const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  /**
   * Form validation function
   * Checks if all required fields are filled
   */
  const validateForm = () => {
    const newErrors = {};

    // Check username
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    // Check password
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
    // Clear login error when user modifies form
    setLoginError('');
  };

  /**
   * Handle form submission
   * Sends login request to backend
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setLoginError('');

    try {
      // Send login request to backend
      const response = await axios.post('/api/auth/login', {
        username: formData.username.toLowerCase(),
        password: formData.password
      });

      if (response.data.success) {
        // Store JWT token and user info
        onLogin(response.data.token);
        localStorage.setItem('userName', response.data.user.username);

        // Redirect to dashboard
        navigate('/dashboard');
      }
    } catch (error) {
      // Handle login errors
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      setLoginError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Navigation isAuthenticated={false} />
      
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <h2>Login to SecureTrust Bank</h2>
            <p>Access your account securely</p>
          </div>

          {loginError && (
            <div className="error-message global-error">
              ⚠️ {loginError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            {/* Username Field */}
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className={errors.username ? 'input-error' : ''}
                disabled={isLoading}
              />
              {errors.username && (
                <span className="error-message">{errors.username}</span>
              )}
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? 'input-error' : ''}
                disabled={isLoading}
              />
              {errors.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>

            {/* Remember Me Checkbox */}
            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                disabled={isLoading}
              />
              <label htmlFor="rememberMe">Remember me</label>
            </div>

            {/* Login Button */}
            <button 
              type="submit" 
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Demo Credentials Info */}
          <div className="demo-info">
            <p><strong>Demo Credentials:</strong></p>
            <p>👤 Username: demo23</p>
            <p>🔑 Password: passworddemo321</p>
          </div>

          {/* Sign Up Link */}
          <div className="signup-link">
            <p>Don't have an account? <Link to="/">Return to Home</Link></p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LoginPage;
