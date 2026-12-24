import type { StoreSettings } from '../types';

export type PolicyKey = 'terms' | 'privacy' | 'refund' | 'shipping';

export interface PolicyContent {
  title: string;
  subtitle: string;
  intro: string;
  sections: { heading: string; bullets: string[] }[];
}

export const POLICY_META: Record<PolicyKey, { tabLabel: string; tabLabelEn: string }> = {
  terms: { tabLabel: 'الشروط والأحكام', tabLabelEn: 'Terms & Conditions' },
  privacy: { tabLabel: 'سياسة الخصوصية', tabLabelEn: 'Privacy Policy' },
  refund: { tabLabel: 'المعاينة والاستبدال', tabLabelEn: 'Inspection & Refunds' },
  shipping: { tabLabel: 'النقل والتسليم', tabLabelEn: 'Delivery & Shipping' },
};

export function getPolicyTabLabel(key: PolicyKey, language = 'ar'): string {
  return language === 'ar' ? POLICY_META[key].tabLabel : POLICY_META[key].tabLabelEn;
}

export function getDefaultPolicyDoc(
  key: PolicyKey,
  ctx: { storeName?: string; freeThreshold?: string; language?: string } = {}
): { heading: string; intro: string; body: string } {
  const ar = (ctx.language || 'ar') === 'ar';
  const brand = ctx.storeName || (ar ? 'جود الخير ستار' : 'Jood Al-Khair Star');
  if (key === 'shipping') {
    return ar
      ? {
          heading: 'سياسة النقل والتسليم والتصدير',
          intro: `آلية شحن المواشي الحية والمبردة لدى ${brand} داخل السعودية ودول الخليج.`,
          body: [
            '## مناطق التغطية ومواعيد التسليم',
            '- جدة ومكة والطائف والمدينة: خلال 24–48 ساعة من تأكيد الحجز.',
            '- الرياض والشرقية والقصيم وبقية مناطق المملكة: خلال 24–72 ساعة عبر ناقلات مجهزة.',
            '- دول الخليج (الإمارات، الكويت، قطر، البحرين، عُمان): تنسيق شحن وتخليص بيطري وجمركي خلال 2–6 أيام عمل.',
            '## موسم الأضاحي ومطاعم المندي',
            '- تُجدول طلبات الأضاحي حسب الأولوية واليوم المختار مع تأكيد عبر واتساب.',
            '- التوريد المجاني متاح للطلبات المؤهلة بقيمة ' + (ctx.freeThreshold || '5,000 ر.س') + ' فأكثر داخل المدن الرئيسية.',
          ].join('\n'),
        }
      : {
          heading: 'Delivery, Shipping & Export Policy',
          intro: `How ${brand} transports live and chilled livestock across Saudi Arabia & GCC.`,
          body: [
            '## Coverage & Lead Times',
            '- Jeddah, Makkah, Taif & Madinah: 24–48 hours from booking confirmation.',
            '- Riyadh, Eastern Province & KSA regions: 24–72 hours.',
            '- GCC countries: 2–6 business days with vet & customs clearance.',
          ].join('\n'),
        };
  }
  if (key === 'refund') {
    return ar
      ? {
          heading: 'سياسة المعاينة والاستبدال والإلغاء',
          intro: `نضمن مطابقة المواشي للمواصفات الصحية والشرعية لدى ${brand} مع حق المعاينة عند الاستلام.`,
          body: [
            '## الفحص والمعاينة',
            '- تُفحص جميع المواشي بيطرياً قبل التحميل مع إمكانية المعاينة قبل التسليم النهائي.',
            '- في حال مخالفة الرأس للمواصفات المتفق عليها يتم الاستبدال فوراً بدون تكلفة إضافية.',
            '## الإلغاء وموسم الأضاحي',
            '- يمكن تعديل أو إلغاء الطلب قبل بدء التحميل أو الذبح بمدة لا تقل عن 24 ساعة.',
            '- لا يمكن إلغاء أو استرجاع الذبائح بعد تنفيذ الذبح الشرعي أو التقطيع المخصص للعميل.',
          ].join('\n'),
        }
      : {
          heading: 'Inspection, Replacement & Cancellation Policy',
          intro: `Quality transparency at ${brand} with inspection upon delivery.`,
          body: [
            '## Inspection & Cancellation',
            '- All livestock are vet-inspected before loading and may be inspected on delivery.',
            '- Orders can be modified or cancelled at least 24 hours before dispatch or slaughter.',
            '- Custom slaughtered orders cannot be refunded once processed.',
          ].join('\n'),
        };
  }
  if (key === 'privacy') {
    return ar
      ? {
          heading: 'سياسة الخصوصية وحماية البيانات',
          intro: `نحترم خصوصية عملائنا من الأفراد والتجار ومطاعم المندي لدى ${brand}.`,
          body: [
            '## استخدام البيانات',
            '- نستخدم الاسم ورقم الجوال والعنوان فقط لتنسيق الحجز والتوصيل وإشعارات واتساب/البريد.',
            '- لا نشارك بياناتك مع أي جهة خارجية خارج نطاق تنفيذ الطلب والتوصيل.',
            '- يمكنك طلب تصدير بياناتك أو تعديل تفضيلات الخصوصية من صفحة حسابك.',
          ].join('\n'),
        }
      : {
          heading: 'Privacy & Data Protection Policy',
          intro: `How ${brand} protects customer, restaurant, and wholesale partner data.`,
          body: [
            '## Data Usage',
            '- Contact details and addresses are used solely for order fulfillment and updates.',
            '- You may export your personal data anytime from your profile page.',
          ].join('\n'),
        };
  }
  return ar
    ? {
        heading: 'الشروط والأحكام',
        intro: `ضوابط التعامل والبيع لدى ${brand}.`,
        body: [
          '## الأسعار والأوزان والتعاقد',
          '- جميع الأسعار بالريال السعودي (ر.س) وقد تتغير وفق مواسم الأضاحي وأسعار الشحن.',
          '- الأوزان الموضحة للمواشي الحية هي نطاقات تقريبية وتؤكد عند التحميل والتسليم.',
          '- طلبات الجملة وعقود مطاعم المندي تُعتمد بعد تأكيد عرض السعر من فريق المبيعات.',
        ].join('\n'),
      }
    : {
        heading: 'Terms & Conditions',
        intro: `Commercial terms for ${brand}.`,
        body: [
          '## Pricing & Weights',
          '- Prices are shown in Saudi Riyals (SAR) and may change seasonally.',
          '- Live livestock weights represent approximate ranges confirmed before dispatch.',
          '- Wholesale and Mandi restaurant contracts are confirmed in writing by sales.',
        ].join('\n'),
      };
}

