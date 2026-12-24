import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  Users,
  UserX,
  Mail,
  Settings,
  Calculator,
  ClipboardList,
  TrendingUp,
  Tags,
  ShieldCheck,
  Wrench,
  ArrowUpRight,
  MessageCircle,
  Truck,
  Headset,
  Lock,
  Moon,
  Sun,
  Boxes,
  Coins,
} from 'lucide-react';
import { JoodLogo } from '../../components/JoodLogo';
import { smartTextMatches } from '../../utils/nlpSearch';

export const adminSections = [
  ['overview', 'نظرة عامة', LayoutDashboard, 'الإدارة'],
  ['analytics', 'تحليلات المبيعات', TrendingUp, 'الإدارة'],
  ['products', 'المواشي والباقات', Package, 'الكتالوج والمخزون'],
  ['inventory', 'المخزون والتقارير', Layers, 'الكتالوج والمخزون'],
  ['quality', 'مراجعة البيانات والصور', ShieldCheck, 'الكتالوج والمخزون'],
  ['stocktake', 'الجرد ومطابقة الأعداد', ClipboardList, 'الكتالوج والمخزون'],
  ['reorder', 'خطة التوريد وإعادة الطلب', TrendingUp, 'الكتالوج والمخزون'],
  ['suppliers', 'عروض المزارع والموردين', Boxes, 'الكتالوج والمخزون'],
  ['orders', 'الطلبات والحجوزات', ShoppingBag, 'العملاء والتواصل'],
  ['fulfillment', 'التجهيز والنقل والتسليم', Truck, 'العملاء والتواصل'],
  ['support', 'طلبات المطاعم والدعم', Headset, 'العملاء والتواصل'],
  ['crm', 'العملاء والسلات', Users, 'العملاء والتواصل'],
  ['guests', 'زوار بدون حساب', UserX, 'العملاء والتواصل'],
  ['users', 'المستخدمون والصلاحيات', ShieldCheck, 'العملاء والتواصل'],
  ['emails', 'رسائل البريد', Mail, 'العملاء والتواصل'],
  ['whatsapp', 'إعدادات واتساب', MessageCircle, 'العملاء والتواصل'],
  ['pricing', 'حاسبة التسعير والربح', Calculator, 'أدوات الشركة'],
  ['labels', 'بطاقات المواشي والطباعة', Tags, 'أدوات الشركة'],
  ['tools', 'مركز الأدوات', Wrench, 'أدوات الشركة'],
  ['points', 'نظام النقاط والمكافآت', Coins, 'الإعدادات'],
  ['security', 'الأمان وسجل المراجعة', Lock, 'الإعدادات'],
  ['settings', 'المظهر وإعدادات الموقع', Settings, 'الإعدادات'],
] as const;

export type AdminSection = typeof adminSections[number][0];

export function initialAdminSection(): AdminSection {
  const value = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('section') : '';
  return adminSections.some(([key]) => key === value) ? (value as AdminSection) : 'overview';
}

export const adminSectionsEn: Record<string, { title: string; group: string }> = {
  overview: { title: 'Overview', group: 'Management' },
  analytics: { title: 'Sales Analytics', group: 'Management' },
  products: { title: 'Livestock & Packs', group: 'Catalog & Stock' },
  inventory: { title: 'Inventory & Reports', group: 'Catalog & Stock' },
  quality: { title: 'Data & Image Review', group: 'Catalog & Stock' },
  stocktake: { title: 'Stocktake', group: 'Catalog & Stock' },
  reorder: { title: 'Restock Plan', group: 'Catalog & Stock' },
  suppliers: { title: 'Farm & Supplier Quotes', group: 'Catalog & Stock' },
  orders: { title: 'Orders & Bookings', group: 'Customers & Comms' },
  fulfillment: { title: 'Prep & Delivery', group: 'Customers & Comms' },
  support: { title: 'Mandi Quotes & Support', group: 'Customers & Comms' },
  crm: { title: 'CRM & Carts', group: 'Customers & Comms' },
  guests: { title: 'Guest Visitors', group: 'Customers & Comms' },
  users: { title: 'Users & Permissions', group: 'Customers & Comms' },
  emails: { title: 'Email Templates', group: 'Customers & Comms' },
  whatsapp: { title: 'WhatsApp Settings', group: 'Customers & Comms' },
  pricing: { title: 'Pricing Calculator', group: 'Company Tools' },
  labels: { title: 'Tags & Printing', group: 'Company Tools' },
  tools: { title: 'Tools Center', group: 'Company Tools' },
  points: { title: 'Loyalty Points', group: 'Settings' },
  security: { title: 'Security & Audit Log', group: 'Settings' },
  settings: { title: 'Theme & Site Settings', group: 'Settings' },
};

const DARK_KEY = 'jood_admin_dark_v1';

