export interface Governorate {
  id: string;
  name_ar: string;
  name_en: string;
  country: 'SA' | 'AE' | 'KW' | 'QA' | 'BH' | 'OM';
  shipping_fee: number | null;
  delivery_time_ar: string;
  delivery_time_en: string;
  cities: { name_ar: string; name_en: string }[];
}

// Saudi Arabia (13 regions) + GCC Gulf Markets served by Jood Al-Khair Star
export const saudiAndGulfRegions: Governorate[] = [
  {
    id: 'riyadh',
    name_ar: 'منطقة الرياض',
    name_en: 'Riyadh Region',
    country: 'SA',
    shipping_fee: 150,
    delivery_time_ar: 'التوصيل خلال 24–48 ساعة (أو بالموعد المتفق عليه للأضاحي)',
    delivery_time_en: '24–48 hours (or scheduled Udhiyah delivery)',
    cities: [
      { name_ar: 'الرياض', name_en: 'Riyadh' },
      { name_ar: 'الخرج', name_en: 'Al-Kharj' },
      { name_ar: 'الدرعية', name_en: 'Diriyah' },
      { name_ar: 'المجمعة', name_en: 'Al-Majmaah' },
      { name_ar: 'الدوادمي', name_en: 'Al-Dawadmi' },
      { name_ar: 'الزلفي', name_en: 'Al-Zulfi' },
      { name_ar: 'شقراء', name_en: 'Shaqra' },
      { name_ar: 'وادي الدواسر', name_en: 'Wadi Al-Dawasir' }
    ]
  },
  {
    id: 'makkah',
    name_ar: 'منطقة مكة المكرمة',
    name_en: 'Makkah Region',
    country: 'SA',
    shipping_fee: 120,
    delivery_time_ar: 'التوصيل خلال 24 ساعة (قرب ميناء جدة الإسلامي)',
    delivery_time_en: 'Within 24 hours (direct from Jeddah port hub)',
    cities: [
      { name_ar: 'جدة', name_en: 'Jeddah' },
      { name_ar: 'مكة المكرمة', name_en: 'Makkah' },
      { name_ar: 'الطائف', name_en: 'Taif' },
      { name_ar: 'رابغ', name_en: 'Rabigh' },
      { name_ar: 'الجموم', name_en: 'Al-Jumum' },
      { name_ar: 'القنفذة', name_en: 'Al-Qunfudhah' }
    ]
  },
  {
    id: 'eastern',
    name_ar: 'المنطقة الشرقية',
    name_en: 'Eastern Province',
    country: 'SA',
    shipping_fee: 180,
    delivery_time_ar: 'التوصيل خلال 24–72 ساعة عبر نقل مخصص للمواشي',
    delivery_time_en: '24–72 hours via dedicated livestock transport',
    cities: [
      { name_ar: 'الدمام', name_en: 'Dammam' },
      { name_ar: 'الخبر', name_en: 'Khobar' },
      { name_ar: 'الظهران', name_en: 'Dhahran' },
      { name_ar: 'الأحساء (الهفوف)', name_en: 'Al-Ahsa (Hofuf)' },
      { name_ar: 'الجبيل', name_en: 'Jubail' },
      { name_ar: 'حفر الباطن', name_en: 'Hafar Al-Batin' },
      { name_ar: 'القطيف', name_en: 'Qatif' }
    ]
  },
  {
    id: 'madinah',
    name_ar: 'منطقة المدينة المنورة',
    name_en: 'Madinah Region',
    country: 'SA',
    shipping_fee: 150,
    delivery_time_ar: 'التوصيل خلال 24–48 ساعة',
    delivery_time_en: '24–48 hours',
    cities: [
      { name_ar: 'المدينة المنورة', name_en: 'Madinah' },
      { name_ar: 'ينبع', name_en: 'Yanbu' },
      { name_ar: 'العلا', name_en: 'AlUla' },
      { name_ar: 'بدر', name_en: 'Badr' }
    ]
  },
  {
    id: 'qassim',
    name_ar: 'منطقة القصيم',
    name_en: 'Al-Qassim Region',
    country: 'SA',
    shipping_fee: 180,
    delivery_time_ar: 'التوصيل خلال 48 ساعة',
    delivery_time_en: 'Within 48 hours',
    cities: [
      { name_ar: 'بريدة', name_en: 'Buraidah' },
      { name_ar: 'عنيزة', name_en: 'Unaizah' },
      { name_ar: 'الرس', name_en: 'Al-Rass' },
      { name_ar: 'البكيرية', name_en: 'Al-Bukayriyah' }
    ]
  },
  {
    id: 'asir',
    name_ar: 'منطقة عسير',
    name_en: 'Asir Region',
    country: 'SA',
    shipping_fee: 180,
    delivery_time_ar: 'التوصيل خلال 48 ساعة',
    delivery_time_en: 'Within 48 hours',
    cities: [
      { name_ar: 'أبها', name_en: 'Abha' },
      { name_ar: 'خميس مشيط', name_en: 'Khamis Mushait' },
      { name_ar: 'بيشة', name_en: 'Bisha' },
      { name_ar: 'محايل عسير', name_en: 'Muhayil Asir' }
    ]
  },
  {
    id: 'tabuk',
    name_ar: 'منطقة تبوك',
    name_en: 'Tabuk Region',
    country: 'SA',
    shipping_fee: 220,
    delivery_time_ar: 'التوصيل خلال 48–72 ساعة',
    delivery_time_en: '48–72 hours',
    cities: [
      { name_ar: 'تبوك', name_en: 'Tabuk' },
      { name_ar: 'نيوم / شرما', name_en: 'NEOM / Sharma' },
      { name_ar: 'ضباء', name_en: 'Duba' },
      { name_ar: 'الوجه', name_en: 'Al-Wajh' }
    ]
  },
  {
    id: 'hail',
    name_ar: 'منطقة حائل',
    name_en: 'Hail Region',
    country: 'SA',
    shipping_fee: 200,
    delivery_time_ar: 'التوصيل خلال 48–72 ساعة',
    delivery_time_en: '48–72 hours',
    cities: [
      { name_ar: 'حائل', name_en: 'Hail' },
      { name_ar: 'بقعاء', name_en: 'Baqaa' }
    ]
  },
  {
    id: 'jazan',
    name_ar: 'منطقة جازان',
    name_en: 'Jazan Region',
    country: 'SA',
    shipping_fee: 170,
    delivery_time_ar: 'التوصيل خلال 48 ساعة',
    delivery_time_en: 'Within 48 hours',
    cities: [
      { name_ar: 'جازان', name_en: 'Jazan' },
      { name_ar: 'صبيا', name_en: 'Sabya' },
      { name_ar: 'أبو عريش', name_en: 'Abu Arish' }
    ]
  },
  {
    id: 'najran',
    name_ar: 'منطقة نجران',
    name_en: 'Najran Region',
    country: 'SA',
    shipping_fee: 220,
    delivery_time_ar: 'التوصيل خلال 48–72 ساعة',
    delivery_time_en: '48–72 hours',
    cities: [
      { name_ar: 'نجران', name_en: 'Najran' },
      { name_ar: 'شرورة', name_en: 'Sharurah' }
    ]
  },
  {
    id: 'bahah',
    name_ar: 'منطقة الباحة',
    name_en: 'Al-Bahah Region',
    country: 'SA',
    shipping_fee: 190,
    delivery_time_ar: 'التوصيل خلال 48 ساعة',
    delivery_time_en: 'Within 48 hours',
    cities: [
      { name_ar: 'الباحة', name_en: 'Al-Bahah' },
      { name_ar: 'بلجرشي', name_en: 'Baljurashi' }
    ]
  },
  {
    id: 'jouf',
    name_ar: 'منطقة الجوف',
    name_en: 'Al-Jouf Region',
    country: 'SA',
    shipping_fee: 240,
    delivery_time_ar: 'التوصيل خلال 48–72 ساعة',
    delivery_time_en: '48–72 hours',
    cities: [
      { name_ar: 'سكاكا', name_en: 'Sakaka' },
      { name_ar: 'القريات', name_en: 'Al-Qurayyat' },
      { name_ar: 'دومة الجندل', name_en: 'Dumat Al-Jandal' }
    ]
  },
  {
    id: 'northern_borders',
    name_ar: 'منطقة الحدود الشمالية',
    name_en: 'Northern Borders',
    country: 'SA',
    shipping_fee: 250,
    delivery_time_ar: 'التوصيل خلال 72 ساعة',
    delivery_time_en: 'Within 72 hours',
    cities: [
      { name_ar: 'عرعر', name_en: 'Arar' },
      { name_ar: 'رفحاء', name_en: 'Rafha' },
      { name_ar: 'طريف', name_en: 'Turaif' }
    ]
  },
  {
    id: 'uae',
    name_ar: 'الإمارات العربية المتحدة',
    name_en: 'United Arab Emirates',
    country: 'AE',
    shipping_fee: 350,
    delivery_time_ar: 'شحن وتنسيق جمركي وبيطري خلال 2–5 أيام عمل',
    delivery_time_en: '2–5 business days with customs & vet clearance',
    cities: [
      { name_ar: 'دبي', name_en: 'Dubai' },
      { name_ar: 'أبوظبي', name_en: 'Abu Dhabi' },
      { name_ar: 'الشارقة', name_en: 'Sharjah' },
      { name_ar: 'العين', name_en: 'Al Ain' },
      { name_ar: 'عجمان', name_en: 'Ajman' }
    ]
  },
  {
    id: 'kuwait',
    name_ar: 'دولة الكويت',
    name_en: 'Kuwait',
    country: 'KW',
    shipping_fee: 350,
    delivery_time_ar: 'شحن وتنسيق خلال 2–5 أيام عمل',
    delivery_time_en: '2–5 business days',
    cities: [
      { name_ar: 'مدينة الكويت', name_en: 'Kuwait City' },
      { name_ar: 'الجهراء', name_en: 'Al Jahra' },
      { name_ar: 'الأحمدي', name_en: 'Al Ahmadi' },
      { name_ar: 'الفروانية', name_en: 'Al Farwaniyah' }
    ]
  },
  {
    id: 'qatar',
    name_ar: 'دولة قطر',
    name_en: 'Qatar',
    country: 'QA',
    shipping_fee: 350,
    delivery_time_ar: 'شحن وتنسيق خلال 2–5 أيام عمل',
    delivery_time_en: '2–5 business days',
    cities: [
      { name_ar: 'الدوحة', name_en: 'Doha' },
      { name_ar: 'الريان', name_en: 'Al Rayyan' },
      { name_ar: 'الوكرة', name_en: 'Al Wakrah' }
    ]
  },
  {
    id: 'bahrain',
    name_ar: 'مملكة البحرين',
    name_en: 'Bahrain',
    country: 'BH',
    shipping_fee: 300,
    delivery_time_ar: 'شحن وتنسيق عبر جسر الملك فهد خلال 2–4 أيام عمل',
    delivery_time_en: '2–4 business days via King Fahd Causeway',
    cities: [
      { name_ar: 'المنامة', name_en: 'Manama' },
      { name_ar: 'المحرق', name_en: 'Muharraq' },
      { name_ar: 'الرفاع', name_en: 'Riffa' }
    ]
  },
  {
    id: 'oman',
    name_ar: 'سلطنة عُمان',
    name_en: 'Oman',
    country: 'OM',
    shipping_fee: 400,
    delivery_time_ar: 'شحن وتنسيق خلال 3–6 أيام عمل',
    delivery_time_en: '3–6 business days',
    cities: [
      { name_ar: 'مسقط', name_en: 'Muscat' },
      { name_ar: 'صلالة', name_en: 'Salalah' },
      { name_ar: 'صحار', name_en: 'Sohar' }
    ]
  }
];

// Export alias so any shared module importing egyptianGovernorates resolves cleanly to Saudi & Gulf regions
export const egyptianGovernorates = saudiAndGulfRegions;

export function findAddressGovernorate(governorate?: string, city?: string): Governorate | undefined {
  const govNorm = String(governorate || '').trim().toLowerCase();
  const cityNorm = String(city || '').trim().toLowerCase();
  if (govNorm) {
    const exact = saudiAndGulfRegions.find(
      g => g.id === govNorm || g.name_ar.toLowerCase() === govNorm || g.name_en.toLowerCase() === govNorm
    );
    if (exact) return exact;
    const partial = saudiAndGulfRegions.find(
      g => g.name_ar.toLowerCase().includes(govNorm) || govNorm.includes(g.name_ar.toLowerCase()) || g.name_en.toLowerCase().includes(govNorm)
    );
    if (partial) return partial;
  }
  if (cityNorm) {
    return saudiAndGulfRegions.find(g =>
      g.cities.some(c => c.name_ar.toLowerCase() === cityNorm || c.name_en.toLowerCase() === cityNorm || c.name_ar.toLowerCase().includes(cityNorm))
    );
  }
  return undefined;
}
