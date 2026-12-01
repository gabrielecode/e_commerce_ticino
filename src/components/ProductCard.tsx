import React, { useState } from 'react';
import { Dictionary } from '../i18n';
import { Lang, Product } from '../types';

interface ProductCardProps {
  product: Product;
  lang: Lang;
  t: Dictionary;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  t,
  onSelect,
  onAddToCart,
}) => {
  const [imgSrc, setImgSrc] = useState(product.image);
  const [failed, setFailed] = useState(false);

  return (
    <article
      onClick={() => onSelect(product)}
      className="border border-custom bg-[#F6F1E7] hover:border-[#231C16] hover:-translate-y-0.5 transition-premium flex flex-col justify-between cursor-pointer group"
    >
      <div>
        <div className="w-full aspect-[4/3] overflow-hidden border-b border-custom bg-[#EFE7D8]">
          {failed ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EFE7D8] text-[#6C5D4F]">
              <span className="font-display text-lg uppercase tracking-wide text-[#231C16]">
                {product.name[lang]}
              </span>
              <span className="text-xs mt-1">{product.origin}</span>
            </div>
          ) : (
            <img
              src={imgSrc}
              alt={product.name[lang]}
              referrerPolicy="no-referrer"
              onError={() => {
                if (imgSrc !== product.fallbackImage) {
                  setImgSrc(product.fallbackImage);
                } else {
                  setFailed(true);
                }
              }}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-premium"
            />
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs text-[#6C5D4F] uppercase tracking-wider mb-2">
            <span>{product.origin}</span>
            <span aria-hidden="true">·</span>
            <span>{product.weight}</span>
            <span aria-hidden="true">·</span>
            <span>{t.catalog.categories[product.category]}</span>
          </div>

          <h3 className="font-display font-bold text-2xl uppercase text-[#231C16] group-hover:text-[#A8442A] transition-premium mb-2">
            {product.name[lang]}
          </h3>

          <p className="text-sm text-[#4A3F35] leading-relaxed line-clamp-2">
            {product.description[lang]}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-custom flex items-center justify-between gap-4">
        <div>
          <div className="font-display font-bold text-2xl text-[#231C16] tabular-nums">
            CHF {product.price.toFixed(2)}
          </div>
          <div className="text-[11px] text-[#6C5D4F] font-mono-tabular">
            {product.batchInfo[lang]}
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="px-4 py-2 border border-[#231C16] text-xs font-semibold uppercase tracking-wider text-[#231C16] hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium whitespace-nowrap shrink-0"
        >
          {t.catalog.addToCart}
        </button>
      </div>
    </article>
  );
};
