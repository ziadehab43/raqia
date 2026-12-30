import type {
  CategoryItem,
  ColorId,
  ColorVariant,
  FaqItem,
  Product,
  ReviewItem,
  StoreSettings,
} from '../types';

export const BRAND_CONFIG = {
  name: 'RAQIA',
  nameAr: 'راقية',
  defaultWhatsappNumber: '201043142069',
  defaultInstagramUrl: 'https://www.instagram.com/raqya9394?cnvx=MXN2d215endweHRsdA==',
  defaultTiktokUrl: 'https://vm.tiktok.com/ZS9mPYBQpmS2c-4WPMf/',
  shippingFeeNoteAr: 'شحن سريع لجميع المحافظات خلال 2-4 أيام عمل',
  shippingFeeNoteEn: 'Fast shipping to all Egyptian governorates in 2-4 business days',
};

export const COLOR_VARIANTS: Record<ColorId, ColorVariant> = {
  gold: {
    id: 'gold',
    nameAr: 'ذهبي',
    nameEn: 'Gold',
    hex: '#C5A059',
  },
  silver: {
    id: 'silver',
    nameAr: 'فضي',
    nameEn: 'Silver',
    hex: '#C8C9CE',
  },
  'rose-gold': {
    id: 'rose-gold',
    nameAr: 'روز جولد',
    nameEn: 'Rose Gold',
    hex: '#D4A190',
  },
};

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: 'rings', nameAr: 'خواتم', nameEn: 'Rings', order: 1 },
  { id: 'necklaces', nameAr: 'سلاسل', nameEn: 'Necklaces', order: 2 },
  { id: 'bracelets', nameAr: 'أساور', nameEn: 'Bracelets', order: 3 },
  { id: 'anklets', nameAr: 'خلخال', nameEn: 'Anklets', order: 4 },
  { id: 'sets', nameAr: 'أطقم', nameEn: 'Sets', order: 5 },
];

export interface GovernorateInfo {
  id: string;
  ar: string;
  en: string;
  defaultShipping: number;
}

/**
 * All 27 Egyptian governorates with pre-configured shipping rates from Alexandria.
 */
export const GOVERNORATES: GovernorateInfo[] = [
  { id: 'alexandria', ar: 'الإسكندرية', en: 'Alexandria', defaultShipping: 50 },
  { id: 'beheira', ar: 'البحيرة', en: 'Beheira', defaultShipping: 65 },
  { id: 'cairo', ar: 'القاهرة', en: 'Cairo', defaultShipping: 75 },
  { id: 'giza', ar: 'الجيزة', en: 'Giza', defaultShipping: 75 },
  { id: 'dakahlia', ar: 'الدقهلية', en: 'Dakahlia', defaultShipping: 75 },
  { id: 'gharbia', ar: 'الغربية', en: 'Gharbia', defaultShipping: 75 },
  { id: 'sharqia', ar: 'الشرقية', en: 'Sharqia', defaultShipping: 75 },
  { id: 'monufia', ar: 'المنوفية', en: 'Monufia', defaultShipping: 75 },
  { id: 'qalyubia', ar: 'القليوبية', en: 'Qalyubia', defaultShipping: 75 },
  { id: 'kafr-el-sheikh', ar: 'كفر الشيخ', en: 'Kafr El-Sheikh', defaultShipping: 75 },
  { id: 'damietta', ar: 'دمياط', en: 'Damietta', defaultShipping: 75 },
  { id: 'ismailia', ar: 'الإسماعيلية', en: 'Ismailia', defaultShipping: 85 },
  { id: 'port-said', ar: 'بورسعيد', en: 'Port Said', defaultShipping: 85 },
  { id: 'suez', ar: 'السويس', en: 'Suez', defaultShipping: 85 },
  { id: 'matrouh', ar: 'مطروح', en: 'Matrouh', defaultShipping: 85 },
  { id: 'faiyum', ar: 'الفيوم', en: 'Faiyum', defaultShipping: 95 },
  { id: 'beni-suef', ar: 'بني سويف', en: 'Beni Suef', defaultShipping: 95 },
  { id: 'minya', ar: 'المنيا', en: 'Minya', defaultShipping: 95 },
  { id: 'asyut', ar: 'أسيوط', en: 'Asyut', defaultShipping: 95 },
  { id: 'sohag', ar: 'سوهاج', en: 'Sohag', defaultShipping: 95 },
  { id: 'qena', ar: 'قنا', en: 'Qena', defaultShipping: 95 },
  { id: 'luxor', ar: 'الأقصر', en: 'Luxor', defaultShipping: 95 },
  { id: 'aswan', ar: 'أسوان', en: 'Aswan', defaultShipping: 95 },
  { id: 'red-sea', ar: 'البحر الأحمر', en: 'Red Sea', defaultShipping: 110 },
  { id: 'south-sinai', ar: 'جنوب سيناء', en: 'South Sinai', defaultShipping: 110 },
  { id: 'north-sinai', ar: 'شمال سيناء', en: 'North Sinai', defaultShipping: 110 },
  { id: 'new-valley', ar: 'الوادي الجديد', en: 'New Valley', defaultShipping: 110 },
];

