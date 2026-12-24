import fs from 'node:fs';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';

function loadEnv() {
  const env = {};
  const p = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(p)) return env;
  for (const rawLine of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;
    const eq = line.indexOf('=');
    const k = line.slice(0, eq).trim();
    let v = line.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    env[k] = v;
  }
  return env;
}

const env = loadEnv();
const dbUrl = env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL_UNPOOLED || env.DATABASE_URL || process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('Missing DATABASE_URL / DATABASE_URL_UNPOOLED');
  process.exit(1);
}

const sql = neon(dbUrl);

const CATEGORIES = [
  { key: 'cattle', name_ar: 'الأبقار والعجول', name_en: 'Cattle & Calves', icon: 'Beef', sort_order: 1 },
  { key: 'sheep', name_ar: 'الأغنام والخرفان', name_en: 'Sheep & Rams', icon: 'Sparkles', sort_order: 2 },
  { key: 'goats', name_ar: 'الماعز والتيوس', name_en: 'Goats & Bucks', icon: 'Leaf', sort_order: 3 },
  { key: 'udhiyah', name_ar: 'الأضاحي والعقائق', name_en: 'Udhiyah & Aqeeqah', icon: 'Award', sort_order: 4 },
  { key: 'mandi_restaurants', name_ar: 'توريد مطاعم المندي', name_en: 'Mandi & Catering Supply', icon: 'Flame', sort_order: 5 },
  { key: 'wholesale_bulk', name_ar: 'شحنات الجملة والتجار', name_en: 'Wholesale & Bulk Trade', icon: 'Truck', sort_order: 6 },
];

