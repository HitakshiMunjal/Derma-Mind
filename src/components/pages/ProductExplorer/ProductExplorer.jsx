import React, { useState, useEffect } from 'react';
import { useApp } from '../../../contexts/AppContext';
import './ProductExplorer.css';

const ProductExplorer = () => {
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    skinType: 'all',
    concern: 'all',
    price: 'all',
    search: '',
    special: 'all'
  });
  const [displayCount, setDisplayCount] = useState(12);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      const productsData = await response.json();
      setProducts(productsData);
      setFilteredProducts(productsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = products.filter(product => {
      // Category filter
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }
      
      // Skin type filter
      if (filters.skinType !== 'all' && !product.skinTypes.includes(filters.skinType)) {
        return false;
      }
      
      // Concern filter
      if (filters.concern !== 'all' && !product.concerns.includes(filters.concern)) {
        return false;
      }
      
      // Price filter
      if (filters.price !== 'all') {
        const priceNum = parseInt(product.price.replace(/[^0-9]/g, ''));
        if (filters.price === 'budget' && priceNum >= 500) return false;
        if (filters.price === 'mid' && (priceNum < 500 || priceNum > 1500)) return false;
        if (filters.price === 'premium' && priceNum <= 1500) return false;
      }
      
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const searchableText = [
          product.name,
          product.description,
          product.fullDescription,
          ...product.ingredients,
          ...product.concerns,
          product.category
        ].join(' ').toLowerCase();
        
        if (!searchableText.includes(searchTerm)) {
          return false;
        }
      }
      
      // Special filters
      if (filters.special === 'featured') {
        return product.rating >= 4.4;
      } else if (filters.special === 'bestseller') {
        return product.reviews > 200;
      } else if (filters.special === 'new') {
        // Consider last 3 products as new for demo
        return products.indexOf(product) >= products.length - 3;
      }
      
      return true;
    });
    
    setFilteredProducts(filtered);
    setDisplayCount(12); // Reset display count when filters change
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSpecialFilter = (filterType) => {
    setFilters(prev => ({
      ...prev,
      special: prev.special === filterType ? 'all' : filterType
    }));
  };

  const resetFilters = () => {
    setFilters({
      category: 'all',
      skinType: 'all',
      concern: 'all',
      price: 'all',
      search: '',
      special: 'all'
    });
  };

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
    window.location.href = `/product/${productId}`;
  };

  const loadMoreProducts = () => {
    setDisplayCount(prev => prev + 6);
  };

  const productsToShow = filteredProducts.slice(0, displayCount);

  return (
    <div className="product-explorer-container">
      <section className="explorer-header">
        <h1 className="explorer-title">Product Explorer</h1>
        <p className="explorer-subtitle">Discover your perfect skincare routine from our curated collection</p>
      </section>

      <section className="filters-section">
        <div className="search-box">
          <input 
            type="text" 
            className="search-input" 
            id="search-input" 
            placeholder="Search products, ingredients, or concerns..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
          <span className="material-symbols-outlined search-icon">search</span>
        </div>
        
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <select 
              className="filter-select" 
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="cleanser">Cleansers</option>
              <option value="serum">Serums</option>
              <option value="moisturizer">Moisturizers</option>
              <option value="sunscreen">Sunscreens</option>
              <option value="face-oil">Face Oils</option>
              <option value="toner">Toners</option>
              <option value="treatment">Treatments</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label className="filter-label">Skin Type</label>
            <select 
              className="filter-select" 
              value={filters.skinType}
              onChange={(e) => handleFilterChange('skinType', e.target.value)}
            >
              <option value="all">All Skin Types</option>
              <option value="dry">Dry</option>
              <option value="oily">Oily</option>
              <option value="combination">Combination</option>
              <option value="normal">Normal</option>
              <option value="sensitive">Sensitive</option>
              <option value="acne-prone">Acne-Prone</option>
              <option value="mature">Mature</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label className="filter-label">Concerns</label>
            <select 
              className="filter-select" 
              value={filters.concern}
              onChange={(e) => handleFilterChange('concern', e.target.value)}
            >
              <option value="all">All Concerns</option>
              <option value="acne">Acne</option>
              <option value="aging">Aging</option>
              <option value="dullness">Dullness</option>
              <option value="dryness">Dryness</option>
              <option value="oiliness">Oiliness</option>
              <option value="pigmentation">Pigmentation</option>
              <option value="redness">Redness</option>
              <option value="sensitivity">Sensitivity</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label className="filter-label">Price Range</label>
            <select 
              className="filter-select" 
              value={filters.price}
              onChange={(e) => handleFilterChange('price', e.target.value)}
            >
              <option value="all">All Prices</option>
              <option value="budget">Under ₹500</option>
              <option value="mid">₹500 - ₹1,500</option>
              <option value="premium">Above ₹1,500</option>
            </select>
          </div>
        </div>
        
        <div className="filter-actions">
          <button 
            className={`filter-btn ${filters.special === 'all' ? 'active' : ''}`}
            onClick={() => handleSpecialFilter('all')}
          >
            All Products
          </button>
          <button 
            className={`filter-btn ${filters.special === 'featured' ? 'active' : ''}`}
            onClick={() => handleSpecialFilter('featured')}
          >
            Featured
          </button>
          <button 
            className={`filter-btn ${filters.special === 'bestseller' ? 'active' : ''}`}
            onClick={() => handleSpecialFilter('bestseller')}
          >
            Bestsellers
          </button>
          <button 
            className={`filter-btn ${filters.special === 'new' ? 'active' : ''}`}
            onClick={() => handleSpecialFilter('new')}
          >
            New Arrivals
          </button>
          <button className="filter-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      </section>

      <section className="product-explorer-section">
        <div className="results-info">
          Showing {productsToShow.length} of {filteredProducts.length} products
          {filters.search && (
            <span> for "<strong>{filters.search}</strong>"</span>
          )}
        </div>
        
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="no-products">
            <span className="material-symbols-outlined">search_off</span>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button className="filter-btn" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {productsToShow.map(product => (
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
            
            {displayCount < filteredProducts.length && (
              <div className="load-more">
                <button className="load-more-btn" onClick={loadMoreProducts}>
                  Load More Products ({filteredProducts.length - displayCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default ProductExplorer;