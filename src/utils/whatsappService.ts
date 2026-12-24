import { Order, WhatsAppNotification, StoreSettings } from '../types';
import { readStoredArray, writeStoredJson, isStoredNotification } from './browserStorage';

export const defaultSettings: StoreSettings = {
  store_name_ar: 'جود الخير ستار',
  store_name_en: 'Jood Al-Khair Star',
  store_phone: '+966 50 000 0000',
  store_whatsapp: '966500000000',
  store_email: 'abdolailah586@gmail.com',
  store_address_ar: 'المصدر: أفريقيا (السودان • الصومال • إثيوبيا) | التوريد: المملكة العربية السعودية ودول الخليج',
  store_address_en: 'Origin: Africa (Sudan • Somalia • Ethiopia) | Markets: Saudi Arabia & GCC',
  store_maps_url: 'https://maps.google.com/?q=Jeddah+Saudi+Arabia',
  working_hours_ar: 'يومياً من 8 صباحاً حتى 10 مساءً — خدمة 24/7 في موسم الأضاحي',
  working_hours_en: 'Daily 8:00 AM – 10:00 PM — 24/7 during Udhiyah season',
  instapay_address: 'SA00 0000 0000 0000 0000 0000',
  vodafone_cash_number: '+966 50 000 0000',
  whatsapp_automation_url: '',
  whatsapp_automation_email: '',
  whatsapp_automation_pass: '',
  whatsapp_automation_token: '',
  auto_send_on_order: false,
  auto_send_on_status_change: false,
  auto_alert_admin_on_order: false,
  whatsapp_auto_triggers: {
    admin_new_order: false,
    order_confirmed: false,
    payment_verified: false,
    processing: false,
    shipped: false,
    out_for_delivery: false,
    delivered: false,
    cancelled: false,
  },
  admin_alert_whatsapp_number: '966500000000',
  shipping_fee_default: 150,
  free_shipping_threshold: 5000,
  free_shipping_enabled: true,
  points_settings: {
    enabled: true,
    welcome_bonus_points: 50,
    welcome_discount_code: 'JOOD2026',
    points_per_100_egp: 3,
    min_order_amount_for_points: 500,
    review_bonus_points: 25,
    award_review_on_approval: true,
    expiry_months: 12,
    egp_per_point: 1,
    min_redeem_points: 50,
    max_redeem_percent_of_order: 20,
    award_order_on: 'order_placed',
  },
  tiktok_url: '',
  instagram_url: '',
  facebook_url: '',
  active_theme: 'emerald_gold',
  theme_mode: 'light',
  deposit_settings: {
    mode: 'percentage',
    fixed_amount: 200,
    percentage: 20,
    min_amount: 150,
    allow_cod: true,
  },
  hero_slides: [
    {
      id: 'slide-africa-gulf',
      slide_type: 'banner',
      badge: 'من مراعي أفريقيا إلى السعودية والخليج',
      badge_en: 'From African Pastures to Saudi Arabia & GCC',
      title_ar: 'جود الخير ستار — رواد تجارة المواشي والأضاحي',
      title_en: 'Jood Al-Khair Star — Premier Livestock Trade',
      subtitle_ar: 'أبقار وعجول وأغنام وماعز مختارة بعناية ومفحوصة بيطرياً 100% — للأضاحي والعقائق ومطاعم المندي وتجار الجملة.',
      subtitle_en: 'Hand-selected, 100% vet-certified cattle, sheep & goats for Udhiyah, Mandi restaurants, and wholesale trade.',
      price: '',
      oldPrice: '',
      tag: 'فحص بيطري معتمد 100%',
      tag_en: '100% Vet Certified',
      image: '/images/hero-savanna-herd.webp',
      cat: 'all',
    },
    {
      id: 'slide-udhiyah-season',
      slide_type: 'banner',
      badge: 'موسم الأضاحي والعقائق ✦ احجز مبكراً',
      badge_en: 'Udhiyah & Aqeeqah Season ✦ Early Booking',
      title_ar: 'أضاحي شرعية كاملة مع توثيق وتوصيل مبرد',
      title_en: 'Shariah-Compliant Udhiyah with Full Documentation',
      subtitle_ar: 'خرفان سواكني وبربري وحصص أبقار (1/7) — توصيل حي أو ذبح وتغليف مبرد أو توزيع خيري.',
      subtitle_en: 'Sawakni & Barbari rams plus 1/7 beef shares — live delivery, chilled boxing, or charity distribution.',
      price: '1,290',
      oldPrice: '1,450',
      tag: 'أسعار الحجز المبكر',
      tag_en: 'Early Booking Rates',
      image: '/images/hero-udhiyah-rams.webp',
      cat: 'udhiyah',
    },
    {
      id: 'slide-mandi-supply',
      slide_type: 'banner',
      badge: 'شريك النجاح لمطاعم المندي والولائم',
      badge_en: 'Trusted Partner for Mandi Restaurants',
      title_ar: 'عقود توريد منتظمة لمطاعم المندي والمطابخ الكبرى',
      title_en: 'Consistent Wholesale Supply for Mandi & Catering',
      subtitle_ar: 'تيوس وخرفان بأوزان متجانسة، أسعار جملة ثابتة، وتوصيل مبرد مجدول إلى باب المطبخ.',
      subtitle_en: 'Uniform goats and sheep, fixed wholesale pricing, and scheduled chilled delivery.',
      price: '7,600',
      oldPrice: '8,400',
      tag: 'باقات B2B وعقود شهرية',
      tag_en: 'B2B Contracts',
      image: '/images/cat-mandi-supply.webp',
      cat: 'mandi_restaurants',
    },
  ],
  custom_categories: [
    { key: 'cattle', name_ar: 'الأبقار والعجول', name_en: 'Cattle & Calves', image: '/images/cat-cattle.webp' },
    { key: 'sheep', name_ar: 'الأغنام والخرفان', name_en: 'Sheep & Rams', image: '/images/cat-sheep.webp' },
    { key: 'goats', name_ar: 'الماعز والتيوس', name_en: 'Goats & Bucks', image: '/images/cat-goats.webp' },
    { key: 'udhiyah', name_ar: 'الأضاحي والعقائق', name_en: 'Udhiyah & Aqeeqah', image: '/images/hero-udhiyah-rams.webp' },
    { key: 'mandi_restaurants', name_ar: 'توريد مطاعم المندي', name_en: 'Mandi & Catering Supply', image: '/images/cat-mandi-supply.webp' },
    { key: 'wholesale_bulk', name_ar: 'شحنات الجملة والتجار', name_en: 'Wholesale & Bulk Trade', image: '/images/hero-savanna-herd.webp' },
  ],
  coupons: [
    {
      id: 'coupon-jood2026',
      code: 'JOOD2026',
      discount_type: 'percentage',
      discount_value: 5,
      min_order_amount: 1000,
      max_discount_amount: 500,
      is_active: true,
      used_by: [],
      created_at: new Date().toISOString(),
    },
  ],
};

