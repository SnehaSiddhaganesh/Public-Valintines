import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';

const LoveMessagePage = () => {
  const navigate = useNavigate();
  const [showButton, setShowButton] = useState(false);

  const loveWords = [
    "Love you", "Sweetheart", "Love you", "My Jaan", "Love you",
    "Sweetheart", "My Jaan", "Love you", "Sweetheart", "Love you",
    "My Jaan", "Love you", "Sweetheart", "Love you", "My Jaan",
    "Love you", "Sweetheart", "My Jaan", "Love you", "Sweetheart"
  ];

  useEffect(() => {
    setTimeout(() => setShowButton(true), 3000);
  }, []);

  return (
    <div className="min-h-screen romantic-gradient-bg flex flex-col items-center justify-center relative overflow-hidden px-4 py-12">
      <FloatingHearts />

      {/* Scattered love words across the page */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {loveWords.map((word, index) => (
          <span
            key={index}
            className="absolute font-romantic text-rose-deep/70 animate-pulse"
            style={{
              left: `${(index * 17) % 90 + 5}%`,
              top: `${(index * 23) % 85 + 5}%`,
              fontSize: `${Math.random() * 1.5 + 1}rem`,
              animationDelay: `${index * 0.2}s`,
              transform: `rotate(${(index * 15) % 30 - 15}deg)`,
            }}
          >
            {word} 💕
          </span>
        ))}
      </div>

      {/* Main Valentine Message */}
      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <div className="bg-card/90 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-rose-light/30 text-center">
          {/* Big Valentine Header */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-romantic text-rose-deep mb-4 animate-pulse-glow">
              Happy Valentine's Day
            </h1>
            <p className="text-2xl md:text-3xl font-romantic text-rose mb-2">
              My Dear ❤️
            </p>
            <div className="flex justify-center gap-2 text-3xl my-4">
              <span className="animate-bounce-soft" style={{ animationDelay: '0s' }}>💖</span>
              <span className="animate-bounce-soft" style={{ animationDelay: '0.2s' }}>💝</span>
              <span className="animate-bounce-soft" style={{ animationDelay: '0.4s' }}>💖</span>
            </div>
          </div>

          {/* Love message */}
          <div className="space-y-4 mb-8">
            <p className="text-2xl md:text-4xl font-romantic text-rose-deep">
              Love You Sweetheart 💕
            </p>
            <p className="text-2xl md:text-4xl font-romantic text-rose">
              Love You My Jaan 💗
            </p>
          </div>

          {/* From signature */}
          <div className="mt-8 pt-6 border-t border-rose-light/30">
            <p className="text-xl md:text-2xl font-elegant text-muted-foreground italic">
              From your
            </p>
            <p className="text-2xl md:text-3xl font-romantic text-rose-deep mt-2">
              Coder Girlfriend 👩‍💻💕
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
                onClick={() => navigate('/love-letter')}
                className="font-romantic text-xl"
              >
                Read My Letter 💌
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

export default LoveMessagePage;
