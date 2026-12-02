import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Dictionary, LANG_OPTIONS } from '../i18n';
import { Lang, PageId, ProductCategory } from '../types';

interface FooterProps {
  t: Dictionary;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (page: PageId, category?: 'tutti' | ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ t, lang, onChangeLang, onNavigate }) => {
  return (
    <footer className="bg-[#1E1813] text-[#F6F1E7] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <div className="font-display font-bold text-2xl uppercase tracking-tight mb-3">
              {t.brand}
            </div>
            <p className="text-sm text-[#D8CEC0] leading-relaxed max-w-md mb-4">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-[#B7AB9C]">{t.footer.address}</p>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#B7AB9C] mb-4">
              {t.footer.colNav}
            </div>
            <ul className="space-y-2.5 text-sm">
              {(['home', 'catalogo', 'bottega', 'giornale', 'spedizioni'] as PageId[]).map((p) => (
                <li key={p}>
                  <button
                    type="button"
                    onClick={() => onNavigate(p)}
                    className="text-[#EAE2D6] hover:text-white hover-underline transition-premium"
                  >
                    {t.nav[p]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#B7AB9C] mb-4">
              {t.footer.colShop}
            </div>
            <ul className="space-y-2.5 text-sm">
              {(['salse', 'conserve', 'oggetti', 'regali'] as ProductCategory[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onNavigate('catalogo', cat)}
                    className="text-[#EAE2D6] hover:text-white hover-underline transition-premium"
                  >
                    {t.catalog.categories[cat]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#B7AB9C] mb-4">
              {t.header.languageLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-premium ${
                    lang === opt.code
                      ? 'border-[#F6F1E7] bg-[#F6F1E7] text-[#1E1813]'
                      : 'border-white/20 text-[#D8CEC0] hover:border-white/60 hover:text-white'
                  }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Prominent Connect & Create CTA Strip */}
        <div className="my-8 border border-white/20 bg-white/[0.04] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[#D8B47C] mb-1.5">
              Connect &amp; Create · www.sititicino.ch
            </div>
            <div className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-[#F6F1E7]">
              Vuoi un sito professionale come questo? Scrivici!
            </div>
          </div>
          <a
            href="https://www.sititicino.ch"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest transition-premium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>Connect &amp; Create — Scrivici</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#B7AB9C]">
          <span>{t.footer.rights}</span>
          <span>{t.footer.madeIn}</span>
        </div>

        <p className="mt-4 pt-4 border-t border-white/10 text-xs text-[#B7AB9C]">
          Sito dimostrativo di Connect &amp; Create: prodotti e persone sono di fantasia.
        </p>
      </div>
    </footer>
  );
};
