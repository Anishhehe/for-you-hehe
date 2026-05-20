export default function BirthdayGiftBox() {
  const gifts = [
    {
      title: "Open Me 💌",
      content:
        "Happy Birthday ❤️ Even from far away, I hope this makes you smile.",
    },
    {
      title: "A Memory 🌙",
      content:
        "Remember that time we stayed up talking for hours? That’s still one of my favorite memories.",
    },
    {
      title: "Why I Love You ✨",
      content:
        "Your kindness, your strength, your laugh, and the way you make even normal days feel special.",
    },
    {
      title: "Future Plans 🌍",
      content:
        "One day we’ll celebrate your birthday together in person. Until then, I’ll keep making moments like this.",
    },
    {
      title: "Final Surprise 🎂",
      content:
        "You mean a lot to me. I hope this birthday becomes one you remember warmly. ❤️",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 overflow-hidden relative font-sans">
      
      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-400 animate-bounce opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 4}s`,
              fontSize: `${16 + Math.random() * 20}px`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <div className="relative z-10 px-6 py-12 max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-14">
          <h1 className="text-5xl md:text-7xl font-bold text-rose-700 drop-shadow-lg mb-4 animate-pulse">
            Happy Birthday 🎉
          </h1>

          <p className="text-lg md:text-2xl text-rose-900/80 max-w-2xl mx-auto">
            I made this little world for you so you can open each surprise one by one ❤️
          </p>
        </div>

        {/* Gift Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {gifts.map((gift, index) => (
            <details
              key={index}
              className="group bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white/50 transition-all duration-300 hover:scale-105"
            >
              <summary className="list-none cursor-pointer p-8 text-center select-none">
                <div className="flex flex-col items-center justify-center gap-4">
                  
                  <div className="text-7xl transition-transform duration-500 group-open:rotate-12 group-open:scale-110">
                    🎁
                  </div>

                  <h2 className="text-2xl font-bold text-rose-700">
                    {gift.title}
                  </h2>

                  <p className="text-rose-900/60">
                    Click to open your surprise
                  </p>
                </div>
              </summary>

              <div className="px-8 pb-8 animate-fadeIn">
                <div className="bg-gradient-to-br from-rose-100 to-pink-50 rounded-2xl p-6 text-center shadow-inner">
                  <p className="text-lg text-rose-900 leading-relaxed">
                    {gift.content}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>

        {/* Final Message */}
        <div className="mt-20 text-center">
          <div className="bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl p-8 max-w-3xl mx-auto">
            
            <h2 className="text-3xl font-bold text-rose-700 mb-4">
              A Message For You 💖
            </h2>

            <p className="text-lg text-rose-900 leading-relaxed">
              Distance may keep us apart physically, but you’re still one of the most important people in my life.
              I hope your birthday is filled with happiness, warmth, and moments that make you smile.
            </p>

          </div>
        </div>
      </div>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}