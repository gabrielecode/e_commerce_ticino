import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Dictionary } from '../i18n';
import { JournalArticle, Lang, Product } from '../types';

interface JournalPageProps {
  t: Dictionary;
  lang: Lang;
  articles: JournalArticle[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  t,
  lang,
  articles,
  products,
  onSelectProduct,
}) => {
  const [filter, setFilter] = useState<'all' | 'raccolta' | 'ricette' | 'legno'>('all');
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const visibleArticles =
    filter === 'all' ? articles : articles.filter((a) => a.category === filter);

  const pairedProducts = activeArticle
    ? products.filter((p) => activeArticle.relatedProductIds.includes(p.id))
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <div className="mb-8 pb-6 border-b border-custom">
        <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
          {t.journal.eyebrow}
        </div>
        <h1 className="font-display font-bold text-4xl lg:text-5xl uppercase text-[#231C16] mb-2">
          {t.journal.title}
        </h1>
        <p className="text-sm text-[#4A3F35]">{t.journal.subtitle}</p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-premium ${
            filter === 'all'
              ? 'border-[#231C16] bg-[#231C16] text-[#F6F1E7]'
              : 'border-custom text-[#231C16] hover:border-[#231C16]'
          }`}
        >
          {t.journal.allCategories}
        </button>
        {(['raccolta', 'ricette', 'legno'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-premium ${
              filter === cat
                ? 'border-[#231C16] bg-[#231C16] text-[#F6F1E7]'
                : 'border-custom text-[#231C16] hover:border-[#231C16]'
            }`}
          >
            {t.journal.categories[cat]}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {visibleArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="border border-custom bg-[#F6F1E7] hover:border-[#231C16] transition-premium cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[16/10] border-b border-custom bg-[#EFE7D8] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-premium"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6C5D4F] uppercase tracking-wider mb-2">
                  <span>{t.journal.categories[article.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime[lang]}</span>
                </div>

                <h2 className="font-display font-bold text-2xl lg:text-3xl uppercase text-[#231C16] group-hover:text-[#A8442A] transition-premium mb-3">
                  {article.title[lang]}
                </h2>

                <p className="text-sm text-[#4A3F35] leading-relaxed">
                  {article.excerpt[lang]}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-custom flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
              <span className="text-[#6C5D4F]">{article.location}</span>
              <span className="text-[#A8442A]">{t.journal.readArticle} →</span>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          className="fixed inset-0 bg-[#1E1813]/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-[#F6F1E7] border border-custom max-w-3xl w-full p-6 sm:p-10 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase py-2 px-3 border border-custom hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
            >
              <span>{t.journal.closeArticle}</span>
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#B57F24] uppercase tracking-wider font-medium mb-3 pr-24">
              <span>{t.journal.categories[activeArticle.category]}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.location}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date[lang]}</span>
            </div>

            <h2
              id="journal-modal-title"
              className="font-display font-bold text-3xl lg:text-4xl uppercase text-[#231C16] mb-5"
            >
              {activeArticle.title[lang]}
            </h2>

            <div className="aspect-[16/9] border border-custom bg-[#EFE7D8] overflow-hidden mb-6">
              <img
                src={activeArticle.image}
                alt={activeArticle.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-base text-[#3B3128] leading-relaxed mb-8">
              {activeArticle.paragraphs[lang].map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {pairedProducts.length > 0 && (
              <div className="pt-6 border-t border-custom">
                <div className="text-xs uppercase tracking-widest font-semibold text-[#6C5D4F] mb-4">
                  {t.journal.pairedProducts}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pairedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveArticle(null);
                        onSelectProduct(p);
                      }}
                      className="border border-custom p-3 flex items-center gap-3 text-left hover:border-[#231C16] transition-premium bg-[#EFE7D8]/40"
                    >
                      <img
                        src={p.image}
                        alt={p.name[lang]}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 object-cover border border-custom shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-lg uppercase truncate text-[#231C16]">
                          {p.name[lang]}
                        </div>
                        <div className="text-xs text-[#A8442A] font-semibold tabular-nums">
                          CHF {p.price.toFixed(2)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
