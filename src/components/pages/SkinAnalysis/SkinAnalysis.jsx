import React, { useState, useRef } from 'react';
import { useApp } from "../../../contexts/AppContext";
import './SkinAnalysis.css';

const SkinAnalysis = () => {
  const { products, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  
  const [currentStep, setCurrentStep] = useState('upload');
  const [selectedImage, setSelectedImage] = useState(null);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [activeRoutineTab, setActiveRoutineTab] = useState('am');
  
  const fileInputRef = useRef(null);

  // Quiz questions from original project
  const quizQuestions = [
    {
      question: "How does your skin typically feel throughout the day?",
      options: [
        { text: "Tight and sometimes flaky", value: "dry" },
        { text: "Oily and shiny, especially in T-zone", value: "oily" },
        { text: "Combination - oily T-zone but dry cheeks", value: "combination" },
        { text: "Comfortable and balanced", value: "normal" },
        { text: "Sensitive and easily irritated", value: "sensitive" }
      ]
    },
    {
      question: "What is your biggest skin concern right now?",
      options: [
        { text: "Acne and breakouts", value: "acne" },
        { text: "Dryness and dehydration", value: "dryness" },
        { text: "Dullness and uneven tone", value: "dullness" },
        { text: "Fine lines and aging signs", value: "aging" },
        { text: "Redness and sensitivity", value: "redness" },
        { text: "Large pores and blackheads", value: "pores" }
      ]
    },
    {
      question: "How does your skin react to new products?",
      options: [
        { text: "Usually fine, no reactions", value: "resistant" },
        { text: "Sometimes gets slightly irritated", value: "sensitive" },
        { text: "Often breaks out or gets red", value: "reactive" },
        { text: "Not sure / I'm cautious with new products", value: "cautious" }
      ]
    },
    {
      question: "What's your main skincare goal?",
      options: [
        { text: "Clear up acne and prevent breakouts", value: "clear_skin" },
        { text: "Get glowing, radiant skin", value: "glowing" },
        { text: "Reduce signs of aging", value: "anti_aging" },
        { text: "Soothe and calm my skin", value: "calming" },
        { text: "Maintain my current healthy skin", value: "maintenance" }
      ]
    }
  ];

  // Handle file selection
  const handleFileSelect = (file) => {
    if (file && file.type.match('image.*')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file (JPG or PNG)');
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // Start analysis
  const startAnalysis = () => {
    if (!selectedImage) {
      alert('Please upload an image first');
      return;
    }

    setIsLoading(true);
    
    // Simulate image processing
    setTimeout(() => {
      setIsLoading(false);
      setShowQuizModal(true);
      setCurrentStep('quiz');
    }, 2000);
  };

  // Quiz handlers
  const handleQuizAnswer = (questionIndex, answer) => {
    setQuizAnswers(prev => ({
      ...prev,
      [`q${questionIndex}`]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (!quizAnswers[`q${currentQuestion}`]) {
      alert('Please select an answer to continue');
      return;
    }

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const finishQuiz = () => {
    setShowQuizModal(false);
    generatePersonalizedResults();
    setCurrentStep('results');
  };

  // Generate results based on quiz answers
  const generatePersonalizedResults = () => {
    const skinType = quizAnswers.q0;
    const mainConcern = quizAnswers.q1;
    const sensitivity = quizAnswers.q2;
    const goal = quizAnswers.q3;

    const skinTypeDescriptions = {
      dry: {
        type: "Dry Skin",
        description: "Your skin produces less sebum than it needs, which can lead to tightness, flakiness, and visible fine lines. Proper hydration and barrier repair are essential.",
        score: 84
      },
      oily: {
        type: "Oily Skin", 
        description: "Your skin produces excess sebum, giving it a shiny appearance especially in the T-zone. The good news is oily skin tends to age slower!",
        score: 79
      },
      combination: {
        type: "Combination Skin",
        description: "You experience both oily and dry areas - typically an oily T-zone (forehead, nose, chin) with normal to dry cheeks. This is the most common skin type.",
        score: 87
      },
      normal: {
        type: "Normal Skin", 
        description: "Your skin is well-balanced with good hydration levels and minimal concerns. Maintain this healthy balance with consistent care.",
        score: 92
      },
      sensitive: {
        type: "Sensitive Skin",
        description: "Your skin is reactive and prone to redness and irritation. Gentle, fragrance-free products will work best for you.",
        score: 76
      }
    };

    const skinInfo = skinTypeDescriptions[skinType] || skinTypeDescriptions.combination;
    const concerns = generateConcerns(skinType, mainConcern, sensitivity);
    const routine = generateRoutine(skinType, mainConcern, sensitivity, goal);
    const recommendedProducts = getRecommendedProducts(skinType, mainConcern);

    setAnalysisResults({
      skinInfo,
      concerns,
      routine,
      recommendedProducts,
      timestamp: new Date().toLocaleDateString()
    });
  };

  const generateConcerns = (skinType, mainConcern, sensitivity) => {
    const concerns = [];
    
    if (skinType === 'dry') {
      concerns.push({ name: "Dehydration", severity: "high" });
      concerns.push({ name: "Flakiness", severity: "medium" });
      concerns.push({ name: "Fine Lines", severity: "medium" });
    } else if (skinType === 'oily') {
      concerns.push({ name: "Excess Sebum", severity: "high" });
      concerns.push({ name: "Enlarged Pores", severity: "medium" });
      concerns.push({ name: "Blackheads", severity: "medium" });
    } else if (skinType === 'combination') {
      concerns.push({ name: "Oiliness in T-zone", severity: "medium" });
      concerns.push({ name: "Dryness on Cheeks", severity: "medium" });
      concerns.push({ name: "Uneven Texture", severity: "low" });
    } else if (skinType === 'sensitive') {
      concerns.push({ name: "Redness", severity: "high" });
      concerns.push({ name: "Reactivity", severity: "medium" });
      concerns.push({ name: "Irritation", severity: "medium" });
    }
    
    // Add main concern
    const concernMap = {
      acne: { name: "Acne & Breakouts", severity: "high" },
      dryness: { name: "Severe Dryness", severity: "high" },
      dullness: { name: "Dullness", severity: "medium" },
      aging: { name: "Aging Signs", severity: "medium" },
      redness: { name: "Redness", severity: "medium" },
      pores: { name: "Large Pores", severity: "medium" }
    };
    
    if (concernMap[mainConcern] && !concerns.some(c => c.name === concernMap[mainConcern].name)) {
      concerns.push(concernMap[mainConcern]);
    }
    
    return concerns.slice(0, 5);
  };

  const generateRoutine = (skinType, mainConcern, sensitivity, goal) => {
    return {
      am: generateMorningRoutine(skinType, mainConcern, sensitivity),
      pm: generateEveningRoutine(skinType, mainConcern, sensitivity, goal)
    };
  };

  const generateMorningRoutine = (skinType, mainConcern, sensitivity) => {
    const baseSteps = [
      { title: 'Gentle Cleanser', description: 'Start with a mild, pH-balanced cleanser to refresh skin without stripping natural oils.' }
    ];
    
    if (mainConcern === 'dullness' || mainConcern === 'aging') {
      baseSteps.push({ 
        title: 'Vitamin C Serum', 
        description: 'Apply an antioxidant serum to protect against environmental damage and brighten complexion.' 
      });
    }
    
    baseSteps.push({ 
      title: 'Lightweight Moisturizer', 
      description: getMoisturizerDescription(skinType) 
    });
    
    baseSteps.push({ 
      title: 'Broad-Spectrum Sunscreen', 
      description: 'Essential SPF 30+ protection to prevent UV damage and maintain skin health.' 
    });
    
    return baseSteps;
  };

  const generateEveningRoutine = (skinType, mainConcern, sensitivity, goal) => {
    const baseSteps = [
      { title: 'Double Cleanse', description: 'First with oil-based cleanser to remove makeup/sunscreen, then water-based for deep cleaning.' }
    ];
    
    // Add treatment steps based on concerns
    if (mainConcern === 'acne') {
      baseSteps.push({ 
        title: 'Salicylic Acid Treatment', 
        description: 'Target breakouts and unclog pores with a BHA treatment 3-4 times weekly.' 
      });
    }
    
    if (mainConcern === 'aging' || goal === 'anti_aging') {
      baseSteps.push({ 
        title: 'Retinol Treatment', 
        description: 'Use retinol 2-3 times weekly to target fine lines and improve skin texture.' 
      });
    }
    
    if (mainConcern === 'dullness') {
      baseSteps.push({ 
        title: 'Exfoliating Treatment', 
        description: 'Gentle AHA exfoliation 2 times weekly to reveal brighter, smoother skin.' 
      });
    }
    
    baseSteps.push({ 
      title: 'Repairing Moisturizer', 
      description: getNightMoisturizerDescription(skinType) 
    });
    
    return baseSteps;
  };

  const getMoisturizerDescription = (skinType) => {
    const descriptions = {
      dry: 'Rich, cream-based formula to deeply hydrate and reinforce skin barrier.',
      oily: 'Oil-free, gel-based moisturizer that hydrates without adding shine.',
      combination: 'Lightweight lotion that balances both oily and dry areas.',
      normal: 'Balanced formula to maintain optimal hydration levels.',
      sensitive: 'Fragrance-free, calming moisturizer with barrier-supporting ingredients.'
    };
    return descriptions[skinType] || descriptions.normal;
  };

  const getNightMoisturizerDescription = (skinType) => {
    const descriptions = {
      dry: 'Nourishing night cream or facial oil to support overnight repair and hydration.',
      oily: 'Lightweight, non-comedogenic formula that won\'t clog pores overnight.',
      combination: 'Targeted treatment - richer on dry areas, lighter on oily zones.',
      normal: 'Reparative formula to support skin\'s natural renewal process.',
      sensitive: 'Soothing, fragrance-free night cream to calm and restore barrier.'
    };
    return descriptions[skinType] || descriptions.normal;
  };

  const getRecommendedProducts = (skinType, mainConcern) => {
    return products
      .filter(product => 
        product.skinTypes.includes(skinType) || 
        product.skinTypes.includes('all')
      )
      .filter(product =>
        product.concerns.some(concern => 
          mainConcern.includes(concern.toLowerCase()) ||
          concern.toLowerCase().includes(mainConcern)
        )
      )
      .slice(0, 6);
  };

  const downloadReport = () => {
    if (!analysisResults) return;

    const report = `
DERMAMIND SKIN ANALYSIS REPORT
Generated on: ${analysisResults.timestamp}
Analysis Score: ${analysisResults.skinInfo.score}%

SKIN TYPE ANALYSIS:
${analysisResults.skinInfo.type}
${analysisResults.skinInfo.description}

KEY CONCERNS IDENTIFIED:
${analysisResults.concerns.map(c => `${c.name} (${c.severity.toUpperCase()})`).join(', ')}

PERSONALIZED SKINCARE ROUTINE:

MORNING ROUTINE:
${analysisResults.routine.am.map((step, i) => `${i + 1}. ${step.title}: ${step.description}`).join('\n')}

EVENING ROUTINE:
${analysisResults.routine.pm.map((step, i) => `${i + 1}. ${step.title}: ${step.description}`).join('\n')}

Thank you for using DermaMind AI Skin Analysis!
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DermaMind_Skin_Analysis_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert('Analysis report downloaded successfully!');
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="skin-analysis-container">
      {/* Hero Section */}
      <section className="analysis-hero">
        <h1 className="analysis-title">AI Skin Analysis</h1>
        <p className="analysis-subtitle">Get personalized insights by combining AI analysis with your skin experience</p>
      </section>

      {/* Upload Section */}
      {currentStep === 'upload' && (
        <section className="upload-section">
          <h2>Step 1: Upload Your Photo</h2>
          <p className="upload-text">For best results, ensure your face is well-lit and clearly visible</p>
          
          <div 
            className={`upload-area ${dragOver ? 'active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="upload-icon">
              <span className="material-symbols-outlined">cloud_upload</span>
            </div>
            <p className="upload-text">Click to upload or drag and drop</p>
            <p className="upload-hint">JPG or PNG (Max. 5MB)</p>
            <input 
              type="file" 
              ref={fileInputRef}
              accept="image/*" 
              style={{ display: 'none' }}
              onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
            />
          </div>
          
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Preview" 
              className="image-preview"
              style={{
                maxWidth: '300px',
                maxHeight: '300px',
                margin: '20px auto',
                borderRadius: '10px',
                display: 'block'
              }}
            />
          )}
          
          {isLoading && (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Processing your image and preparing analysis...</p>
            </div>
          )}
          
          <button 
            className="analyze-btn" 
            onClick={startAnalysis}
            disabled={!selectedImage || isLoading}
          >
            {isLoading ? 'Processing...' : 'Start Skin Analysis'}
          </button>
        </section>
      )}

      {/* Quiz Modal */}
      {showQuizModal && (
        <div className="quiz-modal" style={{
          display: 'flex',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0, 0, 0, 0.7)',
          zIndex: 1000,
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="quiz-content" style={{
            background: 'white',
            padding: '40px',
            borderRadius: '20px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h2>Tell Us About Your Skin</h2>
            <p>Help us personalize your analysis by answering a few questions</p>
            
            <div className="quiz-progress" style={{
              height: '4px',
              background: '#f0f0f0',
              borderRadius: '2px',
              margin: '20px 0',
              overflow: 'hidden'
            }}>
              <div 
                className="quiz-progress-bar" 
                style={{ 
                  height: '100%',
                  background: 'var(--primary-color)',
                  width: `${progress}%`,
                  transition: 'width 0.3s ease'
                }}
              ></div>
            </div>
            
            <div className="quiz-container">
              <div className="quiz-question" style={{ marginBottom: '25px' }}>
                <h3>{quizQuestions[currentQuestion].question}</h3>
                <div className="quiz-options" style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  margin: '20px 0'
                }}>
                  {quizQuestions[currentQuestion].options.map((option, index) => (
                    <div
                      key={index}
                      className={`quiz-option ${
                        quizAnswers[`q${currentQuestion}`] === option.value ? 'selected' : ''
                      }`}
                      style={{
                        padding: '15px',
                        border: '2px solid #eee',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        ...(quizAnswers[`q${currentQuestion}`] === option.value ? {
                          borderColor: 'var(--primary-color)',
                          background: '#e0f2f1'
                        } : {})
                      }}
                      onClick={() => handleQuizAnswer(currentQuestion, option.value)}
                    >
                      {option.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="quiz-navigation" style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '30px'
            }}>
              <button 
                className="filter-btn" 
                onClick={handlePreviousQuestion}
                style={{ 
                  display: currentQuestion === 0 ? 'none' : 'inline-block',
                  padding: '10px 20px',
                  border: '1px solid var(--primary-color)',
                  borderRadius: '20px',
                  background: 'white',
                  color: 'var(--primary-color)',
                  cursor: 'pointer'
                }}
              >
                Previous
              </button>
              <button 
                className="analyze-btn" 
                onClick={handleNextQuestion}
                style={{
                  padding: '10px 20px',
                  background: 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer'
                }}
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Get My Analysis' : 'Next Question'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Section */}
      {currentStep === 'results' && analysisResults && (
        <section className="results-section" style={{
          maxWidth: '1000px',
          margin: '40px auto',
          padding: '40px',
          display: 'block'
        }}>
          <div className="results-card" style={{
            background: 'white',
            borderRadius: '20px',
            boxShadow: 'var(--card-shadow)',
            padding: '40px',
            marginBottom: '40px'
          }}>
            <div className="results-header" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px',
              flexWrap: 'wrap',
              gap: '20px'
            }}>
              <h2>Your Personalized Skin Analysis</h2>
              <div className="skin-score" style={{
                background: 'var(--primary-color)',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '20px',
                fontWeight: 'bold'
              }}>
                Analysis Score: <span>{analysisResults.skinInfo.score}%</span>
              </div>
            </div>
            
            <div className="results-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '30px',
              marginBottom: '40px'
            }}>
              <div className="result-category" style={{
                background: '#f9f9f9',
                padding: '25px',
                borderRadius: '15px'
              }}>
                <h3 className="category-title" style={{
                  fontSize: '1.2em',
                  fontWeight: 'bold',
                  marginBottom: '15px',
                  color: 'var(--primary-color)'
                }}>Skin Type Analysis</h3>
                <div className="skin-type-result">
                  <h4 style={{ marginBottom: '10px' }}>{analysisResults.skinInfo.type}</h4>
                  <p>{analysisResults.skinInfo.description}</p>
                </div>
              </div>
              
              <div className="result-category" style={{
                background: '#f9f9f9',
                padding: '25px',
                borderRadius: '15px'
              }}>
                <h3 className="category-title" style={{
                  fontSize: '1.2em',
                  fontWeight: 'bold',
                  marginBottom: '15px',
                  color: 'var(--primary-color)'
                }}>Key Concerns & Recommendations</h3>
                <ul className="concerns-list" style={{ listStyle: 'none', padding: 0 }}>
                  {analysisResults.concerns.map((concern, index) => (
                    <li key={index} className="concern-item" style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: '1px solid #eee'
                    }}>
                      <span className="concern-name">{concern.name}</span>
                      <span className={`concern-severity severity-${concern.severity}`} style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '0.8em',
                        fontWeight: 'bold',
                        ...(concern.severity === 'low' ? {
                          background: '#e8f5e8',
                          color: '#2e7d32'
                        } : concern.severity === 'medium' ? {
                          background: '#fff3e0',
                          color: '#ef6c00'
                        } : {
                          background: '#ffebee',
                          color: '#c62828'
                        })
                      }}>
                        {concern.severity.toUpperCase()}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="routine-section" style={{
              background: '#f0f9f9',
              padding: '30px',
              borderRadius: '15px',
              marginTop: '30px'
            }}>
              <h3>Your Custom Skincare Routine</h3>
              <p>Tailored specifically based on your skin profile and concerns</p>
              
              <div className="routine-tabs" style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '25px',
                flexWrap: 'wrap'
              }}>
                <div 
                  className={`routine-tab ${activeRoutineTab === 'am' ? 'active' : ''}`}
                  style={{
                    padding: '10px 25px',
                    background: activeRoutineTab === 'am' ? 'var(--primary-color)' : 'white',
                    border: '1px solid #ddd',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    color: activeRoutineTab === 'am' ? 'white' : 'inherit'
                  }}
                  onClick={() => setActiveRoutineTab('am')}
                >
                  🌞 Morning Routine
                </div>
                <div 
                  className={`routine-tab ${activeRoutineTab === 'pm' ? 'active' : ''}`}
                  style={{
                    padding: '10px 25px',
                    background: activeRoutineTab === 'pm' ? 'var(--primary-color)' : 'white',
                    border: '1px solid #ddd',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    color: activeRoutineTab === 'pm' ? 'white' : 'inherit'
                  }}
                  onClick={() => setActiveRoutineTab('pm')}
                >
                  🌙 Evening Routine
                </div>
              </div>
              
              <div className={`routine-steps ${activeRoutineTab === 'am' ? 'active' : ''}`} style={{
                display: activeRoutineTab === 'am' ? 'block' : 'none'
              }}>
                {analysisResults.routine.am.map((step, index) => (
                  <div key={index} className="routine-step" style={{
                    display: 'flex',
                    gap: '15px',
                    alignItems: 'flex-start',
                    marginBottom: '20px',
                    padding: '15px',
                    background: 'white',
                    borderRadius: '10px'
                  }}>
                    <div className="step-number" style={{
                      background: 'var(--primary-color)',
                      color: 'white',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      flexShrink: 0
                    }}>
                      {index + 1}
                    </div>
                    <div className="step-content" style={{ flex: 1 }}>
                      <div className="step-title" style={{
                        fontWeight: 'bold',
                        marginBottom: '5px',
                        color: 'var(--text-dark)'
                      }}>
                        {step.title}
                      </div>
                      <div className="step-description" style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.9em'
                      }}>
                        {step.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className={`routine-steps ${activeRoutineTab === 'pm' ? 'active' : ''}`} style={{
                display: activeRoutineTab === 'pm' ? 'block' : 'none'
              }}>
                {analysisResults.routine.pm.map((step, index) => (
                  <div key={index} className="routine-step" style={{
                    display: 'flex',
                    gap: '15px',
                    alignItems: 'flex-start',
                    marginBottom: '20px',
                    padding: '15px',
                    background: 'white',
                    borderRadius: '10px'
                  }}>
                    <div className="step-number" style={{
                      background: 'var(--primary-color)',
                      color: 'white',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      flexShrink: 0
                    }}>
                      {index + 1}
                    </div>
                    <div className="step-content" style={{ flex: 1 }}>
                      <div className="step-title" style={{
                        fontWeight: 'bold',
                        marginBottom: '5px',
                        color: 'var(--text-dark)'
                      }}>
                        {step.title}
                      </div>
                      <div className="step-description" style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.9em'
                      }}>
                        {step.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="results-actions" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px',
                marginTop: '30px'
              }}>
                <button className="analyze-btn" onClick={() => alert('Routine saved!')}>
                  Save My Routine
                </button>
                <button className="download-btn" onClick={downloadReport} style={{
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  padding: '12px 25px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '1em',
                  transition: 'all 0.3s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span className="material-symbols-outlined">download</span>
                  Download Analysis Report
                </button>
              </div>
            </div>
          </div>
          
          {/* Recommended Products */}
          <section className="product-recs">
            <h2 className="section-heading">Recommended Products For You</h2>
            <p className="section-description">Curated based on your skin analysis and preferences</p>
            <div className="product-grid">
              {analysisResults.recommendedProducts.map(product => (
                <div key={product.id} className="product-card">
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
                      className={`material-symbols-outlined wishlist-icon ${
                        isInWishlist(product.id) ? 'active' : ''
                      }`}
                      onClick={() => isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product)}
                    >
                      favorite
                    </span>
                    <p className="product-details">
                      {product.description}<br/>{product.price}
                    </p>
                    <div className="product-meta">
                      <span className="product-rating">
                        <i className="fas fa-star"></i> {product.rating}
                      </span>
                      <span className="product-reviews">{product.reviews} reviews</span>
                    </div>
                    <button 
                      className="view-details-btn"
                      onClick={() => window.location.href = `/product/${product.id}`}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>
      )}
    </div>
  );
};

export default SkinAnalysis;