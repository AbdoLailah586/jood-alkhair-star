import React from 'react';
import { ShieldCheck, Building2 } from 'lucide-react';

interface PaymentMethodsStripProps {
  language?: string;
  compact?: boolean;
}

const MadaLogo: React.FC = () => (
  <svg viewBox="0 0 48 30" className="w-9 h-6 flex-shrink-0 rounded-md shadow-xs" aria-hidden="true">
    <rect width="48" height="30" rx="6" fill="#0E3B2B" />
    <text
      x="24"
      y="19.5"
      textAnchor="middle"
      fill="#E1C784"
      fontSize="10.5"
      fontWeight="900"
      fontFamily="Outfit, Arial, sans-serif"
      letterSpacing="0.5"
    >
      mada
    </text>
  </svg>
);

const VisaLogo: React.FC = () => (
  <svg viewBox="0 0 48 30" className="w-9 h-6 flex-shrink-0 rounded-md shadow-xs" aria-hidden="true">
    <rect width="48" height="30" rx="6" fill="#1434CB" />
    <path d="M0 0h16l-6 9H0V0z" fill="#F7B600" opacity="0.95" />
    <text
      x="25"
      y="20.5"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="12.5"
      fontWeight="900"
      fontStyle="italic"
      fontFamily="Outfit, Arial, sans-serif"
      letterSpacing="0.6"
    >
      VISA
    </text>
  </svg>
);

const MastercardLogo: React.FC = () => (
  <svg viewBox="0 0 48 30" className="w-9 h-6 flex-shrink-0 rounded-md shadow-xs" aria-hidden="true">
    <rect width="48" height="30" rx="6" fill="#1E293B" />
    <circle cx="19" cy="15" r="8" fill="#EB001B" />
    <circle cx="29" cy="15" r="8" fill="#F79E1B" />
    <path d="M24 8.75a8 8 0 0 1 0 12.5 8 8 0 0 1 0-12.5z" fill="#FF5F00" />
  </svg>
);

const BankTransferLogo: React.FC = () => (
  <span className="w-9 h-6 flex-shrink-0 rounded-md bg-[#0E3B2B] text-[#E1C784] shadow-xs flex items-center justify-center">
    <Building2 className="w-3.5 h-3.5" />
  </span>
);

export const PaymentMethodsStrip: React.FC<PaymentMethodsStripProps> = ({
  language = 'ar',
  compact = false,
}) => {
  const ar = language === 'ar';

  const methods = [
    { id: 'mada', label: ar ? 'مدى' : 'Mada', logo: <MadaLogo /> },
    { id: 'visa', label: ar ? 'فيزا' : 'Visa', logo: <VisaLogo /> },
    { id: 'mastercard', label: ar ? 'ماستركارد' : 'Mastercard', logo: <MastercardLogo /> },
    { id: 'bank', label: ar ? 'تحويل بنكي' : 'Bank Transfer', logo: <BankTransferLogo /> },
  ];

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#C29B48]/40 bg-gradient-to-br from-[#F7F5EE] via-white to-[#EFEADD]/70 ${
        compact ? 'p-2.5 space-y-2' : 'p-3 space-y-2.5'
      }`}
      aria-label={ar ? 'خيارات الدفع المتاحة' : 'Available payment options'}
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0E3B2B]">
          <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-700" />
          </span>
          <span>{ar ? 'خيارات الدفع والحجز المتاحة:' : 'Available payment options:'}</span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10px] font-bold text-emerald-800">
          <ShieldCheck className="w-3 h-3" />
          <span>{ar ? 'دفع آمن' : 'Secure'}</span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {methods.map(method => (
          <div
            key={method.id}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-[#E2DAC6] shadow-xs hover:border-[#C29B48] transition-colors"
          >
            {method.logo}
            <span className="text-[11px] font-extrabold text-[#162B24] leading-tight truncate">
              {method.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
