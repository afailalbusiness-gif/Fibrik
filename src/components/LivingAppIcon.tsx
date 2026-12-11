import {useState} from 'react';

export type IconContextMode = 'home' | 'mobile' | 'speed' | 'burst';

interface LivingAppIconProps {
  context: IconContextMode;
}

export function LivingAppIcon({context}: LivingAppIconProps) {
  const [imgError, setImgError] = useState(false);

  const auraClass =
    context === 'burst'
      ? 'icon-aura-burst'
      : context === 'speed'
      ? 'icon-aura-speed'
      : context === 'mobile'
      ? 'icon-aura-mobile'
      : 'icon-aura-home';

  return (
    <div className={`living-icon-frame ${auraClass}`} aria-hidden="true">
      {!imgError ? (
        <img
          src="/assets/aistudio/image_bdcfbc45_572c56bd.jpg"
          alt="شعار فِيبْـرِيك"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{background: 'linear-gradient(145deg, #0d4250, #072730)'}}
        >
          <svg width="26" height="26" viewBox="0 0 48 48" fill="none">
            <path
              d="M14 20C20 15.5 28 15.5 34 20"
              stroke="#E6C25A"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M18.5 25.5C22 22.5 26 22.5 29.5 25.5"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="24" cy="32" r="3.5" fill="#E6C25A" />
          </svg>
        </div>
      )}
    </div>
  );
}
