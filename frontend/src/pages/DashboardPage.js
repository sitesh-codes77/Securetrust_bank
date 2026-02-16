import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import '../styles/DashboardPage.css';

/**
 * Dashboard Page Component
 * Protected route showing user's account information and transactions
 */
const DashboardPage = ({ onLogout }) => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const userName = localStorage.getItem('userName');

  /**
   * Fetch dashboard data from protected API endpoint
   */
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('authToken');

      if (!token) {
        navigate('/login');
        return;
      }

      // Make request to protected dashboard endpoint with JWT token
      const response = await axios.get('/api/auth/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.error('Dashboard error:', error);
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('authToken');
        navigate('/login');
      } else {
        setError('Failed to load dashboard data');
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle logout
   * Clears JWT token and redirects to login page
   */
  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <Navigation isAuthenticated={true} />
        <div className="loading">Loading your dashboard...</div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <Navigation isAuthenticated={true} />
        <div className="error-container">
          <p className="error">{error}</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="dashboard-page">
        <Navigation isAuthenticated={true} />
        <div className="loading">No data available</div>
        <Footer />
      </div>
    );
  }

  const { user, transactions } = dashboardData;

  return (
    <div className="dashboard-page">
      <Navigation isAuthenticated={true} />

      <div className="dashboard-container">
        {/* Welcome Header */}
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome, {userName}! 👋</h1>
            <p>Here's your account overview</p>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* Account Balance Card */}
        <div className="account-section">
          <div className="balance-card">
            <h3>Account Balance</h3>
            <div className="balance-amount">
              ${user.accountBalance.toFixed(2)}
            </div>
            <p className="account-info">
              Account: {user.email}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button className="action-btn">💸 Transfer</button>
          <button className="action-btn">💳 Pay Bills</button>
          <button className="action-btn">🔄 Request Money</button>
          <button className="action-btn">📊 View Reports</button>
        </div>

        {/* Recent Transactions */}
        <div className="transactions-section">
          <h2>Recent Transactions</h2>
          {transactions && transactions.length > 0 ? (
            <div className="transactions-list">
              <div className="transactions-header">
                <div className="col-description">Description</div>
                <div className="col-date">Date</div>
                <div className="col-amount">Amount</div>
              </div>
              {transactions.map((transaction) => (
                <div key={transaction.id} className="transaction-item">
                  <div className="col-description">
                    <span className={`transaction-type ${transaction.type}`}>
                      {transaction.type === 'credit' ? '📥' : '📤'}
                    </span>
                    {transaction.description}
                  </div>
                  <div className="col-date">
                    {new Date(transaction.date).toLocaleDateString()}
                  </div>
                  <div className="col-amount">
                    <span className={`amount ${transaction.type}`}>
                      {transaction.type === 'credit' ? '+' : ''}
                      ${Math.abs(transaction.amount).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-transactions">No transactions yet</p>
          )}
        </div>

        {/* Account Features */}
        <div className="features-section">
          <h2>Account Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h4>🔒 High Security</h4>
              <p>Your account is protected with advanced encryption</p>
            </div>
            <div className="feature-card">
              <h4>⚡ Fast Transactions</h4>
              <p>Instant money transfers and payments</p>
            </div>
            <div className="feature-card">
              <h4>📱 Mobile Banking</h4>
              <p>Access your account from any device</p>
            </div>
            <div className="feature-card">
              <h4>💬 24/7 Support</h4>
              <p>Customer support available round the clock</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardPage;
