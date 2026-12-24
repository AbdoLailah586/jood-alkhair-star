import React from 'react';
import { ShoppingBag, Heart, Eye, ShieldCheck, Scale, MapPin, MessageCircle, Star } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { generateWhatsAppWebLink } from '../utils/whatsappService';
import { getCategoryLabel } from '../utils/categories';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  priority?: boolean;
  highlighted?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, highlighted }) => {
  const { navigate, addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, settings } = useStore();
  const { language, formatPrice } = useLanguage();
  const ar = language === 'ar';
  const wished = isInWishlist(product.id);
  const title = ar ? product.name_ar : (product.name_en || product.name_ar);
  const imgSrc = (Array.isArray(product.images) && product.images[0]) || '/images/cat-sheep.webp';
  const weightRange = product.storage || product.specs?.['الوزن التقريبي'] || '';
  const origin = product.specs?.['بلد المنشأ'] || product.brand || '';

  const waHref = generateWhatsAppWebLink(
    settings.store_whatsapp || '966500000000',
    ar
      ? `السلام عليكم، أرغب بالاستفسار عن: ${product.name_ar} (السعر المعروض: ${Math.round(product.price)} ر.س)`
      : `Hello, I'm interested in: ${product.name_en || product.name_ar} (${Math.round(product.price)} SAR)`
  );

  return (
    <article className={`group bg-white dark:bg-[#11241D] rounded-3xl border overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C29B48]/70 transition-all duration-300 flex flex-col ${highlighted ? 'border-[#C29B48] ring-2 ring-[#C29B48]/40' : 'border-[#E2DAC6] dark:border-[#1F3C30]'}`}>
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEADD] dark:bg-[#163026]">
        <button
          type="button"
          onClick={() => navigate('product', product.id)}
          className="w-full h-full block focus:outline-none"
        >
          <img
            src={imgSrc}
            alt={title}
            loading="lazy"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/logo-full.jpg'; }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </button>

        {/* Top badges */}
        <div className="absolute top-3 start-3 flex flex-wrap gap-1.5 max-w-[75%]">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-[#0E3B2B]/90 text-[#F7F5EE] backdrop-blur-sm">
            {getCategoryLabel(product.category, ar)}
          </span>
          {product.discount_percentage && product.discount_percentage > 0 ? (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-[#C29B48] text-[#09261C]">
              -{product.discount_percentage}%
            </span>
          ) : null}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 end-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={ar ? 'أضف للمفضلة' : 'Add to wishlist'}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm shadow-sm transition-colors ${
              wished
                ? 'bg-[#C29B48] text-[#09261C]'
                : 'bg-white/90 text-[#0E3B2B] hover:bg-[#0E3B2B] hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={ar ? 'نظرة سريعة' : 'Quick view'}
            className="w-8 h-8 rounded-full bg-white/90 text-[#0E3B2B] hover:bg-[#0E3B2B] hover:text-white flex items-center justify-center backdrop-blur-sm shadow-sm transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Vet badge bottom */}
        <div className="absolute bottom-3 start-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#09261C]/85 text-[#0E3B2B] dark:text-[#E1C784] text-[10px] font-bold backdrop-blur-sm">
          <ShieldCheck className="w-3.5 h-3.5 text-[#175941] dark:text-[#C29B48]" />
          {ar ? 'مفحوص بيطرياً' : 'Vet Certified'}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#667971] dark:text-[#9BB0A5] mb-1.5">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#C29B48] shrink-0" />
            {origin}
          </span>
          {product.rating > 0 && (
            <span className="inline-flex items-center gap-0.5 text-[#B58E3E] font-bold shrink-0">
              <Star className="w-3.5 h-3.5 fill-current" />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('product', product.id)}
          className="text-start font-extrabold text-[15px] leading-snug text-[#162B24] dark:text-[#F7F5EE] hover:text-[#0E3B2B] dark:hover:text-[#E1C784] transition-colors line-clamp-2 min-h-[2.6em]"
        >
          {title}
        </button>

        {weightRange && (
          <div className="mt-2.5 inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-lg bg-[#F4F1E7] dark:bg-[#163026] text-[#0E3B2B] dark:text-[#E1C784] text-xs font-bold">
            <Scale className="w-3.5 h-3.5 text-[#C29B48]" />
            <span>{weightRange}</span>
          </div>
        )}

        <div className="mt-auto pt-4 flex items-end justify-between gap-2 border-t border-[#EFEADD] dark:border-[#1F3C30]">
          <div>
            <div className="text-lg font-black text-[#0E3B2B] dark:text-[#E1C784]">
              {formatPrice(product.price)}
            </div>
            {product.original_price && product.original_price > product.price && (
              <div className="text-xs text-slate-400 line-through">
                {formatPrice(product.original_price)}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              title={ar ? 'استفسار عبر واتساب' : 'WhatsApp Inquiry'}
              className="w-9 h-9 rounded-xl border border-[#E2DAC6] dark:border-[#1F3C30] bg-[#FAF8F3] dark:bg-[#163026] text-[#0E3B2B] dark:text-[#E1C784] hover:border-[#C29B48] flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              type="button"
              disabled={!product.in_stock}
              onClick={() => addToCart(product, 1, product.available_storages?.[0], product.available_colors?.[0]?.name_ar)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0E3B2B] dark:bg-[#C29B48] text-[#F7F5EE] dark:text-[#09261C] font-bold text-xs hover:opacity-95 transition-opacity disabled:opacity-40"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {product.in_stock ? (ar ? 'احجز الآن' : 'Book') : (ar ? 'نفدت' : 'Sold')}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
