import React from 'react';
import Proposal from './components/Proposal';
import './css/App.scss';
import Footer from './components/Footer';

const App = () => {
  // Array of Valentine-themed emojis
  const floatingEmojis = [
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎',
    '💕', '💞', '💓', '💗', '💖', '💘', '💝',
    '🌸', '🌹', '🌺', '🌷', '🌼', '🌻',
    '🍫', '🍬', '🍭', '🧁', '🎂', '🍰',
    '💌', '💏', '💑', '👩‍❤️‍👨', '💋', '💐',
    '✨', '⭐', '🌟', '💫', '☁️', '🕊️',
    '🥰', '😘', '😍', '💋', '😚', '😽'
  ];

  // Generate random positions for initial placement
  const generateEmojis = () => {
    const emojiCount = 30; // Number of floating emojis
    
    return Array.from({ length: emojiCount }, (_, index) => {
      const randomEmoji = floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)];
      const randomLeft = Math.random() * 100; // vw
      const randomTop = Math.random() * 100; // vh
      const randomDelay = Math.random() * 10; // seconds
      const randomRotation = Math.random() * 360; // degrees
      const animationType = Math.random() > 0.5 ? 'float-around' : 'drift-slowly';
      
      return (
        <div
          key={index}
          className="floating-emoji"
          style={{
            left: `${randomLeft}vw`,
            top: `${randomTop}vh`,
            animation: `${animationType} ${15 + Math.random() * 20}s infinite linear`,
            animationDelay: `${randomDelay}s`,
            transform: `rotate(${randomRotation}deg)`,
            fontSize: `${20 + Math.random() * 40}px`, // Random sizes
            opacity: 0.05 + (Math.random() * 0.1) // Random opacity between 0.05 and 0.15
          }}
        >
          {randomEmoji}
        </div>
      );
    });
  };

  return (
    <>
    <div className='body'>
      {generateEmojis()}
      <Proposal/>
    </div>
      <Footer/>
    </>
  );
};

export default App;