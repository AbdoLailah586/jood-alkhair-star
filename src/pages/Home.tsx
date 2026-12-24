import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  Flame,
  Scale,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Phone,
  Send,
  ChevronLeft,
  ChevronRight,
  Globe,
  UtensilsCrossed,
  HelpCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { ProductCard } from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/Skeletons';
import { STORE_CATEGORIES, countProductsInCategory, productMatchesCategory } from '../utils/categories';
import { generateWhatsAppWebLink } from '../utils/whatsappService';
import { neonDb } from '../services/neonDb';
import { CategoryKey, HeroSlide } from '../types';

export const Home: React.FC = () => {
  const { products: allProducts, isCatalogLoading, navigate, settings } = useStore();
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const products = useMemo(
    () => allProducts.filter(p => p.is_active !== false),
    [allProducts]
  );

  const slides: HeroSlide[] = useMemo(() => {
    if (Array.isArray(settings.hero_slides) && settings.hero_slides.length > 0) {
      return settings.hero_slides;
    }
    return [
      {
        id: 'default-savanna',
        badge: 'من مراعي أفريقيا إلى السعودية والخليج',
        badge_en: 'From African Pastures to Saudi Arabia & GCC',
        title_ar: 'جود الخير ستار — رواد تجارة المواشي والأضاحي',
        title_en: 'Jood Al-Khair Star — Premier Livestock Trade',
        subtitle_ar: 'أبقار وعجول وأغنام وماعز مختارة بعناية ومفحوصة بيطرياً 100% — للأضاحي والعقائق ومطاعم المندي وتجار الجملة.',
        subtitle_en: 'Hand-selected, 100% vet-certified cattle, sheep & goats supplied across Saudi Arabia and GCC.',
        image: '/images/hero-savanna-herd.webp',
        cat: 'all',
      },
    ];
  }, [settings.hero_slides]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCat, setActiveCat] = useState<CategoryKey>('all');

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = window.setInterval(() => {
      setSlideIdx(i => (i + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(t);
  }, [slides.length]);

  const currentSlide = slides[slideIdx % slides.length] || slides[0];

  const categories = useMemo(() => {
    if (Array.isArray(settings.custom_categories) && settings.custom_categories.length > 0) {
      return settings.custom_categories;
    }
    return STORE_CATEGORIES;
  }, [settings.custom_categories]);

  const filteredProducts = useMemo(() => {
    const list = products.filter(p => productMatchesCategory(p, activeCat));
    return list.slice(0, 8);
  }, [products, activeCat]);

  // Wholesale / Mandi Quote Form state (persists to DB via support_tickets)
  const [quoteName, setQuoteName] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteCity, setQuoteCity] = useState('');
  const [quoteType, setQuoteType] = useState<'mandi' | 'udhiyah' | 'wholesale'>('mandi');
  const [quoteQty, setQuoteQty] = useState('');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteError, setQuoteError] = useState('');

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteError('');
    if (!quoteName.trim() || !quotePhone.trim()) {
      setQuoteError(ar ? 'يرجى إدخال الاسم ورقم الجوال للتواصل.' : 'Please enter your name and mobile number.');
      return;
    }
    setQuoteSubmitting(true);
    try {
      const typeLabel =
        quoteType === 'mandi'
          ? 'طلب توريد مطعم مندي / ولائم'
          : quoteType === 'udhiyah'
            ? 'حجز أضاحي / عقائق'
            : 'طلب شحنة جملة وتجار';
      const subject = `${typeLabel} — ${quoteCity || 'السعودية/الخليج'}`;
      const message = [
        `الاسم / المنشأة: ${quoteName.trim()}`,
        `رقم الجوال: ${quotePhone.trim()}`,
        `المدينة / الدولة: ${quoteCity.trim() || 'غير محدد'}`,
        `نوع الطلب: ${typeLabel}`,
        `الكمية / العدد المطلوب: ${quoteQty.trim() || 'حسب الاتفاق'}`,
        quoteNotes.trim() ? `التفاصيل: ${quoteNotes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const res = await neonDb.createSupportTicket(quotePhone.trim(), message, quoteName.trim(), subject);
      if (res?.success) {
        setQuoteSuccess(true);
      } else {
        setQuoteError(res?.error || (ar ? 'تعذر إرسال الطلب، يمكنك التواصل عبر واتساب مباشرة.' : 'Could not submit request. Please contact us on WhatsApp.'));
      }
    } catch {
      setQuoteError(ar ? 'حدث خطأ في الاتصال، حاول مرة أخرى أو راسلنا عبر واتساب.' : 'Connection error. Please retry or reach us via WhatsApp.');
    } finally {
      setQuoteSubmitting(false);
    }
  };

  const waSalesUrl = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar
      ? 'السلام عليكم، أرغب بطلب عرض سعر من شركة جود الخير ستار.'
      : 'Hello, I would like to request a quote from Jood Al-Khair Star.'
  );

  const quoteWaUrl = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    `طلب عرض سعر — جود الخير ستار\nالاسم: ${quoteName}\nالجوال: ${quotePhone}\nالمدينة: ${quoteCity}\nالنوع: ${quoteType}\nالكمية: ${quoteQty}\nملاحظات: ${quoteNotes}`
  );

  return (
    <div className="space-y-9 sm:space-y-20 pb-6 sm:pb-8">
      {/* 1. LUXURY HERO SLIDER — Clean Compact Card on Mobile (no text crowding image!), Full-Bleed on Desktop */}
      <section className="lg:relative lg:overflow-hidden lg:bg-[#09261C] lg:text-[#F7F5EE] px-3 pt-3 lg:p-0">
        {/* Mobile Clean Card Hero (inspired by clean uncluttered editorial card!) */}
        <div className="lg:hidden bg-white dark:bg-[#11241D] rounded-2xl border border-[#E2DAC6] dark:border-[#1F3C30] overflow-hidden shadow-sm">
          <div className="relative aspect-[16/9] bg-[#EFEADD] dark:bg-[#163026]">
            <img
              src={currentSlide.image}
              alt={ar ? currentSlide.title_ar : currentSlide.title_en}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-2 start-2 px-2.5 py-0.5 rounded-full bg-[#0E3B2B]/90 text-[#E8CF8E] text-[10px] font-bold backdrop-blur-sm">
              {ar ? currentSlide.badge : (currentSlide.badge_en || currentSlide.badge)}
            </span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <h1 className="text-base font-black leading-snug text-[#0E3B2B] dark:text-[#FAF8F3] line-clamp-2">
              {ar ? currentSlide.title_ar : (currentSlide.title_en || currentSlide.title_ar)}
            </h1>
            <p className="text-[11.5px] text-[#52635B] dark:text-[#C9D5CE] leading-snug line-clamp-2">
              {ar ? currentSlide.subtitle_ar : (currentSlide.subtitle_en || currentSlide.subtitle_ar)}
            </p>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              {currentSlide.price ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base font-black text-[#0E3B2B] dark:text-[#E8CF8E]">
                    {currentSlide.price} {ar ? 'ر.س' : 'SAR'}
                  </span>
                  {currentSlide.oldPrice && (
                    <span className="text-[11px] line-through text-slate-400">
                      {currentSlide.oldPrice}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-[10.5px] font-bold text-[#9B7830] dark:text-[#E1C784]">
                  {ar ? 'فحص بيطري معتمد 100%' : '100% Vet Certified'}
                </span>
              )}
              <button
                type="button"
                onClick={() => navigate('catalog', undefined, currentSlide.cat && currentSlide.cat !== 'all' ? { category: currentSlide.cat } : undefined)}
                className="jood-btn-primary inline-flex items-center gap-1 px-4 py-2 font-black text-xs shrink-0"
              >
                <span>{ar ? 'تصفح العرض' : 'Shop Now'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
            {slides.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-1">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`${i + 1}`}
                    onClick={() => setSlideIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === slideIdx ? 'w-6 bg-[#0E3B2B] dark:bg-[#C29B48]' : 'w-1.5 bg-[#D4CBB4] dark:bg-white/25'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Full-Bleed Dramatic Hero */}
        <div className="hidden lg:flex relative min-h-[620px] items-center">
          {/* Background Image */}
          <img
            src={currentSlide.image}
            alt={ar ? currentSlide.title_ar : currentSlide.title_en}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          />
          {/* Deep Emerald Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: isRTL
                ? 'linear-gradient(270deg, rgba(9,38,28,0.92) 0%, rgba(14,59,43,0.78) 48%, rgba(9,38,28,0.34) 100%)'
                : 'linear-gradient(90deg, rgba(9,38,28,0.92) 0%, rgba(14,59,43,0.78) 48%, rgba(9,38,28,0.34) 100%)',
            }}
          />
          {/* Subtle Gold Bottom Accent */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C29B48] to-transparent opacity-80" />

          <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 pt-7 pb-14 sm:py-16 w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-6 sm:gap-10 items-center">
            <div className="space-y-3 sm:space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#C29B48]/20 border border-[#C29B48]/60 text-[#E8CF8E] text-[10.5px] sm:text-sm font-bold backdrop-blur-sm">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                <span>{ar ? currentSlide.badge : (currentSlide.badge_en || currentSlide.badge)}</span>
              </div>

              <h1 className="text-[22px] sm:text-5xl lg:text-[54px] font-black leading-[1.2] tracking-tight text-[#FAF8F3]">
                {ar ? currentSlide.title_ar : (currentSlide.title_en || currentSlide.title_ar)}
              </h1>

              <p className="text-xs sm:text-lg text-[#D9E5DE] leading-relaxed font-medium line-clamp-3 sm:line-clamp-none">
                {ar ? currentSlide.subtitle_ar : (currentSlide.subtitle_en || currentSlide.subtitle_ar)}
              </p>

              {currentSlide.price && (
                <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1 sm:py-2 rounded-xl sm:rounded-2xl bg-white/10 border border-[#C29B48]/40 backdrop-blur-sm">
                  <span className="text-[10.5px] sm:text-xs text-[#E1C784] font-bold">
                    {ar ? 'تبدأ من' : 'Starting from'}
                  </span>
                  <span className="text-lg sm:text-2xl font-black text-[#E8CF8E]">
                    {currentSlide.price} {ar ? 'ر.س' : 'SAR'}
                  </span>
                  {currentSlide.oldPrice && (
                    <span className="text-xs sm:text-sm line-through text-white/50">
                      {currentSlide.oldPrice} {ar ? 'ر.س' : 'SAR'}
                    </span>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-2 sm:gap-3 pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={() => navigate('catalog', undefined, currentSlide.cat && currentSlide.cat !== 'all' ? { category: currentSlide.cat } : undefined)}
                  className="jood-btn-gold inline-flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3.5 font-black text-xs sm:text-base shadow-lg"
                >
                  <span>{ar ? 'تصفح المواشي والأضاحي' : 'Browse Livestock'}</span>
                  <ArrowIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
                <a
                  href="#mandi-quote"
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-6 py-2.5 sm:py-3.5 rounded-[12px] sm:rounded-[14px] border border-[#E1C784]/70 sm:border-2 bg-[#0E3B2B]/55 hover:bg-[#0E3B2B] text-[#FAF8F3] font-bold text-xs sm:text-base backdrop-blur-sm transition-colors"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E1C784]" />
                  <span>{ar ? 'عرض سعر للمطاعم والجملة' : 'Mandi & Wholesale'}</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="hidden sm:flex pt-4 flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-[#D6E3DC] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E1C784]" />
                  {ar ? 'شهادات بيطرية وحجر صحي' : 'Vet & Quarantine Certified'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E1C784]" />
                  {ar ? 'السعودية وكافة دول الخليج' : 'Saudi Arabia & GCC'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E1C784]" />
                  {ar ? 'أفراد • أضاحي • مطاعم • جملة' : 'Retail • Udhiyah • B2B'}
                </span>
              </div>
            </div>

            {/* Official Crest Showcase Card on Desktop */}
            <div className="hidden lg:flex justify-center">
              <div className="relative p-6 rounded-[36px] bg-[#F7F5EE]/95 border-2 border-[#C29B48] shadow-2xl max-w-[330px] text-center space-y-3">
                <img
                  src="/logo-emblem.webp"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo-emblem.png'; }}
                  alt={ar ? 'شعار شركة جود الخير ستار' : 'Jood Al-Khair Star Crest'}
                  className="w-44 h-44 mx-auto rounded-full object-cover shadow-md ring-4 ring-[#C29B48]/40"
                />
                <div className="space-y-1">
                  <p className="text-xl font-black text-[#0E3B2B]">
                    {ar ? 'جود الخير ستار' : 'JOOD AL-KHAIR STAR'}
                  </p>
                  <p className="text-xs font-bold text-[#8C6D2A]">
                    {ar ? 'تجارة المواشي • أفريقيا - السعودية' : 'African & Saudi Livestock Trade'}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E2DAC6] text-[#0E3B2B]">
                  <div>
                    <p className="text-lg font-black">100%</p>
                    <p className="text-[10px] font-bold text-[#52635B]">{ar ? 'فحص بيطري' : 'Vet Check'}</p>
                  </div>
                  <div className="border-x border-[#E2DAC6]">
                    <p className="text-lg font-black">6</p>
                    <p className="text-[10px] font-bold text-[#52635B]">{ar ? 'دول خليجية' : 'GCC Markets'}</p>
                  </div>
                  <div>
                    <p className="text-lg font-black">24/7</p>
                    <p className="text-[10px] font-bold text-[#52635B]">{ar ? 'موسم الأضاحي' : 'Eid Support'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Controls */}
          {slides.length > 1 && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
              <button
                type="button"
                aria-label={ar ? 'الشريحة السابقة' : 'Previous slide'}
                onClick={() => setSlideIdx(i => (i - 1 + slides.length) % slides.length)}
                className="w-9 h-9 rounded-full bg-[#09261C]/70 border border-[#C29B48]/50 text-[#F7F5EE] flex items-center justify-center hover:bg-[#C29B48] hover:text-[#09261C] transition-colors"
              >
                {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <div className="flex items-center gap-1.5">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`${i + 1}`}
                    onClick={() => setSlideIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === slideIdx ? 'w-8 bg-[#C29B48]' : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label={ar ? 'الشريحة التالية' : 'Next slide'}
                onClick={() => setSlideIdx(i => (i + 1) % slides.length)}
                className="w-9 h-9 rounded-full bg-[#09261C]/70 border border-[#C29B48]/50 text-[#F7F5EE] flex items-center justify-center hover:bg-[#C29B48] hover:text-[#09261C] transition-colors"
              >
                {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2. TRUST VALUE PILLARS */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:-mt-14 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5">
          {[
            {
              icon: ShieldCheck,
              title: ar ? 'فحص بيطري معتمد' : 'Vet Certified Quality',
              desc: ar ? 'شهادات صحة وحجر صحي رسمي لكل شحنة' : 'Official health & quarantine certificates',
            },
            {
              icon: Globe,
              title: ar ? 'مباشرة من مراعي أفريقيا' : 'Direct from Africa',
              desc: ar ? 'السودان • الصومال • إثيوبيا بدون وسطاء' : 'Sudan, Somalia & Ethiopia direct sourcing',
            },
            {
              icon: Award,
              title: ar ? 'أضاحي مطابقة شرعياً' : 'Shariah Compliant',
              desc: ar ? 'انتقاء دقيق للسن والسلامة وتوثيق الذبح' : 'Verified age, health & slaughter proofs',
            },
            {
              icon: Truck,
              title: ar ? 'توريد السعودية والخليج' : 'KSA & GCC Delivery',
              desc: ar ? 'نقل حي ومبرد للأفراد ومطاعم المندي' : 'Live & chilled trucks for retail and B2B',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] rounded-xl sm:rounded-2xl p-2.5 sm:p-5 shadow-sm sm:shadow-md flex items-center gap-2 sm:gap-3"
            >
              <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#0E3B2B] dark:bg-[#C29B48] text-[#E1C784] dark:text-[#09261C] flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[11px] sm:text-[15px] font-black text-[#0E3B2B] dark:text-[#F7F5EE] leading-tight">{item.title}</h3>
                <p className="text-[9.5px] sm:text-xs text-[#52635B] dark:text-[#9BB0A5] mt-0.5 leading-snug line-clamp-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 space-y-4 sm:space-y-7">
        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="text-[10px] sm:text-xs font-black text-[#9B7830] dark:text-[#E1C784] tracking-wider uppercase">
              {ar ? 'أقسام جود الخير ستار' : 'OUR CATEGORIES'}
            </span>
            <h2 className="text-lg sm:text-3xl font-black text-[#0E3B2B] dark:text-[#F7F5EE] mt-0.5 sm:mt-1">
              {ar ? 'اختر نوع المواشي أو التوريد' : 'Explore Livestock & Supply'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-black text-[#0E3B2B] dark:text-[#E1C784] hover:underline whitespace-nowrap shrink-0"
          >
            {ar ? 'الكل' : 'View All'}
            <ArrowIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
          {categories.map(cat => {
            const count = countProductsInCategory(products, cat.key);
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => navigate('catalog', undefined, { category: cat.key })}
                className="group relative aspect-square sm:aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden border border-[#E2DAC6] dark:border-[#1F3C30] shadow-sm hover:shadow-xl transition-all text-start"
              >
                <img
                  src={cat.image || '/images/cat-sheep.webp'}
                  alt={ar ? cat.name_ar : cat.name_en}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09261C]/95 via-[#09261C]/35 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-2 sm:p-3.5 text-[#F7F5EE]">
                  <p className="text-[11px] sm:text-[15px] font-black leading-tight line-clamp-2">
                    {ar ? cat.name_ar : cat.name_en}
                  </p>
                  <p className="text-[9px] sm:text-[11px] font-semibold text-[#E1C784] mt-0.5">
                    {ar ? `${count} متاح` : `${count}`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED LIVESTOCK SHOWCASE */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 space-y-4 sm:space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-[10px] sm:text-xs font-black text-[#9B7830] dark:text-[#E1C784]">
              {ar ? 'العروض المتاحة الآن' : 'AVAILABLE NOW'}
            </span>
            <h2 className="text-lg sm:text-3xl font-black text-[#0E3B2B] dark:text-[#F7F5EE] mt-0.5 sm:mt-1">
              {ar ? 'أبرز المواشي والأضاحي والباقات' : 'Featured Livestock & Packs'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
            {[
              ['all', 'الكل', 'All'],
              ['cattle', 'أبقار', 'Cattle'],
              ['sheep', 'أغنام', 'Sheep'],
              ['goats', 'ماعز', 'Goats'],
              ['udhiyah', 'أضاحي', 'Udhiyah'],
              ['mandi_restaurants', 'مندي', 'Mandi'],
              ['wholesale_bulk', 'جملة', 'Bulk'],
            ].map(([key, labelAr, labelEn]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCat(key)}
                className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                  activeCat === key
                    ? 'bg-[#0E3B2B] text-[#F7F5EE] dark:bg-[#C29B48] dark:text-[#09261C]'
                    : 'bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] text-[#42574F] dark:text-[#C9D5CE] hover:border-[#C29B48]'
                }`}
              >
                {ar ? labelAr : labelEn}
              </button>
            ))}
          </div>
        </div>

        {isCatalogLoading && products.length === 0 ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {filteredProducts.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => navigate('catalog', undefined, activeCat !== 'all' ? { category: activeCat } : undefined)}
            className="jood-btn-primary inline-flex items-center gap-2 px-7 py-3.5 font-black text-sm"
          >
            <span>{ar ? 'استعراض جميع المواشي والأسعار' : 'View All Livestock & Pricing'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. AFRICA -> SAUDI ARABIA & GULF SUPPLY CHAIN */}
      <section className="bg-[#0E3B2B] text-[#F7F5EE] relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C29B48] to-transparent" />
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-10 sm:py-20 space-y-6 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C29B48]/20 border border-[#C29B48]/50 text-[#E8CF8E] text-[10px] sm:text-xs font-bold">
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              {ar ? 'من المراعي الأفريقية إلى بابك في الخليج' : 'From African Pastures to Your Door in the Gulf'}
            </span>
            <h2 className="text-xl sm:text-4xl font-black">
              {ar ? 'رحلة الجودة في جود الخير ستار' : 'Our Quality & Supply Chain Journey'}
            </h2>
            <p className="text-xs sm:text-base text-[#CBD9D1]">
              {ar
                ? 'نشرف بأنفسنا على كل مرحلة لضمان وصول مواشٍ صحية ومطابقة للمعايير البيطرية والشرعية في الموعد المحدد.'
                : 'We directly supervise every milestone from pasture selection to final delivery across Saudi Arabia and GCC.'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {[
              {
                step: '01',
                title: ar ? 'الانتقاء من أفريقيا' : 'Pasture Selection',
                desc: ar ? 'اختيار رؤوس منتقاة من أفضل سلالات السودان والصومال وإثيوبيا بعناية تامة.' : 'Hand-selecting prime breeds directly from Sudan, Somalia, and Ethiopia.',
              },
              {
                step: '02',
                title: ar ? 'الفحص البيطري والتحصين' : 'Vet Inspection',
                desc: ar ? 'حجر صحي وتطعيمات كاملة مع شهادات بيطرية رسمية ومطابقة الشروط الشرعية.' : 'Full quarantine, vaccinations, official certificates, and Shariah compliance.',
              },
              {
                step: '03',
                title: ar ? 'الشحن والنقل المجهز' : 'Certified Transport',
                desc: ar ? 'شحن منتظم إلى موانئ السعودية ونقل عبر شاحنات مواشي ومبردة حديثة.' : 'Direct sea/land transit to Saudi ports and specialized livestock/chilled trucks.',
              },
              {
                step: '04',
                title: ar ? 'التسليم أو الذبح الشرعي' : 'Delivery or Slaughter',
                desc: ar ? 'تسليم حي للمنازل والمزارع، أو ذبح وتغليف مبرد لمطاعم المندي والأضاحي.' : 'Live delivery to farms/homes, or halal slaughter & chilled boxing for Mandi & Eid.',
              },
            ].map(item => (
              <div
                key={item.step}
                className="relative p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#144735] border border-[#C29B48]/30 hover:border-[#C29B48] transition-colors space-y-1.5 sm:space-y-3"
              >
                <span className="text-2xl sm:text-4xl font-black text-[#C29B48]/75 font-outfit">{item.step}</span>
                <h3 className="text-xs sm:text-lg font-black text-[#FAF8F3]">{item.title}</h3>
                <p className="text-[10.5px] sm:text-sm text-[#CBD9D1] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#C29B48] to-transparent" />
      </section>

      {/* 6. UDHIYAH & AQEEQAH SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="rounded-2xl sm:rounded-[32px] overflow-hidden bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] shadow-lg grid lg:grid-cols-2">
          <div className="relative min-h-[190px] sm:min-h-[300px] lg:min-h-[420px]">
            <img
              src="/images/hero-udhiyah-rams.webp"
              alt={ar ? 'أضاحي عيد الأضحى' : 'Eid Udhiyah Rams'}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 sm:top-5 start-3 sm:start-5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#C29B48] text-[#09261C] text-[10px] sm:text-xs font-black shadow">
              {ar ? 'موسم الأضاحي والعقائق' : 'Udhiyah & Aqeeqah Season'}
            </div>
          </div>
          <div className="p-4 sm:p-11 flex flex-col justify-center space-y-3 sm:space-y-5">
            <h2 className="text-lg sm:text-3xl font-black text-[#0E3B2B] dark:text-[#F7F5EE] leading-tight">
              {ar ? 'احجز أضحيتك مبكراً براحة بال وتوثيق كامل' : 'Reserve Your Eid Udhiyah with Peace of Mind'}
            </h2>
            <p className="text-sm sm:text-base text-[#42574F] dark:text-[#C9D5CE] leading-relaxed">
              {ar
                ? 'نوفر خرفان سواكني وبربري وأسهم أبقار أفريقية (1/7) مستوفية لكافة الشروط الشرعية والصحية. اختر بين التسليم الحي، أو الذبح والتقطيع والتغليف المبرد، أو التوزيع الخيري مع التوثيق.'
                : 'Choose from Sawakni & Barbari rams or 1/7 beef shares meeting full Shariah and health standards. Live delivery, halal chilled boxing, or documented charity distribution.'}
            </p>
            <ul className="space-y-2.5 text-sm font-bold text-[#162B24] dark:text-[#E8EFEA]">
              {[
                ar ? 'عربون حجز مرن لتثبيت السعر قبل ذروة الموسم' : 'Flexible booking deposit to lock seasonal rates',
                ar ? 'أسهم أبقار 1/7 مقسمة بعدل وتغليف نظيف' : 'Fairly divided, cleanly boxed 1/7 cattle shares',
                ar ? 'تحديثات فورية لحالة الطلب والتسليم عبر واتساب' : 'Instant WhatsApp order & dispatch updates',
              ].map((txt, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C29B48] shrink-0" />
                  <span>{txt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('catalog', undefined, { category: 'udhiyah' })}
                className="jood-btn-primary inline-flex items-center gap-2 px-6 py-3 font-black text-sm"
              >
                <span>{ar ? 'تصفح باقات الأضاحي' : 'Explore Udhiyah Packages'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
              <a
                href={waSalesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] border border-[#C29B48] text-[#0E3B2B] dark:text-[#E1C784] font-bold text-sm hover:bg-[#F6ECD2] dark:hover:bg-[#163026] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{ar ? 'استشارة واتساب' : 'WhatsApp Inquiry'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MANDI RESTAURANTS & WHOLESALE QUOTE SECTION (LIVE DB) */}
      <section id="mandi-quote" className="max-w-7xl mx-auto px-3 sm:px-6 scroll-mt-24">
        <div className="rounded-2xl sm:rounded-[32px] overflow-hidden bg-[#0E3B2B] text-[#F7F5EE] border-2 border-[#C29B48]/50 shadow-xl grid lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Editorial Image */}
          <div className="relative min-h-[190px] sm:min-h-[280px] flex flex-col justify-end p-4 sm:p-10">
            <img
              src="/images/cat-mandi-supply.webp"
              alt={ar ? 'توريد مطاعم المندي' : 'Mandi Restaurant Supply'}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09261C]/95 via-[#09261C]/60 to-[#09261C]/30" />
            <div className="relative z-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C29B48] text-[#09261C] text-xs font-black">
                <Flame className="w-3.5 h-3.5" />
                {ar ? 'قطاع المطاعم والجملة B2B' : 'Restaurants & Wholesale B2B'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                {ar ? 'توريد مستمر لمطاعم المندي والمطابخ الكبرى وتجار المواشي' : 'Dedicated Supply for Mandi Restaurants & Bulk Buyers'}
              </h2>
              <p className="text-sm text-[#D8E5DD] leading-relaxed">
                {ar
                  ? 'نوفّر تيوس وخرفان وأبقار بأوزان متجانسة وعقود توريد أسبوعية أو شهرية بأسعار منافسة في الرياض وجدة والدمام وكافة دول الخليج.'
                  : 'Uniform goats, sheep, and cattle on weekly or monthly contracts with competitive wholesale rates across Riyadh, Jeddah, Dammam & GCC.'}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold text-[#E1C784]">
                <span className="inline-flex items-center gap-1"><Scale className="w-4 h-4" />{ar ? 'أوزان متجانسة' : 'Uniform Weights'}</span>
                <span className="inline-flex items-center gap-1"><Truck className="w-4 h-4" />{ar ? 'جدولة توصيل ثابتة' : 'Scheduled Delivery'}</span>
                <span className="inline-flex items-center gap-1"><Phone className="w-4 h-4" />{ar ? 'مسؤول مبيعات مخصص' : 'Dedicated Account Mgr'}</span>
              </div>
            </div>
          </div>

          {/* Right Live Quote Form */}
          <div className="p-4 sm:p-10 bg-[#114231]">
            <h3 className="text-xl font-black text-[#E8CF8E] mb-1">
              {ar ? 'اطلب عرض سعر فوري' : 'Request an Instant Quote'}
            </h3>
            <p className="text-xs sm:text-sm text-[#CBD9D1] mb-6">
              {ar
                ? 'أرسل طلبك الآن ليصلك عرض السعر مباشرة من فريق المبيعات (ويحفظ تلقائياً في نظام الإدارة).'
                : 'Submit your details to receive a tailored quote from our sales team.'}
            </p>

            {quoteSuccess ? (
              <div className="rounded-2xl bg-[#0E3B2B] border border-[#C29B48] p-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#E1C784] mx-auto" />
                <h4 className="text-lg font-black">{ar ? 'تم استلام طلب عرض السعر بنجاح!' : 'Quote Request Submitted!'}</h4>
                <p className="text-sm text-[#D6E3DC]">
                  {ar ? 'سيتواصل معك مسؤول المبيعات خلال أقرب وقت. يمكنك أيضاً إرسال نفس التفاصيل عبر واتساب للتنسيق الأسرع.' : 'Our sales team will reach out shortly. You may also send this summary via WhatsApp.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={quoteWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jood-btn-gold inline-flex items-center gap-2 px-5 py-2.5 text-sm font-black"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {ar ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}
                  </a>
                  <button
                    type="button"
                    onClick={() => { setQuoteSuccess(false); setQuoteNotes(''); setQuoteQty(''); }}
                    className="px-4 py-2.5 rounded-xl border border-white/30 text-sm font-bold hover:bg-white/10"
                  >
                    {ar ? 'طلب جديد' : 'New Request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['mandi', 'مطعم مندي', 'Mandi'],
                    ['udhiyah', 'أضاحي', 'Udhiyah'],
                    ['wholesale', 'جملة وتجار', 'Wholesale'],
                  ].map(([k, la, le]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setQuoteType(k as any)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-black border transition-colors ${
                        quoteType === k
                          ? 'bg-[#C29B48] text-[#09261C] border-[#C29B48]'
                          : 'bg-[#0E3B2B] text-[#E8EFEA] border-white/15 hover:border-[#C29B48]/60'
                      }`}
                    >
                      {ar ? la : le}
                    </button>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={quoteName}
                    onChange={e => setQuoteName(e.target.value)}
                    placeholder={ar ? 'الاسم أو اسم المطعم / الشركة *' : 'Name / Restaurant / Company *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#09261C]/70 border border-white/15 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-[#C29B48]"
                  />
                  <input
                    required
                    dir="ltr"
                    value={quotePhone}
                    onChange={e => setQuotePhone(e.target.value)}
                    placeholder={ar ? '+966 5X XXX XXXX *' : '+966 5X XXX XXXX *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#09261C]/70 border border-white/15 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-[#C29B48] text-start"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    value={quoteCity}
                    onChange={e => setQuoteCity(e.target.value)}
                    placeholder={ar ? 'المدينة / الدولة (مثال: الرياض، جدة، دبي)' : 'City / Country (e.g. Riyadh, Jeddah)'}
                    className="w-full px-4 py-3 rounded-xl bg-[#09261C]/70 border border-white/15 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-[#C29B48]"
                  />
                  <input
                    value={quoteQty}
                    onChange={e => setQuoteQty(e.target.value)}
                    placeholder={ar ? 'الكمية المتوقعة (مثال: 15 تيس أسبوعياً)' : 'Estimated qty (e.g. 15 goats/week)'}
                    className="w-full px-4 py-3 rounded-xl bg-[#09261C]/70 border border-white/15 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-[#C29B48]"
                  />
                </div>

                <textarea
                  rows={3}
                  value={quoteNotes}
                  onChange={e => setQuoteNotes(e.target.value)}
                  placeholder={ar ? 'اذكر السلالة أو الأوزان أو موعد التوريد المطلوب...' : 'Specify breed, weight range, or schedule...'}
                  className="w-full px-4 py-3 rounded-xl bg-[#09261C]/70 border border-white/15 text-white placeholder:text-white/50 text-sm focus:outline-none focus:border-[#C29B48]"
                />

                {quoteError && (
                  <p className="text-xs font-bold text-amber-200 bg-rose-900/40 border border-rose-400/30 rounded-xl px-3 py-2">
                    {quoteError}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={quoteSubmitting}
                    className="jood-btn-gold flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-6 py-3.5 font-black text-sm disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{quoteSubmitting ? (ar ? 'جاري الإرسال...' : 'Sending...') : (ar ? 'إرسال طلب عرض السعر' : 'Submit Quote Request')}</span>
                  </button>
                  <a
                    href={quoteWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[14px] border border-[#C29B48]/70 text-[#E8CF8E] font-bold text-sm hover:bg-[#09261C]/60 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{ar ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 space-y-4 sm:space-y-6">
        <div className="text-center space-y-1.5 sm:space-y-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-[#9B7830] dark:text-[#E1C784]">
            <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {ar ? 'أسئلة شائعة' : 'FAQ'}
          </span>
          <h2 className="text-lg sm:text-3xl font-black text-[#0E3B2B] dark:text-[#F7F5EE]">
            {ar ? 'كل ما تحتاج معرفته قبل الحجز أو التعاقد' : 'Frequently Asked Questions'}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-4">
          {[
            {
              q: ar ? 'من أي دول يتم استيراد المواشي؟' : 'Where are the livestock sourced from?',
              a: ar
                ? 'نستورد مباشرة من مراعي طبيعية مختارة في السودان والصومال وإثيوبيا وجيبوتي تحت إشراف بيطري كامل.'
                : 'We source directly from trusted natural pastures in Sudan, Somalia, Ethiopia, and Djibouti under strict vet supervision.',
            },
            {
              q: ar ? 'هل المواشي مطابقة لشروط الأضحية الشرعية؟' : 'Are the animals Shariah-compliant for Udhiyah?',
              a: ar
                ? 'نعم، جميع الأضاحي تُختار مستوفية للسن الشرعي وسليمة من العيوب مع إمكانية التوثيق والتقسيم العادل لأسهم البقر.'
                : 'Yes. Every Udhiyah meets the required age and health conditions, with optional slaughter documentation and 1/7 beef shares.',
            },
            {
              q: ar ? 'هل توفرون عقود توريد لمطاعم المندي؟' : 'Do you offer contracts for Mandi restaurants?',
              a: ar
                ? 'بكل تأكيد! نقدم عقوداً أسبوعية وشهرية بأوزان متجانسة للتيوس والخرفان مع توصيل مبرد منتظم وفواتير رسمية.'
                : 'Absolutely. We provide weekly and monthly contracts with uniform goat/sheep weights, chilled delivery, and formal invoicing.',
            },
            {
              q: ar ? 'هل التوصيل متاح لجميع مدن السعودية والخليج؟' : 'Do you deliver across Saudi Arabia and GCC?',
              a: ar
                ? 'نعم، نغطي كافة مناطق المملكة الـ 13 بالإضافة إلى شحنات وتوريد لدول الخليج (الإمارات، الكويت، قطر، البحرين، عُمان).'
                : 'Yes, we cover all 13 Saudi regions as well as GCC deliveries (UAE, Kuwait, Qatar, Bahrain, and Oman).',
            },
          ].map((faq, i) => (
            <div
              key={i}
              className="p-3.5 sm:p-6 rounded-xl sm:rounded-2xl bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] space-y-1 sm:space-y-2 shadow-sm"
            >
              <h3 className="text-xs sm:text-base font-black text-[#0E3B2B] dark:text-[#E1C784]">{faq.q}</h3>
              <p className="text-[11px] sm:text-sm text-[#42574F] dark:text-[#C9D5CE] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
