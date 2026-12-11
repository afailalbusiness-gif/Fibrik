export type OperatorId = 'IAM' | 'inwi' | 'orange';
export type OfferCategory = 'home' | 'mobile';
export type LangCode = 'darija' | 'ar' | 'zgh' | 'fr';

export interface TelecomOffer {
  id: string;
  category: OfferCategory;
  tech: 'fibre' | '4g' | 'mobile';
  priceGroup: 'under200' | '249' | '349plus' | '49' | '99' | '149';
  operator: OperatorId;
  title: string;
  speedMbps: number;
  speedLabel: string;
  price: number;
  routerText: string;
  commitment: string;
  calls: string;
  badge: string;
  highlight: string;
}

export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzCWkdsXwjod42WrI9xkZTlNdd03HgliKBF3fWqMii33c0ywKSNXpQkQ2WfsTNSVNVRQw/exec';

export function toLatinDigits(input: string | number | null | undefined): string {
  if (input === null || input === undefined) return '';
  const str = String(input);
  const arabicIndic = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const easternArabic = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str
    .replace(/[٠-٩]/g, (d) => String(arabicIndic.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(easternArabic.indexOf(d)));
}

export const OFFERS_DATA: TelecomOffer[] = [
  // Home Wi-Fi: Box 4G (< 200 DH) — Balanced across all 3 operators
  {
    id: 'iam-mtbox-10',
    category: 'home',
    tech: '4g',
    priceGroup: 'under200',
    operator: 'IAM',
    title: 'MT Box 4G',
    speedMbps: 10,
    speedLabel: '10 Mbps',
    price: 149,
    routerText: 'حسب صيغة الاشتراك',
    commitment: 'حسب العرض',
    calls: 'أنترنيت منزلي عبر شبكة 4G',
    badge: 'Box 4G',
    highlight: 'حل عملي للتصفح اليومي والدراسة بلا أشغال تركيب.',
  },
  {
    id: 'inwi-darbox-12',
    category: 'home',
    tech: '4g',
    priceGroup: 'under200',
    operator: 'inwi',
    title: 'Dar Box 4G+',
    speedMbps: 12,
    speedLabel: '12 Mbps',
    price: 199,
    routerText: 'حسب صيغة الاشتراك',
    commitment: 'حسب العرض',
    calls: 'أنترنيت منزلي لاسلكي 4G+',
    badge: 'Box 4G',
    highlight: 'تركيب فوري، غير كيتوصل بالكهرباء كيخدم مباشرة.',
  },
  {
    id: 'orange-darbox-12',
    category: 'home',
    tech: '4g',
    priceGroup: 'under200',
    operator: 'orange',
    title: 'Dar Box 4G+',
    speedMbps: 12,
    speedLabel: '12 Mbps',
    price: 199,
    routerText: 'حسب صيغة الاشتراك',
    commitment: 'حسب العرض',
    calls: 'أنترنيت منزلي لاسلكي 4G+',
    badge: 'Box 4G',
    highlight: 'تشغيل سريع في الدار بلا كابلات أو حفر.',
  },

  // Home Wi-Fi: Fibre 20 Méga (249 DH) — Balanced across all 3 operators
  {
    id: 'iam-fibre-20',
    category: 'home',
    tech: 'fibre',
    priceGroup: '249',
    operator: 'IAM',
    title: 'Fibre 20 Méga',
    speedMbps: 20,
    speedLabel: '20 Mbps',
    price: 249,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت الوطني',
    badge: 'فايبر ضوئي',
    highlight: 'صبيب مستقر للعائلة، التلفزة HD، والعمل عن بعد.',
  },
  {
    id: 'inwi-fibre-20',
    category: 'home',
    tech: 'fibre',
    priceGroup: '249',
    operator: 'inwi',
    title: 'Fibre 20 Méga',
    speedMbps: 20,
    speedLabel: '20 Mbps',
    price: 249,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت والمحمول حسب العرض',
    badge: 'فايبر ضوئي',
    highlight: 'ألياف بصرية مستقرة للدار والدراسة ومشاهدة الفيديو.',
  },
  {
    id: 'orange-fibre-20',
    category: 'home',
    tech: 'fibre',
    priceGroup: '249',
    operator: 'orange',
    title: 'Fibre 20 Méga',
    speedMbps: 20,
    speedLabel: '20 Mbps',
    price: 249,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت الوطني',
    badge: 'فايبر ضوئي',
    highlight: 'صبيب متوازن للاستعمال اليومي المتعدد.',
  },

  // Home Wi-Fi: Fibre 50 Méga (349 DH) — Balanced across all 3 operators
  {
    id: 'iam-fibre-50',
    category: 'home',
    tech: 'fibre',
    priceGroup: '349plus',
    operator: 'IAM',
    title: 'Fibre 50 Méga',
    speedMbps: 50,
    speedLabel: '50 Mbps',
    price: 349,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات غير محدودة نحو الثابت',
    badge: 'فايبر ضوئي',
    highlight: 'ملائم لـ 4K، الاجتماعات عن بعد، وتحميل الملفات الكبيرة.',
  },
  {
    id: 'inwi-fibre-50',
    category: 'home',
    tech: 'fibre',
    priceGroup: '349plus',
    operator: 'inwi',
    title: 'Fibre 50 Méga',
    speedMbps: 50,
    speedLabel: '50 Mbps',
    price: 349,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت والمحمول',
    badge: 'فايبر ضوئي',
    highlight: 'أداء ثابت لأكثر من 6 أجهزة متصلة في نفس الوقت.',
  },
  {
    id: 'orange-fibre-50',
    category: 'home',
    tech: 'fibre',
    priceGroup: '349plus',
    operator: 'orange',
    title: 'Fibre 50 Méga',
    speedMbps: 50,
    speedLabel: '50 Mbps',
    price: 349,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت الوطني',
    badge: 'فايبر ضوئي',
    highlight: 'سرعة عالية للبث المباشر، الألعاب، والعمل من المنزل.',
  },

  // Home Wi-Fi: Fibre 100 Méga (449 DH) — Balanced across all 3 operators
  {
    id: 'iam-fibre-100',
    category: 'home',
    tech: 'fibre',
    priceGroup: '349plus',
    operator: 'IAM',
    title: 'Fibre 100 Méga',
    speedMbps: 100,
    speedLabel: '100 Mbps',
    price: 449,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت وساعات نحو المحمول',
    badge: 'فايبر ضوئي',
    highlight: 'أقصى سلاسة للعائلات الكبيرة وصناع المحتوى.',
  },
  {
    id: 'inwi-fibre-100',
    category: 'home',
    tech: 'fibre',
    priceGroup: '349plus',
    operator: 'inwi',
    title: 'Fibre 100 Méga',
    speedMbps: 100,
    speedLabel: '100 Mbps',
    price: 449,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت وساعات نحو المحمول',
    badge: 'فايبر ضوئي',
    highlight: 'صبيب فائق السرعة بدون تقطيع حتى في أوقات الذروة.',
  },
  {
    id: 'orange-fibre-100',
    category: 'home',
    tech: 'fibre',
    priceGroup: '349plus',
    operator: 'orange',
    title: 'Fibre 100 Méga',
    speedMbps: 100,
    speedLabel: '100 Mbps',
    price: 449,
    routerText: 'مشمول مع الالتزام',
    commitment: 'التزام 12 شهر',
    calls: 'مكالمات نحو الثابت وساعات نحو المحمول',
    badge: 'فايبر ضوئي',
    highlight: 'تجربة فائقة للعمل الاحترافي والبث بدقة 4K.',
  },

  // Mobile Plans (الباقات): 49 DH, 99 DH, 149 DH balanced across all 3 operators
  {
    id: 'inwi-mobile-49',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '49',
    operator: 'inwi',
    title: 'Forfait 11 Go + 1h',
    speedMbps: 40,
    speedLabel: '11 Go أنترنيت',
    price: 49,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '1 ساعة مكالمات + تواصل اجتماعي',
    badge: 'باقة 49 درهم',
    highlight: 'باقة اقتصادية للتواصل اليومي والتصفح المستمر.',
  },
  {
    id: 'orange-mobile-49',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '49',
    operator: 'orange',
    title: 'Forfait Yo 11 Go + 1h',
    speedMbps: 40,
    speedLabel: '11 Go أنترنيت',
    price: 49,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '1 ساعة مكالمات نحو كل الشبكات',
    badge: 'باقة 49 درهم',
    highlight: 'مرونة كاملة بلا التزام شهري طويل.',
  },
  {
    id: 'iam-mobile-49',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '49',
    operator: 'IAM',
    title: 'Forfait 11 Go + 1h',
    speedMbps: 40,
    speedLabel: '11 Go أنترنيت',
    price: 49,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '1 ساعة مكالمات وطنية',
    badge: 'باقة 49 درهم',
    highlight: 'تغطية وطنية شاملة للأنترنيت والمكالمات.',
  },
  {
    id: 'inwi-mobile-99',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '99',
    operator: 'inwi',
    title: 'Forfait 30 Go + 3h',
    speedMbps: 60,
    speedLabel: '30 Go أنترنيت',
    price: 99,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '3 ساعات مكالمات وطنية',
    badge: 'باقة 99 درهم',
    highlight: 'توازن عملي بين رصيد الأنترنيت وساعات الاتصال.',
  },
  {
    id: 'orange-mobile-99',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '99',
    operator: 'orange',
    title: 'Forfait Yo 30 Go + 3h',
    speedMbps: 60,
    speedLabel: '30 Go أنترنيت',
    price: 99,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '3 ساعات مكالمات نحو كل الشبكات',
    badge: 'باقة 99 درهم',
    highlight: 'أنترنيت سريع للفيديو والتنقل اليومي.',
  },
  {
    id: 'iam-mobile-99',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '99',
    operator: 'IAM',
    title: 'Forfait 25 Go + 3h',
    speedMbps: 60,
    speedLabel: '25 Go أنترنيت',
    price: 99,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '3 ساعات مكالمات وطنية',
    badge: 'باقة 99 درهم',
    highlight: 'استقرار عالي في المدن والمناطق الحضرية والقروية.',
  },
  {
    id: 'inwi-mobile-149',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '149',
    operator: 'inwi',
    title: 'Forfait 50 Go + 5h',
    speedMbps: 80,
    speedLabel: '50 Go أنترنيت',
    price: 149,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '5 ساعات مكالمات + دولي حسب العرض',
    badge: 'باقة 149 درهم',
    highlight: 'مناسبة للعمل المتنقل ومشاركة الأنترنيت.',
  },
  {
    id: 'orange-mobile-149',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '149',
    operator: 'orange',
    title: 'Forfait Yo 50 Go + 5h',
    speedMbps: 80,
    speedLabel: '50 Go أنترنيت',
    price: 149,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '5 ساعات مكالمات نحو كل الشبكات',
    badge: 'باقة 149 درهم',
    highlight: 'سعة كبيرة للاجتماعات والبث أثناء التنقل.',
  },
  {
    id: 'iam-mobile-149',
    category: 'mobile',
    tech: 'mobile',
    priceGroup: '149',
    operator: 'IAM',
    title: 'Forfait 50 Go + 5h',
    speedMbps: 80,
    speedLabel: '50 Go أنترنيت',
    price: 149,
    routerText: 'شريحة SIM / eSIM',
    commitment: 'بلا التزام',
    calls: '5 ساعات مكالمات وطنية ودولية',
    badge: 'باقة 149 درهم',
    highlight: 'رصيد وافر للاتصال المستمر في كل ربوع المملكة.',
  },
];

export interface TranslationPack {
  dir: 'rtl' | 'ltr';
  langName: string;
  brandName: string;
  tagline: string;
  tourLabel: string;
  tabHome: string;
  tabMobile: string;
  perMonth: string;
  orderBtn: string;
  shareBtn: string;
  compareTitle: string;
  advisorTitle: string;
  advisorQ1: string;
  advisorOpt1: string;
  advisorOpt2: string;
  advisorResultTitle: string;
  dockCompare: string;
  dockTrack: string;
  dockSpeed: string;
  dockCharter: string;
  footerDisclaimer: string;
}

export const TRANSLATIONS: Record<LangCode, TranslationPack> = {
  darija: {
    dir: 'rtl',
    langName: 'الدارجة',
    brandName: 'فِيبْـرِيك',
    tagline: 'قارن واختار، ودخّل الويفي للدار!',
    tourLabel: 'دليل التطبيق',
    tabHome: 'الويفي',
    tabMobile: 'الباقات',
    perMonth: 'درهم / شهر',
    orderBtn: 'اطلب العرض دابا',
    shareBtn: 'مشاركة',
    compareTitle: 'مقارنة سريعة للسرعات',
    advisorTitle: 'المستشار الذكي لاختيار العرض الأنسب',
    advisorQ1: '1. ما هو الاستعمال اليومي الغالب في المنزل؟',
    advisorOpt1: 'تصفح، بودكاست، وفيديوهات تعليمية خفيفة',
    advisorOpt2: 'دراسة أو عمل عن بعد ومكالمات فيديو متعددة',
    advisorResultTitle: 'العروض المناسبة لهاد الاستعمال:',
    dockCompare: 'المقارنة',
    dockTrack: 'تتبع طلبي',
    dockSpeed: 'قياس السرعة',
    dockCharter: 'ميثاق الأمانة',
    footerDisclaimer:
      'الأسعار المعلنة شاملة للضريبة (TTC) ومحيّنة بتاريخ دجنبر 2026 وقد تتغير حسب العروض الترويجية لكل شركة. فِيبْـرِيك منصة مستقلة للمقارنة والتوجيه.',
  },
  ar: {
    dir: 'rtl',
    langName: 'العربية',
    brandName: 'فِيبْـرِيك',
    tagline: 'قارن واختار، ودخّل الويفي للدار!',
    tourLabel: 'دليل التطبيق',
    tabHome: 'الويفي',
    tabMobile: 'الباقات',
    perMonth: 'درهم / شهر',
    orderBtn: 'اطلب العرض دابا',
    shareBtn: 'مشاركة',
    compareTitle: 'مقارنة سريعة للسرعات',
    advisorTitle: 'المستشار الذكي لاختيار الباقة المناسبة',
    advisorQ1: '1. ما هو الاستعمال اليومي الغالب في المنزل؟',
    advisorOpt1: 'تصفح، بودكاست، وفيديوهات تعليمية خفيفة',
    advisorOpt2: 'دراسة أو عمل عن بعد ومكالمات فيديو متعددة',
    advisorResultTitle: 'العروض المقترحة لاستخدامك:',
    dockCompare: 'المقارنة',
    dockTrack: 'تتبع طلبي',
    dockSpeed: 'قياس السرعة',
    dockCharter: 'ميثاق الأمانة',
    footerDisclaimer:
      'الأسعار المعلنة شاملة للضريبة (TTC) ومحيّنة بتاريخ دجنبر 2026 وقد تتغير حسب العروض الترويجية لكل شركة. فِيبْـرِيك منصة مستقلة للمقارنة والتوجيه.',
  },
  zgh: {
    dir: 'ltr',
    langName: 'ⵜⴰⵎⴰⵣⵉⵖⵜ',
    brandName: 'فِيبْـرِيك',
    tagline: 'قارن واختار، ودخّل الويفي للدار!',
    tourLabel: 'دليل التطبيق',
    tabHome: 'ⵡⵉⴼⵉ',
    tabMobile: 'ⵉⵙⵓⵎⴰⵔ',
    perMonth: 'درهم / شهر',
    orderBtn: 'اطلب العرض دابا',
    shareBtn: 'ⴱⴹⵓ',
    compareTitle: 'ⴰⵙⵎⵣⴰⵣⵡⴰⵔ ⵏ ⵜⵣⵣⵍⴰ',
    advisorTitle: 'ⴰⵎⵛⵉⵡⵕ ⴰⵎⵉⵖⵉⵙ',
    advisorQ1: '1. ما هو الاستعمال اليومي الغالب في المنزل؟',
    advisorOpt1: 'تصفح، بودكاست، وفيديوهات تعليمية خفيفة',
    advisorOpt2: 'دراسة أو عمل عن بعد ومكالمات فيديو متعددة',
    advisorResultTitle: 'ⵜⵉⵙⵓⵎⴰⵔ ⵉⵀⵢⵢⴰⵏ:',
    dockCompare: 'المقارنة',
    dockTrack: 'تتبع طلبي',
    dockSpeed: 'قياس السرعة',
    dockCharter: 'ميثاق الأمانة',
    footerDisclaimer:
      'الأسعار المعلنة شاملة للضريبة (TTC) ومحيّنة بتاريخ دجنبر 2026 وقد تتغير حسب العروض الترويجية لكل شركة. فِيبْـرِيك منصة مستقلة للمقارنة والتوجيه.',
  },
  fr: {
    dir: 'ltr',
    langName: 'Français',
    brandName: 'فِيبْـرِيك',
    tagline: 'قارن واختار، ودخّل الويفي للدار!',
    tourLabel: 'Guide',
    tabHome: 'Wi-Fi & Fibre',
    tabMobile: 'Forfaits',
    perMonth: 'درهم / شهر',
    orderBtn: 'اطلب العرض دابا',
    shareBtn: 'Partager',
    compareTitle: 'Comparateur rapide de débits',
    advisorTitle: 'Conseiller intelligent',
    advisorQ1: '1. ما هو الاستعمال اليومي الغالب في المنزل؟',
    advisorOpt1: 'تصفح، بودكاست، وفيديوهات تعليمية خفيفة',
    advisorOpt2: 'دراسة أو عمل عن بعد ومكالمات فيديو متعددة',
    advisorResultTitle: 'Offres adaptées à cet usage :',
    dockCompare: 'Comparer',
    dockTrack: 'Suivi',
    dockSpeed: 'Débit',
    dockCharter: 'Charte',
    footerDisclaimer:
      'الأسعار المعلنة شاملة للضريبة (TTC) ومحيّنة بتاريخ دجنبر 2026 وقد تتغير حسب العروض الترويجية لكل شركة. فِيبْـرِيك منصة مستقلة للمقارنة والتوجيه.',
  },
};
