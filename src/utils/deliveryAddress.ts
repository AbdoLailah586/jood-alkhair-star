import type { DeliveryAddressFields, Order } from '../types';

const fields = ['address_type', 'district', 'street', 'building_no', 'floor_no', 'apartment_no', 'landmark', 'postal_code', 'delivery_instructions', 'extra_details', 'google_maps_url'] as const;

export function pickDeliveryFields(value: unknown): DeliveryAddressFields {
  if (!value || typeof value !== 'object') return {};
  const result: Record<string, string> = {};
  for (const key of fields) {
    const text = (value as Record<string, unknown>)[key];
    if (typeof text === 'string' && text.trim()) result[key] = text.trim();
  }
  return result as DeliveryAddressFields;
}

export function normalizeDigits(value: string) {
  return String(value || '')
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));
}

/**
 * Normalizes Saudi, Gulf (AE/KW/QA/BH/OM), and Egyptian mobile numbers cleanly.
 */
export function normalizePhone(value: string) {
  let phone = normalizeDigits(value).replace(/[\s()-]/g, '');
  if (phone.startsWith('00')) phone = '+' + phone.slice(2);
  // Saudi local 05xxxxxxxx -> keep standard 05xxxxxxxx or +966
  if (phone.startsWith('+96605')) return '05' + phone.slice(6);
  if (phone.startsWith('+9665')) return '05' + phone.slice(5);
  if (/^9665\d{8}$/.test(phone)) return '05' + phone.slice(4);
  if (phone.startsWith('+20')) return '0' + phone.slice(3);
  if (/^20\d{10}$/.test(phone)) return '0' + phone.slice(2);
  return phone.replace(/^\+/, '');
}

export function isValidGulfOrArabPhone(value: string) {
  const digits = normalizeDigits(value).replace(/\D/g, '');
  // Accept Saudi (05XXXXXXXX / 9665XXXXXXXX), GCC (+971/+965/+974/+973/+968), Egypt (01XXXXXXXXX / 201XXXXXXXXX)
  return /^(?:05\d{8}|9665\d{8}|9715\d{8}|05\d{8}|965\d{8}|974\d{8}|973\d{8}|968\d{8}|01[0125]\d{8}|201[0125]\d{8}|\d{9,15})$/.test(digits);
}

// Compatibility alias for shared components
export const isEgyptianPhone = isValidGulfOrArabPhone;

export function buildPhoneCustomerEmail(phone: string) {
  const clean = normalizePhone(phone).replace(/\D/g, '');
  return clean ? `${clean}@customer.joodalkhair.com` : '';
}

export function isSyntheticPhoneEmail(email?: string | null) {
  return typeof email === 'string' && /@customer\.joodalkhair\.com$/i.test(email.trim());
}

export function isGoogleMapsUrl(value: string) {
  if (!value.trim()) return true;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    if (url.hostname === 'maps.app.goo.gl' || url.hostname === 'maps.google.com') return true;
    if (url.hostname === 'goo.gl') return url.pathname.startsWith('/maps');
    return ['google.com', 'www.google.com'].includes(url.hostname) && url.pathname.startsWith('/maps');
  } catch { return false; }
}

