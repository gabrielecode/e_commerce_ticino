import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Dictionary } from '../i18n';
import { JournalArticle, Lang, PageId, Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  t: Dictionary;
  lang: Lang;
  featuredProducts: Product[];
  articles: JournalArticle[];
  onNavigate: (page: PageId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  t,
  lang,
  featuredProducts,
  articles,
  onNavigate,
  onSelectProduct,
  onAddToCart,
}) => {
  return (
    <div>
      {/* Storefront Hero */}
      <section className="border-b border-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#B57F24] mb-3">
                  {t.hero.eyebrow}
                </div>
                <h1
                  className="font-display font-bold text-5xl sm:text-6xl lg:text-[78px] uppercase text-[#231C16] tracking-tight mb-5"
                  style={{ textWrap: 'balance' }}
                >
                  {t.hero.titlePart1}
                  <span className="text-[#A8442A]">{t.hero.titleHighlight}</span>
                  {t.hero.titlePart2}
                </h1>
                <p className="text-base text-[#4A3F35] leading-relaxed max-w-xl">
                  {t.hero.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('catalogo')}
                  className="px-6 py-3.5 bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest transition-premium flex items-center gap-2"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bottega')}
                  className="px-6 py-3.5 border border-[#231C16] text-[#231C16] hover:bg-[#231C16] hover:text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest transition-premium"
                >
                  {t.hero.secondaryCta}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex flex-col">
              <div className="w-full h-full min-h-[280px] lg:min-h-[380px] border border-custom bg-[#EFE7D8] overflow-hidden relative">
                <video
                  src="/assets/aistudio/Jar_hovering_in_mid_air_b5ac5123_9adb8383.mp4"
                  poster="/assets/aistudio/Tomato_sauce_jar_product_render_7981eb80_2K_15eb7352.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-[#F6F1E7]/95 border border-custom px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#231C16]">
                  {t.hero.stamp}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-custom">
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline justify-between sm:block">
                <div className="text-xs uppercase tracking-wider text-[#6C5D4F] mb-1">
                  {stat.label}
                </div>
                <div className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#231C16] tabular-nums">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection (3-column uniform grid) */}
      <section className="border-b border-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-custom">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-1">
                {t.home.featuredEyebrow}
              </div>
              <h2 className="font-display font-bold text-3xl lg:text-4xl uppercase text-[#231C16]">
                {t.home.featuredTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalogo')}
              className="text-xs font-semibold uppercase tracking-wider text-[#231C16] hover:text-[#A8442A] hover-underline flex items-center gap-1.5 shrink-0"
            >
              <span>{t.home.featuredLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                t={t}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Spotlight */}
      <section className="bg-[#1E1813] text-[#F6F1E7] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-widest text-[#D8B47C] font-semibold mb-2">
                {t.home.craftEyebrow}
              </div>
              <h2
                className="font-display font-bold text-3xl lg:text-5xl uppercase mb-4 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.home.craftTitle}
              </h2>
              <p className="text-sm text-[#D8CEC0] leading-relaxed mb-6">
                {t.home.craftLead}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('bottega')}
                className="px-5 py-3 border border-[#F6F1E7] text-xs font-semibold uppercase tracking-widest hover:bg-[#F6F1E7] hover:text-[#1E1813] transition-premium inline-flex items-center gap-2"
              >
                <span>{t.home.craftCta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.home.craftPoints.map((pt) => (
                <div key={pt.num} className="border border-white/15 p-5 bg-white/[0.02]">
                  <div className="font-mono-tabular text-xs text-[#D8B47C] mb-3">{pt.num}</div>
                  <h3 className="font-display font-bold text-xl uppercase mb-2 tracking-wide">
                    {pt.title}
                  </h3>
                  <p className="text-xs text-[#CFC5B7] leading-relaxed">{pt.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journal Teaser */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-custom">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-1">
                {t.home.journalEyebrow}
              </div>
              <h2 className="font-display font-bold text-3xl uppercase text-[#231C16]">
                {t.home.journalTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('giornale')}
              className="text-xs font-semibold uppercase tracking-wider text-[#231C16] hover:text-[#A8442A] hover-underline flex items-center gap-1.5 shrink-0"
            >
              <span>{t.home.journalLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.slice(0, 2).map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onNavigate('giornale')}
                className="border border-custom p-6 text-left hover:border-[#231C16] transition-premium bg-[#EFE7D8]/40 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6C5D4F] mb-2">
                    <span>{t.journal.categories[article.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date[lang]}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase text-[#231C16] mb-2">
                    {article.title[lang]}
                  </h3>
                  <p className="text-sm text-[#4A3F35] leading-relaxed">
                    {article.excerpt[lang]}
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#A8442A]">
                  {t.journal.readArticle} →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
