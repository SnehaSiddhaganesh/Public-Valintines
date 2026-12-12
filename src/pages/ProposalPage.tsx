import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';

const ProposalPage = () => {
  const navigate = useNavigate();
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonVisible, setNoButtonVisible] = useState(true);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('');

  const funnyMessages = [
    "Nice try! 😏",
    "Not so fast! 💕",
    "You can't escape love! 😘",
    "Oops! Try again~ 💖",
    "Almost got it... NOT! 😂",
    "Love finds a way! 💝",
    "The heart wants what it wants! 💗",
  ];

  const moveNoButton = useCallback(() => {
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    setNoButtonPosition({ x: newX, y: newY });
    setAttempts(prev => prev + 1);
    setMessage(funnyMessages[Math.floor(Math.random() * funnyMessages.length)]);
    
    // Make button smaller and eventually disappear after many attempts
    if (attempts > 5) {
      setNoButtonVisible(false);
    }
  }, [attempts]);

  const handleYesClick = () => {
    navigate('/love-message');
  };

  useEffect(() => {
    // Reset message after 2 seconds
    if (message) {
      const timer = setTimeout(() => setMessage(''), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="min-h-screen romantic-gradient-bg flex flex-col items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts />
      
      {/* Main content */}
      <div className="relative z-10 text-center space-y-12 animate-fade-in-up">
        {/* Decorative hearts */}
        <div className="text-6xl md:text-8xl animate-bounce-soft">
          💕
        </div>
        
        {/* Main question */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-romantic text-rose-deep leading-tight">
          Will you be my Valentine?
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground font-elegant italic">
          Click your answer below 💖
        </p>

        {/* Funny message display */}
        {message && (
          <div className="fixed top-1/4 left-1/2 -translate-x-1/2 bg-card/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg animate-fade-in-up z-50">
            <p className="text-lg font-romantic text-rose">{message}</p>
          </div>
        )}

        {/* Buttons container */}
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center mt-8">
          {/* YES Button - Always in place */}
          <Button 
            variant="romantic-yes"
            onClick={handleYesClick}
            className="min-w-[180px]"
          >
            YES 💕
          </Button>

          {/* NO Button - Static placeholder when visible */}
          {noButtonVisible && noButtonPosition.x === 0 && noButtonPosition.y === 0 && (
            <Button 
              variant="romantic-no"
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              className="min-w-[180px]"
            >
              NO 😅
            </Button>
          )}
        </div>

        {/* After button disappears */}
        {!noButtonVisible && (
          <p className="text-lg font-romantic text-rose animate-fade-in-up">
            See? There's no way to say no! 💝
          </p>
        )}
      </div>

      {/* Floating NO button */}
      {noButtonVisible && (noButtonPosition.x !== 0 || noButtonPosition.y !== 0) && (
        <Button
          variant="romantic-no"
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          className="fixed z-50 min-w-[150px] transition-all duration-200"
          style={{
            left: `${noButtonPosition.x}px`,
            top: `${noButtonPosition.y}px`,
            transform: `scale(${Math.max(0.5, 1 - attempts * 0.1)})`,
          }}
        >
          NO 😅
        </Button>
      )}

      {/* Bottom decoration */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 text-3xl opacity-60">
        <span className="animate-bounce-soft" style={{ animationDelay: '0s' }}>💗</span>
        <span className="animate-bounce-soft" style={{ animationDelay: '0.2s' }}>💖</span>
        <span className="animate-bounce-soft" style={{ animationDelay: '0.4s' }}>💕</span>
        <span className="animate-bounce-soft" style={{ animationDelay: '0.6s' }}>💞</span>
        <span className="animate-bounce-soft" style={{ animationDelay: '0.8s' }}>💝</span>
      </div>
    </div>
  );
};

export default ProposalPage;
