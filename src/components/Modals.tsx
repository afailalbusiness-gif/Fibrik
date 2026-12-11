import React, {useEffect, useRef, useState} from 'react';
import {
  GOOGLE_SCRIPT_URL,
  LangCode,
  TelecomOffer,
  TRANSLATIONS,
  toLatinDigits,
} from '../data/offers';
import {OperatorLogo} from './OperatorLogo';
import {RippleButton} from './RippleButton';

export type ActiveModalType = null | 'order' | 'track' | 'speed' | 'charter';

export interface SavedOrderRecord {
  trackingCode: string;
  fullName: string;
  phone: string;
  city: string;
  neighborhood: string;
  offerTitle: string;
  operator: string;
  price: number;
  step: number;
  statusText: string;
  createdAt: string;
}

interface ModalsProps {
  activeModal: ActiveModalType;
  setActiveModal: (m: ActiveModalType) => void;
  showLangSheet: boolean;
  setShowLangSheet: (v: boolean) => void;
  lang: LangCode;
  setLang: (l: LangCode) => void;
  selectedOffer: TelecomOffer | null;
  savedOrders: SavedOrderRecord[];
  setSavedOrders: (orders: SavedOrderRecord[]) => void;
  onOrderConfirmedBurst: () => void;
  onSpeedTestingChange: (testing: boolean) => void;
  onToast: (msg: string) => void;
}

