
'use client';

import { useRouter } from 'next/navigation';

export function IntroductionToLovableCard() {
  const router = useRouter();

  const handleClick = () => {
    // In a real app, this would likely be a dynamic ID
    router.push('/notes/view/note-software-1');
  };

  return (
    <div
      onClick={handleClick}
      className="group relative cursor-pointer overflow-hidden rounded-3xl aspect-[16/9] w-full bg-gradient-to-b from-[rgba(131,97,255,0.5)] to-[rgba(55,6,235,0.5)] p-px shadow-[0_0_15px_rgba(131,97,255,0.5)]"
    >
      <div
        className="h-full w-full rounded-[23px]"
        style={{
          background: 'linear-gradient(180deg, #030014 0%, #0B0120 100%)',
        }}
      >
        <div className="absolute inset-0 grid grid-cols-2 p-8 md:p-12 lg:p-16">
          {/* Left Column for Text */}
          <div className="flex flex-col justify-between">
            {/* Top: Logo */}
            <div className="flex items-center gap-2">
              <svg
                className="w-8 h-8 md:w-10 md:h-10"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="logoHeartGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FF6B00" />
                    <stop offset="100%" stopColor="#B72CF6" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#logoHeartGradient)"
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                />
              </svg>
              <h2
                className="font-bold text-white text-2xl md:text-3xl lg:text-4xl"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Lovable
              </h2>
            </div>

            {/* Middle: Main Title (gets pushed down by empty div) */}
            <div className="flex-grow flex flex-col justify-center">
              <h1 className="font-extrabold text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white" style={{ fontFamily: 'Inter, sans-serif', lineHeight: 1.1 }}>
                  Introduction
                  <br />
                  to{' '}
                  <span
                  style={{
                      background: 'linear-gradient(90deg, #FF6B00 0%, #FF0080 50%, #B72CF6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                  }}
                  >
                  LOVABLE
                  </span>
              </h1>
            </div>

            {/* Bottom: Subtitle */}
            <p className="text-white/80 text-sm md:text-base lg:text-lg">
              Your first step into the Lovable experience
            </p>
          </div>

          {/* Right Column for Heart */}
          <div className="relative flex items-center justify-center">
            <svg
              className="absolute w-[90%] md:w-[100%] lg:w-[110%] max-w-md"
              style={{
                filter: 'drop-shadow(0 0 80px rgba(255, 107, 0, 0.4))',
                transform: 'translateX(10%) rotate(-8deg)',
              }}
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="mainHeartGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FF6B00" />
                  <stop offset="40%" stopColor="#FF0080" />
                  <stop offset="70%" stopColor="#B72CF6" />
                  <stop offset="100%" stopColor="#0090FF" />
                </linearGradient>
              </defs>
              <path
                fill="url(#mainHeartGradient)"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
