import React, { useState } from 'react';
import './App.css';

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ top: 0, left: 0 });
  const [showCelebration, setShowCelebration] = useState(false);
  const [noButtonVisible, setNoButtonVisible] = useState(true);

  const handleNoHover = () => {
    // Generate random position to move the button away
    const randomTop = Math.random() * 70; // 0-70% of viewport
    const randomLeft = Math.random() * 70; // 0-70% of viewport
    
    setNoButtonPosition({ top: randomTop, left: randomLeft });
    
    // Make button invisible briefly for smooth effect
    setNoButtonVisible(false);
    setTimeout(() => setNoButtonVisible(true), 50);
  };

  const handleYesClick = () => {
    setShowCelebration(true);
  };

  if (showCelebration) {
    const roseColors = ['#ffffff', '#ffeb3b', '#ff1744']; // white, yellow, red
    
    return (
      <div className="App celebration">
        <div className="background-overlay" style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/proposal.jpg)`
        }}></div>
        <div className="hearts-background">
          {[...Array(30)].map((_, i) => {
            const color = roseColors[i % 3];
            return (
              <div key={i} className="floating-heart" style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: `${Math.random() * 30 + 25}px`,
                filter: `drop-shadow(0 0 3px ${color})`,
                color: color
              }}>
                🌹
              </div>
            );
          })}
        </div>
        <div className="celebration-content">
          <h1 className="celebration-title">Yay! Ummaaaaaa 🎉💖</h1>
          <p className="celebration-text">I knew you'd say yes!</p>
          <p className="celebration-subtitle">This is from me manike! 💕</p>
          <div className="emoji-row">
            <span className="emoji-bounce">😍</span>
            <span className="emoji-bounce" style={{ animationDelay: '0.1s' }}>💖</span>
            <span className="emoji-bounce" style={{ animationDelay: '0.2s' }}>🥰</span>
            <span className="emoji-bounce" style={{ animationDelay: '0.3s' }}>💕</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="hearts-background">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="floating-heart" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            fontSize: `${Math.random() * 20 + 15}px`
          }}>
            💖
          </div>
        ))}
      </div>
      
      <div className="container">
        <div className="question-box">
          <h1 className="title">
            <span className="heart-emoji">💕</span>
            Will You Be My Valentine baba?
            <span className="heart-emoji">💕</span>
          </h1>
          
          <div className="buttons-container">
            <button 
              className="yes-button"
              onClick={handleYesClick}
            >
              Yes! 💖
            </button>
            
            <button 
              className={`no-button ${!noButtonVisible ? 'invisible' : ''}`}
              onMouseEnter={handleNoHover}
              style={{
                position: noButtonPosition.top === 0 && noButtonPosition.left === 0 ? 'relative' : 'fixed',
                top: noButtonPosition.top === 0 ? 'auto' : `${noButtonPosition.top}%`,
                left: noButtonPosition.left === 0 ? 'auto' : `${noButtonPosition.left}%`,
              }}
            >
              No
            </button>
          </div>
          
          <p className="hint">✨ I am your Cat neh ✨</p>
        </div>
      </div>
    </div>
  );
}

export default App;
