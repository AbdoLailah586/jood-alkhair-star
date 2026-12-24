import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface JoodLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  variant?: 'emblem' | 'full';
  forceSurface?: 'light' | 'dark' | 'auto';
  themeOverride?: string;
  className?: string;
}

const SIZES = {
  xs: { img: 'w-8 h-8', title: 'text-sm', sub: 'text-[10px]' },
  sm: { img: 'w-10 h-10', title: 'text-base', sub: 'text-[11px]' },
  md: { img: 'w-12 h-12', title: 'text-lg', sub: 'text-xs' },
  lg: { img: 'w-16 h-16', title: 'text-xl', sub: 'text-xs' },
  xl: { img: 'w-24 h-24', title: 'text-2xl', sub: 'text-sm' },
};

export const JoodLogo: React.FC<JoodLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  variant = 'emblem',
  forceSurface = 'auto',
  className = '',
}) => {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const dim = SIZES[size] || SIZES.md;

  if (variant === 'full') {
    return (
      <div className={`inline-flex items-center justify-center rounded-2xl bg-[#F7F5EE] p-3 shadow-sm border border-[#C29B48]/30 ${className}`}>
        <img
          src="/logo-full.webp"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo-full.jpg'; }}
          alt={ar ? 'جود الخير ستار - تجارة المواشي أفريقيا - السعودية' : 'Jood Al-Khair Star - African & Saudi Livestock Trade'}
          className="w-auto max-h-44 object-contain"
        />
      </div>
    );
  }

  const titleColor =
    forceSurface === 'dark'
      ? 'text-[#F7F5EE]'
      : forceSurface === 'light'
        ? 'text-[#0E3B2B]'
        : 'text-[#0E3B2B] dark:text-[#F7F5EE]';
  const subColor =
    forceSurface === 'dark'
      ? 'text-[#E1C784]'
      : forceSurface === 'light'
        ? 'text-[#8C6D2A]'
        : 'text-[#8C6D2A] dark:text-[#E1C784]';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
      <div className={`relative ${dim.img} rounded-full overflow-hidden ring-2 ring-[#C29B48]/60 shadow-sm bg-[#F7F5EE] shrink-0`}>
        <img
          src="/logo-emblem.webp"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo-emblem.png'; }}
          alt={ar ? 'شعار جود الخير ستار' : 'Jood Al-Khair Star Emblem'}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col leading-tight text-start">
        <span className={`font-black tracking-tight ${dim.title} ${titleColor}`}>
          {ar ? 'جود الخير ستار' : 'JOOD AL-KHAIR STAR'}
        </span>
        {showSubtitle && (
          <span className={`font-bold ${dim.sub} ${subColor} truncate max-w-[200px]`}>
            {ar ? 'تجارة المواشي • أفريقيا - السعودية' : 'African & Saudi Livestock Trade'}
          </span>
        )}
      </div>
    </div>
  );
};

// Compatibility alias for copied components
export const JoeStoreLogo = JoodLogo;
