import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Dictionary } from '../i18n';

interface ShippingPageProps {
  t: Dictionary;
}

export const ShippingPage: React.FC<ShippingPageProps> = ({ t }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <div>
      {/* Header & Logistics Cards */}
      <section className="bg-[#1E1813] text-[#F6F1E7] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="max-w-3xl mb-10">
            <div className="text-xs uppercase tracking-widest text-[#D8B47C] font-semibold mb-2">
              {t.shipping.eyebrow}
            </div>
            <h1 className="font-display font-bold text-4xl lg:text-5xl uppercase mb-3">
              {t.shipping.title}
            </h1>
            <p className="text-sm text-[#D8CEC0] leading-relaxed">{t.shipping.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-white/15 p-6 sm:p-8 bg-white/[0.02]">
              <h2 className="font-display font-bold text-3xl uppercase mb-3">
                {t.shipping.postTitle}
              </h2>
              <p className="text-sm text-[#D8CEC0] leading-relaxed mb-6">
                {t.shipping.postDesc}
              </p>
              <div className="divide-y divide-white/10 border-t border-white/15 text-sm">
                {t.shipping.postRows.map((row) => (
                  <div key={row.label} className="py-3 flex justify-between gap-4">
                    <span className="text-[#CFC5B7]">{row.label}</span>
                    <span className="font-display font-bold text-lg tabular-nums shrink-0">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-white/15 p-6 sm:p-8 bg-white/[0.02]">
              <h2 className="font-display font-bold text-3xl uppercase mb-3">
                {t.shipping.payTitle}
              </h2>
              <p className="text-sm text-[#D8CEC0] leading-relaxed mb-6">
                {t.shipping.payDesc}
              </p>
              <div className="divide-y divide-white/10 border-t border-white/15 text-sm">
                {t.shipping.payRows.map((row) => (
                  <div key={row.label} className="py-3 flex justify-between gap-4">
                    <span className="text-[#CFC5B7]">{row.label}</span>
                    <span className="font-semibold text-[#F6F1E7] shrink-0">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Pickup Banner */}
      <section className="border-b border-custom bg-[#EFE7D8]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-1">
                {t.shipping.pickupEyebrow}
              </div>
              <h2 className="font-display font-bold text-3xl uppercase text-[#231C16]">
                {t.shipping.pickupTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-1.5 text-sm text-[#3B3128]">
              <div className="font-semibold text-[#231C16]">{t.shipping.pickupAddress}</div>
              <div className="tabular-nums">{t.shipping.pickupHours}</div>
              <div className="text-xs text-[#6C5D4F]">{t.shipping.pickupNote}</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion & Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
              {t.shipping.faqEyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl uppercase text-[#231C16] mb-6">
              {t.shipping.faqTitle}
            </h2>

            <div className="divide-y divide-[#231C16]/15 border-t border-b border-custom">
              {t.shipping.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1"
                    >
                      <span className="font-display font-bold text-xl sm:text-2xl uppercase text-[#231C16]">
                        {idx + 1}. {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#6C5D4F] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#A8442A]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="text-sm text-[#4A3F35] leading-relaxed pt-3 pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-custom p-6 sm:p-8 bg-[#EFE7D8]/45">
              <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
                {t.shipping.contactEyebrow}
              </div>
              <h2 className="font-display font-bold text-3xl uppercase text-[#231C16] mb-2">
                {t.shipping.contactTitle}
              </h2>
              <p className="text-sm text-[#4A3F35] mb-6">{t.shipping.contactSubtitle}</p>

              {contactSent ? (
                <div className="border border-[#231C16] bg-[#F6F1E7] p-5 text-sm text-[#231C16]">
                  {t.shipping.contactSuccess}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      {t.shipping.contactName}
                    </label>
                    <input
                      required
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      {t.shipping.contactEmail}
                    </label>
                    <input
                      required
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium mb-1">
                      {t.shipping.contactMessage}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      className="w-full bg-[#F6F1E7] border border-custom p-3 text-sm focus:border-[#231C16] outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest transition-premium"
                  >
                    {t.shipping.contactSubmit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
