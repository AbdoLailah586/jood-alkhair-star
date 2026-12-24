import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Moon,
  Sun,
  Globe,
  ShieldCheck,
  MessageCircle,
  Truck,
  LayoutDashboard,
} from 'lucide-react';
import { JoodLogo } from './JoodLogo';
import { AccountMenu } from './AccountMenu';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { generateWhatsAppWebLink } from '../utils/whatsappService';

export const Navbar: React.FC = () => {
  const {
    currentTab,
    navigate,
    cartCount,
    setIsCartOpen,
    wishlist,
    searchQuery,
    setSearchQuery,
    settings,
    themeMode,
    toggleThemeMode,
  } = useStore();
  const { language, toggleLanguage } = useLanguage();
  const { canAccessAdmin } = useAuth();
  const ar = language === 'ar';
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('catalog', undefined, { search: searchQuery });
    setMobileOpen(false);
  };

  const navLinks = [
    { key: 'home', ar: 'الرئيسية', en: 'Home' },
    { key: 'catalog', ar: 'المواشي', en: 'Livestock' },
    { key: 'udhiyah', ar: 'الأضاحي والعقائق', en: 'Udhiyah', isCat: true },
    { key: 'mandi_restaurants', ar: 'مطاعم المندي', en: 'Mandi Supply', isCat: true },
    { key: 'wholesale_bulk', ar: 'الجملة والتجار', en: 'Wholesale', isCat: true },
    { key: 'track-order', ar: 'تتبع طلبك', en: 'Track Order' },
    { key: 'contact', ar: 'تواصل معنا', en: 'Contact' },
  ];

  const handleNavClick = (item: typeof navLinks[number]) => {
    if (item.isCat) {
      navigate('catalog', undefined, { category: item.key });
    } else {
      navigate(item.key as any);
    }
    setMobileOpen(false);
  };

  const waHref = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar
      ? 'السلام عليكم، أرغب بالاستفسار عن أسعار المواشي / الأضاحي لدى شركة جود الخير ستار.'
      : 'Hello, I would like to inquire about livestock / Udhiyah pricing at Jood Al-Khair Star.'
  );

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Emerald Announcement Bar */}
      <div className="bg-[#0E3B2B] text-[#F7F5EE] text-[11px] sm:text-xs font-semibold border-b border-[#C29B48]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 sm:h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-5 truncate">
            <span className="inline-flex items-center gap-1.5 text-[#E1C784] truncate">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              {ar ? 'فحص بيطري معتمد وشروط شرعية 100%' : '100% Vet & Shariah Certified'}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 opacity-90">
              <Truck className="w-3.5 h-3.5 text-[#E1C784] shrink-0" />
              {ar ? 'من مراعي أفريقيا إلى السعودية وكافة دول الخليج' : 'From African Pastures to Saudi Arabia & GCC'}
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E1C784] hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{ar ? 'مبيعات واتساب' : 'WhatsApp Sales'}</span>
            </a>
            {canAccessAdmin && (
              <button
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C29B48] text-[#09261C] font-bold hover:bg-[#D9B664] transition-colors"
              >
                <LayoutDashboard className="w-3 h-3" />
                {ar ? 'الإدارة' : 'Admin'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#FAF8F3]/95 dark:bg-[#0B1A15]/95 backdrop-blur-md border-b border-[#E2DAC6] dark:border-[#1F3C30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="focus:outline-none hover:opacity-95 transition-opacity"
            aria-label={ar ? 'العودة للرئيسية - جود الخير ستار' : 'Home - Jood Al-Khair Star'}
          >
            <JoodLogo size="md" showSubtitle={true} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map(item => {
              const isActive = !item.isCat && currentTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`px-3 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0E3B2B] text-[#F7F5EE] dark:bg-[#C29B48] dark:text-[#09261C]'
                      : 'text-[#162B24] dark:text-[#E8EFEA] hover:bg-[#E6EFE9] dark:hover:bg-[#163026]'
                  }`}
                >
                  {ar ? item.ar : item.en}
                </button>
              );
            })}
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <form onSubmit={handleSearch} className="hidden lg:flex items-center relative">
              <Search className="w-4 h-4 text-[#667971] absolute start-3 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={ar ? 'ابحث عن خروف، عجل، مندي...' : 'Search sheep, cattle...'}
                className="w-44 xl:w-48 focus:w-60 transition-all ps-9 pe-3 py-2 rounded-xl bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] text-sm focus:outline-none focus:ring-2 focus:ring-[#C29B48]/60"
              />
            </form>

            <button
              type="button"
              onClick={toggleLanguage}
              title={ar ? 'Switch to English' : 'التبديل للعربية'}
              className="p-2 sm:px-2.5 sm:py-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] text-xs font-black hover:bg-[#EFEADD] dark:hover:bg-[#163026] transition-colors inline-flex items-center gap-1"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{ar ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={toggleThemeMode}
              title={themeMode === 'dark' ? (ar ? 'الوضع النهاري' : 'Light Mode') : (ar ? 'الوضع الليلي' : 'Dark Mode')}
              className="p-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] hover:bg-[#EFEADD] dark:hover:bg-[#163026] transition-colors"
            >
              {themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => navigate('wishlist')}
              className="hidden sm:inline-flex relative p-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] hover:bg-[#EFEADD] dark:hover:bg-[#163026] transition-colors"
              aria-label={ar ? 'المفضلة' : 'Wishlist'}
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C29B48] text-[#09261C] text-[10px] font-black flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <div className="hidden sm:block">
              <AccountMenu />
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E3B2B] dark:bg-[#C29B48] text-[#F7F5EE] dark:text-[#09261C] font-bold text-sm hover:opacity-95 transition-opacity shadow-sm"
              aria-label={ar ? 'فتح سلة الحجز' : 'Open Cart'}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{ar ? 'الحجز' : 'Order'}</span>
              {cartCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#C29B48] dark:bg-[#0E3B2B] text-[#09261C] dark:text-[#F7F5EE] text-xs font-black flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(o => !o)}
              className="xl:hidden p-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#F7F5EE]"
              aria-label={ar ? 'القائمة' : 'Menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#E2DAC6] dark:border-[#1F3C30] bg-[#FAF8F3] dark:bg-[#0B1A15] px-4 py-4 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <Search className="w-4 h-4 text-[#667971] absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={ar ? 'ابحث عن خروف، عجل، تيس، أضحية...' : 'Search sheep, cattle, goats...'}
                className="w-full ps-9 pe-3 py-2.5 rounded-xl bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] text-sm"
              />
            </form>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map(item => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className="text-start px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] text-sm font-bold text-[#0E3B2B] dark:text-[#F7F5EE]"
                >
                  {ar ? item.ar : item.en}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-[#E2DAC6] dark:border-[#1F3C30] flex items-center justify-between gap-2">
              <AccountMenu />
              <button
                type="button"
                onClick={() => { navigate('wishlist'); setMobileOpen(false); }}
                className="px-3 py-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Heart className="w-4 h-4 text-[#C29B48]" />
                {ar ? `المفضلة (${wishlist.length})` : `Wishlist (${wishlist.length})`}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
