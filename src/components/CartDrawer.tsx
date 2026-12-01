import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { Dictionary } from '../i18n';
import { CartItem, Lang } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Lang;
  t: Dictionary;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onBrowseCatalog: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  lang,
  t,
  cart,
  onClose,
  onUpdateQuantity,
  onClearCart,
  onBrowseCatalog,
}) => {
  const [step, setStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [shippingForm, setShippingForm] = useState({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    payment: 'twint',
  });

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = subtotal >= 80 || subtotal === 0 ? 0 : 7.0;
  const total = subtotal + shippingCost;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    onClearCart();
  };

  const handleClose = () => {
    if (step === 'success') setStep('cart');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
      className="fixed inset-0 bg-[#1E1813]/65 backdrop-blur-xs z-50 flex justify-end"
      onClick={handleClose}
    >
      <div
        className="bg-[#F6F1E7] border-l border-custom w-full max-w-md h-full flex flex-col p-6 lg:p-8 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-5 border-b border-custom mb-6">
          <h2 className="font-display font-bold text-2xl uppercase tracking-wide text-[#231C16]">
            {t.cart.title}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase py-1.5 px-3 border border-custom hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
          >
            <span>{t.cart.close}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {step === 'success' ? (
          <div className="my-auto text-center py-10">
            <div className="w-12 h-12 rounded-full bg-[#A8442A] text-[#F6F1E7] flex items-center justify-center mx-auto mb-4">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-3xl uppercase tracking-wide mb-3 text-[#231C16]">
              {t.cart.orderSuccessTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[#4A3F35] mb-8">
              {t.cart.orderSuccessBody}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="bg-[#231C16] text-[#F6F1E7] text-xs font-semibold tracking-widest uppercase py-3 px-6 transition-premium hover:bg-[#3A2F25]"
            >
              {t.cart.backToShop}
            </button>
          </div>
        ) : step === 'shipping' ? (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-col flex-grow">
            <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-4">
              {t.cart.shippingHeader}
            </div>

            <div className="space-y-4 mb-6 flex-grow">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                  {t.cart.fullName}
                </label>
                <input
                  required
                  type="text"
                  value={shippingForm.name}
                  onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                  className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none"
                  placeholder={t.cart.fullNamePlaceholder}
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                  {t.cart.address}
                </label>
                <input
                  required
                  type="text"
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none"
                  placeholder={t.cart.addressPlaceholder}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    {t.cart.postalCode}
                  </label>
                  <input
                    required
                    type="text"
                    value={shippingForm.postalCode}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, postalCode: e.target.value })
                    }
                    className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none tabular-nums"
                    placeholder="6500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                    {t.cart.city}
                  </label>
                  <input
                    required
                    type="text"
                    value={shippingForm.city}
                    onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                    className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none"
                    placeholder="Bellinzona"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                  {t.cart.paymentMethod}
                </label>
                <select
                  value={shippingForm.payment}
                  onChange={(e) => setShippingForm({ ...shippingForm, payment: e.target.value })}
                  className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none"
                >
                  {t.cart.paymentOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-5 border-t border-custom mt-auto">
              <div className="flex justify-between items-center mb-4 text-xs font-semibold">
                <span>{t.cart.total}:</span>
                <span className="font-display text-2xl tabular-nums">
                  CHF {total.toFixed(2)}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-1/3 border border-custom text-xs font-semibold uppercase tracking-wider py-3 hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
                >
                  {t.cart.back}
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest py-3 transition-premium"
                >
                  {t.cart.confirmOrder}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="flex flex-col flex-grow">
            {cart.length === 0 ? (
              <div className="my-auto text-center py-10">
                <p className="text-sm text-[#6C5D4F] mb-5">{t.cart.empty}</p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBrowseCatalog();
                  }}
                  className="border border-[#231C16] text-xs font-semibold uppercase tracking-wider py-2.5 px-6 hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
                >
                  {t.cart.browseProducts}
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3 flex-grow overflow-y-auto mb-6">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="border border-custom p-3.5 flex items-center justify-between gap-3 bg-[#EFE7D8]/50"
                    >
                      <div className="w-14 h-14 border border-custom bg-[#EFE7D8] shrink-0 overflow-hidden">
                        <img
                          src={item.product.image}
                          alt={item.product.name[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h4 className="font-display font-bold text-lg uppercase leading-tight truncate text-[#231C16]">
                          {item.product.name[lang]}
                        </h4>
                        <div className="text-xs text-[#6C5D4F] tabular-nums">
                          CHF {item.product.price.toFixed(2)} {t.cart.each}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="w-7 h-7 border border-custom flex items-center justify-center text-xs font-bold hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold w-5 text-center tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="w-7 h-7 border border-custom flex items-center justify-center text-xs font-bold hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-custom mt-auto">
                  <div className="space-y-2 mb-5 text-xs">
                    <div className="flex justify-between text-[#4A3F35]">
                      <span>{t.cart.subtotal}:</span>
                      <span className="tabular-nums">CHF {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#4A3F35]">
                      <span>{t.cart.shipping}:</span>
                      <span className="tabular-nums">
                        {shippingCost === 0 ? t.cart.shippingFree : 'CHF 7.00'}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-sm pt-2 border-t border-custom text-[#231C16]">
                      <span>{t.cart.total}:</span>
                      <span className="font-display text-2xl tabular-nums">
                        CHF {total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="w-full bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest py-3.5 transition-premium"
                  >
                    {t.cart.proceedCheckout}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