const STORAGE_KEY_LOGS = 'jood_whatsapp_logs';

export function getWhatsAppLogs(): WhatsAppNotification[] {
  return readStoredArray<WhatsAppNotification>(STORAGE_KEY_LOGS, isStoredNotification);
}

export function recordWhatsAppNotification(
  entry: Omit<WhatsAppNotification, 'id' | 'sent_at'> & { id?: string; sent_at?: string }
): WhatsAppNotification {
  const logs = getWhatsAppLogs();
  const created: WhatsAppNotification = {
    ...entry,
    id: entry.id || `wa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sent_at: entry.sent_at || new Date().toISOString(),
  };
  writeStoredJson(STORAGE_KEY_LOGS, [created, ...logs].slice(0, 120));
  return created;
}

export function normalizeWhatsAppDigits(raw: string): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) return digits.slice(2);
  if (/^05\d{8}$/.test(digits)) return `966${digits.slice(1)}`;
  if (/^01[0125]\d{8}$/.test(digits)) return `2${digits}`;
  return digits;
}

export const formatPhoneForWhatsApp = normalizeWhatsAppDigits;

export function generateWhatsAppWebLink(phone: string, text: string): string {
  const clean = normalizeWhatsAppDigits(phone);
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

export function buildOrderConfirmationMessage(order: Order, _settings?: StoreSettings): string {
  const itemsText = (order.items || [])
    .map((it, i) => `${i + 1}. ${it.product.name_ar}${it.selected_storage ? ` (${it.selected_storage})` : ''}${it.selected_color ? ` — ${it.selected_color}` : ''} × ${it.quantity}`)
    .join('\n');
  return [
    `*تأكيد طلب — جود الخير ستار* ⭐`,
    `أهلاً بك ${order.customer_name}`,
    `رقم الطلب: *#${order.order_number}*`,
    ``,
    itemsText,
    ``,
    `التوصيل (${order.governorate} - ${order.city}): ${Math.round(order.shipping_fee)} ر.س.`,
    `*الإجمالي: ${Math.round(order.total)} ر.س.*`,
    `العنوان: ${order.address_details}`,
  ].join('\n');
}

