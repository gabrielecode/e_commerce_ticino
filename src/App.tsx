/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from './data/products';
import { JOURNAL_ARTICLES } from './data/journal';
import { TRANSLATIONS } from './i18n';
import { CartItem, Lang, PageId, Product, ProductCategory } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { BottegaPage } from './pages/BottegaPage';
import { JournalPage } from './pages/JournalPage';
import { ShippingPage } from './pages/ShippingPage';

const VALID_PAGES: PageId[] = ['home', 'catalogo', 'bottega', 'giornale', 'spedizioni'];
const VALID_LANGS: Lang[] = ['it', 'de', 'fr', 'en'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('bottega_lang') as Lang | null;
    if (saved && VALID_LANGS.includes(saved)) return saved;
  } catch {
    // Ignore storage access issues
  }
  return 'it';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [catalogCategory, setCatalogCategory] = useState<'tutti' | ProductCategory>('tutti');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [animateCounter, setAnimateCounter] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('bottega_lang', lang);
    } catch {
      // Ignore storage access issues
    }
  }, [lang]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, category?: 'tutti' | ProductCategory) => {
    if (category) {
      setCatalogCategory(category);
    }
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, qty: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setAnimateCounter(true);
    window.setTimeout(() => setAnimateCounter(false), 350);
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#231C16] selection:bg-[#A8442A] selection:text-[#F6F1E7]">
      <Header
        t={t}
        lang={lang}
        onChangeLang={setLang}
        activePage={activePage}
        onNavigate={(p) => navigateTo(p)}
        cartCount={cartCount}
        animateCounter={animateCounter}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-grow">
        {activePage === 'home' && (
          <HomePage
            t={t}
            lang={lang}
            featuredProducts={featuredProducts}
            articles={JOURNAL_ARTICLES}
            onNavigate={(p) => navigateTo(p)}
            onSelectProduct={setActiveProduct}
            onAddToCart={(p) => addToCart(p, 1)}
          />
        )}

        {activePage === 'catalogo' && (
          <CatalogPage
            t={t}
            lang={lang}
            products={PRODUCTS}
            activeCategory={catalogCategory}
            onChangeCategory={setCatalogCategory}
            onSelectProduct={setActiveProduct}
            onAddToCart={(p) => addToCart(p, 1)}
          />
        )}

        {activePage === 'bottega' && <BottegaPage t={t} />}

        {activePage === 'giornale' && (
          <JournalPage
            t={t}
            lang={lang}
            articles={JOURNAL_ARTICLES}
            products={PRODUCTS}
            onSelectProduct={setActiveProduct}
          />
        )}

        {activePage === 'spedizioni' && <ShippingPage t={t} />}
      </main>

      <Footer
        t={t}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigateTo}
      />

      <ProductModal
        product={activeProduct}
        lang={lang}
        t={t}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        lang={lang}
        t={t}
        cart={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onClearCart={() => setCart([])}
        onBrowseCatalog={() => navigateTo('catalogo', 'tutti')}
      />
    </div>
  );
}
