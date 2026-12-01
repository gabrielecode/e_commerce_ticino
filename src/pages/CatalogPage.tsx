import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Dictionary } from '../i18n';
import { Lang, Product, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CatalogPageProps {
  t: Dictionary;
  lang: Lang;
  products: Product[];
  activeCategory: 'tutti' | ProductCategory;
  onChangeCategory: (category: 'tutti' | ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const CATEGORIES: ('tutti' | ProductCategory)[] = [
  'tutti',
  'salse',
  'conserve',
  'oggetti',
  'regali',
];

export const CatalogPage: React.FC<CatalogPageProps> = ({
  t,
  lang,
  products,
  activeCategory,
  onChangeCategory,
  onSelectProduct,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'tutti' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name[lang].toLowerCase().includes(q) ||
        product.origin.toLowerCase().includes(q) ||
        product.description[lang].toLowerCase().includes(q) ||
        product.ingredients[lang].toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortBy, lang]);

  const giftProduct = products.find((p) => p.id === '9');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <div className="mb-8 pb-6 border-b border-custom">
        <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
          {t.catalog.eyebrow}
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-4xl lg:text-5xl uppercase text-[#231C16] mb-2">
              {t.catalog.title}
            </h1>
            <p className="text-sm text-[#4A3F35]">{t.catalog.subtitle}</p>
          </div>
          <div className="text-xs font-mono-tabular uppercase tracking-wider text-[#6C5D4F]">
            {t.catalog.resultsCount(filteredProducts.length)}
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onChangeCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-premium whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#231C16] bg-[#231C16] text-[#F6F1E7]'
                    : 'border-custom text-[#231C16] hover:border-[#231C16]'
                }`}
              >
                {t.catalog.categories[cat]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6C5D4F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="w-full sm:w-64 bg-[#F6F1E7] border border-custom pl-9 pr-3 py-2 text-xs focus:border-[#231C16] outline-none"
            />
          </div>

          <select
            aria-label={t.catalog.sortLabel}
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="bg-[#F6F1E7] border border-custom px-3 py-2 text-xs font-medium focus:border-[#231C16] outline-none cursor-pointer"
          >
            <option value="featured">{t.catalog.sortFeatured}</option>
            <option value="price-asc">{t.catalog.sortPriceAsc}</option>
            <option value="price-desc">{t.catalog.sortPriceDesc}</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="border border-custom p-12 text-center bg-[#EFE7D8]/40 mb-12">
          <p className="text-sm text-[#4A3F35] mb-4">{t.catalog.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              onChangeCategory('tutti');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 border border-[#231C16] text-xs font-semibold uppercase tracking-wider hover:bg-[#231C16] hover:text-[#F6F1E7] transition-premium"
          >
            {t.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProducts.map((product) => (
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
      )}

      {/* Gift Crate Spotlight */}
      {giftProduct && (
        <section className="border border-custom bg-[#EFE7D8]/60 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <div className="text-xs uppercase tracking-widest text-[#B57F24] font-semibold mb-2">
              {t.catalog.giftEyebrow}
            </div>
            <h2 className="font-display font-bold text-3xl uppercase text-[#231C16] mb-2">
              {t.catalog.giftTitle}
            </h2>
            <p className="text-sm text-[#4A3F35] leading-relaxed max-w-2xl">
              {t.catalog.giftBody}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onAddToCart(giftProduct)}
              className="px-6 py-3.5 bg-[#A8442A] hover:bg-[#8C351E] text-[#F6F1E7] text-xs font-semibold uppercase tracking-widest transition-premium whitespace-nowrap"
            >
              {t.catalog.giftCta} · CHF {giftProduct.price.toFixed(2)}
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
