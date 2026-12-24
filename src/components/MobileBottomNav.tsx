import React from 'react';
import { Home, Grid, ShoppingBag, MessageCircle, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { generateWhatsAppWebLink } from '../utils/whatsappService';

export const MobileBottomNav: React.FC = () => {
  const { currentTab, navigate, cartCount, setIsCartOpen, settings } = useStore();
  const { language } = useLanguage();
  const ar = language === 'ar';

  const waHref = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar ? 'السلام عليكم، أود الاستفسار عن عروض جود الخير ستار.' : 'Hello Jood Al-Khair Star.'
  );

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF8F3]/95 dark:bg-[#0B1A15]/95 backdrop-blur-md border-t border-[#E2DAC6] dark:border-[#1F3C30] px-2 py-1.5 flex items-center justify-around">
      <button onClick={() => navigate('home')} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentTab === 'home' ? 'text-[#0E3B2B] dark:text-[#E1C784]' : 'text-[#667971]'}`}>
        <Home className="w-5 h-5" />
        <span>{ar ? 'الرئيسية' : 'Home'}</span>
      </button>
      <button onClick={() => navigate('catalog')} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentTab === 'catalog' ? 'text-[#0E3B2B] dark:text-[#E1C784]' : 'text-[#667971]'}`}>
        <Grid className="w-5 h-5" />
        <span>{ar ? 'المواشي' : 'Catalog'}</span>
      </button>
      <button onClick={() => setIsCartOpen(true)} className="relative flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold text-[#0E3B2B] dark:text-[#E1C784]">
        <ShoppingBag className="w-5 h-5" />
        <span>{ar ? 'الحجز' : 'Cart'}</span>
        {cartCount > 0 && (
          <span className="absolute -top-0.5 end-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C29B48] text-[#09261C] text-[9px] font-black flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
      <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
        <MessageCircle className="w-5 h-5" />
        <span>{ar ? 'واتساب' : 'WhatsApp'}</span>
      </a>
      <button onClick={() => navigate('profile')} className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${currentTab === 'profile' ? 'text-[#0E3B2B] dark:text-[#E1C784]' : 'text-[#667971]'}`}>
        <User className="w-5 h-5" />
        <span>{ar ? 'حسابي' : 'Account'}</span>
      </button>
    </nav>
  );
};