export function coordsToGoogleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${Number(lat).toFixed(6)},${Number(lng).toFixed(6)}`;
}

export function buildAddressDetails(value: DeliveryAddressFields, extra = '') {
  return [value.district, value.street, extra].map(part => part?.trim()).filter(Boolean).join('، ');
}

export function formatDeliveryAddress(value: DeliveryAddressFields & { governorate?: string; city?: string; address_details?: string; details?: string }, language = 'ar') {
  const ar = language === 'ar';
  return [
    value.governorate,
    value.city,
    value.address_details || value.details || buildAddressDetails(value),
    value.building_no && `${ar ? 'مبنى / مزرعة' : 'Building / Farm'}: ${value.building_no}`,
    value.floor_no && `${ar ? 'دور / بوابة' : 'Gate / Floor'}: ${value.floor_no}`,
    value.apartment_no && `${ar ? 'وحدة / مطبخ' : 'Unit / Kitchen'}: ${value.apartment_no}`,
    value.landmark && `${ar ? 'معلم قريب' : 'Landmark'}: ${value.landmark}`,
    value.postal_code && `${ar ? 'رمز بريدي' : 'Postal code'}: ${value.postal_code}`,
    value.delivery_instructions && `${ar ? 'تعليمات التسليم / الذبح' : 'Delivery / Slaughter Notes'}: ${value.delivery_instructions}`
  ].filter(Boolean).join(' • ');
}

export function encodeDeliveryNotes(order: Order) {
  const delivery: Record<string, any> = {
    ...pickDeliveryFields(order),
    city: order.city,
    address_details: order.address_details,
    customer_whatsapp: order.customer_whatsapp,
    customer_secondary_phone: order.customer_secondary_phone
  };
  if (typeof order.latitude === 'number' && Number.isFinite(order.latitude)) {
    delivery.latitude = Number(order.latitude.toFixed(6));
  }
  if (typeof order.longitude === 'number' && Number.isFinite(order.longitude)) {
    delivery.longitude = Number(order.longitude.toFixed(6));
  }
  if (order.payment_scope === 'full' || order.payment_scope === 'deposit') {
    delivery.payment_scope = order.payment_scope;
  }
  if (typeof order.deposit_amount === 'number' && Number.isFinite(order.deposit_amount) && order.deposit_amount >= 0) {
    delivery.deposit_amount = Number(order.deposit_amount);
  }
  if (typeof order.remaining_amount === 'number' && Number.isFinite(order.remaining_amount) && order.remaining_amount >= 0) {
    delivery.remaining_amount = Number(order.remaining_amount);
  }
  if (typeof order.points_redeemed === 'number' && Number.isFinite(order.points_redeemed) && order.points_redeemed > 0) {
    delivery.points_redeemed = Math.round(order.points_redeemed);
  }
  if (typeof order.points_discount === 'number' && Number.isFinite(order.points_discount) && order.points_discount > 0) {
    delivery.points_discount = Number(order.points_discount);
  }
  if (typeof order.points_earned === 'number' && Number.isFinite(order.points_earned) && order.points_earned > 0) {
    delivery.points_earned = Math.round(order.points_earned);
  }
  return JSON.stringify({ __joeDelivery: 1, delivery, notes: order.notes || '' });
}

export function decodeDeliveryNotes(raw: unknown): Partial<Order> {
  const original = typeof raw === 'string' ? raw : '';
  try {
    const data = JSON.parse(original);
    if (data?.__joeDelivery !== 1 || !data.delivery || typeof data.delivery !== 'object') return { notes: original || undefined };
    const result: Partial<Order> = pickDeliveryFields(data.delivery);
    for (const key of ['city', 'address_details', 'customer_whatsapp', 'customer_secondary_phone'] as const) {
      if (typeof data.delivery[key] === 'string') result[key] = data.delivery[key];
    }
    if (typeof data.delivery.latitude === 'number' && Number.isFinite(data.delivery.latitude)) result.latitude = data.delivery.latitude;
    if (typeof data.delivery.longitude === 'number' && Number.isFinite(data.delivery.longitude)) result.longitude = data.delivery.longitude;
    if (data.delivery.payment_scope === 'full' || data.delivery.payment_scope === 'deposit') result.payment_scope = data.delivery.payment_scope;
    if (typeof data.delivery.deposit_amount === 'number' && Number.isFinite(data.delivery.deposit_amount) && data.delivery.deposit_amount >= 0) result.deposit_amount = data.delivery.deposit_amount;
    if (typeof data.delivery.remaining_amount === 'number' && Number.isFinite(data.delivery.remaining_amount) && data.delivery.remaining_amount >= 0) result.remaining_amount = data.delivery.remaining_amount;
    if (typeof data.delivery.points_redeemed === 'number' && Number.isFinite(data.delivery.points_redeemed) && data.delivery.points_redeemed > 0) result.points_redeemed = Math.round(data.delivery.points_redeemed);
    if (typeof data.delivery.points_discount === 'number' && Number.isFinite(data.delivery.points_discount) && data.delivery.points_discount > 0) result.points_discount = data.delivery.points_discount;
    if (typeof data.delivery.points_earned === 'number' && Number.isFinite(data.delivery.points_earned) && data.delivery.points_earned > 0) result.points_earned = Math.round(data.delivery.points_earned);
    result.notes = typeof data.notes === 'string' ? data.notes || undefined : undefined;
    return result;
  } catch { return { notes: original || undefined }; }
}
