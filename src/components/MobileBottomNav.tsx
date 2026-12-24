import React from 'react';
import { Home, Grid, ShoppingBag, MessageCircle, User, LayoutDashboard } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { generateWhatsAppWebLink } from '../utils/whatsappService';

export const MobileBottomNav: React.FC = () => {
  const { currentTab, navigate, cartCount, setIsCartOpen, settings } = useStore();
  const { language } = useLanguage();
  const { canAccessAdmin } = useAuth();
  const ar = language === 'ar';

  const waHref = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar ? 'السلام عليكم، أود الاستفسار عن عروض جود الخير ستار.' : 'Hello Jood Al-Khair Star.'
  );

  return (
    <nav className="lg:hidden fixed bottom-2 inset-x-3 z-30 bg-white/95 dark:bg-[#11241D]/95 backdrop-blur-md border border-[#E2DAC6] dark:border-[#1F3C30] rounded-full shadow-2xl px-2 py-1.5 flex items-center justify-around">
      <button
        type="button"
        onClick={() => navigate('home')}
        className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-full text-[10px] font-bold transition-colors ${
          currentTab === 'home'
            ? 'bg-[#0E3B2B] text-[#F7F5EE] dark:bg-[#C29B48] dark:text-[#09261C]'
            : 'text-[#52635B] dark:text-[#C9D5CE]'
        }`}
      >
        <Home className="w-4 h-4" />
        <span>{ar ? 'الرئيسية' : 'Home'}</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('catalog')}
        className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors ${
          currentTab === 'catalog'
            ? 'bg-[#0E3B2B] text-[#F7F5EE] dark:bg-[#C29B48] dark:text-[#09261C]'
            : 'text-[#52635B] dark:text-[#C9D5CE]'
        }`}
      >
        <Grid className="w-4 h-4" />
        <span>{ar ? 'المواشي' : 'Catalog'}</span>
      </button>

      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="relative -mt-4 flex flex-col items-center gap-0.5"
        aria-label={ar ? 'فتح السلة' : 'Open Cart'}
      >
        <span className="w-12 h-12 rounded-full bg-[#0E3B2B] dark:bg-[#C29B48] text-[#F7F5EE] dark:text-[#09261C] border-4 border-[#F7F5EE] dark:border-[#0B1A15] shadow-lg flex items-center justify-center relative">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C29B48] dark:bg-[#0E3B2B] text-[#09261C] dark:text-[#F7F5EE] text-[10px] font-black flex items-center justify-center shadow">
              {cartCount}
            </span>
          )}
        </span>
        <span className="text-[9.5px] font-black text-[#0E3B2B] dark:text-[#E1C784] -mt-0.5">{ar ? 'السلة' : 'Cart'}</span>
      </button>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-700 dark:text-emerald-400"
      >
        <MessageCircle className="w-4 h-4" />
        <span>{ar ? 'واتساب' : 'Chat'}</span>
      </a>

      {canAccessAdmin ? (
        <button
          type="button"
          onClick={() => navigate('admin')}
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full text-[10px] font-bold text-[#9B7830] dark:text-[#E1C784]"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>{ar ? 'الإدارة' : 'Admin'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => navigate('profile')}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors ${
            currentTab === 'profile'
              ? 'bg-[#0E3B2B] text-[#F7F5EE]'
              : 'text-[#52635B] dark:text-[#C9D5CE]'
          }`}
        >
          <User className="w-4 h-4" />
          <span>{ar ? 'حسابي' : 'Account'}</span>
        </button>
      )}
    </nav>
  );
};
