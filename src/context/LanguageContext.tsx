import React, { createContext, useContext, useState, useEffect } from 'react';
import { readStorage, writeStorage } from '../utils/browserStorage';

export type Language = 'ar' | 'en';

interface Translations {
  [key: string]: { ar: string; en: string };
}

export const translations: Translations = {
  storeName: { ar: 'جود الخير ستار', en: 'Jood Al-Khair Star' },
  storeSubtitle: { ar: 'تجارة المواشي • أفريقيا - السعودية والخليج', en: 'African & Saudi Livestock Trade' },
  searchPlaceholder: { ar: 'ابحث عن خروف، عجل، تيس، أضحية، أو باقة مطاعم مندي...', en: 'Search sheep, cattle, goats, Udhiyah, or Mandi supply...' },
  allCategories: { ar: 'جميع الأقسام', en: 'All Categories' },
  cattle: { ar: 'الأبقار والعجول', en: 'Cattle & Calves' },
  sheep: { ar: 'الأغنام والخرفان', en: 'Sheep & Rams' },
  goats: { ar: 'الماعز والتيوس', en: 'Goats & Bucks' },
  udhiyah: { ar: 'الأضاحي والعقائق', en: 'Udhiyah & Aqeeqah' },
  mandi_restaurants: { ar: 'توريد مطاعم المندي', en: 'Mandi & Catering Supply' },
  wholesale_bulk: { ar: 'شحنات الجملة والتجار', en: 'Wholesale & Bulk Trade' },

  home: { ar: 'الرئيسية', en: 'Home' },
  catalog: { ar: 'المواشي والباقات', en: 'Livestock' },
  deals: { ar: 'عروض الموسم', en: 'Seasonal Offers' },
  trackOrder: { ar: 'تتبع طلبك', en: 'Track Order' },
  contactUs: { ar: 'تواصل معنا', en: 'Contact Us' },
  adminPanel: { ar: 'لوحة التحكم', en: 'Admin Panel' },
  cart: { ar: 'سلة الحجز', en: 'Cart' },
  wishlist: { ar: 'المفضلة', en: 'Wishlist' },

  brandNew: { ar: 'مفحوص بيطرياً 100%', en: '100% Vet Certified' },
  mint: { ar: 'مُسمن فاخر', en: 'Prime Fattened' },
  usedGood: { ar: 'جاهز للذبح الفوري', en: 'Ready for Dispatch' },
  testedCertified: { ar: 'مفحوص ومعتمد بيطرياً وشرعياً', en: 'Vet & Shariah Certified' },
  inStock: { ar: 'متوفر للحجز الفوري', en: 'Available Now' },
  outOfStock: { ar: 'نفدت الدفعة مؤقتاً', en: 'Temporarily Sold Out' },
  limitedStock: { ar: 'كمية محدودة من الدفعة', en: 'Limited Batch Left' },
  freeDeliveryPromo: { ar: 'شحن وتوريد للمملكة العربية السعودية وكافة دول الخليج', en: 'Supplying Saudi Arabia & All GCC Markets' },

  priceEGP: { ar: 'ر.س', en: 'SAR' },
  saveAmount: { ar: 'وفر', en: 'Save' },
  addToCart: { ar: 'أضف للحجز', en: 'Add to Order' },
  buyNow: { ar: 'احجز الآن', en: 'Book Now' },
  storage: { ar: 'فئة الوزن', en: 'Weight Tier' },
  color: { ar: 'خيار التجهيز', en: 'Prep Option' },
  quantity: { ar: 'العدد', en: 'Quantity' },
  warranty: { ar: 'الضمان والشهادة', en: 'Certification' },
  months: { ar: 'أشهر', en: 'Months' },
  whatsappInquiry: { ar: 'استفسر أو اطلب عرض سعر عبر واتساب', en: 'Request Quote via WhatsApp' },
  quickView: { ar: 'نظرة سريعة', en: 'Quick View' },
  specifications: { ar: 'المواصفات والبيانات', en: 'Specifications' },
  deviceConditionReport: { ar: 'تقرير الفحص البيطري والشرعي', en: 'Vet & Shariah Inspection' },
  similarProducts: { ar: 'مواشٍ وباقات مشابهة', en: 'Similar Livestock & Packs' },

  filters: { ar: 'الفلاتر', en: 'Filters' },
  priceRange: { ar: 'نطاق السعر (ر.س)', en: 'Price Range (SAR)' },
  filterBrand: { ar: 'المنشأ / السلالة', en: 'Origin / Breed' },
  filterCondition: { ar: 'الحالة الصحية', en: 'Health Status' },
  sortBy: { ar: 'الترتيب حسب', en: 'Sort By' },
  sortFeatured: { ar: 'الأكثر طلباً', en: 'Featured' },
  sortPriceAsc: { ar: 'السعر: الأقل أولاً', en: 'Price: Low to High' },
  sortPriceDesc: { ar: 'السعر: الأعلى أولاً', en: 'Price: High to Low' },
  sortRating: { ar: 'الأعلى تقييماً', en: 'Highest Rated' },
  clearFilters: { ar: 'مسح الفلاتر', en: 'Clear Filters' },
  showingProducts: { ar: 'عدد الأصناف المتاحة', en: 'Available items' },

  emptyCart: { ar: 'سلة الحجز فارغة', en: 'Your order cart is empty' },
  emptyCartSub: { ar: 'اختر من الأبقار والأغنام والماعز وباقات الأضاحي ومطاعم المندي.', en: 'Browse cattle, sheep, goats, Udhiyah & Mandi packs.' },
  subtotal: { ar: 'المجموع الفرعي', en: 'Subtotal' },
  shippingFee: { ar: 'تكلفة النقل والتوصيل', en: 'Transport Fee' },
  freeShipping: { ar: 'توصيل مجاني', en: 'Free Delivery' },
  total: { ar: 'الإجمالي النهائي', en: 'Grand Total' },
  proceedToCheckout: { ar: 'متابعة تأكيد الحجز', en: 'Proceed to Booking' },
  checkoutTitle: { ar: 'تأكيد الحجز وبيانات التسليم', en: 'Booking & Delivery Details' },
  customerName: { ar: 'الاسم الكامل / اسم المطعم أو الشركة', en: 'Full Name / Restaurant or Company' },
  customerPhone: { ar: 'رقم الجوال الأساسي', en: 'Primary Mobile Number' },
  customerWhatsApp: { ar: 'رقم الواتساب للتأكيد والمتابعة', en: 'WhatsApp Number for Updates' },
  customerEmail: { ar: 'البريد الإلكتروني (اختياري)', en: 'Email (Optional)' },
  governorate: { ar: 'المنطقة / الدولة', en: 'Region / Country' },
  city: { ar: 'المدينة', en: 'City' },
  detailedAddress: { ar: 'العنوان التفصيلي / موقع المزرعة أو المطعم', en: 'Detailed Address / Farm or Kitchen Location' },
  orderNotes: { ar: 'ملاحظات الذبح أو التقطيع أو موعد التسليم (اختياري)', en: 'Slaughter, cutting, or delivery schedule notes' },

  paymentMethod: { ar: 'طريقة الدفع', en: 'Payment Method' },
  cod: { ar: 'الدفع عند الاستلام بعد المعاينة', en: 'Pay on Delivery after Inspection' },
  codShort: { ar: 'الدفع عند الاستلام', en: 'Cash on Delivery' },
  instapay: { ar: 'تحويل بنكي مباشر (آيبان)', en: 'Direct Bank Transfer (IBAN)' },
  vodafoneCash: { ar: 'تحويل سريع / محفظة إلكترونية', en: 'Instant Wallet Transfer' },
  creditCard: { ar: 'بطاقة بنكية (مدى / Visa / Mastercard)', en: 'Card Payment (Mada / Visa / MC)' },
  instapayInstruction: { ar: 'حوّل المبلغ أو عربون الحجز إلى الحساب البنكي الموضح، ثم أرفق الإيصال أو رقم المرجع:', en: 'Transfer the amount or booking deposit, then attach the receipt or reference number:' },
  vodafoneInstruction: { ar: 'حوّل إلى الرقم الموضح ثم أرفق إثبات التحويل:', en: 'Transfer to the listed number and attach proof of transfer:' },
  uploadReceipt: { ar: 'إرفاق صورة إيصال التحويل', en: 'Upload Transfer Receipt' },
  referenceCode: { ar: 'رقم المرجع / اسم المحول', en: 'Reference Code / Sender Name' },
  confirmOrderBtn: { ar: 'تأكيد وإرسال الطلب', en: 'Confirm & Submit Order' },

  orderPlacedSuccess: { ar: 'تم استلام حجزك بنجاح!', en: 'Booking Received Successfully!' },
  orderNumber: { ar: 'رقم الطلب', en: 'Order Number' },
  whatsappAlertNotice: { ar: 'سيتم التواصل معك وتأكيد كافة التفاصيل وموعد التسليم عبر واتساب.', en: 'Our team will confirm delivery timing and details via WhatsApp.' },
  orderStatus: { ar: 'حالة الطلب', en: 'Order Status' },
  statusPending: { ar: 'قيد المراجعة والتأكيد', en: 'Pending Confirmation' },
  statusConfirmed: { ar: 'تم تأكيد الحجز', en: 'Booking Confirmed' },
  statusProcessing: { ar: 'جاري الفحص والتجهيز', en: 'Inspecting & Preparing' },
  statusShipped: { ar: 'تم التحميل / الانطلاق', en: 'Dispatched' },
  statusOutForDelivery: { ar: 'في طريقه إليك اليوم', en: 'Out for Delivery' },
  statusDelivered: { ar: 'تم التسليم بنجاح', en: 'Delivered' },
  statusCancelled: { ar: 'ملغي', en: 'Cancelled' },
  backToHome: { ar: 'العودة للرئيسية', en: 'Back to Home' },
  trackLive: { ar: 'تتبع الطلب', en: 'Track Order' },

  profile: { ar: 'حسابي', en: 'My Account' },
  signIn: { ar: 'تسجيل الدخول', en: 'Sign In' },
  signUp: { ar: 'إنشاء حساب', en: 'Sign Up' },
  signOut: { ar: 'تسجيل الخروج', en: 'Sign Out' },
  myOrders: { ar: 'طلباتي وحجوزاتي', en: 'My Orders' },
  savedAddresses: { ar: 'العناوين المحفوظة', en: 'Saved Addresses' },
  loginWithGoogle: { ar: 'المتابعة عبر Google', en: 'Continue with Google' },

  shopNow: { ar: 'تصفح المواشي', en: 'Browse Livestock' },
  viewAll: { ar: 'عرض الكل', en: 'View All' },
  browseCategories: { ar: 'الأقسام الرئيسية', en: 'Main Categories' },
  browseCategoriesSub: { ar: 'اختر النوع المناسب للأضحية أو الولائم أو توريد المطاعم والجملة', en: 'Choose livestock for Udhiyah, feasts, Mandi restaurants, or bulk trade' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isRTL: boolean;
  t: (key: string) => string;
  formatPrice: (price: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = readStorage('jood_store_lang');
    return saved === 'en' ? 'en' : 'ar';
  });

  const isRTL = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    writeStorage('jood_store_lang', language);
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState(prev => (prev === 'ar' ? 'en' : 'ar'));

  const t = (key: string): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[language] || entry.ar || key;
  };

  const formatPrice = (price: number): string => {
    const safe = Number.isFinite(Number(price)) ? Math.round(Number(price)) : 0;
    const formatted = safe.toLocaleString('en-US');
    return language === 'ar' ? `${formatted} ر.س` : `${formatted} SAR`;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, isRTL, t, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
