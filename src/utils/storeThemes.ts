export type StoreThemeId =
  | 'emerald_gold'
  | 'savanna_sand'
  | 'royal_desert_noir'
  | 'oasis_pearl';

export const DEFAULT_STORE_THEME: StoreThemeId = 'emerald_gold';

export interface StoreThemeMeta {
  id: StoreThemeId;
  order: number;
  name_ar: string;
  name_en: string;
  tagline_ar: string;
  tagline_en: string;
  description_ar: string;
  description_en: string;
  buttonStyle_ar: string;
  buttonStyle_en: string;
  swatches: [string, string, string];
  metaThemeColorLight: string;
  metaThemeColorDark: string;
  hasDarkFooter: boolean;
  logoLight: string;
  logoDark: string;
  logoWatermark: string;
  logoFallbackLight: string;
  logoFallbackDark: string;
}

export const STORE_THEMES: Record<StoreThemeId, StoreThemeMeta> = {
  emerald_gold: {
    id: 'emerald_gold',
    order: 1,
    name_ar: 'الأخضر الملكي × الذهبي العتيق (الشعار الرسمي)',
    name_en: 'Royal Emerald & Antique Gold (Official)',
    tagline_ar: 'أخضر غابات أفريقيا · ذهب عتيق · عاجي دافئ',
    tagline_en: 'Deep Emerald · Antique Gold · Warm Ivory',
    description_ar: 'الهوية الرسمية لشركة جود الخير ستار المستوحاة مباشرة من الشعار المعتمد — أخضر زمردي عميق مع ذهب عتيق وخلفية عاجية راقية.',
    description_en: 'Official Jood Al-Khair Star signature palette anchored by deep forest emerald, antique gold and warm ivory surfaces.',
    buttonStyle_ar: 'أزرار زمردية وذهبية فاخرة بحواف ناعمة',
    buttonStyle_en: 'Deep emerald & antique gold tactile buttons',
    swatches: ['#0E3B2B', '#C29B48', '#F7F5EE'],
    metaThemeColorLight: '#0E3B2B',
    metaThemeColorDark: '#0B1A15',
    hasDarkFooter: true,
    logoLight: '/logo-emblem.webp',
    logoDark: '/logo-emblem.webp',
    logoWatermark: '/logo-watermark-sm.webp',
    logoFallbackLight: '/logo-emblem.png',
    logoFallbackDark: '/logo-emblem.png',
  },
  savanna_sand: {
    id: 'savanna_sand',
    order: 2,
    name_ar: 'رمال السافانا × البرونزي × الزيتي',
    name_en: 'Savanna Sand & Bronze',
    tagline_ar: 'دافئ وعضوي · مستوحى من مراعي أفريقيا والجزيرة العربية',
    tagline_en: 'Warm Organic · African & Arabian Pasture Tones',
    description_ar: 'ثيم دافئ يجمع بين رمال السافانا والبرونز المحمّص مع لمسات خضراء زيتية عميقة.',
    description_en: 'Warm editorial palette blending savanna sand, roasted bronze, and olive forest tones.',
    buttonStyle_ar: 'أزرار برونزية دافئة بلمعة ذهبية',
    buttonStyle_en: 'Warm bronze buttons with golden sweep',
    swatches: ['#3A3324', '#A67C37', '#F4EDE0'],
    metaThemeColorLight: '#3A3324',
    metaThemeColorDark: '#1A160F',
    hasDarkFooter: true,
    logoLight: '/logo-emblem.webp',
    logoDark: '/logo-emblem.webp',
    logoWatermark: '/logo-watermark-sm.webp',
    logoFallbackLight: '/logo-emblem.png',
    logoFallbackDark: '/logo-emblem.png',
  },
  royal_desert_noir: {
    id: 'royal_desert_noir',
    order: 3,
    name_ar: 'الأسود الفحمي × الذهبي الملكي',
    name_en: 'Desert Noir & 24K Gold',
    tagline_ar: 'فخامة الشركات الكبرى والتوريد التجاري B2B',
    tagline_en: 'Corporate Prestige · B2B Livestock Trade',
    description_ar: 'مظهر مؤسسي فاخر يبرز الصور والأرقام التجارية بوضوح عالٍ بين الفحمي الداكن والذهب اللامع.',
    description_en: 'High-contrast executive look combining obsidian charcoal and polished gold.',
    buttonStyle_ar: 'أزرار سوداء فحمية بحواف ذهبية',
    buttonStyle_en: 'Obsidian buttons trimmed with polished gold',
    swatches: ['#151918', '#D4AF37', '#F5F4F0'],
    metaThemeColorLight: '#151918',
    metaThemeColorDark: '#0D100F',
    hasDarkFooter: true,
    logoLight: '/logo-emblem.webp',
    logoDark: '/logo-emblem.webp',
    logoWatermark: '/logo-watermark-sm.webp',
    logoFallbackLight: '/logo-emblem.png',
    logoFallbackDark: '/logo-emblem.png',
  },
  oasis_pearl: {
    id: 'oasis_pearl',
    order: 4,
    name_ar: 'الأبيض اللؤلؤي × أخضر الواحة',
    name_en: 'Oasis Pearl & Sage',
    tagline_ar: 'إضاءة نهارية نقية · مريح للعين وسريع القراءة',
    tagline_en: 'Bright Clean · Crisp Daylight Reading',
    description_ar: 'تصميم ناصع ومشرق يبرز تفاصيل المواشي والأوزان والأسعار بأعلى درجات الوضوح.',
    description_en: 'Airy daylight canvas showcasing livestock imagery, weights, and pricing cleanly.',
    buttonStyle_ar: 'أزرار خضراء صافية مستديرة',
    buttonStyle_en: 'Clean emerald rounded buttons',
    swatches: ['#175941', '#C29B48', '#FFFFFF'],
    metaThemeColorLight: '#FFFFFF',
    metaThemeColorDark: '#0E1F19',
    hasDarkFooter: false,
    logoLight: '/logo-emblem.webp',
    logoDark: '/logo-emblem.webp',
    logoWatermark: '/logo-watermark-sm.webp',
    logoFallbackLight: '/logo-emblem.png',
    logoFallbackDark: '/logo-emblem.png',
  },
};