export function AdminShell({
  active,
  onChange,
  onVisit,
  name,
  children,
  allowed,
  language = 'ar',
}: {
  active: string;
  onChange: (key: AdminSection) => void;
  onVisit: () => void;
  name?: string;
  children: React.ReactNode;
  allowed?: string[];
  language?: string;
}) {
  const ar = language === 'ar';
  const [search, setSearch] = useState('');
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem(DARK_KEY) === '1'; } catch { return false; }
  });
  const toggleDark = () => {
    setDark(prev => {
      const next = !prev;
      try { localStorage.setItem(DARK_KEY, next ? '1' : '0'); } catch {}
      return next;
    });
  };
  const labelOf = (key: string, arTitle: string) => (ar ? arTitle : (adminSectionsEn[key]?.title || arTitle));
  const groupOf = (key: string, arGroup: string) => (ar ? arGroup : (adminSectionsEn[key]?.group || arGroup));
  const visible = adminSections.filter(s => !allowed || allowed.includes(s[0]));
  const sections = visible.filter(s => smartTextMatches(search, `${s[1]} ${s[3]} ${labelOf(s[0], s[1])} ${groupOf(s[0], s[3])}`));
  const activeEntry = adminSections.find(s => s[0] === active);

  return (
    <div className="min-h-screen bg-[#F7F5EE] text-[#162B24]">
      <header className="sticky top-0 z-30 bg-white border-b border-[#E2DAC6] px-4 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <JoodLogo size="sm" showSubtitle={false} forceSurface="light" />
          <span className="text-xs sm:text-sm text-[#52635B] border-s border-[#E2DAC6] ps-3 font-bold">
            {ar ? 'لوحة إدارة جود الخير ستار' : 'Jood Al-Khair Star Admin'}
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden sm:inline text-[#42574F] font-semibold">
            {ar ? `أهلاً، ${name}` : `Hi, ${name}`}
          </span>
          <button
            onClick={toggleDark}
            title={ar ? 'الوضع المريح للعين' : 'Eye-comfort mode'}
            className="flex items-center gap-2 border border-[#E2DAC6] bg-white rounded-xl px-3 py-2 font-bold hover:bg-[#F7F5EE]"
          >
            {dark ? <Sun className="w-4 h-4 text-[#C29B48]" /> : <Moon className="w-4 h-4 text-[#0E3B2B]" />}
          </button>
          <button
            onClick={onVisit}
            className="flex items-center gap-1.5 bg-[#0E3B2B] text-[#F7F5EE] rounded-xl px-3.5 py-2 font-bold hover:bg-[#175941] transition-colors"
          >
            {ar ? 'زيارة الموقع' : 'Visit Site'}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </header>
      <div style={dark ? { filter: 'invert(0.93) hue-rotate(180deg)', background: '#fff' } : undefined}>
        {dark && <style>{'.admin-dark-scope img, .admin-dark-scope svg { filter: invert(1) hue-rotate(180deg); }'}</style>}
        <div className={dark ? 'admin-dark-scope' : ''}>
          <div className="max-w-[1700px] mx-auto lg:grid lg:grid-cols-[245px_minmax(0,1fr)] items-start">
            <aside className="lg:sticky lg:top-[69px] lg:max-h-[calc(100vh-69px)] lg:overflow-y-auto bg-white border-b lg:border-b-0 lg:border-e border-[#E2DAC6] p-4">
              <label className="lg:hidden text-sm font-bold block">
                {ar ? 'أقسام لوحة الإدارة' : 'Admin Sections'}
                <select
                  className="mt-2 w-full border border-[#E2DAC6] p-3 rounded-xl bg-white"
                  value={active}
                  onChange={e => onChange(e.target.value as AdminSection)}
                >
                  {visible.map(([key, title]) => (
                    <option value={key} key={key}>{labelOf(key, title)}</option>
                  ))}
                </select>
              </label>
              <input
                aria-label={ar ? 'بحث في أدوات الإدارة' : 'Search admin tools'}
                placeholder={ar ? 'ابحث عن قسم…' : 'Search section…'}
                className="hidden lg:block w-full rounded-xl border border-[#E2DAC6] p-2.5 text-sm mb-5 bg-[#F7F5EE]"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <nav aria-label={ar ? 'أقسام لوحة الإدارة' : 'Admin Sections'} className="hidden lg:block space-y-5">
                {[...new Set(sections.map(s => groupOf(s[0], s[3])))].map(group => (
                  <section key={group}>
                    <h2 className="text-[11px] font-black text-[#8C6D2A] mb-2 px-3">{group}</h2>
                    <div className="space-y-1">
                      {sections
                        .filter(s => groupOf(s[0], s[3]) === group)
                        .map(([key, title, Icon]) => (
                          <button
                            key={key}
                            aria-current={active === key ? 'page' : undefined}
                            onClick={() => onChange(key)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-start transition-colors ${
                              active === key
                                ? 'bg-[#0E3B2B] text-[#F7F5EE] font-bold shadow-sm'
                                : 'text-[#42574F] hover:bg-[#EFEADD]'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{labelOf(key, title)}</span>
                          </button>
                        ))}
                    </div>
                  </section>
                ))}
              </nav>
            </aside>
            <div className="min-w-0 p-4 sm:p-7">
              <div className="mb-6">
                <p className="text-xs text-[#667971] mb-1">
                  {ar ? 'لوحة الإدارة' : 'Admin'} / {activeEntry ? groupOf(activeEntry[0], activeEntry[3]) : ''}
                </p>
                <h1 className="text-2xl font-black text-[#0E3B2B]">
                  {activeEntry ? labelOf(activeEntry[0], activeEntry[1]) : ''}
                </h1>
              </div>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