const SEED_PRODUCTS = [
  {
    id: 'prod-sheep-sawakni-prime',
    name_ar: 'خروف سواكني أفريقي مُسمن فاخر (جذع / ثني)',
    name_en: 'Prime African Sawakni Ram (Fattened, Healthy)',
    category: 'sheep',
    brand: 'السودان - سواكني',
    price: 1350,
    old_price: 1500,
    cost_price: 1050,
    stock_quantity: 85,
    is_featured: true,
    is_preowned: false,
    warranty: 'فحص بيطري معتمد + شهادة صحة',
    colors: [
      { name_ar: 'ذبيحة كاملة (حي)', name_en: 'Whole Live Animal', hex: '#0E3B2B' },
      { name_ar: 'ذبح وتقطيع ثلاجة', name_en: 'Slaughtered & Cut', hex: '#C29B48' },
      { name_ar: 'تجهيز مندي ومناسبات', name_en: 'Mandi Prep', hex: '#8C6D2A' }
    ],
    storage_options: ['18–22 كجم', '23–27 كجم', '28–32 كجم'],
    images: ['/images/cat-sheep.webp', '/images/hero-udhiyah-rams.webp'],
    specs: {
      'بلد المنشأ': 'السودان (مراعي طبيعية)',
      'السلالة': 'سواكني أصلي',
      'الوزن التقريبي': '18 – 32 كجم (قائم/صافي حسب الفئة)',
      'العمر': '6 – 12 شهراً (مطابق للمواصفات)',
      'الفحص البيطري': 'مفحوص ومحصن 100%',
      'المناسبة': 'أضحية / عقيقة / ولائم / مطاعم مندي',
      __product_data: {
        sku: 'JOOD-SHP-SWK-01',
        condition: 'brand_new',
        description_ar: 'خروف سواكني سوداني مختار بعناية من مراعي طبيعية، مُسمن بأعلاف عالية الجودة، خالٍ من العيوب ومفحوص بيطرياً بالكامل. متوفر كحي أو مع خدمة الذبح والتقطيع والتغليف.',
        description_en: 'Carefully selected Sudanese Sawakni ram raised on natural pastures and premium feed. Fully vet-inspected and available live or dressed & packaged.',
        about_item_ar: [
          'مختار يدوياً من أفضل مزارع السودان وخاضع لحجر وفحص بيطري رسمي',
          'مناسب للعقائق والولائم ومطاعم المندي والمشويات',
          'توصيل سريع عبر سيارات نقل مواشي أو مبردة داخل السعودية والخليج',
          'خيارات متعددة للوزن والتجهيز الشرعي'
        ],
        about_item_en: [
          'Hand-selected from trusted Sudanese farms with official vet clearance',
          'Ideal for Aqeeqah, feasts, and Mandi restaurants',
          'Fast delivery across Saudi Arabia and GCC',
          'Multiple weight and halal preparation options'
        ],
        rating: 4.9,
        reviews_count: 38
      }
    }
  },
  {
    id: 'prod-sheep-barbari-somali',
    name_ar: 'خروف بربري صومالي ممتاز — مثالي للولائم والمندي',
    name_en: 'Premium Somali Barbari Sheep — Mandi & Feasts',
    category: 'sheep',
    brand: 'الصومال - بربري',
    price: 890,
    old_price: 980,
    cost_price: 680,
    stock_quantity: 140,
    is_featured: true,
    is_preowned: false,
    warranty: 'ضمان سلامة بيطرية وجودة لحم',
    colors: [
      { name_ar: 'حي فقط', name_en: 'Live Only', hex: '#0E3B2B' },
      { name_ar: 'ذبح وتقطيع كامل', name_en: 'Halal Slaughter & Cut', hex: '#C29B48' },
      { name_ar: 'تغليف مطاعم مندي', name_en: 'Mandi Restaurant Pack', hex: '#8C6D2A' }
    ],
    storage_options: ['12–15 كجم', '16–19 كجم', '20–23 كجم'],
    images: ['/images/hero-udhiyah-rams.webp', '/images/cat-sheep.webp'],
    specs: {
      'بلد المنشأ': 'الصومال / ميناء بربرة',
      'السلالة': 'بربري أصيل',
      'الوزن التقريبي': '12 – 23 كجم',
      'الفحص البيطري': 'شهادة منشأ وفحص صحي معتمدة',
      'المناسبة': 'مطاعم المندي / عقيقة / صدقات / جملة',
      __product_data: {
        sku: 'JOOD-SHP-BRB-02',
        condition: 'brand_new',
        description_ar: 'خروف بربري صومالي معروف بطراوة لحمه ومذاقه المحبوب في المندي والكبسة السعودية. يصل مباشرة من القرن الأفريقي عبر شحنات منتظمة ومفحوصة صحياً.',
        description_en: 'Authentic Somali Barbari sheep prized for tender meat and rich flavor in Mandi and Kabsa. Regular direct shipments from the Horn of Africa.',
        rating: 4.8,
        reviews_count: 54
      }
    }
  },
  {
    id: 'prod-cattle-ethiopian-bull',
    name_ar: 'عجل أفريقي حبشي / إثيوبي مُسمن (أبقار لحم فاخرة)',
    name_en: 'Prime Fattened Ethiopian Beef Bull',
    category: 'cattle',
    brand: 'إثيوبيا - حبشي',
    price: 7800,
    old_price: 8500,
    cost_price: 6200,
    stock_quantity: 28,
    is_featured: true,
    is_preowned: false,
    warranty: 'شهادة بيطرية وحجر صحي كامل',
    colors: [
      { name_ar: 'عجل كامل (حي)', name_en: 'Whole Live Bull', hex: '#0E3B2B' },
      { name_ar: 'ذبح وتقطيع ثلاجة', name_en: 'Slaughtered & Boxed', hex: '#C29B48' },
      { name_ar: 'مشاركة أضحية (7 أسهم)', name_en: '7-Share Udhiyah Group', hex: '#175941' }
    ],
    storage_options: ['260–300 كجم حي', '310–360 كجم حي', '370–420 كجم حي'],
    images: ['/images/cat-cattle.webp', '/images/hero-savanna-herd.webp'],
    specs: {
      'بلد المنشأ': 'إثيوبيا (القرن الأفريقي)',
      'النوع': 'عجل بقري مُسمن للحم',
      'الوزن التقريبي': '260 – 420 كجم حي',
      'نسبة التصافي': 'عالية وممتازة',
      'العمر': 'ثني (مطابق لشروط الأضحية)',
      __product_data: {
        sku: 'JOOD-CTL-ETH-01',
        condition: 'brand_new',
        description_ar: 'أبقار وعجول أفريقية مختارة للتسمين الممتاز وإنتاج اللحوم الحمراء الفاخرة. مثالية للأضاحي المشتركة (7 أسهم)، المسالخ، وتجار الجملة في السعودية والخليج.',
        description_en: 'Prime African beef cattle selected for superior conformation and yield. Ideal for 7-share Udhiyah, abattoirs, and wholesale distributors across Saudi Arabia & GCC.',
        rating: 4.9,
        reviews_count: 22
      }
    }
  },
  {
    id: 'prod-cattle-sudanese-prime',
    name_ar: 'عجل سوداني بلدي فاخر (تغذية مراعي طبيعية)',
    name_en: 'Prime Sudanese Beef Cattle (Grass & Grain Fed)',
    category: 'cattle',
    brand: 'السودان',
    price: 8900,
    old_price: 9600,
    cost_price: 7100,
    stock_quantity: 18,
    is_featured: true,
    is_preowned: false,
    warranty: 'ضمان الفحص البيطري والجودة',
    colors: [
      { name_ar: 'حي فقط', name_en: 'Live Animal', hex: '#0E3B2B' },
      { name_ar: 'ذبح وتجهيز مشترك (7 حصص)', name_en: '7-Share Cut & Pack', hex: '#C29B48' }
    ],
    storage_options: ['300–350 كجم حي', '360–430 كجم حي'],
    images: ['/images/hero-savanna-herd.webp', '/images/cat-cattle.webp'],
    specs: {
      'بلد المنشأ': 'السودان',
      'النوع': 'عجل بلدي سوداني',
      'الوزن التقريبي': '300 – 430 كجم حي',
      'التغذية': 'مراعي طبيعية + تسمين متوازن',
      __product_data: {
        sku: 'JOOD-CTL-SDN-02',
        condition: 'brand_new',
        description_ar: 'أجود العجول السودانية المعروفة بمذاق اللحم الفاخر ونسبة اللحم الصافي العالية، متاحة للحجز الفردي أو التجاري.',
        description_en: 'Top-grade Sudanese cattle renowned for rich meat quality and high lean yield, available for individual or commercial booking.',
        rating: 4.9,
        reviews_count: 19
      }
    }
  },
  {
    id: 'prod-goat-somali-mandi',
    name_ar: 'تيس صومالي / بربري طازج (مفضل لمطاعم المندي)',
    name_en: 'Fresh Somali Meat Goat — Mandi Restaurant Grade',
    category: 'goats',
    brand: 'الصومال - بربري',
    price: 780,
    old_price: 880,
    cost_price: 600,
    stock_quantity: 120,
    is_featured: true,
    is_preowned: false,
    warranty: 'فحص بيطري معتمد يومياً',
    colors: [
      { name_ar: 'حي', name_en: 'Live', hex: '#0E3B2B' },
      { name_ar: 'مذبوح كامل للمندي', name_en: 'Whole Dressed for Mandi', hex: '#C29B48' },
      { name_ar: 'مقطع أرباع أو ثلاجة', name_en: 'Quartered / Fridge Cut', hex: '#8C6D2A' }
    ],
    storage_options: ['10–13 كجم صافي تقريباً', '14–17 كجم صافي تقريباً'],
    images: ['/images/cat-goats.webp', '/images/cat-mandi-supply.webp'],
    specs: {
      'بلد المنشأ': 'الصومال / جيبوتي',
      'النوع': 'تيس لحم طري',
      'الوزن التقريبي': '10 – 17 كجم',
      'المناسبة': 'مطاعم المندي / الحنيذ / المظبي / العقيقة',
      __product_data: {
        sku: 'JOOD-GOT-SM-01',
        condition: 'brand_new',
        description_ar: 'تيوس صومالية وبربرية ممتازة قليلة الدهون وطريّة اللحم — الخيار الأول لمطاعم المندي والحنيذ والمطابخ الكبرى في المملكة والخليج.',
        description_en: 'Lean, tender Somali goats — the #1 choice for Mandi, Haneeth, and catering kitchens across Saudi Arabia and the Gulf.',
        rating: 4.9,
        reviews_count: 61
      }
    }
  },
  {
    id: 'prod-goat-ethiopian-herd',
    name_ar: 'ماعز حبشي / إثيوبي صحي ومفحوص (أفراد وجملة)',
    name_en: 'Healthy Ethiopian Meat Goats (Retail & Wholesale)',
    category: 'goats',
    brand: 'إثيوبيا - حبشي',
    price: 720,
    old_price: 800,
    cost_price: 550,
    stock_quantity: 160,
    is_featured: false,
    is_preowned: false,
    warranty: 'شهادة صحية بيطرية رسمية',
    colors: [
      { name_ar: 'حي', name_en: 'Live', hex: '#0E3B2B' },
      { name_ar: 'ذبح وتقطيع كامل', name_en: 'Slaughtered & Cut', hex: '#C29B48' }
    ],
    storage_options: ['9–12 كجم', '13–16 كجم'],
    images: ['/images/cat-goats.webp'],
    specs: {
      'بلد المنشأ': 'إثيوبيا',
      'السلالة': 'ماعز حبشي أصيل',
      'الوزن التقريبي': '9 – 16 كجم',
      'الحد الأدنى': 'رأس واحد أو كميات جملة',
      __product_data: {
        sku: 'JOOD-GOT-ETH-02',
        condition: 'brand_new',
        description_ar: 'ماعز إثيوبي ممتاز ومربى في مراعي طبيعية، متوفر بأعداد كبيرة للمناسبات والعقائق وتوريد المطاعم.',
        description_en: 'Natural pasture-raised Ethiopian goats available individually or in bulk for catering, Aqeeqah, and restaurants.',
        rating: 4.7,
        reviews_count: 27
      }
    }
  },
  {
    id: 'prod-udhiyah-ram-package',
    name_ar: 'باقة أضحية العيد — خروف أفريقي مستوفٍ للشروط الشرعية',
    name_en: 'Eid Udhiyah Package — Shariah-Compliant Ram',
    category: 'udhiyah',
    brand: 'جود الخير ستار',
    price: 1290,
    old_price: 1450,
    cost_price: 990,
    stock_quantity: 200,
    is_featured: true,
    is_preowned: false,
    warranty: 'مطابق 100% للشروط الشرعية مع توثيق',
    colors: [
      { name_ar: 'توصيل حي لباب المنزل', name_en: 'Live Home Delivery', hex: '#0E3B2B' },
      { name_ar: 'ذبح شرعي + تغليف وتوصيل مبرد', name_en: 'Halal Slaughter + Chilled Box', hex: '#C29B48' },
      { name_ar: 'ذبح وتوزيع خيري مع فيديو توثيق', name_en: 'Charity Distribution + Video', hex: '#175941' }
    ],
    storage_options: ['سواكني أضحية (20–25 كجم)', 'بربري أضحية (15–19 كجم)', 'أضحية مميزة كبيرة (26–32 كجم)'],
    images: ['/images/hero-udhiyah-rams.webp', '/images/cat-sheep.webp'],
    specs: {
      'المناسبة': 'أضحية عيد الأضحى المبارك',
      'المطابقة الشرعية': 'مكتمل السن وخالٍ من العيوب 100%',
      'التوثيق': 'رسالة تأكيد + توثيق وقت الذبح',
      'طريقة الدفع': 'عربون حجز أو سداد كامل',
      __product_data: {
        sku: 'JOOD-UDH-RAM-01',
        condition: 'brand_new',
        description_ar: 'احجز أضحيتك مبكراً بأسعار الموسم المخفضة من جود الخير ستار. جميع الأضاحي مختارة بعناية ومستوفية لكافة الشروط الشرعية والصحية مع خيار التوصيل أو التوزيع الخيري.',
        description_en: 'Reserve your Eid Udhiyah early at seasonal rates. Every animal meets full Shariah and veterinary standards with live delivery, chilled boxing, or documented charity distribution.',
        rating: 5.0,
        reviews_count: 92
      }
    }
  },
  {
    id: 'prod-udhiyah-cow-share',
    name_ar: 'حصة أضحية بقر (سُبع عجل أفريقي مُسمن 1/7)',
    name_en: 'Beef Udhiyah Share (1/7 Fattened African Bull)',
    category: 'udhiyah',
    brand: 'جود الخير ستار',
    price: 1180,
    old_price: 1350,
    cost_price: 920,
    stock_quantity: 140,
    is_featured: true,
    is_preowned: false,
    warranty: 'ضمان السُبع الشرعي والتقسيم العادل',
    colors: [
      { name_ar: 'استلام الحصة مقطعة ومبردة', name_en: 'Chilled Cut Pickup / Delivery', hex: '#0E3B2B' },
      { name_ar: 'ذبح وتوزيع للمحتاجين مع توثيق', name_en: 'Charity Distribution', hex: '#C29B48' }
    ],
    storage_options: ['سُبع عجل حبشي (تقريباً 22–26 كجم لحم)', 'سُبع عجل سوداني (تقريباً 26–30 كجم لحم)'],
    images: ['/images/cat-cattle.webp', '/images/hero-savanna-herd.webp'],
    specs: {
      'المناسبة': 'أضحية / صدقة / عقيقة',
      'الحصة': 'سُبع شرعي (1 من 7 أسهم)',
      'التغليف': 'مقسمة بأكياس مفرغة وجاهزة للتوزيع أو الثلاجة',
      __product_data: {
        sku: 'JOOD-UDH-SHR-02',
        condition: 'brand_new',
        description_ar: 'شارك في أضحية بقرة أو عجل أفريقي مُسمن بسعر اقتصادي وجودة عالية، مع تقسيم شرعي عادل وتغليف نظيف وتوثيق كامل.',
        description_en: 'Join a 7-share African beef Udhiyah at great value, professionally slaughtered, equitably divided, and cleanly packaged.',
        rating: 4.9,
        reviews_count: 67
      }
    }
  },
  {
    id: 'prod-mandi-bundle-10',
    name_ar: 'باقة مطاعم المندي الأسبوعية — 10 ذبائح (تيوس وخرفان)',
    name_en: 'Mandi Restaurant Weekly Pack — 10 Carcasses',
    category: 'mandi_restaurants',
    brand: 'جود الخير ستار B2B',
    price: 7600,
    old_price: 8400,
    cost_price: 6200,
    stock_quantity: 50,
    is_featured: true,
    is_preowned: false,
    warranty: 'عقد توريد منتظم وسعر ثابت',
    colors: [
      { name_ar: '10 تيوس صومالي/بربري', name_en: '10 Somali/Barbari Goats', hex: '#0E3B2B' },
      { name_ar: '10 خرفان بربري ممتازة', name_en: '10 Barbari Sheep', hex: '#C29B48' },
      { name_ar: 'تشكيلة (5 تيوس + 5 خرفان)', name_en: 'Mixed (5 Goats + 5 Sheep)', hex: '#8C6D2A' }
    ],
    storage_options: ['مبرد يومياً (تسليم فوري)', 'أحياء للحظيرة'],
    images: ['/images/cat-mandi-supply.webp', '/images/cat-goats.webp'],
    specs: {
      'المناسبة': 'مطاعم المندي / المطابخ المركزية / الفنادق',
      'الفئة': 'باقة تجارية (10 رؤوس)',
      'التوريد': 'جدول أسبوعي أو نصف شهري ثابت',
      'الفاتورة': 'فاتورة ضريبية وتجارية معتمدة',
      __product_data: {
        sku: 'JOOD-MND-10PK',
        condition: 'brand_new',
        description_ar: 'باقة خاصة لأصحاب مطاعم المندي والمثلوثة ومطابخ الولائم: 10 ذبائح منتقاة بأوزان متجانسة، سعر جملة منافس، وتوصيل مجدول إلى باب المطبخ.',
        description_en: 'Tailored bundle for Mandi restaurants and central kitchens: 10 uniform carcasses at wholesale pricing with scheduled chilled delivery.',
        rating: 5.0,
        reviews_count: 31
      }
    }
  },
  {
    id: 'prod-mandi-catering-25',
    name_ar: 'عقد توريد ولائم ومطابخ كبرى — 25 رأساً بأسعار المصنع',
    name_en: 'Catering & Kitchen Contract — 25 Head Wholesale',
    category: 'mandi_restaurants',
    brand: 'جود الخير ستار B2B',
    price: 18500,
    old_price: 20500,
    cost_price: 15200,
    stock_quantity: 25,
    is_featured: false,
    is_preowned: false,
    warranty: 'أولوية توريد واستبدال فوري',
    colors: [
      { name_ar: 'خرفان بربري/سواكني', name_en: 'Barbari / Sawakni Sheep', hex: '#0E3B2B' },
      { name_ar: 'تيوس مندي طازجة', name_en: 'Fresh Mandi Goats', hex: '#C29B48' },
      { name_ar: 'تشكيلة مخصصة حسب الطلب', name_en: 'Custom Mix', hex: '#175941' }
    ],
    storage_options: ['تسليم دفعة واحدة', 'تسليم مجدول (دفعتين)'],
    images: ['/images/cat-mandi-supply.webp', '/images/cat-sheep.webp'],
    specs: {
      'المناسبة': 'مطابخ الولائم / شركات الإعاشة / قاعات المناسبات',
      'الكمية': '25 رأساً مختاراً',
      'المميزات': 'مرونة السداد والتوصيل المبرد المجدول',
      __product_data: {
        sku: 'JOOD-MND-25PK',
        condition: 'brand_new',
        description_ar: 'حل متكامل لشركات الإعاشة والمطابخ الكبرى في الرياض وجدة والدمام والخليج، مع أولوية في المواسم وتثبيت للأسعار.',
        description_en: 'Complete supply package for catering companies and central kitchens across Riyadh, Jeddah, Dammam, and GCC with priority seasonal allocation.',
        rating: 4.9,
        reviews_count: 14
      }
    }
  },
  {
    id: 'prod-wholesale-sheep-100',
    name_ar: 'شحنة جملة للتجار والمسالخ — 100 رأس غنم وماعز أفريقي',
    name_en: 'Wholesale Trader Shipment — 100 Head African Herd',
    category: 'wholesale_bulk',
    brand: 'جود الخير ستار Wholesale',
    price: 74000,
    old_price: 81000,
    cost_price: 62000,
    stock_quantity: 12,
    is_featured: true,
    is_preowned: false,
    warranty: 'أوراق استيراد وشهادات بيطرية مكتملة',
    colors: [
      { name_ar: 'تسليم ميناء جدة الإسلامي', name_en: 'Jeddah Islamic Port', hex: '#0E3B2B' },
      { name_ar: 'توصيل لمزرعة/مسلخ العميل', name_en: 'Delivered to Farm/Abattoir', hex: '#C29B48' }
    ],
    storage_options: ['100 خروف بربري', '100 تيس أفريقي', 'تشكيلة (50/50)'],
    images: ['/images/hero-savanna-herd.webp', '/images/hero-udhiyah-rams.webp'],
    specs: {
      'بلد المنشأ': 'أفريقيا (السودان / الصومال / إثيوبيا)',
      'حجم الشحنة': '100 رأس حي',
      'المستندات': 'شهادة منشأ + شهادة بيطرية + بيان جمركي',
      'التغطية': 'السعودية وكافة دول الخليج العربي',
      __product_data: {
        sku: 'JOOD-WHL-100SHP',
        condition: 'brand_new',
        description_ar: 'توريد مباشر للتجار والمزارع والمسالخ والمشروعات الخيرية بكميات جملة مباشرة من مراعي أفريقيا، مع استكمال كافة إجراءات الحجر الصحي والتخليص الجمركي.',
        description_en: 'Direct trader, abattoir, and farm bulk supply sourced straight from African pastures with complete quarantine and customs clearance.',
        rating: 5.0,
        reviews_count: 11
      }
    }
  },
  {
    id: 'prod-wholesale-cattle-15',
    name_ar: 'شحنة أبقار وعجول جملة — 15 رأساً للتجار والمسالخ',
    name_en: 'Bulk Cattle Shipment — 15 Prime African Bulls',
    category: 'wholesale_bulk',
    brand: 'جود الخير ستار Wholesale',
    price: 108000,
    old_price: 118000,
    cost_price: 92000,
    stock_quantity: 8,
    is_featured: false,
    is_preowned: false,
    warranty: 'عقود توريد وشهادات صحية دولية',
    colors: [
      { name_ar: 'تسليم ميناء جدة / الدمام', name_en: 'Jeddah / Dammam Port', hex: '#0E3B2B' },
      { name_ar: 'توصيل للموقع بالشاحنات', name_en: 'Truck Delivery to Site', hex: '#C29B48' }
    ],
    storage_options: ['15 عجل حبشي', '15 عجل سوداني'],
    images: ['/images/cat-cattle.webp', '/images/hero-savanna-herd.webp'],
    specs: {
      'بلد المنشأ': 'إثيوبيا / السودان',
      'حجم الشحنة': '15 رأس بقر/عجل',
      'متوسط الوزن': '280–360 كجم/رأس',
      __product_data: {
        sku: 'JOOD-WHL-15CTL',
        condition: 'brand_new',
        description_ar: 'شحنة تجارية من العجول الأفريقية الممتازة موجهة لتجار اللحوم والمسالخ وشركات التموين الغذائي في المملكة والخليج.',
        description_en: 'Commercial bulk consignment of prime African bulls for meat traders, abattoirs, and food-service suppliers across Saudi Arabia & GCC.',
        rating: 4.9,
        reviews_count: 9
      }
    }
  }
];

