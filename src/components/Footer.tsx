import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, ShieldCheck, Globe } from 'lucide-react';
import { JoodLogo } from './JoodLogo';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { generateWhatsAppWebLink } from '../utils/whatsappService';

export const Footer: React.FC = () => {
  const { navigate, settings } = useStore();
  const { language } = useLanguage();
  const ar = language === 'ar';

  const waHref = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar ? 'السلام عليكم، أتواصل معكم من موقع شركة جود الخير ستار.' : 'Hello from Jood Al-Khair Star website.'
  );

  return (
    <footer className="bg-[#09261C] text-[#F7F5EE] border-t-4 border-[#C29B48] mt-10 sm:mt-16 pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
        {/* Brand Column */}
        <div className="col-span-2 lg:col-span-1 space-y-3 sm:space-y-4">
          <JoodLogo variant="full" className="max-w-[240px]" />
          <p className="text-sm text-[#CBD9D1] leading-relaxed">
            {ar
              ? 'شركة جود الخير ستار لتجارة المواشي والأضاحي من مراعي أفريقيا إلى المملكة العربية السعودية ودول الخليج. جودة موثقة وفحص بيطري كامل للأفراد ومطاعم المندي وتجار الجملة.'
              : 'Jood Al-Khair Star supplies vet-certified African livestock (cattle, sheep, and goats) to Saudi Arabia & GCC for Udhiyah, Mandi restaurants, and wholesale partners.'}
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E1C784] bg-[#0E3B2B] px-3 py-1.5 rounded-full border border-[#C29B48]/40">
            <ShieldCheck className="w-4 h-4" />
            {ar ? 'أفريقيا ← السعودية ودول الخليج' : 'Africa → Saudi Arabia & GCC'}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-base font-black text-[#E1C784] mb-4">
            {ar ? 'أقسام المواشي والتوريد' : 'Livestock & Supply'}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#D6E2DB]">
            {[
              ['cattle', 'الأبقار والعجول', 'Cattle & Calves'],
              ['sheep', 'الأغنام والخرفان', 'Sheep & Rams'],
              ['goats', 'الماعز والتيوس', 'Goats & Bucks'],
              ['udhiyah', 'الأضاحي والعقائق', 'Udhiyah & Aqeeqah'],
              ['mandi_restaurants', 'توريد مطاعم المندي', 'Mandi Restaurants'],
              ['wholesale_bulk', 'شحنات الجملة والتجار', 'Wholesale Bulk'],
            ].map(([key, labelAr, labelEn]) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => navigate('catalog', undefined, { category: key })}
                  className="hover:text-[#E1C784] transition-colors"
                >
                  {ar ? labelAr : labelEn}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links & Policies */}
        <div>
          <h3 className="text-base font-black text-[#E1C784] mb-4">
            {ar ? 'روابط مهمة والسياسات' : 'Links & Policies'}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#D6E2DB]">
            {[
              ['track-order', 'تتبع طلبك', 'Track Order'],
              ['points', 'برنامج النقاط والولاء', 'Loyalty Points'],
              ['help', 'الأسئلة الشائعة', 'FAQ & Help'],
              ['contact', 'طلب عرض سعر / تواصل', 'Quote & Contact'],
              ['shipping', 'سياسة النقل والتسليم', 'Delivery Policy'],
              ['refund', 'سياسة المعاينة والإلغاء', 'Inspection & Refunds'],
              ['privacy', 'سياسة الخصوصية', 'Privacy Policy'],
              ['terms', 'الشروط والأحكام', 'Terms & Conditions'],
            ].map(([tab, labelAr, labelEn]) => (
              <li key={tab}>
                <button
                  type="button"
                  onClick={() => navigate(tab as any)}
                  className="hover:text-[#E1C784] transition-colors"
                >
                  {ar ? labelAr : labelEn}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-2 lg:col-span-1 space-y-2.5 sm:space-y-3">
          <h3 className="text-base font-black text-[#E1C784] mb-4">
            {ar ? 'تواصل مع المبيعات' : 'Sales Contact'}
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-[#D6E2DB]">
            <MapPin className="w-4 h-4 text-[#C29B48] shrink-0 mt-1" />
            <span>{ar ? settings.store_address_ar : settings.store_address_en}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-[#D6E2DB]">
            <Phone className="w-4 h-4 text-[#C29B48] shrink-0" />
            <span dir="ltr">{settings.store_phone}</span>
          </div>
          {settings.store_email && (
            <div className="flex items-center gap-2.5 text-sm text-[#D6E2DB]">
              <Mail className="w-4 h-4 text-[#C29B48] shrink-0" />
              <span dir="ltr" className="truncate">{settings.store_email}</span>
            </div>
          )}
          <div className="flex items-start gap-2.5 text-sm text-[#D6E2DB]">
            <Clock className="w-4 h-4 text-[#C29B48] shrink-0 mt-1" />
            <span>{ar ? settings.working_hours_ar : settings.working_hours_en}</span>
          </div>
          <div className="pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#C29B48] text-[#09261C] font-black text-sm hover:bg-[#D9B664] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              {ar ? 'محادثة واتساب مباشرة' : 'Chat on WhatsApp'}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1D4738] bg-[#061B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9AB3A6]">
          <p>
            © {new Date().getFullYear()} {ar ? 'شركة جود الخير ستار لتجارة المواشي — جميع الحقوق محفوظة.' : 'Jood Al-Khair Star Livestock Trade — All rights reserved.'}
          </p>
          <div className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#C29B48]" />
            <span>{ar ? 'السعودية • الإمارات • الكويت • قطر • البحرين • عُمان' : 'KSA • UAE • Kuwait • Qatar • Bahrain • Oman'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