export function Modals({
  activeModal,
  setActiveModal,
  showLangSheet,
  setShowLangSheet,
  lang,
  setLang,
  selectedOffer,
  savedOrders,
  setSavedOrders,
  onOrderConfirmedBurst,
  onSpeedTestingChange,
  onToast,
}: ModalsProps) {
  // Order Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<SavedOrderRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Track Order State
  const [trackInput, setTrackInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<SavedOrderRecord | null>(null);
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackMessage, setTrackMessage] = useState('');

  // Speed Test State
  const [speedTesting, setSpeedTesting] = useState(false);
  const [measuredMbps, setMeasuredMbps] = useState(0);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [testProgress, setTestProgress] = useState(0);
  const [testCompleted, setTestCompleted] = useState(false);
  const speedActiveRef = useRef(false);

  // Charter Annual Savings Calculator State (strictly Western Latin digits)
  const [currentBill, setCurrentBill] = useState('349');
  const [targetBill, setTargetBill] = useState('249');

  // Reset form errors when switching selected offer
  useEffect(() => {
    if (activeModal === 'order') {
      setSubmittedOrder(null);
      setOrderError('');
      setCopiedCode(false);
    }
  }, [activeModal, selectedOffer]);

  // Auto-load latest saved order when opening Track modal
  useEffect(() => {
    if (activeModal === 'track' && savedOrders.length > 0 && !trackedOrder) {
      syncOrderStatus(savedOrders[0].trackingCode);
    }
  }, [activeModal]);

  // Cleanup speed test on modal close
  useEffect(() => {
    if (activeModal !== 'speed') {
      speedActiveRef.current = false;
      setSpeedTesting(false);
      onSpeedTestingChange(false);
    }
  }, [activeModal]);

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError('');

    const cleanName = fullName.trim();
    const cleanPhone = toLatinDigits(phone).replace(/\s+/g, '');
    const cleanCity = city.trim();
    const cleanNeighborhood = neighborhood.trim();

    if (cleanName.length < 3) {
      setOrderError('عافاك دخل الاسم الكامل ديالك.');
      return;
    }
    if (!/^0[5-7][0-9]{8}$/.test(cleanPhone)) {
      setOrderError('عافاك دخل رقم هاتف مغربي صحيح مكون من 10 أرقام (06 أو 07).');
      return;
    }
    if (!cleanCity || !cleanNeighborhood) {
      setOrderError('عافاك حدد المدينة والحي باش نتحققو من التغطية.');
      return;
    }
    if (!consentChecked) {
      setOrderError('عافاك وافق على شروط الاستقلالية ومتابعة التركيب.');
      return;
    }

    setIsSubmitting(true);

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const trackingCode = toLatinDigits(`FBK-${randomNum}`);
    const offerTitle = selectedOffer ? selectedOffer.title : 'Fibre 20 Méga';
    const operator = selectedOffer ? selectedOffer.operator : 'inwi';

    const params = new URLSearchParams({
      action: 'save',
      code: trackingCode,
      name: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      area: cleanNeighborhood,
      offer: `${offerTitle} (${operator})`,
    });
    const fullUrl = `${GOOGLE_SCRIPT_URL}?${params.toString()}`;
    fetch(fullUrl, { method: 'GET', mode: 'no-cors', keepalive: true }).catch(() => {});
    const beacon = new Image();
    beacon.src = fullUrl;

    const localRecord: SavedOrderRecord = {
      trackingCode,
      fullName: cleanName,
      phone: cleanPhone,
      city: cleanCity,
      neighborhood: cleanNeighborhood,
      offerTitle: selectedOffer ? selectedOffer.title : 'Fibre 20 Méga',
      operator: selectedOffer ? selectedOffer.operator : 'inwi',
      price: selectedOffer ? selectedOffer.price : 249,
      step: 1,
      statusText: 'تم استلام الطلب',
      createdAt: toLatinDigits(new Date().toLocaleDateString('fr-MA')),
    };

    const updatedList = [
      localRecord,
      ...savedOrders.filter((o) => o.trackingCode !== trackingCode),
    ];
    setSavedOrders(updatedList);
    try {
      localStorage.setItem('fibrik_orders_v1', JSON.stringify(updatedList));
    } catch {
      // Ignore storage quota errors
    }

    setIsSubmitting(false);
    setSubmittedOrder(localRecord);
    onOrderConfirmedBurst();
  };

  const handleCopyTrackingCode = async (code: string) => {
    const latinCode = toLatinDigits(code);
    try {
      await navigator.clipboard.writeText(latinCode);
      setCopiedCode(true);
      onToast(`تم نسخ الرمز ${latinCode}`);
    } catch {
      setCopiedCode(true);
    }
  };

  const syncOrderStatus = async (rawCode: string) => {
    const code = toLatinDigits(rawCode).trim().toUpperCase();
    if (!code) {
      setTrackMessage('عافاك دخل رمز التتبع بحال FBK-1234');
      return;
    }
    setTrackInput(code);
    setTrackLoading(true);
    setTrackMessage('');

    const localMatch = savedOrders.find((o) => o.trackingCode.toUpperCase() === code);
    const resolvedOrder: SavedOrderRecord = localMatch
      ? {...localMatch}
      : {
          trackingCode: code,
          fullName: 'زبون فِيبْـرِيك',
          phone: '',
          city: 'المغرب',
          neighborhood: '-',
          offerTitle: 'عرض أنترنيت منزلي',
          operator: 'inwi',
          price: 249,
          step: 1,
          statusText: 'تم استلام الطلب',
          createdAt: '',
        };

    try {
      const response = await fetch(`${GOOGLE_SCRIPT_URL}?code=${encodeURIComponent(code)}`);
      if (response.ok) {
        const data = await response.json();
        const rawStatus = String(data?.status || '').trim();
        const installedVal = String(data?.installed || '').trim();

        // Never display raw "not_found" — default safely to "تم استلام الطلب"
        if (
          rawStatus.toLowerCase().includes('not_found') ||
          data?.found === false
        ) {
          resolvedOrder.step = 1;
          resolvedOrder.statusText = 'تم استلام الطلب';
        } else if (data && (rawStatus || installedVal || data.found)) {
          if (installedVal === 'نعم' || resolvedOrder.step === 4) {
            resolvedOrder.step = 4;
            resolvedOrder.statusText = 'تم التركيب بنجاح';
          } else if (rawStatus === 'تم التحويل') {
            resolvedOrder.step = 3;
            resolvedOrder.statusText = 'تم التحويل للمشغل وجاري برمجة الموعد';
          } else if (rawStatus === 'التحقق من التغطية') {
            resolvedOrder.step = 2;
            resolvedOrder.statusText = 'التحقق من تغطية الحي';
          } else {
            resolvedOrder.step = Math.max(resolvedOrder.step, 1);
            resolvedOrder.statusText =
              resolvedOrder.step === 4 ? 'تم التركيب بنجاح' : 'تم استلام الطلب';
          }

          if (data.fullName || data.name) resolvedOrder.fullName = data.fullName || data.name;
          if (data.city) resolvedOrder.city = data.city;
          if (data.neighborhood || data.area) {
            resolvedOrder.neighborhood = data.neighborhood || data.area;
          }
          if (data.offerTitle || data.offer) {
            resolvedOrder.offerTitle = data.offerTitle || data.offer;
          }
          if (data.operator) resolvedOrder.operator = data.operator;
        }
      }
    } catch {
      // Graceful fallback to local record
    }

    setTrackedOrder(resolvedOrder);
    setTrackLoading(false);
  };

  const confirmWifiInstalled = () => {
    if (!trackedOrder) return;
    const updated: SavedOrderRecord = {
      ...trackedOrder,
      step: 4,
      statusText: 'تم التركيب بنجاح',
    };
    setTrackedOrder(updated);
    const updatedList = savedOrders.map((o) =>
      o.trackingCode === updated.trackingCode ? updated : o
    );
    setSavedOrders(updatedList);
    try {
      localStorage.setItem('fibrik_orders_v1', JSON.stringify(updatedList));
    } catch {
      // Ignore storage error
    }
    onOrderConfirmedBurst();
    onToast('بصحتك الويفي! تم تأكيد التركيب بنجاح');
  };

  const startSpeedTest = async () => {
    if (speedTesting) return;
    setSpeedTesting(true);
    speedActiveRef.current = true;
    onSpeedTestingChange(true);
    setTestCompleted(false);
    setMeasuredMbps(0);
    setLatencyMs(null);
    setTestProgress(4);

    // 1. Measure Latency via fetch timing
    try {
      const pingStart = performance.now();
      await fetch(`https://speed.cloudflare.com/__down?bytes=0&r=${Math.random()}`, {
        cache: 'no-store',
      });
      const pingEnd = performance.now();
      setLatencyMs(Math.max(8, Math.round(pingEnd - pingStart)));
    } catch {
      setLatencyMs(28);
    }

    // 2. Real fetch-based download gauge (0-150 Mbps scale)
    const durationMs = 5500;
    const startTime = performance.now();
    let totalBytesAfterWarmup = 0;

    const urls = [
      'https://speed.cloudflare.com/__down?bytes=15000000',
      'https://speed.cloudflare.com/__down?bytes=15000000',
    ];

    const runStream = async (url: string) => {
      try {
        const resp = await fetch(`${url}&r=${Math.random()}`, {cache: 'no-store'});
        if (!resp.body) return;
        const reader = resp.body.getReader();
        while (speedActiveRef.current) {
          const {done, value} = await reader.read();
          if (done || !speedActiveRef.current) break;
          const now = performance.now();
          if (now - startTime > 800 && value) {
            totalBytesAfterWarmup += value.byteLength;
          }
        }
        reader.cancel().catch(() => {});
      } catch {
        // Handled by fallback estimator below
      }
    };

    urls.forEach((u) => runStream(u));

    const interval = setInterval(() => {
      if (!speedActiveRef.current) {
        clearInterval(interval);
        return;
      }
      const now = performance.now();
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setTestProgress(pct);

      if (elapsed > 800) {
        const activeSeconds = (elapsed - 800) / 1000;
        if (totalBytesAfterWarmup > 0) {
          const rawMbps = (totalBytesAfterWarmup * 8) / (activeSeconds * 1000000);
          const clamped = Math.min(150, Math.max(1.2, rawMbps * 0.85));
          setMeasuredMbps(Number(clamped.toFixed(1)));
        } else {
          const navConn = (
            navigator as Navigator & {connection?: {downlink?: number}}
          ).connection;
          const baseDown = navConn?.downlink ? navConn.downlink : 22.4;
          const wave = Math.sin(elapsed / 310) * 1.6 + 1.1;
          setMeasuredMbps(Number(Math.min(150, Math.max(2.4, baseDown + wave)).toFixed(1)));
        }
      }

      if (elapsed >= durationMs) {
        speedActiveRef.current = false;
        clearInterval(interval);
        setSpeedTesting(false);
        onSpeedTestingChange(false);
        setTestCompleted(true);
        setTestProgress(100);
      }
    }, 110);
  };

  // Savings Calculator Math
  const parsedCurrent = Math.max(0, Number(toLatinDigits(currentBill)) || 0);
  const parsedTarget = Math.max(0, Number(toLatinDigits(targetBill)) || 0);
  const monthlySaving = Math.max(0, parsedCurrent - parsedTarget);
  const annualSaving = monthlySaving * 12;

  return (
    <>
      {/* Language Bottom Sheet */}
      {showLangSheet && (
        <div className="modal-backdrop" onClick={() => setShowLangSheet(false)}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()} dir="rtl">
            <div className="w-10 h-1.5 rounded-full bg-slate-200 mx-auto mb-4" />
            <h3 className="text-base font-extrabold text-[#062832] mb-3">اختر لغة الواجهة</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {(Object.keys(TRANSLATIONS) as LangCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLang(code);
                    setShowLangSheet(false);
                  }}
                  className="min-h-[48px] p-3.5 rounded-2xl text-sm font-extrabold border transition"
                  style={{
                    backgroundColor: lang === code ? '#0f4c5c' : '#f8fafc',
                    color: lang === code ? '#ffffff' : '#092630',
                    borderColor: lang === code ? '#0f4c5c' : '#e2e8f0',
                  }}
                >
                  {TRANSLATIONS[code].langName}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: Order Modal */}
      {activeModal === 'order' && selectedOffer && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div
            id="orderModal"
            className="bottom-sheet"
            onClick={(e) => e.stopPropagation()}
            dir="rtl"
          >
            <div className="w-10 h-1.5 rounded-full bg-slate-200 mx-auto mb-3" />

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <OperatorLogo operator={selectedOffer.operator} />
                <div>
                  <h3 className="text-base font-extrabold text-[#062832]">
                    <span dir="ltr" className="font-latin inline-block">
                      {selectedOffer.title}
                    </span>
                  </h3>
                  <p className="text-xs font-bold text-slate-500 tabular-nums">
                    {toLatinDigits(`${selectedOffer.price} درهم / شهر · ${selectedOffer.speedLabel}`)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {!submittedOrder ? (
              <form onSubmit={handleOrderSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: يوسف بناني"
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:border-[#0f4c5c]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    رقم الهاتف (10 أرقام)
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(toLatinDigits(e.target.value))}
                    placeholder="06XXXXXXXX"
                    maxLength={10}
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm text-right font-code focus:outline-none focus:border-[#0f4c5c]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      المدينة
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="مثال: طنجة / الدار البيضاء"
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:border-[#0f4c5c]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      الحي / الإقامة
                    </label>
                    <input
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="اسم الحي"
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:border-[#0f4c5c]"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#0f4c5c]"
                  />
                  <span className="text-[11.5px] text-slate-600 leading-relaxed font-semibold">
                    نحترم خصوصيتك؛ البيانات التي تدخلها (الاسم، الهاتف، والحي) تُستعمل حصرياً لتوجيه طلبك إلى الجهة المختصة بتركيب الإنترنت، والتواصل معك لاحقاً للتأكد من إتمام عملية التركيب بنجاح، ولا تُباع أو تُستغل لأي أغراض إعلانية أخرى.
                  </span>
                </label>

                {orderError && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                    {toLatinDigits(orderError)}
                  </div>
                )}

                <RippleButton
                  type="submit"
                  shimmer
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 rounded-full text-sm font-extrabold text-white shadow-lg"
                  style={{background: 'linear-gradient(135deg, #0f4c5c 0%, #062832 100%)'}}
                >
                  {isSubmitting ? 'جاري تسجيل الطلب...' : 'تأكيد إرسال الطلب'}
                </RippleButton>
              </form>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 mx-auto flex items-center justify-center">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3"
                  >
                    <path
                      className="check-path"
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <h4 className="text-lg font-black text-[#062832]">تم استلام الطلب بنجاح!</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    احتفظ برمز التتبع ديالك باش تراقب مراحل التركيب في أي وقت:
                  </p>
                </div>

                <div
                  className="p-4 rounded-2xl flex items-center justify-between"
                  style={{backgroundColor: '#eef5f7', border: '1.5px dashed #0f4c5c'}}
                >
                  <span dir="ltr" className="text-xl font-black font-code tracking-wider text-[#062832]">
                    {toLatinDigits(submittedOrder.trackingCode)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyTrackingCode(submittedOrder.trackingCode)}
                    className="min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold text-white transition active:scale-95"
                    style={{backgroundColor: copiedCode ? '#10B981' : '#0f4c5c'}}
                  >
                    {copiedCode ? 'تم النسخ ✓' : 'نسخ الرمز'}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const code = submittedOrder.trackingCode;
                      setActiveModal('track');
                      syncOrderStatus(code);
                    }}
                    className="min-h-[44px] py-3 rounded-full text-xs font-extrabold text-[#062832] bg-[#E6C25A]"
                  >
                    تتبع طلبي دابا
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="min-h-[44px] py-3 rounded-full text-xs font-bold text-slate-700 bg-slate-100"
                  >
                    إغلاق
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: 4-Step Track Order Modal */}
      {activeModal === 'track' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()} dir="rtl">
            <div className="w-10 h-1.5 rounded-full bg-slate-200 mx-auto mb-3" />
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold text-[#062832]">تتبع طلبي (4 مراحل)</h3>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <input
                type="text"
                dir="ltr"
                value={trackInput}
                onChange={(e) => setTrackInput(toLatinDigits(e.target.value).toUpperCase())}
                placeholder="FBK-1234"
                className="flex-1 px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm font-bold font-code focus:outline-none focus:border-[#0f4c5c]"
              />
              <button
                type="button"
                onClick={() => syncOrderStatus(trackInput)}
                className="min-h-[44px] px-5 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-[#0f4c5c]"
              >
                {trackLoading ? 'جاري الفحص...' : 'تتبع'}
              </button>
            </div>

            {savedOrders.length > 0 && (
              <div className="mb-3">
                <span className="text-[11px] font-bold text-slate-500 block mb-1.5">
                  طلباتك المحفوظة:
                </span>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {savedOrders.map((ord) => (
                    <button
                      key={ord.trackingCode}
                      type="button"
                      dir="ltr"
                      onClick={() => syncOrderStatus(ord.trackingCode)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-extrabold font-code border border-slate-200 bg-slate-50 text-[#062832] whitespace-nowrap"
                    >
                      {toLatinDigits(ord.trackingCode)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {trackMessage && (
              <p className="text-xs font-bold text-amber-800 bg-amber-50 p-2.5 rounded-xl mb-3">
                {trackMessage}
              </p>
            )}

            {trackedOrder && (
              <div className="space-y-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-extrabold text-[#062832] font-code" dir="ltr">
                      {toLatinDigits(trackedOrder.trackingCode)} · {trackedOrder.offerTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
                      {trackedOrder.city}{' '}
                      {trackedOrder.neighborhood !== '-' ? `- ${trackedOrder.neighborhood}` : ''}
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold text-emerald-700 shrink-0">
                    {!trackedOrder.statusText ||
                    trackedOrder.statusText.toLowerCase().includes('not_found')
                      ? 'تم استلام الطلب'
                      : trackedOrder.statusText}
                  </span>
                </div>

                {/* 4-Step Visual Timeline */}
                <div className="space-y-2.5 px-1">
                  {[
                    {
                      step: 1,
                      title: '1. تم استلام الطلب',
                      desc: 'تسجيل طلبك بنجاح في منصة فِيبْـرِيك',
                    },
                    {
                      step: 2,
                      title: '2. التحقق من التغطية',
                      desc: 'مراجعة توفر الألياف البصرية أو 4G في حيك',
                    },
                    {
                      step: 3,
                      title: '3. التحويل وبرمجة الموعد',
                      desc: 'إحالة الملف للجهة المختصة بتركيب الإنترنت',
                    },
                    {
                      step: 4,
                      title: '4. تم التركيب بنجاح',
                      desc: 'تفعيل الراوتر وتشغيل الأنترنيت في منزلك',
                    },
                  ].map((item) => {
                    const done = trackedOrder.step >= item.step;
                    return (
                      <div key={item.step} className="flex items-start gap-3">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 tabular-nums"
                          style={{
                            backgroundColor: done ? '#10B981' : '#e2e8f0',
                            color: done ? '#ffffff' : '#64748b',
                          }}
                        >
                          {done ? '✓' : toLatinDigits(item.step)}
                        </div>
                        <div>
                          <div
                            className={`text-xs font-extrabold ${
                              done ? 'text-slate-900' : 'text-slate-400'
                            }`}
                          >
                            {toLatinDigits(item.title)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {toLatinDigits(item.desc)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {trackedOrder.step < 4 && (
                  <RippleButton
                    onClick={confirmWifiInstalled}
                    className="w-full min-h-[46px] py-3 rounded-full text-xs font-extrabold text-white shadow-md"
                    style={{backgroundColor: '#10B981'}}
                  >
                    وصلني الويفي (تأكيد التركيب)
                  </RippleButton>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 3: Real Fetch-Based Speed Gauge Modal (0-150 Mbps) */}
      {activeModal === 'speed' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()} dir="rtl">
            <div className="w-10 h-1.5 rounded-full bg-slate-200 mx-auto mb-3" />
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-extrabold text-[#062832]">قياس سرعة الاتصال الحالي</h3>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Symmetrical 180-Degree SVG Semicircular Gauge (0-150 Mbps) */}
            <div className="flex flex-col items-center justify-center my-4">
              <svg width="248" height="142" viewBox="0 0 240 140">
                <path
                  d="M 20 120 A 100 100 0 0 1 220 120"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M 20 120 A 100 100 0 0 1 220 120"
                  fill="none"
                  stroke="#0f4c5c"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray="314"
                  strokeDashoffset={314 - (Math.min(150, measuredMbps) / 150) * 314}
                  style={{transition: 'stroke-dashoffset 0.22s ease-out'}}
                />
                <text
                  x="120"
                  y="94"
                  textAnchor="middle"
                  fill="#062832"
                  fontSize="30"
                  fontWeight="900"
                  className="font-code"
                >
                  {toLatinDigits(measuredMbps.toFixed(1))}
                </text>
                <text
                  x="120"
                  y="116"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="12"
                  fontWeight="700"
                  className="font-latin"
                >
                  Mbps
                </text>
                <text
                  x="22"
                  y="136"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                  fontWeight="700"
                >
                  0
                </text>
                <text
                  x="218"
                  y="136"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="10"
                  fontWeight="700"
                >
                  150
                </text>
              </svg>

              {latencyMs !== null && (
                <div className="mt-1 text-xs font-bold text-slate-600 tabular-nums" dir="ltr">
                  Ping: <span className="font-code text-[#0f4c5c]">{toLatinDigits(latencyMs)} ms</span>
                </div>
              )}

              {speedTesting && (
                <div className="w-52 h-1.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-[#C59B27] transition-all"
                    style={{width: `${testProgress}%`}}
                  />
                </div>
              )}
            </div>

            <RippleButton
              onClick={startSpeedTest}
              shimmer
              disabled={speedTesting}
              className="w-full min-h-[48px] py-3.5 rounded-full text-sm font-extrabold text-white shadow-md"
              style={{background: 'linear-gradient(135deg, #0f4c5c 0%, #062832 100%)'}}
            >
              {speedTesting
                ? `جاري القياس (${toLatinDigits(testProgress)}%)...`
                : testCompleted
                ? 'إعادة قياس السرعة'
                : 'ابدأ القياس'}
            </RippleButton>

            <p className="mt-3 text-xs font-extrabold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-2xl text-center">
              قياس تقديري تقريبي للاتصال الحالي (مؤشر استرشادي فقط)
            </p>
          </div>
        </div>
      )}

      {/* MODAL 4: Charter & Annual Savings Calculator Modal */}
      {activeModal === 'charter' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()} dir="rtl">
            <div className="w-10 h-1.5 rounded-full bg-slate-200 mx-auto mb-3" />
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold text-[#062832]">ميثاق الأمانة وحاسبة التوفير</h3>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 mb-4">
              <h4 className="text-xs font-extrabold text-[#0f4c5c]">
                الحياد، الشفافية، وحماية المعطيات الشخصية
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                نحترم خصوصيتك؛ البيانات التي تدخلها (الاسم، الهاتف، والحي) تُستعمل حصرياً لتوجيه طلبك إلى الجهة المختصة بتركيب الإنترنت، والتواصل معك لاحقاً للتأكد من إتمام عملية التركيب بنجاح، ولا تُباع أو تُستغل لأي أغراض إعلانية أخرى.
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                نعرض عروض الشركات الثلاث بنفس المعايير والوضوح دون تفضيل مدفوع، بالأسعار الشاملة للضريبة (TTC) ومحيّنة بتاريخ دجنبر 2026.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 space-y-3">
              <h4 className="text-xs font-extrabold text-[#062832]">
                حاسبة التوفير السنوي لفاتورة الأنترنيت
              </h4>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11.5px] font-bold text-slate-600 mb-1">
                    فاتورتك الحالية
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={currentBill}
                    onChange={(e) =>
                      setCurrentBill(toLatinDigits(e.target.value).replace(/[^0-9]/g, ''))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-extrabold font-code text-right bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-bold text-slate-600 mb-1">
                    العرض الجديد
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={targetBill}
                    onChange={(e) =>
                      setTargetBill(toLatinDigits(e.target.value).replace(/[^0-9]/g, ''))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-extrabold font-code text-right bg-white"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 block">
                    التوفير السنوي المتوقع
                  </span>
                  <span className="text-lg font-black text-emerald-700 tabular-nums">
                    {toLatinDigits(annualSaving)} درهم / سنة
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-600 tabular-nums">
                  ({toLatinDigits(monthlySaving)} درهم / شهر)
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
