import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, User, LogOut, ShieldCheck, Coins, Heart, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { isSyntheticPhoneEmail } from '../utils/deliveryAddress';

export function AccountMenu({ align = 'end' }: { align?: 'start' | 'end' }) {
  const { user, canAccessAdmin: isAdmin, logout, openAuthModal } = useAuth();
  const { navigate, settings } = useStore();
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  if (!user) {
    return (
      <button
        type="button"
        aria-label={ar ? 'تسجيل الدخول' : 'Sign in'}
        onClick={() => openAuthModal()}
        className="flex items-center gap-1.5 rounded-full sm:rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] text-[#0E3B2B] dark:text-[#E1C784] p-2 sm:px-3 sm:py-2 text-xs font-bold hover:bg-[#EFEADD] dark:hover:bg-[#163026] transition-colors shrink-0"
      >
        <User className="w-4 h-4" />
        <span className="hidden md:inline whitespace-nowrap">{ar ? 'دخول' : 'Sign in'}</span>
      </button>
    );
  }

  const go = (tab: Parameters<typeof navigate>[0], section?: string) => {
    setOpen(false);
    navigate(tab, undefined, section ? { section } : { category: 'all', search: '' });
  };

  return (
    <div className="relative shrink-0" ref={root}>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls="account-options"
        aria-label={ar ? 'قائمة حسابي' : 'My account menu'}
        className="flex items-center gap-1.5 rounded-full border border-[#E2DAC6] dark:border-[#1F3C30] bg-white dark:bg-[#11241D] p-0.5 sm:pe-2.5 text-sm shadow-xs hover:border-[#C29B48] transition-colors"
      >
        <span className="w-8 h-8 rounded-full bg-[#EFE7D2] dark:bg-[#C29B48]/25 text-[#0E3B2B] dark:text-[#E1C784] font-black text-xs flex items-center justify-center shrink-0">
          {user.name?.slice(0, 1).toUpperCase() || 'J'}
        </span>
        <span className="hidden md:block max-w-20 truncate text-xs font-bold text-[#162B24] dark:text-[#F7F5EE]">
          {user.name?.split(' ')[0]}
        </span>
        <ChevronDown className="hidden md:block w-3 h-3 text-[#667971]" />
      </button>

      {open && (
        <nav
          id="account-options"
          aria-label={ar ? 'خيارات الحساب' : 'Account options'}
          className={`fixed sm:absolute top-[98px] sm:top-full ${
            align === 'start'
              ? 'inset-x-3 sm:inset-x-auto sm:start-0'
              : 'inset-x-3 sm:inset-x-auto sm:end-0'
          } sm:mt-2 sm:w-64 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-[#11241D] border border-[#E2DAC6] dark:border-[#1F3C30] rounded-2xl shadow-2xl p-2 z-50 text-[#162B24] dark:text-[#F7F5EE]`}
        >
          <p className="px-3 py-2 text-xs text-[#667971] dark:text-[#9BB0A5] truncate border-b border-[#EFEADD] dark:border-[#1F3C30] mb-1">
            {isSyntheticPhoneEmail(user.email) ? (user.phone || user.name) : user.email}
          </p>
          {([
            ['personal', 'الملف الشخصي', 'Profile'],
            ['orders', 'طلباتي وحجوزاتي', 'My Orders'],
            ['addresses', 'عناويني', 'Addresses'],
            ['payments', 'مدفوعاتي', 'Payments'],
            ['preferences', 'اللغة والتفضيلات', 'Preferences'],
            ['security', 'الأمان', 'Security'],
          ] as const).map(([key, a, en]) => (
            <button
              key={key}
              type="button"
              onClick={() => go('profile', key)}
              className="block w-full text-start rounded-xl px-3 py-2 text-sm hover:bg-[#F7F5EE] dark:hover:bg-[#163026] transition-colors"
            >
              {ar ? a : en}
            </button>
          ))}
          {settings.points_settings?.enabled !== false && (
            <button
              type="button"
              onClick={() => go('points')}
              className="flex items-center gap-2 w-full text-start px-3 py-2 text-sm font-bold text-[#9B7830] dark:text-[#E1C784] hover:bg-[#F6ECD2]/60 dark:hover:bg-[#163026] rounded-xl"
            >
              <Coins className="w-4 h-4" />
              {ar ? 'نقاطي ومكافآتي' : 'Points & Rewards'}
            </button>
          )}
          <button
            type="button"
            onClick={() => go('wishlist')}
            className="flex items-center gap-2 w-full text-start px-3 py-2 text-sm hover:bg-[#F7F5EE] dark:hover:bg-[#163026] rounded-xl"
          >
            <Heart className="w-4 h-4 text-[#C29B48]" />
            {ar ? 'المفضلة' : 'Wishlist'}
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => go('admin')}
              className="flex items-center gap-2 w-full text-start px-3 py-2 text-sm font-bold text-[#0E3B2B] dark:text-[#E1C784] bg-[#E6EFE9] dark:bg-[#163026] hover:opacity-90 rounded-xl mt-1"
            >
              <LayoutDashboard className="w-4 h-4" />
              {ar ? 'لوحة إدارة الشركة' : 'Admin Dashboard'}
            </button>
          )}
          <button
            type="button"
            onClick={() => { setOpen(false); logout(); }}
            className="flex items-center gap-2 w-full text-start px-3 py-2 text-sm text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl mt-1"
          >
            <LogOut className="w-4 h-4" />
            {ar ? 'تسجيل الخروج' : 'Sign out'}
          </button>
        </nav>
      )}
    </div>
  );
}
