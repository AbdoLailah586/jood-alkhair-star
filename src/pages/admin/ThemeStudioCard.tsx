import React, { useState } from 'react';
import { Palette, Check, Sparkles, ExternalLink, Sun, Moon, Loader2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { JoodLogo } from '../../components/JoodLogo';
import {
  ORDERED_STORE_THEMES,
  normalizeStoreTheme,
  StoreThemeId,
  StoreThemeMeta,
} from '../../utils/storeThemes';

function previewPalette(id: StoreThemeId) {
  switch (id) {
    case 'savanna_sand':
      return {
        canvasBg: '#f4ede0',
        headerBg: '#fffdf8',
        utilityBg: '#3a3324',
        utilityText: '#f6efe2',
        cardBg: '#fffdf8',
        cardBorder: '#dfd2b8',
        textMain: '#2c2418',
        textMuted: '#7d6d55',
        btnBg: 'linear-gradient(135deg, #a67c37 0%, #7a5820 100%)',
        btnText: '#fffdf8',
        footerBg: '#3a3324',
        footerText: '#f4ede0',
        ring: 'border-[#a67c37] bg-[#a67c37]/10 shadow-lg',
      };
    case 'royal_desert_noir':
      return {
        canvasBg: '#f2f2ee',
        headerBg: '#ffffff',
        utilityBg: '#151918',
        utilityText: '#e1c784',
        cardBg: '#ffffff',
        cardBorder: '#d4af37',
        textMain: '#151918',
        textMuted: '#646e6b',
        btnBg: 'linear-gradient(135deg, #d4af37 0%, #aa8622 100%)',
        btnText: '#151918',
        footerBg: '#151918',
        footerText: '#f5f4f0',
        ring: 'border-[#151918] bg-[#151918]/5 shadow-lg',
      };
    case 'oasis_pearl':
      return {
        canvasBg: '#ffffff',
        headerBg: '#ffffff',
        utilityBg: '#175941',
        utilityText: '#ffffff',
        cardBg: '#f8faf9',
        cardBorder: '#dce5e0',
        textMain: '#142820',
        textMuted: '#465e54',
        btnBg: 'linear-gradient(135deg, #175941 0%, #0e3b2b 100%)',
        btnText: '#ffffff',
        footerBg: '#175941',
        footerText: '#ffffff',
        ring: 'border-[#175941] bg-[#175941]/10 shadow-lg',
      };
    case 'emerald_gold':
    default:
      return {
        canvasBg: '#f7f5ee',
        headerBg: '#faf8f3',
        utilityBg: '#0e3b2b',
        utilityText: '#e1c784',
        cardBg: '#ffffff',
        cardBorder: '#c29b48',
        textMain: '#162b24',
        textMuted: '#42574f',
        btnBg: 'linear-gradient(135deg, #0e3b2b 0%, #09261c 100%)',
        btnText: '#f7f5ee',
        footerBg: '#09261c',
        footerText: '#f7f5ee',
        ring: 'border-[#0e3b2b] bg-[#0e3b2b]/5 shadow-lg',
      };
  }
}

export const ThemeStudioCard: React.FC = () => {
  const { settings, updateSettings, themeMode, toggleThemeMode, navigate } = useStore();
  const { language } = useLanguage();
  const ar = language === 'ar';

  const activeTheme = normalizeStoreTheme(settings.active_theme);
  const [savingTheme, setSavingTheme] = useState<StoreThemeId | null>(null);
  const [statusNote, setStatusNote] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSelectTheme = async (theme: StoreThemeMeta) => {
    setSavingTheme(theme.id);
    setStatusNote(null);
    const saved = await updateSettings({ active_theme: theme.id });
    setSavingTheme(null);
    if (saved) {
      setStatusNote({
        ok: true,
        text: ar
          ? `تم تفعيل ثيم «${theme.name_ar}» وحفظه لجميع الزوار.`
          : `Activated "${theme.name_en}" across the entire site.`,
      });
    } else {
      setStatusNote({
        ok: false,
        text: ar ? 'تم التطبيق محلياً لكن تعذر الحفظ في الخادم.' : 'Applied locally; failed to save to server.',
      });
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-white border border-[#E2DAC6] space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2DAC6] pb-4">
        <div>
          <h3 className="font-bold text-base text-[#0E3B2B] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#C29B48]" />
            <span>{ar ? 'استوديو هوية وثيمات جود الخير ستار (4 ثيمات)' : 'Jood Al-Khair Star Theme Studio (4 Themes)'}</span>
          </h3>
          <p className="text-xs text-[#52635B] mt-1">
            {ar ? 'بدّل بين 4 هويات لونية متكاملة مستوحاة من الشعار الرسمي للموقع.' : 'Switch between 4 cohesive palettes derived from the official crest.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleThemeMode}
            className="px-3 py-2 rounded-xl border border-[#E2DAC6] bg-[#F7F5EE] hover:bg-[#EFEADD] text-[#0E3B2B] font-bold text-xs inline-flex items-center gap-1.5"
          >
            {themeMode === 'dark' ? <Sun className="w-4 h-4 text-[#C29B48]" /> : <Moon className="w-4 h-4 text-[#0E3B2B]" />}
            <span>{themeMode === 'dark' ? (ar ? 'الوضع النهاري' : 'Light Mode') : (ar ? 'الوضع الليلي' : 'Dark Mode')}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="px-3.5 py-2 rounded-xl bg-[#0E3B2B] hover:bg-[#175941] text-[#F7F5EE] font-bold text-xs inline-flex items-center gap-1.5"
          >
            <span>{ar ? 'معاينة الموقع' : 'Preview Site'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {statusNote && (
        <div className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 ${statusNote.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{statusNote.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ORDERED_STORE_THEMES.map(theme => {
          const isSelected = activeTheme === theme.id;
          const isSaving = savingTheme === theme.id;
          const pv = previewPalette(theme.id);
          return (
            <button
              key={theme.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectTheme(theme)}
              className={`text-start p-4 rounded-2xl border-2 transition-all flex flex-col gap-3 ${isSelected ? pv.ring : 'border-[#E2DAC6] bg-[#FAF8F3] hover:bg-white'}`}
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <strong className="text-sm font-black text-[#0E3B2B]">{ar ? theme.name_ar : theme.name_en}</strong>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="flex -space-x-1 rtl:space-x-reverse">
                    {theme.swatches.map((hex, i) => (
                      <span key={i} style={{ backgroundColor: hex }} className="w-4 h-4 rounded-full border border-white shadow-sm" />
                    ))}
                  </div>
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : isSelected ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold">
                      <Check className="w-3 h-3" />
                      {ar ? 'مفعّل' : 'Active'}
                    </span>
                  ) : null}
                </div>
              </div>

              <div style={{ backgroundColor: pv.canvasBg, borderColor: pv.cardBorder }} className="w-full rounded-xl border overflow-hidden pointer-events-none">
                <div style={{ backgroundColor: pv.utilityBg, color: pv.utilityText }} className="px-3 py-1 text-[9px] font-bold flex justify-between">
                  <span>{ar ? 'جود الخير ستار' : 'Jood Al-Khair Star'}</span>
                  <span>{ar ? 'أفريقيا - السعودية' : 'Africa - KSA'}</span>
                </div>
                <div style={{ backgroundColor: pv.headerBg, borderColor: pv.cardBorder }} className="px-3 py-2 border-b flex items-center justify-between">
                  <JoodLogo size="xs" showSubtitle={false} forceSurface="light" />
                  <span style={{ background: pv.btnBg, color: pv.btnText }} className="px-2.5 py-1 rounded-lg text-[10px] font-bold">
                    {ar ? 'احجز الآن' : 'Book Now'}
                  </span>
                </div>
                <div className="p-2.5 flex items-center justify-between gap-2">
                  <div style={{ backgroundColor: pv.cardBg, borderColor: pv.cardBorder, color: pv.textMain }} className="flex-1 rounded-lg border px-2.5 py-1.5 flex justify-between text-[10px] font-bold">
                    <span>{ar ? 'خروف سواكني فاخر' : 'Prime Sawakni Ram'}</span>
                    <span style={{ color: pv.textMuted }}>SAR</span>
                  </div>
                  <div style={{ backgroundColor: pv.footerBg, color: pv.footerText }} className="px-2.5 py-1.5 rounded-lg text-[9px] font-bold">
                    {ar ? 'الفوتر' : 'Footer'}
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-[#42574F] leading-relaxed">{ar ? theme.description_ar : theme.description_en}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
