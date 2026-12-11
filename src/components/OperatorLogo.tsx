import {useState} from 'react';
import {OperatorId} from '../data/offers';

interface OperatorLogoProps {
  operator: OperatorId;
}

const OPERATOR_ASSETS: Record<
  OperatorId,
  {src: string; alt: string; fallbackBg: string; label: string; cropBlackMargin?: boolean}
> = {
  inwi: {
    src: '/assets/aistudio/1796936789901_b83cab67.jpg',
    alt: 'شعار inwi',
    fallbackBg: '#A61C7C',
    label: 'inwi',
  },
  orange: {
    src: '/assets/aistudio/1796936834653_ea8db091.jpg',
    alt: 'شعار orange',
    fallbackBg: '#FF7900',
    label: 'orange',
    cropBlackMargin: true,
  },
  IAM: {
    src: '/assets/aistudio/1796936744391_61aad6f3.jpg',
    alt: 'شعار اتصالات المغرب IAM',
    fallbackBg: '#E30613',
    label: 'IAM',
  },
};

export function OperatorLogo({operator}: OperatorLogoProps) {
  const [failed, setFailed] = useState(false);
  const meta = OPERATOR_ASSETS[operator];

  return (
    <div
      dir="ltr"
      style={{
        width: '48px',
        height: '48px',
        borderRadius: '14px',
        padding: '6px',
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(15, 76, 92, 0.14)',
        boxShadow: '0 4px 12px rgba(6, 40, 50, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {!failed ? (
        <div className="w-full h-full rounded-[9px] overflow-hidden flex items-center justify-center">
          <img
            src={meta.src}
            alt={meta.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={
              meta.cropBlackMargin
                ? 'w-full h-full object-contain scale-[1.32]'
                : 'w-full h-full object-contain'
            }
          />
        </div>
      ) : (
        <div
          className="w-full h-full rounded-[9px] flex items-center justify-center text-white font-extrabold font-latin"
          style={{
            backgroundColor: meta.fallbackBg,
            fontSize: operator === 'orange' ? '9px' : '11px',
          }}
        >
          {meta.label}
        </div>
      )}
    </div>
  );
}