const DEFAULT_SETTINGS = {
  store_name_ar: 'جود الخير ستار',
  store_name_en: 'Jood Al-Khair Star',
  store_phone: '+966 50 000 0000',
  store_whatsapp: '966500000000',
  store_email: 'abdolailah586@gmail.com',
  store_address_ar: 'المصدر: أفريقيا (السودان • الصومال • إثيوبيا) | التوريد: المملكة العربية السعودية ودول الخليج',
  store_address_en: 'Origin: Africa (Sudan • Somalia • Ethiopia) | Markets: Saudi Arabia & GCC',
  store_maps_url: 'https://maps.google.com/?q=Jeddah+Saudi+Arabia',
  working_hours_ar: 'يومياً من 8 صباحاً حتى 10 مساءً — خدمة 24/7 في موسم الأضاحي',
  working_hours_en: 'Daily 8:00 AM – 10:00 PM — 24/7 during Udhiyah season',
  instapay_address: 'SA00 0000 0000 0000 0000 0000',
  vodafone_cash_number: '+966 50 000 0000',
  auto_send_on_order: false,
  auto_send_on_status_change: false,
  auto_alert_admin_on_order: false,
  whatsapp_auto_triggers: {
    admin_new_order: false,
    order_confirmed: false,
    payment_verified: false,
    processing: false,
    shipped: false,
    out_for_delivery: false,
    delivered: false,
    cancelled: false
  },
  admin_alert_whatsapp_number: '966500000000',
  shipping_fee_default: 150,
  free_shipping_threshold: 5000,
  free_shipping_enabled: true,
  active_theme: 'emerald_gold',
  theme_mode: 'light',
  tiktok_url: '',
  instagram_url: '',
  facebook_url: '',
  deposit_settings: {
    mode: 'percentage',
    fixed_amount: 200,
    percentage: 20,
    min_amount: 150,
    allow_cod: true
  },
  points_settings: {
    enabled: true,
    welcome_bonus_points: 50,
    welcome_discount_code: 'JOOD2026',
    points_per_100_egp: 3,
    min_order_amount_for_points: 500,
    review_bonus_points: 25,
    award_review_on_approval: true,
    expiry_months: 12,
    egp_per_point: 1,
    min_redeem_points: 50,
    max_redeem_percent_of_order: 20,
    award_order_on: 'order_placed'
  },
  hero_slides: [
    {
      id: 'slide-africa-gulf',
      slide_type: 'banner',
      badge: 'من مراعي أفريقيا إلى السعودية والخليج',
      badge_en: 'From African Pastures to Saudi Arabia & GCC',
      title_ar: 'جود الخير ستار — رواد تجارة المواشي والأضاحي',
      title_en: 'Jood Al-Khair Star — Premier Livestock Trade',
      subtitle_ar: 'أبقار وعجول وأغنام وماعز مختارة بعناية ومفحوصة بيطرياً 100% — توريد للأفراد والأضاحي ومطاعم المندي وتجار الجملة.',
      subtitle_en: 'Hand-selected, 100% vet-certified cattle, sheep, and goats supplied for Eid Udhiyah, Mandi restaurants, and wholesale traders.',
      price: '',
      oldPrice: '',
      tag: 'فحص بيطري معتمد 100%',
      tag_en: '100% Vet Certified',
      image: '/images/hero-savanna-herd.webp',
      cat: 'all'
    },
    {
      id: 'slide-udhiyah-season',
      slide_type: 'banner',
      badge: 'موسم الأضاحي والعقائق ✦ احجز مبكراً',
      badge_en: 'Udhiyah & Aqeeqah Season ✦ Early Booking',
      title_ar: 'أضاحي مستوفية للشروط الشرعية وتوثيق كامل',
      title_en: 'Shariah-Compliant Udhiyah with Full Documentation',
      subtitle_ar: 'خرفان سواكني وبربري وحصص أبقار (1/7) مع خيارات التوصيل الحي أو الذبح الشرعي والتغليف المبرد أو التوزيع الخيري.',
      subtitle_en: 'Sawakni & Barbari rams plus 1/7 beef shares — live delivery, halal chilled boxing, or charity distribution.',
      price: '1,290',
      oldPrice: '1,450',
      tag: 'أسعار الحجز المبكر',
      tag_en: 'Early Booking Rates',
      image: '/images/hero-udhiyah-rams.webp',
      cat: 'udhiyah'
    },
    {
      id: 'slide-mandi-supply',
      slide_type: 'banner',
      badge: 'شريك النجاح لمطاعم المندي والولائم',
      badge_en: 'Trusted Partner for Mandi Restaurants',
      title_ar: 'عقود توريد منتظمة لمطاعم المندي والمطابخ الكبرى',
      title_en: 'Consistent Wholesale Supply for Mandi & Catering',
      subtitle_ar: 'تيوس وخرفان بأوزان متجانسة، أسعار جملة ثابتة، وتوصيل مبرد مجدول إلى باب المطبخ في السعودية والخليج.',
      subtitle_en: 'Uniform goats and sheep, fixed contract pricing, and scheduled chilled kitchen delivery across KSA & GCC.',
      price: '7,600',
      oldPrice: '8,400',
      tag: 'باقات B2B وعقود شهرية',
      tag_en: 'B2B Contracts Available',
      image: '/images/cat-mandi-supply.webp',
      cat: 'mandi_restaurants'
    }
  ],
  custom_categories: CATEGORIES.map(c => ({
    key: c.key,
    name_ar: c.name_ar,
    name_en: c.name_en,
    image:
      c.key === 'cattle' ? '/images/cat-cattle.webp'
      : c.key === 'sheep' ? '/images/cat-sheep.webp'
      : c.key === 'goats' ? '/images/cat-goats.webp'
      : c.key === 'udhiyah' ? '/images/hero-udhiyah-rams.webp'
      : c.key === 'mandi_restaurants' ? '/images/cat-mandi-supply.webp'
      : '/images/hero-savanna-herd.webp'
  })),
  coupons: [
    {
      id: 'coupon-jood2026',
      code: 'JOOD2026',
      discount_type: 'percentage',
      discount_value: 5,
      min_order_amount: 1000,
      max_discount_amount: 500,
      is_active: true,
      used_by: [],
      created_at: new Date().toISOString()
    },
    {
      id: 'coupon-eid10',
      code: 'EID10',
      discount_type: 'fixed',
      discount_value: 150,
      min_order_amount: 1200,
      is_active: true,
      used_by: [],
      created_at: new Date().toISOString()
    }
  ]
};

