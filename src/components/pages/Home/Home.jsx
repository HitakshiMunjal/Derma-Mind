import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../../contexts/AppContext';
import './Home.css';

const Home = () => {
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch featured products from API
    const fetchFeaturedProducts = async () => {
      try {
        const response = await fetch('/api/products');
        const products = await response.json();
        setFeaturedProducts(products.slice(0, 6)); // First 6 products as featured
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const handleWishlistToggle = (product, e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const viewProductDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="background">
        <section className="hero-section">
          <div className="hero-content">
            <p className="tagline">AI Powered Beauty Tech</p>
            <h1 className="main-heading">
              Your Personal<br />
              <span className="highlight">AI Skin Expert</span>
            </h1>
            <p className="description">
              Get personalized skincare analysis and product recommendations powered by artificial intelligence. 
              Discover your perfect routine with science-backed insights.
            </p>
            <div className="cta-buttons">
              <Link to="/analysis" className="cta-btn-primary">
                Analyze Your Skin Now →
              </Link>
              <Link to="/products" className="cta-btn-secondary">
                Explore Products
              </Link>
            </div>
          </div>
          <div className="hero-image-container">
            <img 
              src="/assets/images/hh.jpg" 
              alt="A person using a phone for a skin analysis" 
              className="hero-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x400/008080/ffffff?text=DermaMind+AI';
              }}
            />
          </div>
        </section>
      </div>

      {/* How It Works Section */}
      <section className="analysis-section">
        <h2 className="section-heading">How DermaMind Works</h2>
        <p className="section-description">Three simple steps to unlock your perfect skincare routine</p>
        <div className="step-container">
          <div className="step-card">
            <div className="icon-box icon-1">
              <i className="fa-solid fa-upload"></i>
            </div>
            <h3 className="step-heading">Upload</h3>
            <p className="step-description">Take a quick selfie or upload skin photos for analysis.</p>
          </div>
          <div className="step-card">
            <div className="icon-box icon-2">
              <span className="material-symbols-outlined">neurology</span>
            </div>
            <h3 className="step-heading">Analyze</h3>
            <p className="step-description">Our AI detects your skin type, concerns, and conditions.</p>
          </div>
          <div className="step-card">
            <div className="icon-box icon-3">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <h3 className="step-heading">Discover</h3>
            <p className="step-description">Get your custom routine and perfect product matches.</p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="product-explorer-section">
        <h2 className="section-heading">Featured Products</h2>
        <p className="section-description">Discover products curated specifically for your skin type and concerns</p>
        
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <>
            <div className="product-grid">
              {featuredProducts.map(product => (
                <div key={product.id} className="product-card" data-product-id={product.id}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="product-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=Product+Image';
                    }}
                  />
                  <div className="product-info">
                    <h4 className="product-name">{product.name}</h4>
                    <span 
                      className={`material-symbols-outlined wishlist-icon ${isInWishlist(product.id) ? 'active' : ''}`}
                      onClick={(e) => handleWishlistToggle(product, e)}
                    >
                      favorite
                    </span>
                    <p className="product-details">
                      {product.description}<br />
                      {product.price}
                    </p>
                    <div className="product-meta">
                      <span className="product-rating">
                        <i className="fas fa-star"></i> {product.rating}
                      </span>
                      <span className="product-reviews">{product.reviews} reviews</span>
                    </div>
                    <button 
                      className="view-details-btn" 
                      onClick={() => viewProductDetails(product.id)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cta-buttons" style={{ justifyContent: 'center', marginTop: '40px' }}>
              <Link to="/products" className="cta-btn-primary">
                View All Products →
              </Link>
            </div>
          </>
        )}
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2 className="section-heading">Ready to Discover Your Skin's Truth?</h2>
        <p className="section-description">Our AI-powered analysis reveals insights about your skin in seconds</p>
        <div className="cta-content-container">
          <img 
            src="/assets/images/aa.jpg" 
            alt="Woman getting her skin analyzed" 
            className="cta-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/350x300/008080/ffffff?text=Skin+Analysis';
            }}
          />
          <div className="analysis-results-card">
            <h3 className="card-title">Your Analysis Results</h3>
            <div className="result-item">
              <span className="result-label">Skin Type</span>
              <span className="result-badge">Combination</span>
            </div>
            <div className="result-item">
              <span className="result-label">Key Concerns</span>
              <div className="concerns-badges">
                <span className="concern-badge badge-1">Enlarged Pores</span>
                <span className="concern-badge badge-2">Uneven Tone</span>
              </div>
            </div>
            <div className="analysis-status">
              <span>Analysis Complete</span>
            </div>
            <Link to="/analysis" className="cta-btn-card">
              Build Your Routine →
            </Link>
          </div>
        </div>
      </section>

      {/* Loved by Users Section */}
      <section className="loved-by-users">
        <h1 className="jack">Loved by Users</h1>
        <p className="lion">Join thousands who've transformed their skincare routine with DermaMind</p>
        <div className="head">
          <div className="head1">
            <img 
              src="/assets/images/user1.jpg" 
              alt="Priya M." 
              className="img"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/70x70/008080/ffffff?text=PM';
              }}
            />
            <p className="para">Priya M., 24</p>
            <div className="star">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div> 
            <div className="quotes"><span className="material-symbols-outlined">format_quote</span></div> 
            <p className="para1">"Finally found a moisturizer that doesn't break me out! The AI recommendations are scarily accurate."</p>
          </div>
          <div className="head1">
            <img 
              src="/assets/images/user2.jpg" 
              alt="Sarah K." 
              className="img"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/70x70/008080/ffffff?text=SK';
              }}
            />
            <p className="para">Sarah K., 31</p>
            <div className="star">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="far fa-star"></i>
            </div> 
            <div className="quotes"><span className="material-symbols-outlined">format_quote</span></div> 
            <p className="para1">DermaMind helped me understand my skin like never before. My routine is now perfectly tailored to my needs.</p>
          </div>
          <div className="head1">
            <img 
              src="/assets/images/user3.jpg" 
              alt="Maria L." 
              className="img"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/70x70/008080/ffffff?text=ML';
              }}
            />
            <p className="para">Maria L., 28</p>
            <div className="star">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div> 
            <div className="quotes"><span className="material-symbols-outlined">format_quote</span></div> 
            <p className="para1">"The ingredient transparency feature is a game-changer. I finally know what I'm putting on my skin!"</p>
          </div>
        </div>
      </section>
      
      {/* Final CTA Section */}
      <div className="start">
        <button id="button">Ready to Transform Your Skin?</button>
        <h1 className="h">Start Your Personalized</h1>
        <h1 className="h highlight">Skincare Journey Today</h1>
        <p className="sat">Join thousands who've discovered their perfect skincare routine with AI-powered analysis. Your skin transformation starts here.</p>
        <button id="btn1" onClick={() => navigate('/analysis')}>
          Get Started - It's free &rarr;
        </button>
      </div>
    </div>
  );
};

export default Home;