export function buildPaymentConfirmedMessage(order: Order, _settings?: StoreSettings): string {
  return `تم تأكيد دفعتك لطلبك *#${order.order_number}* بمبلغ *${Math.round(order.total)} ر.س.* لدى شركة جود الخير ستار. جاري التنسيق والتجهيز!`;
}

export function buildShippedMessage(order: Order, _courier?: string, _trackingNo?: string): string {
  const courier = _courier || order.courier_name || '';
  return `انطلق طلبك *#${order.order_number}* من جود الخير ستار في طريقه إلى *${order.governorate} - ${order.city}*${courier ? ` عبر: ${courier}` : ''}${_trackingNo ? ` (${_trackingNo})` : ''}.`;
}

export function buildOutForDeliveryMessage(order: Order, _settings?: StoreSettings): string {
  return `طلبك *#${order.order_number}* من جود الخير ستار قيد التسليم اليوم! يرجى إبقاء الجوال متاحاً للتنسيق مع السائق.`;
}

export function buildDeliveredMessage(order: Order, _settings?: StoreSettings): string {
  return `بالهناء والبركة يا ${order.customer_name}! تم تسليم طلبك *#${order.order_number}* بنجاح من شركة جود الخير ستار. تقبل الله طاعاتكم.`;
}

export function buildReviewRequestMessage(order: Order, _settings?: StoreSettings): string {
  return `مرحباً ${order.customer_name}، نتمنى أن تكون تجربتك مع جود الخير ستار في الطلب *#${order.order_number}* ممتازة! يسعدنا تقييمك وملاحظاتك.`;
}

export function buildDefaultWhatsAppMessage(
  type: WhatsAppNotification['type'],
  order: Order,
  _settings?: StoreSettings,
  courier?: string,
  trackingNo?: string
): string {
  switch (type) {
    case 'payment_verified': return buildPaymentConfirmedMessage(order, _settings);
    case 'shipped': return buildShippedMessage(order, courier, trackingNo);
    case 'out_for_delivery': return buildOutForDeliveryMessage(order, _settings);
    case 'delivered': return buildDeliveredMessage(order, _settings);
    case 'review_request': return buildReviewRequestMessage(order, _settings);
    case 'cancelled': return `تم إلغاء الطلب رقم *#${order.order_number}* لدى جود الخير ستار. لأي استفسار نحن في خدمتك دائماً.`;
    default: return buildOrderConfirmationMessage(order, _settings);
  }
}

export async function sendWhatsAppMessage(
  phone: string,
  text: string,
  _settings?: StoreSettings,
  orderId = '',
  type: WhatsAppNotification['type'] = 'custom'
): Promise<{ success: boolean; simulated?: boolean; error?: string; waLink?: string }> {
  const waLink = generateWhatsAppWebLink(phone, text);
  recordWhatsAppNotification({
    order_id: orderId,
    phone,
    type,
    text,
    status: 'simulated',
  });
  return { success: true, simulated: true, waLink };
}