export const ORDERED_STORE_THEMES: StoreThemeMeta[] = Object.values(STORE_THEMES).sort(
  (a, b) => a.order - b.order
);

const VALID_THEME_IDS = new Set<string>(Object.keys(STORE_THEMES));

export function normalizeStoreTheme(value: unknown): StoreThemeId {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (VALID_THEME_IDS.has(trimmed)) return trimmed as StoreThemeId;
  }
  return DEFAULT_STORE_THEME;
}

export function getStoreThemeMeta(value: unknown): StoreThemeMeta {
  return STORE_THEMES[normalizeStoreTheme(value)];
}

const THEME_PREVIEW_STORAGE_KEY = 'jood_theme_preview';

export function clearStoreThemePreview(): void {
  if (typeof window === 'undefined') return;
  try { window.sessionStorage?.removeItem(THEME_PREVIEW_STORAGE_KEY); } catch {}
}

export function resolveEffectiveStoreTheme(configuredTheme: unknown): StoreThemeId {
  if (typeof window !== 'undefined') {
    try {
      const preview = new URLSearchParams(window.location.search).get('theme')?.trim();
      if (preview === 'reset' || preview === 'clear') {
        window.sessionStorage?.removeItem(THEME_PREVIEW_STORAGE_KEY);
      } else if (preview && VALID_THEME_IDS.has(preview)) {
        try { window.sessionStorage?.setItem(THEME_PREVIEW_STORAGE_KEY, preview); } catch {}
        return preview as StoreThemeId;
      } else {
        const saved = window.sessionStorage?.getItem(THEME_PREVIEW_STORAGE_KEY);
        if (saved && VALID_THEME_IDS.has(saved.trim())) return saved.trim() as StoreThemeId;
      }
    } catch {}
  }
  return normalizeStoreTheme(configuredTheme);
}
