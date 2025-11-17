import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../../contexts/AppContext';
import './Header.css';

const Header = () => {
  const { wishlist, user } = useApp();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">DermaMind</Link>
      </h1>
      <nav className="navbar">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/analysis" className={isActive('/analysis')}>Analysis</Link>
        <Link to="/products" className={isActive('/products')}>Product Explorer</Link>
        <Link to="/wishlist" className={isActive('/wishlist')}>
          Wishlist <span className="wishlist-count">{wishlist.length}</span>
        </Link>
        <Link to="/login" className="nav-link" id="login">
          {user ? user.name : 'Login'}
        </Link>
      </nav>
    </header>
  );
};

export default Header;