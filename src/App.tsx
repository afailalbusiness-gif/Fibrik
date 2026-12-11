import {useEffect, useState} from 'react';
import {BookOpen, Globe, Share2, ArrowLeft, Wifi, Smartphone} from 'lucide-react';
import {
  LangCode,
  OFFERS_DATA,
  OfferCategory,
  OperatorId,
  TelecomOffer,
  TRANSLATIONS,
  toLatinDigits,
} from './data/offers';
import {SplashScreen} from './components/SplashScreen';
import {OnboardingTour} from './components/OnboardingTour';
import {IconContextMode, LivingAppIcon} from './components/LivingAppIcon';
import {OperatorLogo} from './components/OperatorLogo';
import {RippleButton} from './components/RippleButton';
import {DockTabId, FloatingDock} from './components/FloatingDock';
import {ActiveModalType, Modals, SavedOrderRecord} from './components/Modals';

type HomePriceFilter = 'all' | 'under200' | '249' | '349plus';
type MobilePriceFilter = 'all' | '49' | '99' | '149';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showTour, setShowTour] = useState(false);

  const [lang, setLang] = useState<LangCode>('darija');
  const [showLangSheet, setShowLangSheet] = useState(false);

  const [activeCategory, setActiveCategory] = useState<OfferCategory>('home');
  const [homePriceFilter, setHomePriceFilter] = useState<HomePriceFilter>('all');
  const [mobilePriceFilter, setMobilePriceFilter] = useState<MobilePriceFilter>('all');
  const [operatorFilter, setOperatorFilter] = useState<'all' | OperatorId>('all');

  // Quick Speed Comparator (defaults to 20M vs 50M)
  const [compareA, setCompareA] = useState(20);
  const [compareB, setCompareB] = useState(50);

  // Smart Advisor
  const [advisorUsage, setAdvisorUsage] = useState<'light' | 'heavy' | null>(null);

  // Modals & Dock
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [selectedOffer, setSelectedOffer] = useState<TelecomOffer | null>(null);
  const [savedOrders, setSavedOrders] = useState<SavedOrderRecord[]>([]);

  // Context-Adaptive Icon States
  const [speedTestingActive, setSpeedTestingActive] = useState(false);
  const [orderBurstActive, setOrderBurstActive] = useState(false);

  // Toast feedback
  const [toastText, setToastText] = useState('');

  const t = TRANSLATIONS[lang] || TRANSLATIONS.darija;

  // Load saved orders on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('fibrik_orders_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedOrders(parsed);
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Lock background scroll when modal/sheet/splash is open
  useEffect(() => {
    if (showSplash || showTour || activeModal || showLangSheet) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showSplash, showTour, activeModal, showLangSheet]);

  const handleSplashFinish = () => {
    setShowSplash(false);
    try {
      const seen = localStorage.getItem('fibrik_tour_seen_v1');
      if (!seen) {
        setShowTour(true);
      }
    } catch {
      setShowTour(true);
    }
  };

  const handleCloseTour = () => {
    setShowTour(false);
    try {
      localStorage.setItem('fibrik_tour_seen_v1', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const triggerToast = (msg: string) => {
    setToastText(toLatinDigits(msg));
    setTimeout(() => setToastText(''), 2800);
  };

  const triggerOrderBurst = () => {
    setOrderBurstActive(true);
    setTimeout(() => setOrderBurstActive(false), 2400);
  };

  // Compute context-adaptive icon mode
  const iconContext: IconContextMode = orderBurstActive
    ? 'burst'
    : speedTestingActive || activeModal === 'speed'
    ? 'speed'
    : activeCategory === 'mobile'
    ? 'mobile'
    : 'home';

  // Active dock tab
  const activeDockTab: DockTabId =
    activeModal === 'track'
      ? 'track'
      : activeModal === 'speed'
      ? 'speed'
      : activeModal === 'charter'
      ? 'charter'
      : 'compare';

  const handleDockSelect = (tab: DockTabId) => {
    if (tab === 'compare') {
      setActiveModal(null);
    } else {
      setActiveModal(tab);
    }
  };

  // Filter offers neutrally & cleanly
  const visibleOffers = OFFERS_DATA.filter((offer) => {
    if (offer.category !== activeCategory) return false;
    if (activeCategory === 'home' && homePriceFilter !== 'all') {
      if (offer.priceGroup !== homePriceFilter) return false;
    }
    if (activeCategory === 'mobile' && mobilePriceFilter !== 'all') {
      if (offer.priceGroup !== mobilePriceFilter) return false;
    }
    if (operatorFilter !== 'all' && offer.operator !== operatorFilter) return false;
    return true;
  });

  const openOrderForOffer = (offer: TelecomOffer) => {
    setSelectedOffer(offer);
    setActiveModal('order');
  };

  const handleShareOffer = async (offer: TelecomOffer) => {
    const text = toLatinDigits(
      `عرض ${offer.title} من ${offer.operator} بـ ${offer.price} درهم / شهر (${offer.speedLabel}) عبر منصة فِيبْـرِيك المستقلة للمقارنة.`
    );
    if (navigator.share) {
      try {
        await navigator.share({title: 'فِيبْـرِيك (Fibrik)', text});
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      triggerToast('تم نسخ تفاصيل العرض لمشاركتها');
    } catch {
      triggerToast('تم تجهيز ملخص العرض');
    }
  };

  const speedSummary = (mbpsA: number, mbpsB: number) => {
    const diff = Math.abs(mbpsB - mbpsA);
    const higher = Math.max(mbpsA, mbpsB);
    if (higher <= 12) {
      return 'صبيب 12 Mbps مناسب للتصفح اليومي، الواتساب، ومشاهدة الفيديوهات بجودة عادية.';
    }
    if (higher <= 20) {
      return `الانتقال إلى ${higher} Mbps كيعطيك استقرار أحسن للتلفزة HD و3 إلى 4 أجهزة متصلة بلا تقطيع.`;
    }
    if (higher <= 50) {
      return `الفرق ديال ${diff} Mbps كيبان بزاف فمكالمات الفيديو 4K، تحميل الملفات الكبيرة، والعمل من الدار.`;
    }
    return `سرعة ${higher} Mbps موجهة للعائلات الكبيرة، البث المباشر، والألعاب الإلكترونية بأقل تأخير ممكن.`;
  };

  return (
    <div
      className="min-h-screen bg-[#f2f6f7] text-[#092630] pb-[108px]"
      dir={t.dir}
    >
      {/* 1. Cinematic 2.4s Splash Screen */}
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}

      {/* 2. Interactive 3-Slide Onboarding Visual Tour */}
      {showTour && <OnboardingTour onClose={handleCloseTour} />}

      {/* Toast Notification */}
      {toastText && (
        <div
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100001] px-4 py-2.5 rounded-full text-white text-xs font-bold shadow-xl flex items-center gap-2"
          style={{
            backgroundColor: '#062832',
            border: '1px solid rgba(230, 194, 90, 0.45)',
          }}
        >
          <span>{toLatinDigits(toastText)}</span>
        </div>
      )}

      {/* Architectural Mesh Header */}
      <header className="mesh-header sticky top-0 z-40 rounded-b-[28px] shadow-lg">
        <div className="max-w-5xl mx-auto px-4 pt-3.5 pb-4 text-white">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <LivingAppIcon context={iconContext} />
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {t.brandName}
                </h1>
                <p className="text-[11.5px] sm:text-xs text-slate-100/90 mt-0.5 font-semibold leading-snug">
                  {t.tagline}
                </p>
              </div>
            </div>

            {/* Header Actions: Tour Replay Icon + Frosted Language Pill */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowTour(true)}
                aria-label={t.tourLabel}
                title={t.tourLabel}
                className="min-h-[40px] px-2.5 py-1.5 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 transition active:scale-95"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#E6C25A',
                }}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">{t.tourLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLangSheet(true)}
                className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition active:scale-95 whitespace-nowrap"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  border: '1px solid rgba(230, 194, 90, 0.4)',
                  color: '#FFFFFF',
                }}
              >
                <Globe className="w-3.5 h-3.5 text-[#E6C25A] shrink-0" />
                <span>{t.langName}</span>
              </button>
            </div>
          </div>

          {/* Primary Category Switcher: الويفي vs الباقات */}
          <div
            className="mt-3.5 p-1 rounded-2xl grid grid-cols-2 gap-1 max-w-md mx-auto"
            style={{
              backgroundColor: 'rgba(6, 30, 38, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveCategory('home')}
              className="min-h-[40px] py-2 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: activeCategory === 'home' ? '#E6C25A' : 'transparent',
                color: activeCategory === 'home' ? '#062832' : '#E2E8F0',
              }}
            >
              <Wifi className="w-3.5 h-3.5 shrink-0" />
              <span>{t.tabHome}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('mobile')}
              className="min-h-[40px] py-2 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: activeCategory === 'mobile' ? '#E6C25A' : 'transparent',
                color: activeCategory === 'mobile' ? '#062832' : '#E2E8F0',
              }}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span>{t.tabMobile}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-5">
        {/* Balanced Price & Operator Filter Controls */}
        <section className="space-y-2.5">
          {activeCategory === 'home' ? (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {(
                [
                  {id: 'all', label: 'الكل'},
                  {id: 'under200', label: 'أقل من 200 درهم'},
                  {id: '249', label: '249 درهم'},
                  {id: '349plus', label: '349+ درهم'},
                ] as {id: HomePriceFilter; label: string}[]
              ).map((item) => {
                const active = homePriceFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHomePriceFilter(item.id)}
                    className="min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 transition tabular-nums"
                    style={{
                      backgroundColor: active ? '#0f4c5c' : '#ffffff',
                      color: active ? '#ffffff' : '#334155',
                      border: active
                        ? '1px solid #0f4c5c'
                        : '1px solid rgba(15, 76, 92, 0.12)',
                    }}
                  >
                    {toLatinDigits(item.label)}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {(
                [
                  {id: 'all', label: 'الكل'},
                  {id: '49', label: '49 درهم'},
                  {id: '99', label: '99 درهم'},
                  {id: '149', label: '149 درهم'},
                ] as {id: MobilePriceFilter; label: string}[]
              ).map((item) => {
                const active = mobilePriceFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMobilePriceFilter(item.id)}
                    className="min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 transition tabular-nums"
                    style={{
                      backgroundColor: active ? '#0f4c5c' : '#ffffff',
                      color: active ? '#ffffff' : '#334155',
                      border: active
                        ? '1px solid #0f4c5c'
                        : '1px solid rgba(15, 76, 92, 0.12)',
                    }}
                  >
                    {toLatinDigits(item.label)}
                  </button>
                );
              })}
            </div>
          )}

          {/* Balanced 3-Operator Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                {id: 'all', label: 'كل الشركات'},
                {id: 'inwi', label: 'inwi'},
                {id: 'orange', label: 'orange'},
                {id: 'IAM', label: 'IAM'},
              ] as {id: 'all' | OperatorId; label: string}[]
            ).map((op) => {
              const active = operatorFilter === op.id;
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setOperatorFilter(op.id)}
                  className="min-h-[38px] px-4 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 transition"
                  style={{
                    backgroundColor: active ? '#062832' : '#ffffff',
                    color: active ? '#E6C25A' : '#334155',
                    border: active
                      ? '1px solid #062832'
                      : '1px solid rgba(15, 76, 92, 0.12)',
                  }}
                >
                  <span dir={op.id === 'all' ? undefined : 'ltr'} className="font-latin">
                    {op.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Next-Gen Fintech Bento Offer Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleOffers.map((offer) => (
            <article key={offer.id} className="bento-card p-4 flex flex-col justify-between">
              <div>
                {/* Header Row: Official Logo + Offer Title + Arabic Price */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <OperatorLogo operator={offer.operator} />
                    <div className="min-w-0">
                      <h2 className="text-base font-black text-slate-900 leading-snug">
                        <span dir="ltr" className="font-latin inline-block">
                          {offer.title}
                        </span>
                      </h2>
                      <div className="text-[11.5px] font-bold text-[#0f4c5c] mt-0.5 flex items-center gap-1.5">
                        <span>{toLatinDigits(offer.badge)}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span dir="ltr" className="font-latin text-slate-500">
                          {offer.operator}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bold Arabic Price Display */}
                  <div className="text-left shrink-0">
                    <div className="text-xl font-black text-[#0f4c5c] leading-none tabular-nums">
                      {toLatinDigits(offer.price)}
                    </div>
                    <div className="text-[11px] font-extrabold text-slate-600 mt-1 whitespace-nowrap">
                      {t.perMonth}
                    </div>
                  </div>
                </div>

                {/* Tinted Bento Spec Strip (الصبيب المعلن | الراوتر | الالتزام) */}
                <div
                  className="mt-3.5 p-3 rounded-2xl grid grid-cols-3 gap-2 text-center"
                  style={{
                    backgroundColor: '#f3f7f8',
                    border: '1px solid rgba(15, 76, 92, 0.08)',
                  }}
                >
                  <div className="px-1">
                    <span className="text-[10px] font-bold text-slate-500 block">
                      الصبيب المعلن
                    </span>
                    <span
                      className="text-[11.5px] font-black text-[#062832] mt-0.5 block tabular-nums"
                      dir="ltr"
                    >
                      {toLatinDigits(offer.speedLabel)}
                    </span>
                  </div>
                  <div className="px-1 border-x border-slate-200/80">
                    <span className="text-[10px] font-bold text-slate-500 block">
                      {offer.category === 'home' ? 'الراوتر' : 'الشريحة'}
                    </span>
                    <span className="text-[11px] font-extrabold text-slate-800 mt-0.5 block leading-snug">
                      {toLatinDigits(offer.routerText)}
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="text-[10px] font-bold text-slate-500 block">الالتزام</span>
                    <span className="text-[11px] font-extrabold text-slate-800 mt-0.5 block leading-snug">
                      {toLatinDigits(offer.commitment)}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-600 font-semibold leading-relaxed">
                  {toLatinDigits(offer.calls)} · {toLatinDigits(offer.highlight)}
                </p>
              </div>

              {/* Rounded-Full Living Shimmer + Water-Ripple CTA & Share */}
              <div className="mt-4 flex items-center gap-2">
                <RippleButton
                  shimmer
                  onClick={() => openOrderForOffer(offer)}
                  className="flex-1 min-h-[44px] py-2.5 px-4 rounded-full text-xs font-extrabold text-white shadow-md"
                  style={{
                    background: 'linear-gradient(135deg, #0f4c5c 0%, #062832 100%)',
                  }}
                >
                  <span>{t.orderBtn}</span>
                  <ArrowLeft className="w-4 h-4 text-[#E6C25A]" />
                </RippleButton>

                <button
                  type="button"
                  onClick={() => handleShareOffer(offer)}
                  aria-label={t.shareBtn}
                  className="min-w-[44px] min-h-[44px] rounded-full text-slate-600 hover:text-slate-900 flex items-center justify-center transition active:scale-95"
                  style={{
                    backgroundColor: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </section>

        {/* Natural Darija Notes on Wi-Fi Repeater & eSIM when viewing Mobile Plans */}
        {activeCategory === 'mobile' && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="bento-card p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#062832]">مقوي إشارة الويفي في الدار</h3>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                إلا كانت الدار كبيرة أو فيها جوج طبقات والويفي ما كيوصلش مزيان للبيوت البعاد، تقدر تستعمل مقوي إشارة الويفي (Répéteur Wi-Fi / Mesh) باش يتوزع الصبيب بتوازن بلا ما تبدل العرض ديالك.
              </p>
            </div>
            <div className="bento-card p-4 space-y-1.5">
              <h3 className="text-sm font-black text-[#062832]">شريحة السفر eSIM والتجوال</h3>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                إلا كنتي مسافر برا المغرب وهاتفك كيدعم شريحة السفر <span dir="ltr" className="font-latin font-bold">eSIM</span>، تقدر تحتافظ بالرقم المغربي ديالك وتفعل باقة أنترنيت رقمية بلا ما تحيد الشريحة الأصلية ديالك.
              </p>
            </div>
          </section>
        )}

        {/* Quick Speed Comparator & Smart Advisor (2-col on Desktop) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {/* Quick Speed Comparator */}
          <div className="bento-card p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-[#062832]">{t.compareTitle}</h3>
                <span
                  className="text-[11px] font-extrabold font-code text-[#0f4c5c] tabular-nums"
                  dir="ltr"
                >
                  {toLatinDigits(`${compareA}M vs ${compareB}M`)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-[10.5px] font-bold text-slate-500 block mb-1.5">
                    السرعة الأولى
                  </span>
                  <div className="flex flex-wrap gap-1" dir="ltr">
                    {[12, 20, 50, 100].map((sp) => (
                      <button
                        key={`a-${sp}`}
                        type="button"
                        onClick={() => setCompareA(sp)}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl text-[11px] font-extrabold font-code transition"
                        style={{
                          backgroundColor: compareA === sp ? '#0f4c5c' : '#ffffff',
                          color: compareA === sp ? '#ffffff' : '#334155',
                          border: '1px solid #cbd5e1',
                        }}
                      >
                        {toLatinDigits(`${sp}M`)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-[10.5px] font-bold text-slate-500 block mb-1.5">
                    السرعة الثانية
                  </span>
                  <div className="flex flex-wrap gap-1" dir="ltr">
                    {[12, 20, 50, 100].map((sp) => (
                      <button
                        key={`b-${sp}`}
                        type="button"
                        onClick={() => setCompareB(sp)}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl text-[11px] font-extrabold font-code transition"
                        style={{
                          backgroundColor: compareB === sp ? '#C59B27' : '#ffffff',
                          color: compareB === sp ? '#062832' : '#334155',
                          border: '1px solid #cbd5e1',
                        }}
                      >
                        {toLatinDigits(`${sp}M`)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="p-3 rounded-2xl text-xs font-semibold text-slate-700 leading-relaxed"
              style={{backgroundColor: '#eef5f7'}}
            >
              {toLatinDigits(speedSummary(compareA, compareB))}
            </div>
          </div>

          {/* Smart Advisor with Fixed Multi-Line Text Wrapping */}
          <div className="bento-card p-4 space-y-3">
            <h3 className="text-sm font-black text-[#062832]">{t.advisorTitle}</h3>
            <p className="text-xs font-bold text-slate-600">{t.advisorQ1}</p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setAdvisorUsage('light')}
                style={{
                  whiteSpace: 'normal',
                  height: 'auto',
                  padding: '12px 16px',
                  lineHeight: 1.5,
                  textAlign: 'right',
                  width: '100%',
                  borderRadius: '16px',
                  backgroundColor: advisorUsage === 'light' ? '#0f4c5c' : '#f8fafc',
                  color: advisorUsage === 'light' ? '#ffffff' : '#1e293b',
                  border:
                    advisorUsage === 'light'
                      ? '1.5px solid #0f4c5c'
                      : '1.5px solid #e2e8f0',
                  fontWeight: 700,
                  fontSize: '12.5px',
                }}
              >
                {t.advisorOpt1}
              </button>

              <button
                type="button"
                onClick={() => setAdvisorUsage('heavy')}
                style={{
                  whiteSpace: 'normal',
                  height: 'auto',
                  padding: '12px 16px',
                  lineHeight: 1.5,
                  textAlign: 'right',
                  width: '100%',
                  borderRadius: '16px',
                  backgroundColor: advisorUsage === 'heavy' ? '#0f4c5c' : '#f8fafc',
                  color: advisorUsage === 'heavy' ? '#ffffff' : '#1e293b',
                  border:
                    advisorUsage === 'heavy'
                      ? '1.5px solid #0f4c5c'
                      : '1.5px solid #e2e8f0',
                  fontWeight: 700,
                  fontSize: '12.5px',
                }}
              >
                {t.advisorOpt2}
              </button>
            </div>

            {advisorUsage && (
              <div className="p-3.5 rounded-2xl border border-amber-200 bg-amber-50/70 space-y-1.5">
                <div className="text-xs font-extrabold text-[#062832]">
                  {t.advisorResultTitle}
                </div>
                {advisorUsage === 'light' ? (
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                    عروض <span dir="ltr" className="font-latin font-bold">MT Box 4G</span> (149 درهم / شهر) أو{' '}
                    <span dir="ltr" className="font-latin font-bold">Dar Box 4G+</span> (199 درهم / شهر) لدى الشركات الثلاث كافية ومناسبة بلا أشغال تركيب.
                  </p>
                ) : (
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                    عروض الألياف البصرية{' '}
                    <span dir="ltr" className="font-latin font-bold">Fibre 20 Méga</span> (249 درهم / شهر) أو{' '}
                    <span dir="ltr" className="font-latin font-bold">Fibre 50 Méga</span> (349 درهم / شهر) لدى الشركات الثلاث تمنحك استقراراً عالياً للاجتماعات والدراسة.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Honest TTC Legal Footer */}
        <footer className="px-2 pt-2 pb-4 text-center">
          <p className="text-[11.5px] font-semibold text-slate-500 leading-relaxed max-w-2xl mx-auto">
            {toLatinDigits(t.footerDisclaimer)}
          </p>
        </footer>
      </main>

      {/* Detached Floating "Swimming" Glass Capsule Dock */}
      <FloatingDock
        activeTab={activeDockTab}
        labels={{
          compare: t.dockCompare,
          track: t.dockTrack,
          speed: t.dockSpeed,
          charter: t.dockCharter,
        }}
        onSelect={handleDockSelect}
      />

      {/* Modals & Sheets */}
      <Modals
        activeModal={activeModal}
        setActiveModal={setActiveModal}
        showLangSheet={showLangSheet}
        setShowLangSheet={setShowLangSheet}
        lang={lang}
        setLang={setLang}
        selectedOffer={selectedOffer}
        savedOrders={savedOrders}
        setSavedOrders={setSavedOrders}
        onOrderConfirmedBurst={triggerOrderBurst}
        onSpeedTestingChange={setSpeedTestingActive}
        onToast={triggerToast}
      />
    </div>
  );
}
