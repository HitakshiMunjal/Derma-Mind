import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../../contexts/AppContext';
import './Auth.css';

const Auth = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    loginEmail: '',
    loginPassword: '',
    signupName: '',
    signupEmail: '',
    signupUsername: '',
    signupPassword: '',
    signupConfirmPassword: ''
  });
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Simple demo login - in real app, this would call an API
    if (formData.loginEmail && formData.loginPassword) {
      const user = {
        id: '1',
        name: 'Demo User',
        email: formData.loginEmail,
        joined: new Date().toISOString()
      };
      
      localStorage.setItem('dermamind-current-user', JSON.stringify(user));
      setUser(user);
      navigate('/');
      
      // Show success message
      alert(`Welcome back, ${user.name}!`);
    } else {
      alert('Please enter both email and password');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    
    if (formData.signupPassword !== formData.signupConfirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    if (formData.signupName && formData.signupEmail && formData.signupPassword) {
      const user = {
        id: Date.now().toString(),
        name: formData.signupName,
        email: formData.signupEmail,
        username: formData.signupUsername,
        joined: new Date().toISOString()
      };
      
      // Save to localStorage
      const existingUsers = JSON.parse(localStorage.getItem('dermamind-users')) || [];
      existingUsers.push(user);
      localStorage.setItem('dermamind-users', JSON.stringify(existingUsers));
      localStorage.setItem('dermamind-current-user', JSON.stringify(user));
      
      setUser(user);
      navigate('/');
      
      // Show success message
      alert(`Welcome to DermaMind, ${user.name}!`);
    } else {
      alert('Please fill in all required fields');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">DermaMind</div>
          <p className="login-subtitle">Your Personal Skin AI Expert</p>
        </div>

        {/* Tab Buttons */}
        <div className="tab-buttons">
          <div 
            className={`tab-indicator ${activeTab === 'signup' ? 'signup' : ''}`} 
            id="tab-indicator"
          ></div>
          <button 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>

        {/* Login Form */}
        {activeTab === 'login' && (
          <div className="form active">
            <h2>Welcome Back</h2>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Email or Username" 
                  required
                  name="loginEmail"
                  value={formData.loginEmail}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">person</span>
              </div>
              
              <div className="input-group">
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="Password" 
                  required
                  name="loginPassword"
                  value={formData.loginPassword}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">lock</span>
              </div>
              
              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className="forgot-password">Forgot password?</a>
              </div>
              
              <button type="submit" className="submit-btn">Login to Your Account</button>
            </form>

            <div className="divider"><span>Or continue with</span></div>
            
            <div className="social-login">
              <button type="button" className="social-btn google">
                <i className="fab fa-google"></i> Google
              </button>
              <button type="button" className="social-btn facebook">
                <i className="fab fa-facebook-f"></i> Facebook
              </button>
            </div>
            
            <p className="form-footer">
              Don't have an account? <a href="#" onClick={() => setActiveTab('signup')}>Sign up here</a>
            </p>
          </div>
        )}

        {/* Signup Form */}
        {activeTab === 'signup' && (
          <div className="form active">
            <h2>Create Account</h2>
            <form onSubmit={handleSignup}>
              <div className="input-group">
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Full Name" 
                  required
                  name="signupName"
                  value={formData.signupName}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">badge</span>
              </div>
              
              <div className="input-group">
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="Email Address" 
                  required
                  name="signupEmail"
                  value={formData.signupEmail}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">mail</span>
              </div>
              
              <div className="input-group">
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Username" 
                  required
                  name="signupUsername"
                  value={formData.signupUsername}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">person</span>
              </div>
              
              <div className="input-group">
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="Password" 
                  required
                  name="signupPassword"
                  value={formData.signupPassword}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">lock</span>
              </div>
              
              <div className="input-group">
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="Confirm Password" 
                  required
                  name="signupConfirmPassword"
                  value={formData.signupConfirmPassword}
                  onChange={handleInputChange}
                />
                <span className="material-symbols-outlined input-icon">lock_reset</span>
              </div>
              
              <button type="submit" className="submit-btn">Create Your Account</button>
            </form>

            <div className="divider"><span>Or sign up with</span></div>
            
            <div className="social-login">
              <button type="button" className="social-btn google">
                <i className="fab fa-google"></i> Google
              </button>
              <button type="button" className="social-btn facebook">
                <i className="fab fa-facebook-f"></i> Facebook
              </button>
            </div>
            
            <p className="form-footer">
              Already have an account? <a href="#" onClick={() => setActiveTab('login')}>Login here</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;