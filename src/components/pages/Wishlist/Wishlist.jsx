import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../../contexts/AppContext';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useApp();
  const [wishlistProducts, setWishlistProducts] = useState([]);

  useEffect(() => {
    // In a real app, you'd fetch product details for each wishlist item
    // For now, we'll use the wishlist items directly since they contain product data
    setWishlistProducts(wishlist);
  }, [wishlist]);

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  const clearWishlist = () => {
    if (wishlist.length === 0) return;
    
    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
      wishlist.forEach(product => {
        removeFromWishlist(product.id);
      });
    }
  };

  const calculateTotalValue = () => {
    return wishlistProducts.reduce((total, product) => {
      const priceMatch = product.price?.match(/₹?([\d,]+)/);
      if (priceMatch) {
        const priceValue = parseInt(priceMatch[1].replace(/,/g, ''));
        return total + (isNaN(priceValue) ? 0 : priceValue);
      }
      return total;
    }, 0);
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-container">
        <div className="wishlist-header">
          <h1 className="wishlist-title">My Wishlist</h1>
          <p className="wishlist-subtitle">Your favorite skincare products</p>
        </div>
        
        <div className="empty-wishlist">
          <span className="material-symbols-outlined">favorite</span>
          <h2>Your wishlist is empty</h2>
          <p>Start exploring our skincare products and add your favorites to your wishlist! Discover personalized recommendations based on your skin type and concerns.</p>
          <Link to="/products" className="back-to-products">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <h1 className="wishlist-title">My Wishlist</h1>
        <p className="wishlist-subtitle">Your favorite skincare products</p>
        
        <div className="wishlist-stats">
          <div className="stat-item">
            <div className="stat-number">{wishlist.length}</div>
            <div className="stat-label">Total Items</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">₹{calculateTotalValue().toLocaleString()}</div>
            <div className="stat-label">Total Value</div>
          </div>
        </div>
      </div>

      <div className="wishlist-actions">
        <button className="clear-wishlist" onClick={clearWishlist}>
          Clear Wishlist
        </button>
      </div>

      <div className="product-explorer-section">
        <div className="product-grid">
          {wishlistProducts.map(product => (
            <div key={product.id} className="wishlist-product-card" data-product-id={product.id}>
              <img 
                src={product.image} 
                alt={product.name} 
                className="wishlist-product-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x300?text=Product+Image';
                }}
              />
              <div className="wishlist-product-info">
                <h4 className="wishlist-product-name">{product.name}</h4>
                <p className="wishlist-product-details">
                  {product.description}<br />
                  {product.price}
                </p>
                
                <div className="wishlist-product-meta">
                  <span className="wishlist-product-rating">
                    <i className="fas fa-star"></i> {product.rating}
                  </span>
                  <span className="wishlist-product-reviews">{product.reviews} reviews</span>
                </div>
                
                <div className="wishlist-buttons-container">
                  <Link to={`/product/${product.id}`} className="view-details-btn">
                    View Details
                  </Link>
                  <button 
                    className="remove-btn" 
                    onClick={() => handleRemoveFromWishlist(product.id)}
                  >
                    Remove from Wishlist
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;