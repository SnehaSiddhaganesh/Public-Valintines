import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';

const LoveLetterPage = () => {
  const navigate = useNavigate();
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);

  const loveMessage = `My Dearest Love,

From the moment you came into my life, everything changed. Your smile lights up my darkest days, and your love gives me strength I never knew I had.

Every moment with you feels like a beautiful dream I never want to wake up from. You are my best friend, my soulmate, and the love of my life.

Thank you for choosing me, for loving me, and for being you. I promise to cherish every moment we share and to love you more with each passing day.

You make my heart complete. 💕

Forever Yours,
Your Coder Girlfriend ❤️`;

  useEffect(() => {
    if (currentIndex < loveMessage.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + loveMessage[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setShowButton(true), 500);
    }
  }, [currentIndex, loveMessage]);

  return (
    <div className="min-h-screen romantic-gradient-bg flex flex-col items-center justify-center relative overflow-hidden px-4 py-12">
      <FloatingHearts />

      {/* Decorative top hearts */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-4 text-4xl">
        <span className="animate-bounce-soft" style={{ animationDelay: '0s' }}>💝</span>
        <span className="animate-bounce-soft" style={{ animationDelay: '0.3s' }}>💖</span>
        <span className="animate-bounce-soft" style={{ animationDelay: '0.6s' }}>💝</span>
      </div>

      {/* Love letter card */}
      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <div className="bg-card/90 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-rose-light/30">
          {/* Letter header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-romantic text-rose-deep mb-2">
              A Letter From My Heart
            </h1>
            <div className="flex justify-center gap-2 text-2xl">
              <span>💌</span>
              <span>💕</span>
              <span>💌</span>
            </div>
          </div>

          {/* Animated message */}
          <div className="min-h-[300px] md:min-h-[350px]">
            <p className="font-elegant text-lg md:text-xl text-foreground leading-relaxed whitespace-pre-line">
              {displayedText}
              {currentIndex < loveMessage.length && (
                <span className="animate-typing-cursor text-rose">|</span>
              )}
            </p>
          </div>

          {/* Cute couple illustration */}
          <div className="flex justify-center my-8">
            <div className="text-6xl md:text-8xl animate-bounce-soft">
              👫💕
            </div>
          </div>

          {/* Continue button */}
          {showButton && (
            <div className="text-center animate-fade-in-up">
              <Button
                variant="romantic"
                size="xl"
                onClick={() => navigate('/promises')}
                className="font-romantic text-xl"
              >
                See My Promises 💍
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-4 left-4 text-4xl opacity-60 animate-bounce-soft">
        💗
      </div>
      <div className="absolute bottom-4 right-4 text-4xl opacity-60 animate-bounce-soft" style={{ animationDelay: '0.5s' }}>
        💗
      </div>
    </div>
  );
};

export default LoveLetterPage;
