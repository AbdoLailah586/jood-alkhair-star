import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { generateWhatsAppWebLink } from '../utils/whatsappService';

export const WhatsAppFloatingButton: React.FC = () => {
  const { settings } = useStore();
  const { language } = useLanguage();
  const ar = language === 'ar';

  const waHref = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar
      ? 'السلام عليكم، أتواصل معكم من موقع شركة جود الخير ستار للاستفسار عن المواشي / الأضاحي.'
      : 'Hello, I am reaching out from Jood Al-Khair Star website.'
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ar ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
      className="hidden lg:inline-flex fixed bottom-6 end-6 z-40 items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#0E3B2B] hover:bg-[#175941] text-[#F7F5EE] border-2 border-[#C29B48] shadow-xl hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5 text-[#E1C784]" />
      <span className="hidden sm:inline text-sm font-black">
        {ar ? 'واتساب المبيعات' : 'Sales WhatsApp'}
      </span>
    </a>
  );
};