export function parsePolicyBody(raw: string): Array<{ title: string; paragraphs: string[]; bullets: string[] }> {
  const lines = String(raw || '').split('\n').map(l => l.trim()).filter(Boolean);
  const groups: Array<{ title: string; paragraphs: string[]; bullets: string[] }> = [];
  let current: { title: string; paragraphs: string[]; bullets: string[] } | null = null;
  for (const line of lines) {
    if (line.startsWith('##')) {
      current = { title: line.replace(/^#+\s*/, ''), paragraphs: [], bullets: [] };
      groups.push(current);
    } else {
      if (!current) {
        current = { title: '', paragraphs: [], bullets: [] };
        groups.push(current);
      }
      if (/^[-•*]\s+/.test(line)) {
        current.bullets.push(line.replace(/^[-•*]\s+/, ''));
      } else {
        current.paragraphs.push(line);
      }
    }
  }
  return groups;
}

export function getDefaultPolicy(key: PolicyKey, settings: StoreSettings, isAr: boolean): PolicyContent {
  const doc = getDefaultPolicyDoc(key, {
    storeName: isAr ? settings.store_name_ar : settings.store_name_en,
    language: isAr ? 'ar' : 'en',
  });
  return {
    title: doc.heading,
    subtitle: doc.intro,
    intro: doc.intro,
    sections: parsePolicyBody(doc.body).map(g => ({ heading: g.title, bullets: [...g.paragraphs, ...g.bullets] })),
  };
}