async function run() {
  console.log('Connecting to Jood Al-Khair Star Neon database...');
  const ping = await sql`SELECT current_database() AS db, version() AS ver;`;
  console.log('Connected:', ping[0]?.db);

  // 1. Extensions
  await sql.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);
  await sql.query(`CREATE EXTENSION IF NOT EXISTS "pg_trgm";`);

  // 2. Core Tables
  await sql.query(`
    CREATE TABLE IF NOT EXISTS categories (
      key VARCHAR(50) PRIMARY KEY,
      name_ar VARCHAR(100) NOT NULL,
      name_en VARCHAR(100) NOT NULL,
      icon VARCHAR(50) DEFAULT 'Sparkles',
      sort_order INT DEFAULT 0,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS products (
      id VARCHAR(100) PRIMARY KEY,
      name_ar VARCHAR(255) NOT NULL,
      name_en VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      brand VARCHAR(100) NOT NULL,
      price NUMERIC(12, 2) NOT NULL,
      old_price NUMERIC(12, 2),
      cost_price NUMERIC(12, 2),
      stock_quantity INT DEFAULT 10,
      is_active BOOLEAN DEFAULT true,
      is_featured BOOLEAN DEFAULT false,
      is_preowned BOOLEAN DEFAULT false,
      battery_health VARCHAR(50),
      warranty VARCHAR(150),
      colors JSONB DEFAULT '[]'::jsonb,
      storage_options JSONB DEFAULT '[]'::jsonb,
      images JSONB DEFAULT '[]'::jsonb,
      specs JSONB DEFAULT '{}'::jsonb,
      discount_label VARCHAR(100),
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);`);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);`);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);`);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_products_name_trgm ON products USING gin (name_ar gin_trgm_ops, name_en gin_trgm_ops);`);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS customers (
      id VARCHAR(100) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      email VARCHAR(150),
      avatar VARCHAR(500),
      addresses JSONB DEFAULT '[]'::jsonb,
      total_orders INT DEFAULT 0,
      total_spent NUMERIC(12, 2) DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      last_active_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(100) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      phone VARCHAR(50),
      password_hash VARCHAR(255),
      avatar TEXT,
      role VARCHAR(50) DEFAULT 'customer',
      provider VARCHAR(50) DEFAULT 'email',
      email_verified BOOLEAN DEFAULT false,
      addresses JSONB DEFAULT '[]'::jsonb,
      admin_permissions JSONB DEFAULT '[]'::jsonb,
      totp_secret VARCHAR(128),
      totp_enabled BOOLEAN DEFAULT false,
      marketing_opt_in BOOLEAN DEFAULT false,
      ai_training_opt_in BOOLEAN DEFAULT false,
      parental_consent_at TIMESTAMPTZ,
      last_seen_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);`);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS app_sessions (
      token_hash VARCHAR(128) PRIMARY KEY,
      user_id VARCHAR(100) NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL,
      two_factor_verified BOOLEAN DEFAULT true,
      two_factor_attempts INT DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS email_verifications (
      id SERIAL PRIMARY KEY,
      email VARCHAR(150) NOT NULL,
      code VARCHAR(10) NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL,
      verified BOOLEAN DEFAULT false,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS password_resets (
      token_hash VARCHAR(128) PRIMARY KEY,
      user_id VARCHAR(100) NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL,
      used_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS customer_activity (
      id BIGSERIAL PRIMARY KEY,
      session_id VARCHAR(100) NOT NULL,
      customer_id VARCHAR(100),
      action_type VARCHAR(50) NOT NULL,
      target_id VARCHAR(100),
      metadata JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_activity_session ON customer_activity(session_id);`);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_activity_created ON customer_activity(created_at DESC);`);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS visitor_sessions (
      session_id TEXT PRIMARY KEY,
      customer_id TEXT,
      customer_name TEXT,
      customer_phone TEXT,
      customer_email TEXT,
      source_channel TEXT,
      source_label TEXT,
      referrer TEXT,
      landing_path TEXT,
      last_path TEXT,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      utm_content TEXT,
      utm_term TEXT,
      click_id TEXT,
      device_type TEXT,
      user_agent TEXT,
      metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
      first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      visit_count INTEGER NOT NULL DEFAULT 1
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS active_carts (
      session_id VARCHAR(100) PRIMARY KEY,
      customer_name VARCHAR(150),
      customer_phone VARCHAR(50),
      items JSONB DEFAULT '[]'::jsonb,
      subtotal NUMERIC(12, 2) DEFAULT 0,
      is_abandoned BOOLEAN DEFAULT false,
      recovered BOOLEAN DEFAULT false,
      source_channel VARCHAR(80),
      source_label VARCHAR(160),
      referrer TEXT,
      landing_path TEXT,
      utm_source VARCHAR(120),
      utm_medium VARCHAR(120),
      utm_campaign VARCHAR(160),
      utm_content VARCHAR(160),
      utm_term VARCHAR(160),
      click_id VARCHAR(200),
      device_type VARCHAR(40),
      last_updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id VARCHAR(100) PRIMARY KEY,
      order_number VARCHAR(50) UNIQUE NOT NULL,
      customer_id VARCHAR(100),
      customer_name VARCHAR(150) NOT NULL,
      customer_phone VARCHAR(50) NOT NULL,
      customer_email VARCHAR(150),
      governorate VARCHAR(100) NOT NULL,
      address TEXT NOT NULL,
      notes TEXT,
      items JSONB NOT NULL DEFAULT '[]'::jsonb,
      subtotal NUMERIC(12, 2) NOT NULL,
      shipping_fee NUMERIC(12, 2) NOT NULL DEFAULT 0,
      discount NUMERIC(12, 2) NOT NULL DEFAULT 0,
      coupon_code VARCHAR(80),
      payment_receipt_url TEXT,
      idempotency_key VARCHAR(160),
      invoice_number VARCHAR(100),
      print_status VARCHAR(24) NOT NULL DEFAULT 'pending',
      printed_at TIMESTAMPTZ,
      total NUMERIC(12, 2) NOT NULL,
      payment_method VARCHAR(50) NOT NULL,
      payment_status VARCHAR(50) DEFAULT 'unpaid',
      payment_reference VARCHAR(120),
      status VARCHAR(50) DEFAULT 'pending',
      courier_name VARCHAR(150),
      packed_at TIMESTAMPTZ,
      packed_by VARCHAR(150),
      cancellation_reason TEXT,
      cancelled_by VARCHAR(50),
      cancelled_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);`);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(customer_phone);`);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);`);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS store_settings (
      id VARCHAR(50) PRIMARY KEY DEFAULT 'main',
      settings JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS product_reviews (
      id VARCHAR(120) PRIMARY KEY,
      product_id VARCHAR(120) NOT NULL,
      product_name_ar VARCHAR(255),
      author_name VARCHAR(150) NOT NULL,
      author_phone VARCHAR(50),
      user_id VARCHAR(100),
      session_id VARCHAR(120),
      rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      images JSONB DEFAULT '[]'::jsonb,
      status VARCHAR(24) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS whatsapp_notifications (
      id VARCHAR(120) PRIMARY KEY,
      order_id VARCHAR(120),
      order_number VARCHAR(120),
      phone VARCHAR(40) NOT NULL,
      notification_type VARCHAR(60) NOT NULL DEFAULT 'custom',
      message_text TEXT NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'pending',
      error_message TEXT,
      sender_email VARCHAR(200),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS support_tickets (
      id VARCHAR(120) PRIMARY KEY,
      phone VARCHAR(50),
      customer_name VARCHAR(150),
      subject VARCHAR(255),
      order_id VARCHAR(120),
      status VARCHAR(40) DEFAULT 'open',
      escalation_reason TEXT,
      rating INT,
      rating_comment TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS support_messages (
      id BIGSERIAL PRIMARY KEY,
      ticket_id VARCHAR(120) NOT NULL,
      sender_type VARCHAR(30) NOT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS supplier_quotes (
      id BIGSERIAL PRIMARY KEY,
      product_id VARCHAR(120) NOT NULL,
      supplier_name VARCHAR(200) NOT NULL,
      price NUMERIC(12,2) NOT NULL,
      created_by VARCHAR(120),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS delivery_refusals (
      id BIGSERIAL PRIMARY KEY,
      order_id VARCHAR(120) NOT NULL,
      customer_phone VARCHAR(50),
      reason TEXT,
      courier_name VARCHAR(150),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS wishlist_events (
      id BIGSERIAL PRIMARY KEY,
      customer_id VARCHAR(120),
      product_id VARCHAR(120) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS audit_log (
      id BIGSERIAL PRIMARY KEY,
      actor_id VARCHAR(120),
      actor_name VARCHAR(150),
      action VARCHAR(120) NOT NULL,
      entity VARCHAR(80),
      entity_id VARCHAR(120),
      reason TEXT,
      before_data JSONB,
      after_data JSONB,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS security_rate_limits (
      key VARCHAR(200) PRIMARY KEY,
      hits INT NOT NULL DEFAULT 1,
      window_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      blocked_until TIMESTAMPTZ
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS system_alerts (
      id VARCHAR(120) PRIMARY KEY,
      severity VARCHAR(24) NOT NULL DEFAULT 'warn',
      source VARCHAR(120) NOT NULL,
      message TEXT NOT NULL,
      metadata JSONB DEFAULT '{}'::jsonb,
      dedupe_key VARCHAR(200),
      resolved_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS background_jobs (
      id VARCHAR(120) PRIMARY KEY,
      job_type VARCHAR(60) NOT NULL,
      payload JSONB NOT NULL DEFAULT '{}'::jsonb,
      status VARCHAR(30) NOT NULL DEFAULT 'pending',
      attempts INT NOT NULL DEFAULT 0,
      max_attempts INT NOT NULL DEFAULT 5,
      last_error TEXT,
      run_after TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      completed_at TIMESTAMPTZ
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS payment_attempts (
      id VARCHAR(120) PRIMARY KEY,
      order_id VARCHAR(120),
      order_number VARCHAR(80),
      provider VARCHAR(40),
      amount NUMERIC(12,2),
      currency VARCHAR(10) DEFAULT 'SAR',
      status VARCHAR(40),
      gateway_ref VARCHAR(160),
      raw_payload JSONB,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS pending_checkouts (
      id VARCHAR(120) PRIMARY KEY,
      order_number VARCHAR(80) UNIQUE NOT NULL,
      payload JSONB NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'pending',
      notifications_sent BOOLEAN DEFAULT false,
      expires_at TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '2 hours',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS coupon_redemptions (
      id BIGSERIAL PRIMARY KEY,
      coupon_code VARCHAR(80) NOT NULL,
      order_id VARCHAR(120),
      user_id VARCHAR(120),
      phone VARCHAR(50),
      email VARCHAR(160),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS points_ledger (
      id VARCHAR(120) PRIMARY KEY,
      user_id VARCHAR(120) NOT NULL,
      points INT NOT NULL,
      remaining_points INT NOT NULL DEFAULT 0,
      source VARCHAR(60) NOT NULL,
      reference_id VARCHAR(120),
      note TEXT,
      expires_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await sql.query(`CREATE INDEX IF NOT EXISTS idx_points_ledger_user ON points_ledger(user_id, created_at DESC);`);

  await sql.query(`
    CREATE TABLE IF NOT EXISTS breach_reports (
      id VARCHAR(120) PRIMARY KEY,
      reporter_email VARCHAR(200) NOT NULL,
      reporter_name VARCHAR(150),
      incident_type VARCHAR(80) NOT NULL,
      description TEXT NOT NULL,
      status VARCHAR(40) NOT NULL DEFAULT 'open',
      admin_notes TEXT,
      report_deadline_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  console.log('All tables & indexes created!');

  // 3. Seed categories
  for (const c of CATEGORIES) {
    await sql`
      INSERT INTO categories (key, name_ar, name_en, icon, sort_order, is_active)
      VALUES (${c.key}, ${c.name_ar}, ${c.name_en}, ${c.icon}, ${c.sort_order}, true)
      ON CONFLICT (key) DO UPDATE SET
        name_ar = EXCLUDED.name_ar,
        name_en = EXCLUDED.name_en,
        sort_order = EXCLUDED.sort_order;
    `;
  }
  console.log(`Seeded ${CATEGORIES.length} livestock categories.`);

  // 4. Seed store_settings (preserve existing if already modified later)
  await sql`
    INSERT INTO store_settings (id, settings, updated_at)
    VALUES ('main', ${JSON.stringify(DEFAULT_SETTINGS)}::jsonb, NOW())
    ON CONFLICT (id) DO NOTHING;
  `;
  console.log('Seeded store_settings (main).');

  // 5. Seed livestock products
  for (const p of SEED_PRODUCTS) {
    await sql`
      INSERT INTO products (
        id, name_ar, name_en, category, brand, price, old_price, cost_price,
        stock_quantity, is_active, is_featured, is_preowned, warranty,
        colors, storage_options, images, specs, updated_at
      ) VALUES (
        ${p.id}, ${p.name_ar}, ${p.name_en}, ${p.category}, ${p.brand},
        ${p.price}, ${p.old_price}, ${p.cost_price}, ${p.stock_quantity},
        true, ${p.is_featured}, ${p.is_preowned}, ${p.warranty},
        ${JSON.stringify(p.colors)}::jsonb, ${JSON.stringify(p.storage_options)}::jsonb,
        ${JSON.stringify(p.images)}::jsonb, ${JSON.stringify(p.specs)}::jsonb, NOW()
      )
      ON CONFLICT (id) DO NOTHING;
    `;
  }
  console.log(`Seeded ${SEED_PRODUCTS.length} livestock & wholesale offerings.`);

  // 6. Ensure owner admin account exists for Google Sign-In
  await sql`
    INSERT INTO users (id, name, email, role, provider, email_verified)
    VALUES ('admin-owner-jood', 'إدارة جود الخير ستار', 'abdolailah586@gmail.com', 'admin', 'google', true)
    ON CONFLICT (email) DO UPDATE SET role = 'admin', email_verified = true;
  `;
  console.log('Owner admin account ready (abdolailah586@gmail.com).');

  const counts = await sql`
    SELECT
      (SELECT COUNT(*)::int FROM categories) AS categories,
      (SELECT COUNT(*)::int FROM products) AS products,
      (SELECT COUNT(*)::int FROM users) AS users,
      (SELECT COUNT(*)::int FROM store_settings) AS settings;
  `;
  console.log('Final DB counts:', counts[0]);
}

run().catch(err => {
  console.error('Database init/seed failed:', err);
  process.exit(1);
});
