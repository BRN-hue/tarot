import React, { useState, useEffect } from 'react';
import tarotMeanings from './meaning';
import 'bootstrap/dist/css/bootstrap.min.css';

const TarotApp = () => {
  const [currentView, setCurrentView] = useState('home');
  const [cards, setCards] = useState([]);
  const [selectedCards, setSelectedCards] = useState([]);
  const [readingType, setReadingType] = useState('');
  const [shuffledDeck, setShuffledDeck] = useState([]);

  // Load cards from the imported data
  useEffect(() => {
    if (tarotMeanings && tarotMeanings[0] && tarotMeanings[0].tarotCards) {
      setCards(tarotMeanings[0].tarotCards);
    }
  }, []);

  // Home screen component
  const HomeScreen = () => (
    <div className="container-fluid px-3 text-center py-4">
      <div className="mb-4">
        <h1 className="display-4 display-md-3 text-warning mb-3">✨ Mystic Tarot ✨</h1>
        <p className="lead text-light fs-6 fs-md-5">Choose your path to divine wisdom</p>
      </div>

      <div className="row justify-content-center g-3">
        <div className="col-12 col-md-6 col-lg-4">
          <div 
            className="card bg-dark border-warning h-100 reading-card"
            onClick={() => startReading('single')}
          >
            <div className="card-body d-flex flex-column justify-content-center align-items-center py-4 py-md-5">
              <div className="display-4 display-md-1 mb-3">🔮</div>
              <h3 className="text-warning fs-5 fs-md-3">Single Card</h3>
              <p className="text-light fs-6 mb-0">Quick insight for your day</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-4">
          <div 
            className="card bg-dark border-warning h-100 reading-card"
            onClick={() => startReading('threCard')}
          >
            <div className="card-body d-flex flex-column justify-content-center align-items-center py-4 py-md-5">
              <div className="display-4 display-md-1 mb-3">🌙</div>
              <h3 className="text-warning fs-5 fs-md-3">Past Present Future</h3>
              <p className="text-light fs-6 mb-0">Your timeline revealed</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-4">
          <div 
            className="card bg-dark border-warning h-100 reading-card"
            onClick={() => startReading('yesNo')}
          >
            <div className="card-body d-flex flex-column justify-content-center align-items-center py-4 py-md-5">
              <div className="display-4 display-md-1 mb-3">⚡</div>
              <h3 className="text-warning fs-5 fs-md-3">Yes or No</h3>
              <p className="text-light fs-6 mb-0">Direct answers to your questions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Start a new reading
  const startReading = (type) => {
    setReadingType(type);
    setSelectedCards([]);
    
    // Shuffle the deck for selection
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setShuffledDeck(shuffled);
    
    setCurrentView('selection');
  };

  // Get number of cards needed for reading type
  const getCardsNeeded = () => {
    if (readingType === 'single' || readingType === 'yesNo') return 1;
    if (readingType === 'threCard') return 3;
    return 1;
  };

  // Handle card selection
  const selectCard = (card) => {
    // Check if card is already selected
    if (selectedCards.some(selected => selected.name === card.name)) {
      return;
    }
    
    const selectedCard = {
      ...card,
      reversed: Math.random() > 0.5
    };
    
    const newSelected = [...selectedCards, selectedCard];
    setSelectedCards(newSelected);
    
    // If we have enough cards, show results after a brief delay
    if (newSelected.length === getCardsNeeded()) {
      setTimeout(() => {
        setCurrentView('reading');
      }, 800);
    }
  };

  // Card selection screen
  const CardSelection = () => {
    const cardsNeeded = getCardsNeeded();
    const cardsSelected = selectedCards.length;
    
    return (
      <div className="container-fluid px-3 py-4">
        <div className="text-center mb-4">
          <button 
            className="btn btn-outline-light btn-sm mb-3"
            onClick={() => setCurrentView('home')}
          >
            ← Back to Home
          </button>
          
          <h2 className="text-warning mb-2 fs-4 fs-md-2">
            {readingType === 'single' && '🔮 Single Card Reading'}
            {readingType === 'threCard' && '🌙 Past, Present & Future'}
            {readingType === 'yesNo' && '⚡ Yes or No Reading'}
          </h2>
          
          <p className="text-light mb-4">
            Select {cardsNeeded === 1 ? 'a card' : `${cardsNeeded} cards`} from the deck below
            {cardsSelected > 0 && ` (${cardsSelected}/${cardsNeeded} selected)`}
          </p>
        </div>

        {/* Selected cards preview */}
        {selectedCards.length > 0 && (
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center gap-2 flex-wrap">
              {selectedCards.map((_, index) => (
                <div key={index} className="selected-card-placeholder">
                  <div className="card bg-warning text-dark border-0" style={{ width: '60px', height: '90px' }}>
                    <div className="card-body d-flex align-items-center justify-content-center p-1">
                      <small className="fw-bold">✓</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deck of cards to choose from - showing ALL cards as backs */}
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="row row-cols-3 row-cols-sm-4 row-cols-md-6 row-cols-lg-8 g-2">
              {shuffledDeck.map((card, index) => {
                const isSelected = selectedCards.some(selected => selected.name === card.name);
                const isDisabled = selectedCards.length >= cardsNeeded && !isSelected;
                
                return (
                  <div key={index} className="col">
                    <div
                      className={`tarot-card-grid ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                      onClick={() => !isDisabled && selectCard(card)}
                    >
                      <div className={`card text-white ${isSelected ? 'bg-warning text-dark' : 'bg-dark border-warning'}`}>
                        <div className="card-body d-flex flex-column align-items-center justify-content-center p-2">
                          {isSelected ? (
                            <>
                              <div className="fw-bold text-center small mb-1">{card.name}</div>
                              <div className="text-success">✓</div>
                            </>
                          ) : (
                            <>
                              <div className="card-back-design mb-1">🌟</div>
                              <div className="card-back-pattern text-center">
                                <div style={{fontSize: '0.7rem'}}>✦</div>
                                <div style={{fontSize: '0.6rem'}}>◈</div>
                                <div style={{fontSize: '0.7rem'}}>✦</div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {selectedCards.length === cardsNeeded && (
          <div className="text-center mt-4">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Revealing your cards...</span>
            </div>
            <p className="text-light mt-2">Revealing your cards...</p>
          </div>
        )}
      </div>
    );
  };

  // Get card meaning based on position and reversed status
  const getCardMeaning = (card, position) => {
    const meanings = card.meanings;
    const orientation = card.reversed ? 'reversed' : 'upright';
    
    // For three-card reading, check position-specific meanings
    if (position && meanings[position.toLowerCase()]) {
      return meanings[position.toLowerCase()][orientation] || meanings[orientation];
    }
    
    // For yes/no readings
    if (readingType === 'yesNo' && meanings.yesNo) {
      return meanings.yesNo[orientation];
    }
    
    // Default meaning
    return meanings[orientation] || 'No meaning available';
  };

  // Reading results component
  const ReadingResults = () => {
    const positions = readingType === 'threCard' ? ['Past', 'Present', 'Future'] : [''];
    
    return (
      <div className="container-fluid px-3 py-4">
        <div className="text-center mb-4">
          <button 
            className="btn btn-outline-light btn-sm mb-3"
            onClick={() => setCurrentView('home')}
          >
            ← Back to Home
          </button>
          
          <h2 className="text-warning mb-3 fs-4 fs-md-2">
            {readingType === 'single' && '🔮 Your Card Reading'}
            {readingType === 'threCard' && '🌙 Past, Present & Future'}
            {readingType === 'yesNo' && '⚡ Yes or No Answer'}
          </h2>
        </div>

        {readingType === 'yesNo' && selectedCards.length > 0 && (
          <div className="text-center mb-4">
            <div className={`display-3 display-md-1 mb-3 ${getYesNoResult(selectedCards[0]) ? 'text-success' : 'text-danger'}`}>
              {getYesNoResult(selectedCards[0]) ? 'YES ✅' : 'NO ❌'}
            </div>
          </div>
        )}

        <div className="row justify-content-center g-3">
          {selectedCards.map((card, index) => (
            <div key={index} className={`${readingType === 'threCard' ? 'col-12 col-md-4' : 'col-12 col-lg-8 col-xl-6'} mb-3`}>
              <div className="card bg-dark border-warning text-white h-100 reveal-animation">
                <div className="card-header bg-warning text-dark text-center py-2">
                  <h5 className="mb-0 fs-6 fs-md-5">
                    {positions[index] && `${positions[index]}: `}
                    {card.name} {card.reversed ? '(Reversed)' : ''}
                  </h5>
                </div>
                <div className="card-body p-3">
                  <p className="card-text fs-6 lh-base">
                    {getCardMeaning(card, positions[index])}
                  </p>
                  {card.keywords && (
                    <div className="mt-3 pt-3 border-top border-secondary">
                      <small className="text-muted">Keywords: </small>
                      <small className="text-warning">{card.keywords.join(', ')}</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
            <button 
              className="btn btn-warning"
              onClick={() => startReading(readingType)}
            >
              🔄 Draw New Cards
            </button>
            <button 
              className="btn btn-outline-light"
              onClick={() => setCurrentView('home')}
            >
              🏠 New Reading Type
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Get yes/no result
  const getYesNoResult = (card) => {
    const answer = getCardMeaning(card);
    return answer?.toLowerCase().includes('yes');
  };

  return (
    <div className="min-vh-100 bg-dark text-light">
      <style jsx>{`
        .reading-card {
          cursor: pointer;
          transition: all 0.3s ease;
          min-height: 160px;
        }
        .reading-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(255, 193, 7, 0.3);
        }
        
        .card-deck-container {
          position: relative;
          height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }
        
        .tarot-card {
          position: absolute;
          width: 80px;
          height: 120px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .tarot-card:hover {
          transform: rotate(0deg) translateY(-10px) scale(1.05) !important;
          z-index: 100 !important;
        }
        
        .tarot-card.disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }
        
        .card-back-design {
          font-size: 1.2rem;
        }
        
        .card-back-pattern {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          font-size: 0.8rem;
          color: #ffc107;
        }
        
        .selected-card-placeholder {
          animation: fadeIn 0.5s ease;
        }
        
        .reveal-animation {
          animation: revealCard 0.8s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes revealCard {
          from { 
            opacity: 0; 
            transform: rotateY(180deg) scale(0.8);
          }
          to { 
            opacity: 1; 
            transform: rotateY(0deg) scale(1);
          }
        }
        
        @media (max-width: 768px) {
          .reading-card {
            min-height: 140px;
          }
          .reading-card:active {
            transform: scale(0.98);
            transition: transform 0.1s;
          }
          .card-deck-container {
            height: 250px;
          }
          .tarot-card {
            width: 70px;
            height: 105px;
          }
        }
        
        .btn {
          touch-action: manipulation;
        }
        
        .card-text {
          font-size: 0.95rem;
          line-height: 1.5;
        }
        
        @media (max-width: 576px) {
          .card-text {
            font-size: 0.9rem;
          }
        }
      `}</style>
      
      {currentView === 'home' && <HomeScreen />}
      {currentView === 'selection' && <CardSelection />}
      {currentView === 'reading' && <ReadingResults />}
    </div>
  );
};

export default TarotApp;