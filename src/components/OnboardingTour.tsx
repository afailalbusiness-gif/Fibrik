import {useState} from 'react';
import {Compass, Gauge, CheckCircle2, X} from 'lucide-react';
import {toLatinDigits} from '../data/offers';

interface OnboardingTourProps {
  onClose: () => void;
}

const SLIDES = [
  {
    id: 1,
    title: 'مقارنة عادلة وشفافة',
    desc: 'قارن عروض الألياف البصرية، البوكس، والباقات لدى الشركات الثلاث في مكان واحد.',
    accent: '#E6C25A',
    icon: Compass,
  },
  {
    id: 2,
    title: 'مستشار ذكي ومقياس سرعة',
    desc: 'اكتشف العرض المناسب لاستعمالك وقِس سرعة اتصالك التقديرية في ثوانٍ.',
    accent: '#2dd4bf',
    icon: Gauge,
  },
  {
    id: 3,
    title: 'طلب سريع وتتبع مباشر',
    desc: 'اطلب عرضك في 10 ثوانٍ وتابع مراحل التركيب خطوة بخطوة.',
    accent: '#34d399',
    icon: CheckCircle2,
  },
];

export function OnboardingTour({onClose}: OnboardingTourProps) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;

  const handleNext = () => {
    if (step < SLIDES.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} dir="rtl">
      <div
        className="bottom-sheet relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img
              src="/assets/aistudio/image_bdcfbc45_572c56bd.jpg"
              alt="فِيبْـرِيك"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-xl object-cover border border-amber-400/50"
            />
            <span className="text-sm font-black text-[#062832]">دليل مميزات فِيبْـرِيك</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3 rounded-full text-xs font-extrabold text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center gap-1 transition"
          >
            <span>تخطي</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Showcase Stage */}
        <div
          className="rounded-3xl p-6 text-white relative overflow-hidden mb-5"
          style={{
            background: 'linear-gradient(145deg, #062832 0%, #0f4c5c 100%)',
            border: '1px solid rgba(230, 194, 90, 0.28)',
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: `1.5px solid ${current.accent}`,
            }}
          >
            <Icon className="w-8 h-8" style={{color: current.accent}} />
          </div>

          <div className="text-xs font-bold text-[#E6C25A] mb-1 tabular-nums">
            {toLatinDigits(`${step + 1} / ${SLIDES.length}`)}
          </div>
          <h3 className="text-xl font-black leading-snug mb-2">{current.title}</h3>
          <p className="text-sm text-slate-200 leading-relaxed font-semibold">
            {toLatinDigits(current.desc)}
          </p>
        </div>

        {/* Progress Dots & Actions */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`الشريحة ${idx + 1}`}
                onClick={() => setStep(idx)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: idx === step ? '24px' : '8px',
                  backgroundColor: idx === step ? '#0f4c5c' : '#cbd5e1',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[44px] px-6 py-2.5 rounded-full text-sm font-extrabold text-white shadow-md transition active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #0f4c5c 0%, #062832 100%)',
            }}
          >
            {step < SLIDES.length - 1 ? 'التالي' : 'ابدأ المقارنة الآن'}
          </button>
        </div>
      </div>
    </div>
  );
}
