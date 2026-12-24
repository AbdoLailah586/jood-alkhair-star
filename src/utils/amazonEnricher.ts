import type { Product } from '../types';

export function enrichProductData(product: Product, _allProducts?: Product[], _lang?: string): any {
  return {
    ...product,
    detailed_title_ar: product.name_ar,
    detailed_title_en: product.name_en,
    comparison_items: [],
    bundle_accessories: [],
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

export function publicSpecs(specs?: Record<string, any> | null): Record<string, string> {
  if (!specs || typeof specs !== 'object') return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(specs)) {
    if (k.startsWith('__') || k.startsWith('description_')) continue;
    if (typeof v === 'string' && v.trim()) out[k] = v.trim();
  }
  return out;
}
