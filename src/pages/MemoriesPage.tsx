import FloatingHearts from '@/components/FloatingHearts';

const MemoriesPage = () => {
  const memories = [
    { id: 1, image: "/couples/couple-01.jpg", caption: "Love by the Sea 💕" },
    { id: 2, image: "/couples/couple-02.jpg", caption: "A Sunset Together 🌅" },
    { id: 3, image: "/couples/couple-03.jpg", caption: "A Cozy Evening 🍿" },
    { id: 4, image: "/couples/couple-04.jpg", caption: "A Golden-Hour Embrace 💖" },
    { id: 5, image: "/couples/couple-05.jpg", caption: "A Tender Moment 💗" },
    { id: 6, image: "/couples/couple-06.jpg", caption: "Side by Side 🚲" },
    { id: 7, image: "/couples/couple-07.jpg", caption: "Together at Sunset 🌇" },
    { id: 8, image: "/couples/couple-08.jpg", caption: "A Warm Embrace 💝" },
    { id: 9, image: "/couples/couple-09.jpg", caption: "A Playful Moment 😊" },
    { id: 10, image: "/couples/couple-10.jpg", caption: "A Romantic Evening ✨" },
  ];

  // Duplicate for seamless infinite scroll
  const allMemories = [...memories, ...memories];

  return (
    <div className="min-h-screen romantic-gradient-bg relative overflow-hidden">
      <FloatingHearts />

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm py-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-romantic text-rose-deep text-center">
          Romantic Moments 💕
        </h1>
        <p className="text-center text-muted-foreground font-elegant mt-2 text-lg">
          A little inspiration for your love story
        </p>
      </div>

      {/* Scrolling gallery container */}
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center px-4">
        <div className="relative w-full max-w-6xl h-[70vh] overflow-hidden rounded-3xl">
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

          {/* Scrolling content */}
          <div className="animate-scroll-gallery">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
              {allMemories.map((memory, index) => (
                <div
                  key={`${memory.id}-${index}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {/* Actual photo */}
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-rose/40 to-transparent" />

                  {/* Caption overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-card/95 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm font-romantic text-rose-deep text-center">
                      {memory.caption}
                    </p>
                  </div>

                  {/* Corner heart */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-lg drop-shadow-lg">💖</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom message */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-background/90 to-transparent backdrop-blur-sm py-6 text-center">
        <p className="text-xl md:text-2xl font-romantic text-rose-deep">
          Here's to many more memories together... 💝
        </p>
        <div className="flex justify-center gap-3 mt-3 text-2xl">
          <span className="animate-bounce-soft" style={{ animationDelay: '0s' }}>💗</span>
          <span className="animate-bounce-soft" style={{ animationDelay: '0.2s' }}>💖</span>
          <span className="animate-bounce-soft" style={{ animationDelay: '0.4s' }}>💕</span>
          <span className="animate-bounce-soft" style={{ animationDelay: '0.6s' }}>💞</span>
          <span className="animate-bounce-soft" style={{ animationDelay: '0.8s' }}>💝</span>
        </div>
      </div>
    </div>
  );
};

export default MemoriesPage;
