import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';

const PromisesPage = () => {
  const navigate = useNavigate();
  const [visiblePromises, setVisiblePromises] = useState<number[]>([]);
  const [showButton, setShowButton] = useState(false);

  const promises = [
    { emoji: "💖", text: "I promise to love you every single day" },
    { emoji: "🤗", text: "I promise to always be there for you" },
    { emoji: "😊", text: "I promise to make you smile when you're sad" },
    { emoji: "🌹", text: "I promise to surprise you with little things" },
    { emoji: "💪", text: "I promise to support your dreams" },
    { emoji: "🏠", text: "I promise to build a beautiful future together" },
    { emoji: "💕", text: "I promise to love you more each day" },
    { emoji: "♾️", text: "I promise to be yours forever" },
  ];

  useEffect(() => {
    promises.forEach((_, index) => {
      setTimeout(() => {
        setVisiblePromises(prev => [...prev, index]);
      }, index * 500);
    });

    setTimeout(() => setShowButton(true), promises.length * 500 + 500);
  }, []);

  return (
    <div className="min-h-screen romantic-gradient-bg flex flex-col items-center justify-center relative overflow-hidden px-4 py-12">
      <FloatingHearts />

      {/* Header */}
      <div className="text-center mb-8 z-10">
        <h1 className="text-4xl md:text-6xl font-romantic text-rose-deep mb-4">
          My Promises To You 💍
        </h1>
        <p className="text-xl font-elegant text-muted-foreground italic">
          These are my forever promises...
        </p>
      </div>

      {/* Promises Grid */}
      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {promises.map((promise, index) => (
            <div
              key={index}
              className={`
                bg-card/90 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-rose-light/30
                transition-all duration-700 transform
                ${visiblePromises.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
                }
              `}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{promise.emoji}</span>
                <p className="text-lg md:text-xl font-romantic text-rose-deep">
                  {promise.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Continue button */}
        {showButton && (
          <div className="text-center mt-8 animate-fade-in-up">
            <Button
              variant="romantic"
              size="xl"
              onClick={() => navigate('/memories')}
              className="font-romantic text-xl"
            >
              See Our Memories 📸
            </Button>
          </div>
        )}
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

export default PromisesPage;
