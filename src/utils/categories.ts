import type { CategoryKey, CustomCategory, Product } from '../types';

export interface ChargingSubSection {
  key: string;
  group: 'chargers' | 'cables';
  targetCategory: CategoryKey;
  ar: string;
  en: string;
  desc_ar: string;
  desc_en: string;
  image: string;
  keywords: RegExp;
}

export const STORE_CATEGORIES: CustomCategory[] = [
  {
    key: 'cattle',
    name_ar: 'الأبقار والعجول',
    name_en: 'Cattle & Calves',
    image: '/images/cat-cattle.webp',
  },
  {
    key: 'sheep',
    name_ar: 'الأغنام والخرفان',
    name_en: 'Sheep & Rams',
    image: '/images/cat-sheep.webp',
  },
  {
    key: 'goats',
    name_ar: 'الماعز والتيوس',
    name_en: 'Goats & Bucks',
    image: '/images/cat-goats.webp',
  },
  {
    key: 'udhiyah',
    name_ar: 'الأضاحي والعقائق',
    name_en: 'Udhiyah & Aqeeqah',
    image: '/images/hero-udhiyah-rams.webp',
  },
  {
    key: 'mandi_restaurants',
    name_ar: 'توريد مطاعم المندي',
    name_en: 'Mandi & Catering Supply',
    image: '/images/cat-mandi-supply.webp',
  },
  {
    key: 'wholesale_bulk',
    name_ar: 'شحنات الجملة والتجار',
    name_en: 'Wholesale & Bulk Trade',
    image: '/images/hero-savanna-herd.webp',
  },
];

export const CATEGORY_LABEL_MAP: Record<string, { ar: string; en: string }> = {
  all: { ar: 'جميع المواشي والعروض', en: 'All Livestock & Offers' },
  ...Object.fromEntries(
    STORE_CATEGORIES.map((c) => [c.key, { ar: c.name_ar, en: c.name_en }])
  ),
};

export function getCategoryLabel(key: string, isAr: boolean): string {
  const entry = CATEGORY_LABEL_MAP[key];
  if (entry) return isAr ? entry.ar : entry.en;
  return key;
}

export const CHARGING_SUBSECTIONS: ChargingSubSection[] = [];
export const isChargingCategory = (_category: string): boolean => false;

export function productMatchesCategory(product: Product, category: CategoryKey): boolean {
  if (!category || category === 'all') return true;
  if (product.category === category) return true;
  if (category === 'udhiyah') {
    const t = `${product.name_ar} ${product.name_en} ${product.description_ar || ''} ${product.specs?.['المناسبة'] || ''}`;
    return /أضحية|أضاحي|عقيقة|udhiyah|aqeeqah/i.test(t);
  }
  if (category === 'mandi_restaurants') {
    const t = `${product.name_ar} ${product.name_en} ${product.description_ar || ''} ${product.specs?.['المناسبة'] || ''}`;
    return /مندي|مطاعم|ولائم|mandi|catering/i.test(t);
  }
  return false;
}

export function countProductsInCategory(products: Product[], category: CategoryKey): number {
  return products.filter((p) => p.is_active !== false && productMatchesCategory(p, category)).length;
}

export function productMatchesSubsection(_product: Product, _subKey: string): boolean {
  return true;
}

export interface CaseDeviceBrandOption {
  key: string;
  ar: string;
  en: string;
  keywords: RegExp;
}

// Re-purposed cleanly as livestock origins for shared filters if imported
export const CASE_DEVICE_BRANDS: CaseDeviceBrandOption[] = [
  { key: 'sudan', ar: 'السودان', en: 'Sudan', keywords: /سودان|سواكني|sudan/i },
  { key: 'somalia', ar: 'الصومال / بربري', en: 'Somalia / Barbari', keywords: /صومال|بربري|somali|barbari/i },
  { key: 'ethiopia', ar: 'إثيوبيا / حبشي', en: 'Ethiopia', keywords: /إثيوبي|اثيوبي|حبشي|ethiopi/i },
  { key: 'djibouti', ar: 'جيبوتي', en: 'Djibouti', keywords: /جيبوتي|djibouti/i },
  { key: 'kenya', ar: 'كينيا', en: 'Kenya', keywords: /كيني|kenya/i },
  { key: 'saudi', ar: 'محلي / السعودية', en: 'Local Saudi', keywords: /سعودي|حري|نعيمي|عارضي|saudi/i },
];

export function normalizeCaseModelName(rawModel: string): string {
  return String(rawModel || '').trim();
}
export function getCaseDeviceBrand(product: Product): string {
  const txt = `${product.brand || ''} ${product.specs?.['بلد المنشأ'] || ''} ${product.name_ar || ''} ${product.name_en || ''}`;
  for (const opt of CASE_DEVICE_BRANDS) {
    if (opt.keywords.test(txt)) return opt.key;
  }
  return 'other';
}
export function getCaseDeviceModel(product: Product): string {
  return String(product.storage || product.specs?.['الوزن التقريبي'] || '').trim();
}
export function productMatchesCaseFilter(product: Product, deviceBrand: string, deviceModel: string): boolean {
  if (deviceBrand && deviceBrand !== 'all' && getCaseDeviceBrand(product) !== deviceBrand) return false;
  if (deviceModel && deviceModel !== 'all' && getCaseDeviceModel(product) !== deviceModel) return false;
  return true;
}
