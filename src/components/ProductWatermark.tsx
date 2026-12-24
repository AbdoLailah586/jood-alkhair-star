import React from 'react';

export const ProductWatermark: React.FC<{ className?: string; size?: string }> = ({ className = '', size }) => {
  const dim = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';
  return (
    <img
      src="/logo-watermark-sm.webp"
      alt=""
      aria-hidden="true"
      className={`pointer-events-none select-none opacity-[0.07] object-contain ${dim} ${className}`}
    />
  );
};
