import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../../contexts/AppContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      fetchRecommendedProducts();
    }
  }, [product]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/products/${id}`);
      if (response.ok) {
        const productData = await response.json();
        setProduct(productData);
      } else {
        setProduct(null);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setProduct(null);
      setLoading(false);
    }
  };

  const fetchRecommendedProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const allProducts = await response.json();
      
      // Get products from same category, excluding current product
      const sameCategory = allProducts.filter(p => 
        p.category === product.category && p.id !== product.id
      );
      
      // Get products with similar concerns
      const similarConcerns = allProducts.filter(p => 
        p.id !== product.id &&
        p.concerns.some(concern => product.concerns.includes(concern))
      );
      
      // Combine and remove duplicates
      const allRecommendations = [...sameCategory, ...similarConcerns];
      const uniqueRecommendations = allRecommendations.filter((p, index, self) =>
        index === self.findIndex(item => item.id === p.id)
      );
      
      // Get top 4 recommendations
      setRecommendedProducts(uniqueRecommendations.slice(0, 4));
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const formatCategory = (category) => {
    const categoryMap = {
      'cleanser': 'Cleanser',
      'serum': 'Serum',
      'moisturizer': 'Moisturizer',
      'sunscreen': 'Sunscreen',
      'face-oil': 'Face Oil',
      'toner': 'Toner',
      'treatment': 'Treatment'
    };
    return categoryMap[category] || category;
  };

  const formatSkinType = (type) => {
    const typeMap = {
      'dry': 'Dry',
      'oily': 'Oily',
      'combination': 'Combination',
      'normal': 'Normal',
      'sensitive': 'Sensitive',
      'acne-prone': 'Acne-Prone',
      'mature': 'Mature',
      'all': 'All Skin Types'
    };
    return typeMap[type] || type;
  };

  const formatConcern = (concern) => {
    const concernMap = {
      'acne': 'Acne',
      'aging': 'Aging',
      'dullness': 'Dullness',
      'dryness': 'Dryness',
      'oiliness': 'Oiliness',
      'pigmentation': 'Pigmentation',
      'redness': 'Redness',
      'sensitivity': 'Sensitivity'
    };
    return concernMap[concern] || concern;
  };

  const generateHowToUse = () => {
    if (!product) return [];

    const baseSteps = [
      {
        title: "Cleanse",
        description: "Start with a clean face. Use your regular cleanser to remove any makeup, dirt, or impurities."
      }
    ];

    const categorySteps = {
      'cleanser': [
        {
          title: "Apply to Damp Skin",
          description: "Take a small amount and massage onto wet skin in circular motions for 30-60 seconds."
        },
        {
          title: "Rinse Thoroughly",
          description: "Rinse with lukewarm water until all product is removed. Pat dry with a clean towel."
        },
        {
          title: "Frequency",
          description: "Use twice daily - morning and evening - as part of your skincare routine."
        }
      ],
      'serum': [
        {
          title: "Apply After Cleansing",
          description: "Use after cleansing and toning, but before moisturizing."
        },
        {
          title: "Application",
          description: "Dispense 2-3 drops onto your fingertips and gently pat onto face and neck."
        },
        {
          title: "Absorption",
          description: "Allow the serum to fully absorb for 1-2 minutes before applying moisturizer."
        }
      ],
      'moisturizer': [
        {
          title: "Apply to Prepared Skin",
          description: "Use after serums and treatments. Ensure previous products are fully absorbed."
        },
        {
          title: "Application",
          description: "Take a pea-sized amount and gently massage onto face and neck in upward motions."
        },
        {
          title: "Final Step",
          description: "Follow with sunscreen in the morning. Use as the final step in your evening routine."
        }
      ],
      'sunscreen': [
        {
          title: "Final Morning Step",
          description: "Apply as the last step of your morning skincare routine, before makeup."
        },
        {
          title: "Adequate Amount",
          description: "Use about two finger-lengths worth of product to cover face and neck adequately."
        },
        {
          title: "Reapplication",
          description: "Reapply every 2-3 hours when exposed to direct sunlight or after swimming/sweating."
        }
      ]
    };

    return [...baseSteps, ...(categorySteps[product.category] || [])];
  };

  const generateBenefits = () => {
    if (!product) return [];

    const benefitMap = {
      'acne': 'Helps control breakouts and prevent future acne',
      'aging': 'Reduces appearance of fine lines and wrinkles',
      'dullness': 'Brightens complexion and improves radiance',
      'dryness': 'Provides intense hydration and prevents moisture loss',
      'oiliness': 'Controls excess sebum production',
      'pigmentation': 'Fades dark spots and evens skin tone',
      'redness': 'Calms irritation and reduces redness',
      'sensitivity': 'Strengthens skin barrier and soothes sensitive skin'
    };

    const concernBenefits = product.concerns
      .filter(concern => benefitMap[concern])
      .map(concern => benefitMap[concern]);

    // Add category-specific benefits
    const categoryBenefits = {
      'cleanser': 'Gently cleanses without stripping natural oils',
      'serum': 'Delivers active ingredients deep into skin',
      'moisturizer': 'Locks in moisture and protects skin barrier',
      'sunscreen': 'Provides essential daily sun protection'
    };

    if (categoryBenefits[product.category]) {
      concernBenefits.unshift(categoryBenefits[product.category]);
    }

    return concernBenefits.slice(0, 4);
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="loading">Loading product details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="error-state">
          <span className="material-symbols-outlined">error</span>
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/products" className="back-to-products">Back to Products</Link>
        </div>
      </div>
    );
  }

  const howToUseSteps = generateHowToUse();
  const benefits = generateBenefits();

  return (
    <div className="product-detail-container">
      <div className="breadcrumb">
        <Link to="/">Home</Link> &gt; 
        <Link to="/products">Products</Link> &gt; 
        <span>{product.name}</span>
      </div>
      
      <Link to="/products" className="back-button">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Products
      </Link>

      <div className="product-detail-main">
        <div className="product-image-section">
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-main-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x500?text=Product+Image';
            }}
          />
        </div>
        
        <div className="product-info-section">
          <div className="product-brand">DermaMind Curated</div>
          <h1 className="product-title">{product.name}</h1>
          
          <div className="product-rating">
            <div className="rating-stars">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </div>
            <div className="rating-count">{product.reviews} reviews</div>
          </div>
          
          <div className="product-price">{product.price}</div>
          
          <p className="product-description">{product.fullDescription}</p>
          
          <div className="product-meta">
            <div className="meta-item">
              <span className="meta-label">Category</span>
              <span className="meta-value">{formatCategory(product.category)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Size</span>
              <span className="meta-value">{product.size}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Skin Types</span>
              <span className="meta-value">
                {product.skinTypes.map(type => formatSkinType(type)).join(', ')}
              </span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Key Concerns</span>
              <span className="meta-value">
                {product.concerns.map(concern => formatConcern(concern)).join(', ')}
              </span>
            </div>
          </div>
          
          <div className="meta-item">
            <span className="meta-label">Key Ingredients</span>
            <div className="ingredients-list">
              {product.ingredients.map(ingredient => (
                <span key={ingredient} className="ingredient-tag">{ingredient}</span>
              ))}
            </div>
          </div>
          
          <div className="action-buttons">
            <button 
              className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
              onClick={handleWishlistToggle}
            >
              <span className="material-symbols-outlined">favorite</span>
              {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          <div className="guide-note">
            <p><strong>Note:</strong> DermaMind is a skincare guidance platform. We provide detailed product information and recommendations to help you make informed decisions about your skincare routine.</p>
          </div>
        </div>
      </div>
      
      <div className="detail-sections">
        <section className="detail-section">
          <h2 className="section-title">
            <span className="material-symbols-outlined">description</span>
            How to Use
          </h2>
          <div className="how-to-use-steps">
            {howToUseSteps.map((step, index) => (
              <div key={index} className="step">
                <div className="step-number">{index + 1}</div>
                <div className="step-content">
                  <div className="step-title">{step.title}</div>
                  <div className="step-description">{step.description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <section className="detail-section">
          <h2 className="section-title">
            <span className="material-symbols-outlined">star</span>
            Key Benefits
          </h2>
          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <span className="material-symbols-outlined benefit-icon">check_circle</span>
                <div className="benefit-text">{benefit}</div>
              </div>
            ))}
          </div>
        </section>
        
        {recommendedProducts.length > 0 && (
          <section className="detail-section">
            <h2 className="section-title">
              <span className="material-symbols-outlined">psychology</span>
              You Might Also Like
            </h2>
            <p style={{color: 'var(--text-muted)', marginBottom: '20px'}}>
              Based on this product and similar concerns, we recommend:
            </p>
            <div className="recommendations-grid">
              {recommendedProducts.map(recProduct => (
                <div key={recProduct.id} className="product-card" data-product-id={recProduct.id}>
                  <img 
                    src={recProduct.image} 
                    alt={recProduct.name} 
                    className="product-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=Product+Image';
                    }}
                  />
                  <div className="product-info">
                    <h4 className="product-name">{recProduct.name}</h4>
                    <span 
                      className={`material-symbols-outlined wishlist-icon ${isInWishlist(recProduct.id) ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (isInWishlist(recProduct.id)) {
                          removeFromWishlist(recProduct.id);
                        } else {
                          addToWishlist(recProduct);
                        }
                      }}
                    >
                      favorite
                    </span>
                    <p className="product-details">
                      {recProduct.description}<br />
                      {recProduct.price}
                    </p>
                    <div className="product-meta">
                      <span className="product-rating">
                        <i className="fas fa-star"></i> {recProduct.rating}
                      </span>
                      <span className="product-reviews">{recProduct.reviews} reviews</span>
                    </div>
                    <button 
                      className="view-details-btn" 
                      onClick={() => window.location.href = `/product/${recProduct.id}`}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;