import {useEffect, useState} from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({onFinish}: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1950);
    const doneTimer = setTimeout(() => onFinish(), 2400);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[100000] flex flex-col items-center justify-center overflow-hidden ${
        exiting ? 'splash-exiting' : ''
      }`}
      style={{
        background: 'linear-gradient(155deg, #062832 0%, #0b3c49 52%, #0f4c5c 100%)',
      }}
      dir="rtl"
    >
      {/* Subtle Moroccan Zellige Geometric Lattice Background */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="zellige-lattice" width="84" height="84" patternUnits="userSpaceOnUse">
            <path
              d="M42 4 L52 28 L76 38 L52 48 L42 72 L32 48 L8 38 L32 28 Z"
              fill="none"
              stroke="#E6C25A"
              strokeWidth="0.9"
            />
            <rect
              x="21"
              y="21"
              width="42"
              height="42"
              fill="none"
              stroke="#5eead4"
              strokeWidth="0.6"
              transform="rotate(45 42 42)"
            />
            <circle cx="42" cy="42" r="5" fill="none" stroke="#E6C25A" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#zellige-lattice)" />
      </svg>

      {/* Animated Fiber-Optic Light Beams Sweeping Across */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="splash-beam absolute top-[22%] left-0 h-[2px] w-72 rounded-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(230,194,90,0.95) 55%, rgba(255,255,255,0.95) 85%, transparent 100%)',
            boxShadow: '0 0 18px rgba(230,194,90,0.85)',
          }}
        />
        <div
          className="splash-beam absolute top-[48%] left-0 h-[1.5px] w-80 rounded-full"
          style={{
            animationDelay: '0.45s',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(45,212,191,0.9) 60%, rgba(255,255,255,0.95) 90%, transparent 100%)',
            boxShadow: '0 0 16px rgba(45,212,191,0.7)',
          }}
        />
        <div
          className="splash-beam absolute top-[73%] left-0 h-[2px] w-64 rounded-full"
          style={{
            animationDelay: '0.9s',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(230,194,90,0.85) 50%, rgba(255,255,255,0.9) 85%, transparent 100%)',
            boxShadow: '0 0 14px rgba(230,194,90,0.7)',
          }}
        />
      </div>

      {/* Center Stage: Luminous Glass Squircle + Rotating Golden Ring + Fibrik App Icon */}
      <div className="relative flex flex-col items-center justify-center px-6 text-center z-10">
        <div className="relative w-36 h-36 flex items-center justify-center splash-squircle-in">
          {/* Rotating Golden Light Ring */}
          <svg
            className="splash-ring-spin absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 144 144"
            fill="none"
          >
            <defs>
              <linearGradient id="goldRingGrad" x1="0" y1="0" x2="144" y2="144">
                <stop offset="0%" stopColor="#E6C25A" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#2dd4bf" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#E6C25A" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle
              cx="72"
              cy="72"
              r="67"
              stroke="url(#goldRingGrad)"
              strokeWidth="2.5"
              strokeDasharray="160 80"
              strokeLinecap="round"
            />
          </svg>

          {/* Luminous Glass Squircle */}
          <div
            className="relative w-28 h-28 rounded-[30px] p-1.5 overflow-hidden flex items-center justify-center"
            style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.05))',
              border: '1.5px solid rgba(230, 194, 90, 0.65)',
              boxShadow:
                '0 22px 50px rgba(0, 0, 0, 0.45), 0 0 36px rgba(230, 194, 90, 0.28), inset 0 1px 1px rgba(255,255,255,0.35)',
              backdropFilter: 'blur(16px)',
            }}
          >
            <img
              src="/assets/aistudio/image_bdcfbc45_572c56bd.jpg"
              alt="شعار فِيبْـرِيك"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[24px]"
            />
            {/* Diagonal Metallic Glass Shimmer Sweep */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.48) 50%, transparent 75%)',
                animation: 'glassSweep 2.2s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        <h1 className="splash-text-rise mt-6 text-4xl font-black text-white tracking-tight">
          فِيبْـرِيك
        </h1>
        <p className="splash-sub-rise mt-2 text-base font-bold text-[#E6C25A]">
          قارن واختار، ودخّل الويفي للدار!
        </p>
      </div>
    </div>
  );
}
