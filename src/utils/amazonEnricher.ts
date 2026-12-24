import type { Product } from '../types';

export function publicSpecs(specs?: Record<string, any> | null): Record<string, string> {
  if (!specs || typeof specs !== 'object') return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(specs)) {
    if (k.startsWith('__') || k.startsWith('description_')) continue;
    if (typeof v === 'string' && v.trim()) out[k] = v.trim();
  }
  return out;
}

export function enrichProductData(product: Product, _allProducts?: Product[], lang = 'ar'): any {
  const isAr = lang === 'ar';
  const cleanSpecs = publicSpecs(product.specs);

  const aboutAr = Array.isArray(product.about_item_ar) && product.about_item_ar.length > 0
    ? product.about_item_ar
    : Array.isArray(product.about_item) && product.about_item.length > 0
      ? product.about_item
      : Object.entries(cleanSpecs).map(([k, v]) => `${k}: ${v}`);

  const aboutEn = Array.isArray(product.about_item_en) && product.about_item_en.length > 0
    ? product.about_item_en
    : Object.entries(product.specs_en || cleanSpecs).map(([k, v]) => `${k}: ${v}`);

  const aboutList = isAr ? aboutAr : (aboutEn.length ? aboutEn : aboutAr);

  const rb = product.rating_breakdown || {
    five_star: 82,
    four_star: 13,
    three_star: 4,
    two_star: 1,
    one_star: 0,
  };

  const quickSpecs =
    (isAr ? (product.quick_specs_ar || product.quick_specs) : (product.quick_specs_en || product.quick_specs)) ||
    cleanSpecs;

  return {
    ...product,
    detailed_title_ar: product.name_ar,
    detailed_title_en: product.name_en || product.name_ar,
    specs: cleanSpecs,
    specs_ar: product.specs_ar || cleanSpecs,
    specs_en: product.specs_en || cleanSpecs,
    quick_specs: quickSpecs || {},
    quick_specs_ar: product.quick_specs_ar || cleanSpecs,
    quick_specs_en: product.quick_specs_en || cleanSpecs,
    about_item: Array.isArray(aboutList) ? aboutList : [],
    about_item_ar: Array.isArray(aboutAr) ? aboutAr : [],
    about_item_en: Array.isArray(aboutEn) ? aboutEn : [],
    feature_banners: Array.isArray(product.feature_banners) ? product.feature_banners : [],
    customer_reviews: Array.isArray(product.customer_reviews) ? product.customer_reviews : [],
    comparison_items: [],
    bundle_accessories: [],
    frequently_bought_together: Array.isArray(product.frequently_bought_together) ? product.frequently_bought_together : [],
    rating_breakdown: {
      five_star: Number(rb.five_star ?? 82),
      four_star: Number(rb.four_star ?? 13),
      three_star: Number(rb.three_star ?? 4),
      two_star: Number(rb.two_star ?? 1),
      one_star: Number(rb.one_star ?? 0),
    },
    rating: Number(product.rating || 4.9),
    reviews_count: Number(product.reviews_count || 0),
    images: Array.isArray(product.images) && product.images.length > 0 ? product.images : ['/logo-full.jpg'],
    available_colors: Array.isArray(product.available_colors) ? product.available_colors : [],
    available_storages: Array.isArray(product.available_storages) ? product.available_storages : [],
  };
}

export function getCategoryComparisonRows(_category?: any, _lang?: any, _extra?: any): any[] {
  return [];
}

export function canPurchaseProduct(product: Product | null | undefined): boolean {
  if (!product) return false;
  return product.is_active !== false && Number(product.price || 0) > 0 && (product.stock ?? 0) > 0;
}

export function productNotice(product: Product | null | undefined, languageOrFormat: any = 'ar', _extra?: any): string | null {
  const language = typeof languageOrFormat === 'string' ? languageOrFormat : (typeof _extra === 'string' ? _extra : 'ar');
  if (!product) return null;
  if (!product.in_stock || (product.stock ?? 0) <= 0) {
    return language === 'ar'
      ? 'هذه الدفعة محجوزة بالكامل حالياً — تواصل معنا عبر واتساب للحجز من الدفعة القادمة.'
      : 'This batch is currently booked out — contact us on WhatsApp for the next shipment.';
  }
  return null;
}

export function priceLabel(product: Product | null | undefined, formatOrLang: any = 'ar', formatFn?: any): string {
  const price = Number(product?.price || 0);
  const lang = typeof formatOrLang === 'string' ? formatOrLang : (typeof formatFn === 'string' ? formatFn : 'ar');
  if (price <= 0) {
    return lang === 'ar' ? 'السعر عند الطلب' : 'Price on Request';
  }
  if (typeof formatOrLang === 'function') return formatOrLang(price);
  if (typeof formatFn === 'function') return formatFn(price);
  return lang === 'ar'
    ? `${Math.round(price).toLocaleString('en-US')} ر.س`
    : `${Math.round(price).toLocaleString('en-US')} SAR`;
}
