import React from 'react';
import './SkinAnalysis.css';

const SkinAnalysis = () => {
  return (
    <div className="skin-analysis-container">
      <section className="analysis-hero">
        <h1 className="analysis-title">AI Skin Analysis</h1>
        <p className="analysis-subtitle">Get personalized insights by combining AI analysis with your skin experience</p>
      </section>

      <section className="upload-section">
        <h2>Step 1: Upload Your Photo</h2>
        <p className="upload-text">For best results, ensure your face is well-lit and clearly visible</p>
        
        <div className="upload-area">
          <div className="upload-icon">
            <span className="material-symbols-outlined">cloud_upload</span>
          </div>
          <p className="upload-text">Click to upload or drag and drop</p>
          <p className="upload-hint">JPG or PNG (Max. 5MB)</p>
        </div>
        
        <button className="analyze-btn" disabled>
          Start Skin Analysis
        </button>
      </section>

      <div className="coming-soon">
        <h2>🚧 Skin Analysis Feature Coming Soon! 🚧</h2>
        <p>We're working hard to bring you AI-powered skin analysis. This feature will include:</p>
        <ul>
          <li>AI-powered skin type detection</li>
          <li>Personalized routine recommendations</li>
          <li>Product matching based on your skin profile</li>
          <li>Progress tracking over time</li>
        </ul>
        <p>In the meantime, explore our product catalog and create your wishlist!</p>
      </div>
    </div>
  );
};

export default SkinAnalysis;