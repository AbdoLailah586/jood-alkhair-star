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
  Truck,
  LayoutDashboard,
  MapPin,
} from 'lucide-react';
import { JoodLogo } from './JoodLogo';
import { AccountMenu } from './AccountMenu';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const {
    currentTab,
    navigate,
    cartCount,
    setIsCartOpen,
    wishlist,
    searchQuery,
    setSearchQuery,
    themeMode,
    toggleThemeMode,
  } = useStore();
  const { language, toggleLanguage } = useLanguage();
  const { canAccessAdmin } = useAuth();
  const ar = language === 'ar';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('catalog', undefined, { search: searchQuery });
    setMobileOpen(false);
    setDesktopSearchOpen(false);
  };

  const navLinks = [
    { key: 'home', ar: 'الرئيسية', en: 'Home' },
    { key: 'catalog', ar: 'المواشي', en: 'Livestock' },
    { key: 'udhiyah', ar: 'الأضاحي', en: 'Udhiyah', isCat: true },
    { key: 'mandi_restaurants', ar: 'مطاعم المندي', en: 'Mandi', isCat: true },
    { key: 'wholesale_bulk', ar: 'الجملة', en: 'Wholesale', isCat: true },
    { key: 'track-order', ar: 'تتبع طلبك', en: 'Track' },
    { key: 'contact', ar: 'تواصل', en: 'Contact' },
  ];

  const handleNavClick = (item: typeof navLinks[number]) => {
    if (item.isCat) {
      navigate('catalog', undefined, { category: item.key });
    } else {
      navigate(item.key as any);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* 1. Top Slim Emerald Utility Bar (matches JOE Store clean mobile bar!) */}
      <div className="bg-[#0E3B2B] text-[#F7F5EE] text-[10.5px] sm:text-xs font-semibold border-b border-[#C29B48]/30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 truncate">
            <span className="inline-flex items-center gap-1 text-[#E1C784] truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{ar ? 'جود الخير ستار • أفريقيا - السعودية' : 'Jood Al-Khair Star • Africa - KSA'}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1 opacity-90">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E1C784]" />
              {ar ? 'فحص بيطري معتمد وشروط شرعية 100%' : '100% Vet & Shariah Certified'}
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 opacity-90">
              <Truck className="w-3.5 h-3.5 text-[#E1C784]" />
              {ar ? 'توصيل لجميع مناطق السعودية والخليج' : 'Saudi Arabia & GCC Delivery'}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('track-order')}
              className="lg:hidden hover:text-[#E1C784] transition-colors whitespace-nowrap"
            >
              {ar ? 'تتبع طلبك' : 'Track'}
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 hover:text-[#E1C784] transition-colors whitespace-nowrap"
            >
              <Globe className="w-3 h-3" />
              <span>{ar ? 'English' : 'العربية'}</span>
            </button>
            {canAccessAdmin && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C29B48] text-[#09261C] font-black hover:bg-[#D9B664] transition-colors whitespace-nowrap"
              >
                <LayoutDashboard className="w-3 h-3" />
                {ar ? 'الإدارة' : 'Admin'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Main Header Bar (clean, uncluttered, mirrors JOE Store mobile hierarchy!) */}
      <div className="bg-[#FAF8F3]/98 dark:bg-[#0B1A15]/98 backdrop-blur-md border-b border-[#E2DAC6] dark:border-[#1F3C30]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-[68px] flex items-center justify-between gap-2">
          {/* Start (Right in RTL): Hamburger + Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(o => !o)}
              className="lg:hidden p-1.5 rounded-xl text-[#0E3B2B] dark:text-[#F7F5EE] hover:bg-[#EFEADD] dark:hover:bg-[#163026]"
              aria-label={ar ? 'القائمة' : 'Menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="focus:outline-none hover:opacity-95 transition-opacity shrink-0"
              aria-label={ar ? 'الرئيسية - جود الخير ستار' : 'Home - Jood Al-Khair Star'}
            >
              <JoodLogo
                size="sm"
                showSubtitle={true}
                className="[&_span:nth-child(2)]:hidden sm:[&_span:nth-child(2)]:block"
              />
            </button>
          </div>

          {/* Desktop Center Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
            {navLinks.map(item => {
              const isActive = !item.isCat && currentTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`px-2.5 xl:px-3 py-1.5 rounded-xl text-xs xl:text-[13px] font-bold transition-colors whitespace-nowrap ${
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

          {/* End (Left in RTL): Desktop Search + Dark Mode + Account Avatar + Cart */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setDesktopSearchOpen(o => !o)}
              title={ar ? 'بحث' : 'Search'}
              aria-label={ar ? 'بحث' : 'Search'}
              className="hidden lg:inline-flex p-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] hover:bg-[#EFEADD] transition-colors"
            >
              {desktopSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleThemeMode}
              aria-label={themeMode === 'dark' ? (ar ? 'الوضع النهاري' : 'Light Mode') : (ar ? 'الوضع الليلي' : 'Dark Mode')}
              className="p-2 rounded-full sm:rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] hover:bg-[#EFEADD] dark:hover:bg-[#163026] transition-colors"
            >
              {themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => navigate('wishlist')}
              className="hidden sm:inline-flex relative p-2 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] hover:bg-[#EFEADD] transition-colors"
              aria-label={ar ? 'المفضلة' : 'Wishlist'}
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -end-1 min-w-[16px] h-4 px-1 rounded-full bg-[#C29B48] text-[#09261C] text-[9px] font-black flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <AccountMenu align="end" />

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-2 rounded-full sm:rounded-xl bg-[#0E3B2B] dark:bg-[#C29B48] text-[#F7F5EE] dark:text-[#09261C] font-bold text-xs hover:opacity-95 transition-opacity shadow-sm shrink-0"
              aria-label={ar ? 'فتح سلة الحجز' : 'Open Cart'}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{ar ? 'الحجز' : 'Cart'}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -end-1 sm:static min-w-[18px] h-[18px] px-1 rounded-full bg-[#C29B48] dark:bg-[#0E3B2B] text-[#09261C] dark:text-[#F7F5EE] text-[10px] font-black flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 3. Clean Mobile Search Pill Row (matches JOE Store blue-circled header!) */}
        <div className="lg:hidden px-3 pb-2.5">
          <form onSubmit={handleSearch} className="flex items-center bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] rounded-full ps-3 pe-1 py-1 shadow-xs">
            <Search className="w-4 h-4 text-[#667971] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={ar ? 'إيه اللي بتدور عليه؟ خروف، عجل، مندي...' : 'Search sheep, cattle, Udhiyah, Mandi...'}
              className="flex-1 bg-transparent px-2.5 py-1 text-xs focus:outline-none min-w-0"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-full bg-[#0E3B2B] dark:bg-[#C29B48] text-[#F7F5EE] dark:text-[#09261C] text-xs font-black shrink-0"
            >
              {ar ? 'بحث' : 'Go'}
            </button>
          </form>
        </div>

        {/* Expandable Desktop Search Bar */}
        {desktopSearchOpen && (
          <div className="hidden lg:block border-t border-[#E2DAC6] dark:border-[#1F3C30] bg-[#FAF8F3] dark:bg-[#0B1A15] px-6 py-3 shadow-sm">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#667971] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={ar ? 'ابحث عن خروف سواكني، بربري، عجل، تيس، أضحية، أو باقة مطاعم مندي...' : 'Search livestock, Udhiyah, or Mandi supply...'}
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-[#11241D] border border-[#C29B48]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#C29B48]/60"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#0E3B2B] text-[#F7F5EE] font-bold text-sm hover:bg-[#175941] transition-colors"
              >
                {ar ? 'بحث' : 'Search'}
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu Drawer (clean links only — Account is already in header!) */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2DAC6] dark:border-[#1F3C30] bg-[#FAF8F3] dark:bg-[#0B1A15] px-3 py-3 space-y-2.5 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map(item => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className="text-start px-3 py-2.5 rounded-xl bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] text-xs font-bold text-[#0E3B2B] dark:text-[#F7F5EE]"
                >
                  {ar ? item.ar : item.en}
                </button>
              ))}
              <button
                type="button"
                onClick={() => { navigate('wishlist'); setMobileOpen(false); }}
                className="text-start px-3 py-2.5 rounded-xl bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] text-xs font-bold text-[#0E3B2B] dark:text-[#F7F5EE] inline-flex items-center gap-1.5"
              >
                <Heart className="w-3.5 h-3.5 text-[#C29B48]" />
                {ar ? `المفضلة (${wishlist.length})` : `Wishlist (${wishlist.length})`}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
