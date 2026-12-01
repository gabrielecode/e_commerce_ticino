import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Dictionary, LANG_OPTIONS } from '../i18n';
import { Lang, PageId } from '../types';

interface HeaderProps {
  t: Dictionary;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  animateCounter: boolean;
  onOpenCart: () => void;
}

const PAGES: PageId[] = ['home', 'catalogo', 'bottega', 'giornale', 'spedizioni'];

export const Header: React.FC<HeaderProps> = ({
  t,
  lang,
  onChangeLang,
  activePage,
  onNavigate,
  cartCount,
  animateCounter,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E7]/95 backdrop-blur-xs border-b border-custom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display font-bold text-2xl tracking-tight uppercase text-[#231C16] whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8442A]"
        >
          {t.brand}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-medium tracking-wide text-[#5C4E41]"
        >
          {PAGES.map((page) => {
            const isActive = activePage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handleNavClick(page)}
                data-active={isActive}
                className={`hover-underline whitespace-nowrap shrink-0 py-1 transition-premium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8442A] ${
                  isActive ? 'text-[#231C16] font-semibold' : 'hover:text-[#231C16]'
                }`}
              >
                {t.nav[page]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language selector + 1 primary Cart action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <label className="sr-only" htmlFor="header-lang-select">
            {t.header.languageLabel}
          </label>
          <select
            id="header-lang-select"
            value={lang}
            onChange={(e) => onChangeLang(e.target.value as Lang)}
            aria-label={t.header.languageLabel}
            className="bg-transparent border border-custom px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#231C16] hover:border-[#231C16] transition-premium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8442A] cursor-pointer"
          >
            {LANG_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code} className="bg-[#F6F1E7] text-[#231C16]">
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenCart}
            className="px-4 py-2 bg-[#A8442A] text-[#F6F1E7] text-xs font-semibold uppercase tracking-wider hover:bg-[#8C351E] transition-premium flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231C16]"
          >
            <span>{t.header.cart}</span>
            <span className={`tabular-nums ${animateCounter ? 'animate-counter' : ''}`}>
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.header.menuClose : t.header.menuOpen}
            className="md:hidden p-2 border border-custom text-[#231C16] hover:border-[#231C16] transition-premium"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-custom bg-[#F6F1E7] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PAGES.map((page) => {
              const isActive = activePage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handleNavClick(page)}
                  className={`py-2.5 px-2 text-left text-sm font-medium border-b border-custom last:border-b-0 transition-premium ${
                    isActive ? 'text-[#A8442A] font-semibold' : 'text-[#231C16]'
                  }`}
                >
                  {t.nav[page]}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
