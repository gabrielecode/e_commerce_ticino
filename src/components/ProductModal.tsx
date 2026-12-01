import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Dictionary } from '../i18n';
import { Lang, Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  lang: Lang;
  t: Dictionary;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  lang,
  t,
  onClose,
  onAddToCart,
}) => {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 bg-[#1E1813]/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#F6F1E7] border border-custom max-w-4xl w-full p-6 lg:p-10 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase py-2 px-3 border border-custom hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
        >
          <span>{t.modal.close}</span>
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-4">
          <div className="aspect-[4/3] border border-custom bg-[#EFE7D8] overflow-hidden">
            {product.video ? (
              <video
                src={product.video}
                poster={product.image}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={product.image}
                alt={product.name[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B57F24] font-medium mb-2">
              <span>
                {t.modal.origin}: {product.origin}
              </span>
              <span aria-hidden="true">·</span>
              <span>{product.batchInfo[lang]}</span>
            </div>

            <h2
              id="pdp-modal-title"
              className="font-display font-bold text-3xl lg:text-4xl uppercase text-[#231C16] mb-3"
            >
              {product.name[lang]}
            </h2>

            <div className="font-display font-bold text-3xl text-[#A8442A] tabular-nums mb-4">
              CHF {product.price.toFixed(2)}
            </div>

            <p className="text-sm leading-relaxed text-[#3B3128] mb-6">
              {product.description[lang]}
            </p>

            <div className="space-y-3 mb-6 pt-5 border-t border-custom text-xs">
              <div>
                <span className="font-semibold uppercase tracking-wider block mb-1 text-[#231C16]">
                  {t.modal.ingredients}
                </span>
                <span className="text-[#4A3F35]">{product.ingredients[lang]}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-semibold uppercase tracking-wider block mb-1 text-[#231C16]">
                    {t.modal.weight}
                  </span>
                  <span className="text-[#4A3F35] tabular-nums">{product.weight}</span>
                </div>
                <div>
                  <span className="font-semibold uppercase tracking-wider block mb-1 text-[#231C16]">
                    {t.modal.expiry}
                  </span>
                  <span className="text-[#4A3F35]">{product.expiry[lang]}</span>
                </div>
              </div>
              <div>
                <span className="font-semibold uppercase tracking-wider block mb-1 text-[#231C16]">
                  {t.modal.pairing}
                </span>
                <span className="text-[#4A3F35]">{product.pairing[lang]}</span>
              </div>
            </div>

            <div className="mb-6 pt-5 border-t border-custom">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#B57F24] mb-3">
                {t.modal.howToUseTitle}
              </div>
              <div className="space-y-2 text-xs">
                {t.modal.howToUseSteps.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="font-mono-tabular font-semibold text-[#A8442A]">
                      0{i + 1}
                    </span>
                    <span className="text-[#4A3F35]">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center border border-custom bg-[#F6F1E7]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-sm font-semibold hover:bg-[#EFE7D8] transition-premium"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-11 flex items-center justify-center text-sm font-semibold hover:bg-[#EFE7D8] transition-premium"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  setQty(1);
                  onClose();
                }}
                className="flex-grow bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold tracking-widest uppercase py-3.5 px-5 transition-premium tabular-nums"
              >
                {t.modal.addToCart} — CHF {(product.price * qty).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
