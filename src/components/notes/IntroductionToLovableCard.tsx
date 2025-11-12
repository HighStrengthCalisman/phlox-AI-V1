
'use client';

export function IntroductionToLovableCard() {
  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-3xl aspect-[16/9] w-full"
      style={{
        background: 'linear-gradient(180deg, #030014 0%, #0B0120 100%)',
      }}
    >
      <div className="absolute w-full h-full">
        {/* Heart SVG */}
        <svg
          className="absolute"
          style={{
            width: '480px',
            height: '480px',
            left: 'calc(100% - 480px - 40px)', // Positioned from right
            top: 'calc(50% - 240px)',
            filter: 'drop-shadow(0 0 120px rgba(255, 107, 0, 0.45))'
          }}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B00" />
              <stop offset="40%" stopColor="#FF0080" />
              <stop offset="70%" stopColor="#B72CF6" />
              <stop offset="100%" stopColor="#0090FF" />
            </linearGradient>
          </defs>
          <path
            fill="url(#heartGradient)"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col h-full p-8 md:p-10 lg:p-12">
        {/* Top-left Logo Text */}
        <div className="absolute top-8 left-8 md:top-10 md:left-10 lg:top-12 lg:left-12">
          <h2 className="font-bold text-white text-3xl md:text-4xl" style={{ fontFamily: 'Inter, sans-serif' }}>
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B00 0%, #FF0080 40%, #B72CF6 70%, #0090FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Lovable
            </span>
          </h2>
        </div>
        
        <div className="mt-auto">
           {/* Main Title */}
          <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.1 }}>
            <span className="block text-white">Introduction to</span>
            <span
              className="block"
              style={{
                background: 'linear-gradient(90deg, #FF6B00 0%, #FF0080 50%, #B72CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '1.2em' // Make LOVABLE relatively larger
              }}
            >
              LOVABLE
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
}