export const DEFAULT_SHIPPING_RATES: Record<string, number> = GOVERNORATES.reduce(
  (acc, gov) => {
    acc[gov.ar] = gov.defaultShipping;
    return acc;
  },
  {} as Record<string, number>
);

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  whatsappNumber: BRAND_CONFIG.defaultWhatsappNumber,
  instagramUrl: BRAND_CONFIG.defaultInstagramUrl,
  tiktokUrl: BRAND_CONFIG.defaultTiktokUrl,
  promoBannerAr: 'استانلس ستيل أصلي ضد الماء والصدأ | شحن سريع لجميع المحافظات',
  promoBannerEn: 'Genuine Waterproof & Tarnish-Free Stainless Steel | Fast Nationwide Shipping',
  shippingRates: DEFAULT_SHIPPING_RATES,
};

export const HERO_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85';

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'raqia-ring-01',
    nameAr: 'خاتم سوليتير أوريليا الفاخر',
    nameEn: 'Aurelia Solitaire Ring',
    category: 'rings',
    price: 280,
    oldPrice: 360,
    discountPercentage: 22,
    badge: 'bestseller',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'خاتم أنيق بتصميم سوليتير كلاسيكي مرصّع بفص زيركون عالي البريق، مصنوع من الاستانلس ستيل 316L المقاوم للماء والعطور.',
    descriptionEn:
      'A classic solitaire ring set with a high-brilliance zirconia stone, crafted from waterproof and perfume-resistant 316L stainless steel.',
    specsAr: ['استانلس ستيل 316L أصلي', 'طلاء ذهب 18 قيراط بتقنية PVD', 'ضد الماء والصدأ', 'آمن على البشرة الحساسة'],
    specsEn: ['Genuine 316L Stainless Steel', '18K Gold PVD Coating', 'Waterproof & Tarnish-Free', 'Hypoallergenic'],
    colors: ['gold', 'silver', 'rose-gold'],
    inStock: true,
    createdAt: 1700000001000,
  },
  {
    id: 'raqia-necklace-01',
    nameAr: 'سلسلة سيلين متعددة الطبقات',
    nameEn: 'Celine Layered Necklace',
    category: 'necklaces',
    price: 420,
    oldPrice: 520,
    discountPercentage: 19,
    badge: 'bestseller',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'سلسلة ناعمة تمنحك إطلالة ملكية راقية في السهرات والخروجات اليومية، لا يتغير لونها مع الاستخدام المستمر أو المياه.',
    descriptionEn:
      'A delicate layered necklace delivering effortless elegance for both everyday wear and evening looks without fading.',
    specsAr: ['استانلس ستيل طبي 316L', 'طول قابل للتعديل 42-47 سم', 'قفل متين مقاوم للانزلاق', 'مقاوم للتعرق والماء'],
    specsEn: ['Medical-grade 316L Steel', 'Adjustable 42-47 cm length', 'Secure lobster clasp', 'Sweat & water resistant'],
    colors: ['gold', 'silver', 'rose-gold'],
    inStock: true,
    createdAt: 1700000002000,
  },
  {
    id: 'raqia-bracelet-01',
    nameAr: 'سوار لوميار الساحر',
    nameEn: 'Lumiere Sculpted Bracelet',
    category: 'bracelets',
    price: 380,
    oldPrice: 460,
    discountPercentage: 17,
    badge: 'bestseller',
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'سوار مصمم بدقة عالية مع لمعة ذهبية ناعمة يضيف لمسة أنوثة فاخرة على معصمك بمفرده أو مع ساعتك المفضلة.',
    descriptionEn:
      'Precision-crafted bracelet with a satin-mirror luster designed to elevate your wrist solo or stacked beside your watch.',
    specsAr: ['استانلس ستيل 316L مقاوم للخدش', 'طلاء حراري ثابت اللون', 'قفل أمان مخفي', 'مقاس قياسي مريح'],
    specsEn: ['Scratch-resistant 316L steel', 'Heat-bonded lasting finish', 'Hidden safety clasp', 'Universal comfortable fit'],
    colors: ['gold', 'silver', 'rose-gold'],
    inStock: true,
    createdAt: 1700000003000,
  },
  {
    id: 'raqia-anklet-01',
    nameAr: 'خلخال سولارا الذهبي الناعم',
    nameEn: 'Solara Delicate Anklet',
    category: 'anklets',
    price: 240,
    oldPrice: 300,
    discountPercentage: 20,
    badge: 'new',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'خلخال رقيق بلمسة أنثوية ناعمة مقاوم تماماً للمياه والرمل والبحر، مثالي لإطلالات الصيف والخروجات اليومية.',
    descriptionEn:
      'Graceful waterproof anklet crafted to withstand water and beach days while keeping its mirror-gold shimmer.',
    specsAr: ['استانلس ستيل 316L ضد الماء والبحر', 'طول قابل للتعديل 22-27 سم', 'خفيف ومريح طوال اليوم', 'ضمان ثبات اللون'],
    specsEn: ['Beach & water resistant 316L steel', 'Adjustable 22-27 cm length', 'Featherlight everyday wear', 'Color-fast guarantee'],
    colors: ['gold', 'silver', 'rose-gold'],
    inStock: true,
    createdAt: 1700000004000,
  },
  {
    id: 'raqia-ring-02',
    nameAr: 'خاتم رويال إترنيتي الماسي',
    nameEn: 'Royal Eternity Band',
    category: 'rings',
    price: 310,
    badge: 'new',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'خاتم إترنيتي رقيق مرصّع بالكامل ببريق كريستالي ساحر، مثالي للتنسيق مع خواتم أخرى أو كهدية تعبّر عن الفخامة.',
    descriptionEn:
      'Delicate full-band ring sparkling with micro-set crystals—ideal for stacking or gifting someone special.',
    specsAr: ['استانلس ستيل 316L أصلي', 'فصوص زيركون مثبتة بإحكام', 'لا يسبب اخضرار الجلد', 'ضمان ثبات اللون'],
    specsEn: ['Genuine 316L steel', 'Secure micro-prong setting', 'Zero skin discoloration', 'Color-fast guarantee'],
    colors: ['gold', 'silver', 'rose-gold'],
    inStock: true,
    createdAt: 1700000005000,
  },
  {
    id: 'raqia-set-01',
    nameAr: 'طقم أوبالين المتكامل (سلسلة + حلق)',
    nameEn: 'Opaline Royal Duo Set',
    category: 'sets',
    price: 690,
    oldPrice: 850,
    discountPercentage: 19,
    badge: 'bestseller',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'طقم فاخر متكامل يضم سلسلة ناعمة وحلق مطابق في علبة هدايا برغندية مخملية، الخيار الأول للمناسبات والهدايا.',
    descriptionEn:
      'A curated statement set pairing a luminous necklace and matching earrings, presented in a velvet burgundy gift box.',
    specsAr: ['سلسلة وقلادة مع حلق مطابق', 'استانلس ستيل 316L ضد الماء', 'تغليف هدايا فاخر مجاناً', 'توفير 160 ج.م على الطقم'],
    specsEn: ['Necklace & matching earrings', 'Waterproof 316L stainless steel', 'Free luxury gift wrapping', 'Save 160 EGP on bundle'],
    colors: ['gold', 'silver'],
    inStock: true,
    createdAt: 1700000006000,
  },
  {
    id: 'raqia-anklet-02',
    nameAr: 'خلخال لؤلؤ فاليريا الرقيق',
    nameEn: 'Valeria Pearl Anklet',
    category: 'anklets',
    price: 270,
    badge: 'new',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'خلخال مزين بلمسات لؤلؤ ناعمة ولمعة ذهبية دافئة يبرز جمال إطلالتك في كل خطوة.',
    descriptionEn:
      'Refined pearl-accented anklet blending luminous sheen with warm gold links for effortless poise.',
    specsAr: ['استانلس ستيل خالي من النيكل', 'مقاوم للماء والرطوبة', 'قفل متين وسهل الإغلاق', 'يصل في علبة راقية'],
    specsEn: ['Nickel-free stainless steel', 'Moisture resistant', 'Durable easy clasp', 'Luxury gift box included'],
    colors: ['gold', 'rose-gold'],
    inStock: true,
    createdAt: 1700000007000,
  },
  {
    id: 'raqia-necklace-02',
    nameAr: 'سلسلة كلاسيك إليجانت بتعليقة',
    nameEn: 'Classic Elegant Pendant',
    category: 'necklaces',
    price: 390,
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'قلادة رقيقة بتعليقة هندسية فاخرة تمنحك توهجاً هادئاً وتنسجم بسهولة مع جميع ألوان الملابس.',
    descriptionEn:
      'Graceful pendant necklace adding a quiet golden glow that pairs harmoniously with any wardrobe palette.',
    specsAr: ['استانلس ستيل 316L أصلي', 'سلسلة رفيعة مقاومة للتشابك', 'طلاء ذهب 18K بتقنية PVD', 'مناسب للارتداء اليومي'],
    specsEn: ['Genuine 316L steel', 'Tangle-free delicate chain', '18K gold PVD finish', 'Built for everyday wear'],
    colors: ['gold', 'rose-gold'],
    inStock: true,
    createdAt: 1700000008000,
  },
  {
    id: 'raqia-bracelet-02',
    nameAr: 'سوار كارما كاف المفتوح',
    nameEn: 'Karma Open Cuff Bracelet',
    category: 'bracelets',
    price: 350,
    badge: 'new',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'سوار مفتوح بتصميم عصري فاخر سهل الضبط على جميع مقاسات المعصم، مصقول بعناية فائقة لإبراز فخامة الذهب.',
    descriptionEn:
      'Contemporary open cuff bracelet with effortless sizing flexibility and hand-buffed radiant surfaces.',
    specsAr: ['قابل للتعديل الخفيف ليناسب الجميع', 'مقاوم للصدأ والتقشير', 'ملمس ناعم على البشرة', 'تصميم إيطالي عصري'],
    specsEn: ['Gently adjustable open fit', 'Rust & peel resistant', 'Silky inner comfort edge', 'Italian-inspired silhouette'],
    colors: ['gold', 'silver', 'rose-gold'],
    inStock: true,
    createdAt: 1700000009000,
  },
  {
    id: 'raqia-necklace-03',
    nameAr: 'سلسلة بيلا تشين الجريئة',
    nameEn: 'Bella Link Chain',
    category: 'necklaces',
    price: 440,
    image: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'سلسلة حلقات مترابطة بتصميم جريء وأنيق تعكس الفخامة العصرية، يمكنك ارتداؤها بمفردها كقطعة رئيسية بارزة.',
    descriptionEn:
      'Bold yet graceful link chain sculpted for modern luxury—stunning worn solo as your signature focal piece.',
    specsAr: ['استانلس ستيل 316L ثقيل وفاخر', 'حلقات مصقولة ضد الخدش', 'قفل قوي سهل الاستخدام', 'مقاوم تماماً للماء'],
    specsEn: ['Substantial 316L steel links', 'Scratch-resistant polish', 'Easy-grip durable clasp', '100% waterproof'],
    colors: ['gold', 'silver'],
    inStock: true,
    createdAt: 1700000010000,
  },
  {
    id: 'raqia-ring-03',
    nameAr: 'خاتم سيرينا المجدول الفاخر',
    nameEn: 'Serena Twisted Gold Ring',
    category: 'rings',
    price: 265,
    oldPrice: 320,
    discountPercentage: 17,
    badge: 'sale',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'خاتم أنيق بتفاصيل مجدولة عاكسة للضوء يمنح يدك إطلالة فاخرة ومميزة، مقاوم تماماً للماء والصدأ.',
    descriptionEn:
      'Light-catching twisted gold ring crafted for everyday shine—waterproof and hypoallergenic.',
    specsAr: ['استانلس ستيل 316L أصلي', 'لا يسبب أي حساسية', 'ضد الماء والعطور', 'متاح بمقاسات مريحة'],
    specsEn: ['Genuine 316L steel', 'Hypoallergenic finish', 'Water & perfume proof', 'Comfortable everyday fit'],
    colors: ['gold', 'rose-gold'],
    inStock: true,
    createdAt: 1700000011000,
  },
  {
    id: 'raqia-set-02',
    nameAr: 'طقم راقية سيجنتشر للهدايا',
    nameEn: 'RAQIA Signature Gift Set',
    category: 'sets',
    price: 890,
    oldPrice: 1120,
    discountPercentage: 21,
    badge: 'new',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80',
    descriptionAr:
      'الطقم الأيقوني من RAQIA يجمع بين الأناقة الملكية والقيمة الاستثنائية، يصلك مع علبة فاخرة وكارت إهداء مجاني.',
    descriptionEn:
      'Our flagship RAQIA gift suite combining royal warmth and lasting craft—complete with luxury box and gift card.',
    specsAr: ['3 قطع متناسقة (سلسلة + سوار + خلخال)', 'استانلس ستيل 316L ضد الماء', 'كارت إهداء وتغليف مخملي مجاناً', 'أفضل قيمة كهدية فاخرة'],
    specsEn: ['3-piece suite (Necklace, Bracelet, Anklet)', 'Waterproof 316L steel', 'Free velvet box & gift card', 'Best luxury gift value'],
    colors: ['gold', 'rose-gold'],
    inStock: true,
    createdAt: 1700000012000,
  },
];

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    nameAr: 'مريم أحمد',
    nameEn: 'Mariam Ahmed',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    rating: 5,
    commentAr: 'بجد الخامة فوق التوقع! لابسة السلسلة والخاتم بقالي شهرين بغسل بيهم إيدي ومفيش أي تغيير في اللون ولا لمعة.',
    commentEn: 'Quality exceeded my expectations! Wearing the necklace and ring daily for two months with zero fading.',
    productAr: 'سلسلة سيلين متعددة الطبقات',
    productEn: 'Celine Layered Necklace',
    createdAt: 1700000001000,
  },
  {
    id: 'rev-2',
    nameAr: 'ندى الشافعي',
    nameEn: 'Nada El-Shafei',
    cityAr: 'الإسكندرية',
    cityEn: 'Alexandria',
    rating: 5,
    commentAr: 'التغليف شيك جداً كأنك جايبة هدية من براند عالمي. طلبت طقم أوبالين لعيد ميلاد أختي وانبهرت بيه.',
    commentEn: 'Packaging feels genuinely high-end. Ordered the Opaline set for my sister’s birthday and she adored it.',
    productAr: 'طقم أوبالين المتكامل',
    productEn: 'Opaline Royal Duo Set',
    createdAt: 1700000002000,
  },
  {
    id: 'rev-3',
    nameAr: 'سلمى مصطفى',
    nameEn: 'Salma Mostafa',
    cityAr: 'الجيزة',
    cityEn: 'Giza',
    rating: 5,
    commentAr: 'عندي حساسية شديدة من الإكسسوارات العادية، بس قطع RAQIA مريحة جداً ومسببتش أي التهاب نهائي.',
    commentEn: 'I have very sensitive skin, yet RAQIA pieces feel featherlight with zero irritation all day.',
    productAr: 'خلخال لؤلؤ فاليريا الرقيق',
    productEn: 'Valeria Pearl Anklet',
    createdAt: 1700000003000,
  },
  {
    id: 'rev-4',
    nameAr: 'ياسمين كمال',
    nameEn: 'Yasmine Kamal',
    cityAr: 'الدقهلية',
    cityEn: 'Dakahlia',
    rating: 5,
    commentAr: 'الطلب عبر واتساب كان سلس جداً والرد سريع، والأوردر وصلني تاني يوم بالظبط بنفس الصورة وأحلى كمان.',
    commentEn: 'WhatsApp ordering was effortless and super responsive. Arrived next day looking even better in person.',
    productAr: 'سوار لوميار الساحر',
    productEn: 'Lumiere Sculpted Bracelet',
    createdAt: 1700000004000,
  },
  {
    id: 'rev-5',
    nameAr: 'روان حسن',
    nameEn: 'Rawan Hassan',
    cityAr: 'الغربية',
    cityEn: 'Gharbia',
    rating: 5,
    commentAr: 'لمعة الذهب راقية وهادية مش صفرا ومبتذلة، والخاتم السوليتير شكله تحفة في الإيد.',
    commentEn: 'The champagne gold tone is subtle and chic—never brassy. The solitaire ring looks stunning on.',
    productAr: 'خاتم سوليتير أوريليا الفاخر',
    productEn: 'Aurelia Solitaire Ring',
    createdAt: 1700000005000,
  },
  {
    id: 'rev-6',
    nameAr: 'هاجر عبد الرحمن',
    nameEn: 'Hagar Abdelrahman',
    cityAr: 'الإسكندرية',
    cityEn: 'Alexandria',
    rating: 5,
    commentAr: 'تاني مرة أطلب من RAQIA ومش الأخيرة بإذن الله. التزام في المواعيد وخامات تستاهل كل جنيه.',
    commentEn: 'My second order from RAQIA and definitely not the last. Punctual delivery and truly worthwhile craft.',
    productAr: 'طقم راقية سيجنتشر للهدايا',
    productEn: 'RAQIA Signature Gift Set',
    createdAt: 1700000006000,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    questionAr: 'هل الإكسسوارات ضد الماء فعلاً ولا يتغير لونها؟',
    questionEn: 'Are the pieces truly waterproof and tarnish-free?',
    answerAr:
      'نعم! جميع قطع RAQIA مصنوعة من الاستانلس ستيل الأصلي 316L المطلي بتقنية PVD عالية الثبات، مما يجعلها مقاومة للماء والصدأ والتعرق ولا يتغير لونها مع الاستخدام اليومي.',
    answerEn:
      'Yes! Every RAQIA piece is crafted from genuine 316L stainless steel with high-durability PVD plating, making it waterproof, sweat-resistant, and tarnish-free for daily wear.',
  },
  {
    id: 'faq-2',
    questionAr: 'كم مدة التوصيل والشحن داخل مصر؟',
    questionEn: 'How long does shipping take within Egypt?',
    answerAr:
      'يتم الشحن من الإسكندرية لجميع محافظات مصر خلال 24 إلى 48 ساعة للإسكندرية والبحيرة، و2 إلى 4 أيام عمل لباقي المحافظات، مع إمكانية المعاينة قبل الاستلام.',
    answerEn:
      'Orders ship from Alexandria within 24–48 hours for Alexandria and Beheira, and 2–4 business days across all other Egyptian governorates, with inspection allowed upon delivery.',
  },
  {
    id: 'faq-3',
    questionAr: 'هل المنتجات آمنة على البشرة الحساسة؟',
    questionEn: 'Is it safe for sensitive skin?',
    answerAr:
      'بالتأكيد. الاستانلس ستيل 316L خامة طبية خالية من النيكل والرصاص، لذا فهي آمنة تماماً ولا تسبب أي احمرار أو تحسس أو اخضرار للجلد.',
    answerEn:
      'Absolutely. Surgical-grade 316L stainless steel is nickel-free and lead-free, so it causes zero irritation or skin discoloration.',
  },
  {
    id: 'faq-4',
    questionAr: 'ما هي سياسة الاستبدال والاسترجاع؟',
    questionEn: 'What is your exchange and return policy?',
    answerAr:
      'نوفر لك إمكانية الاستبدال أو الاسترجاع خلال 14 يوماً من تاريخ الاستلام بشرط أن يكون المنتج في حالته الأصلية وتغليفه الفاخر غير مستخدم.',
    answerEn:
      'We accept exchanges and returns within 14 days of delivery, provided the jewelry remains unused in its original luxury packaging.',
  },
  {
    id: 'faq-5',
    questionAr: 'كيف أؤكد طلبي وما هي طرق الدفع؟',
    questionEn: 'How do I confirm my order and pay?',
    answerAr:
      'بمجرد اختيار المحافظة والضغط على "إتمام الطلب عبر واتساب"، تُفتح محادثة جاهزة بتفاصيل طلبك ومصاريف الشحن والإجمالي النهائي. نقبل الدفع عند الاستلام أو فودافون كاش / إنستاباي.',
    answerEn:
      'Select your governorate and tap "Complete Order via WhatsApp" to open a pre-filled chat with your items, shipping fee, and grand total. We accept Cash on Delivery, Vodafone Cash, and InstaPay.',
  },
];
