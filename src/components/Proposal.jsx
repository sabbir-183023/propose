import React, { useState } from "react";
import "../css/Proposal.scss";

const Proposal = () => {
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [message, setMessage] = useState("");

  const moveNoButton = () => {
    // Calculate random position (viewport-relative)
    const randomX = Math.floor(Math.random() * 300) - 150; // -150 to 150px
    const randomY = Math.floor(Math.random() * 300) - 150; // -150 to 150px
    
    setNoButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px)`,
      transition: 'all 0.2s ease'
    });
    
    // Make YES button grow a bit
    setYesButtonSize(prev => prev + 0.1);
  };

  const handleYesClick = () => {
    setMessage("Yay! 💖 I knew you'd say yes!");
    // You can add more romantic messages or redirect
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  return (
    <div className="proposal-div">
      <div className="proposal-text">
        {!message && <h1>Will you be my Valentine?</h1>}
      </div>
      
      {message ? (
        <div className="response-message">
          <h2>{message}</h2>
          <div className="hearts">❤️ ❤️ ❤️</div>
          <div className="more-texts">
            <h3>By clicling 'Yes', you agree to -</h3>
            <ol>
              <li>Unlimited cuddles, surprise hugs.</li>
              <li>Random chocolates, shared deserts.</li>
              <li>Growing together - Dreams, Struggles & Everything in between</li>
              <li>Being deeply loved.</li>
            </ol>
          </div>
        </div>
      ) : (
        <>
          <div className="btns">
            <div className="proposal-btns">
              <button 
                className="yes" 
                onClick={handleYesClick}
                style={{ transform: `scale(${yesButtonSize})` }}
              >
                YES ❤️
              </button>
              <button 
                className="no" 
                style={noButtonStyle}
                onMouseEnter={handleNoHover}
                onClick={moveNoButton}
              >
                NO 💔
              </button>
            </div>
          </div>
          <div className="hint">
            <p>Hint: The "No" button is a bit shy 😒</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Proposal;