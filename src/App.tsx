/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';

interface Product {
  id: string;
  name: string;
  category: 'salse' | 'conserve' | 'oggetti' | 'regali' | 'giornale';
  price: number;
  origin: string;
  description: string;
  ingredients: string;
  weight: string;
  expiry: string;
  batchInfo: string;
  image: string;
  aspect: string;
  featured?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Salsa ai Peperoncini di Bellinzona',
    category: 'salse',
    price: 9.80,
    origin: 'Bellinzona',
    description: 'Raccolti a mano sui pendii caldi di Monte Carasso. Macinatura a freddo con aceto di mele non filtrato.',
    ingredients: 'Peperoncini rossi, aceto di mele, sale marino, olio di colza.',
    weight: '180g',
    expiry: '24 mesi',
    batchInfo: 'Lotto da 312 vasetti',
    image: '/src/assets/images/artisanal_tomato_sauce_1796129739927.jpg',
    aspect: 'aspect-[4/5]',
    featured: true
  },
  {
    id: '2',
    name: 'Mostarda di Fichi Neri',
    category: 'conserve',
    price: 14.20,
    origin: 'Mendrisiotto',
    description: 'Fichi tardivi bolliti nel paiolo di rame con semi di senape gialla. Nessun addensante aggiunto.',
    ingredients: 'Fichi neri (68%), zucchero di barbabietola, senape, limone.',
    weight: '250g',
    expiry: '18 mesi',
    batchInfo: 'Lotto da 184 vasetti',
    image: '/src/assets/images/artisanal_berry_jam_1796129739157.jpg',
    aspect: 'aspect-[3/4]'
  },
  {
    id: '3',
    name: 'Confettura di Castagne delle Valli',
    category: 'conserve',
    price: 11.50,
    origin: 'Valle di Blenio',
    description: 'Castagne bollite nel latte intero, passate al setaccio e cotte con bacche di vaniglia.',
    ingredients: 'Castagne ticinesi (72%), zucchero grezzo, vaniglia.',
    weight: '300g',
    expiry: '24 mesi',
    batchInfo: 'Lotto da 420 vasetti',
    image: '/src/assets/images/artisanal_berry_jam_1796129739157.jpg',
    aspect: 'aspect-[1/1]'
  },
  {
    id: '4',
    name: 'Sugo di Zucca e Rosmarino',
    category: 'salse',
    price: 12.40,
    origin: 'Lugano',
    description: 'Zucche intere arrostite in forno a legna, mantecate con burro di latteria e rametti freschi.',
    ingredients: 'Zucca (80%), burro ticinese, brodo, rosmarino, sale.',
    weight: '350g',
    expiry: '12 mesi',
    batchInfo: 'Lotto da 210 vasetti',
    image: '/src/assets/images/artisanal_tomato_sauce_1796129739927.jpg',
    aspect: 'aspect-[16/10]'
  },
  {
    id: '5',
    name: 'Miele di Castagno del Sopraceneri',
    category: 'conserve',
    price: 18.90,
    origin: 'Locarno',
    description: 'Miele scuro estratto dai favi senza riscaldamento. Note di legno bruno e castagna.',
    ingredients: 'Miele di castagno 100% ticinese.',
    weight: '500g',
    expiry: '36 mesi',
    batchInfo: 'Lotto da 145 vasetti',
    image: '/src/assets/images/artisanal_berry_jam_1796129739157.jpg',
    aspect: 'aspect-[4/5]'
  },
  {
    id: '6',
    name: 'Sciroppo di Sambuco Selvatico',
    category: 'conserve',
    price: 8.50,
    origin: 'Val Verzasca',
    description: 'Ombrelle di sambuco macerate a freddo con limoni biologici e zucchero di barbabietola.',
    ingredients: 'Infuso di sambuco (55%), zucchero, acido citrico.',
    weight: '500ml',
    expiry: '12 mesi',
    batchInfo: 'Lotto da 280 bottiglie',
    image: '/src/assets/images/artisanal_berry_jam_1796129739157.jpg',
    aspect: 'aspect-[3/4]'
  },
  {
    id: '7',
    name: 'Tagliere in Legno d\'Olivo',
    category: 'oggetti',
    price: 54.00,
    origin: 'Coldrerio',
    description: 'Ricavato da un ceppo unico stagionato all\'aperto per trentasei mesi. Olio di lino finale.',
    ingredients: 'Legno d\'olivo massello.',
    weight: '1.2kg',
    expiry: 'Illimitata',
    batchInfo: 'Pezzo unico numerato',
    image: '/src/assets/images/handmade_wooden_board_1796129739478.jpg',
    aspect: 'aspect-[16/9]',
    featured: true
  },
  {
    id: '8',
    name: 'Cucchiaio da Cucina in Noce',
    category: 'oggetti',
    price: 24.90,
    origin: 'Maggia',
    description: 'Scolpito a mano con sgubbia e coltello nel legno di noce locale. Manico ergonomico.',
    ingredients: 'Legno di noce.',
    weight: '90g',
    expiry: 'Illimitata',
    batchInfo: 'Serie di 50 pezzi',
    image: '/src/assets/images/handmade_wooden_board_1796129739478.jpg',
    aspect: 'aspect-[1/1]'
  },
  {
    id: '9',
    name: 'Set Regalo Valli Ticinesi',
    category: 'regali',
    price: 49.50,
    origin: 'Bellinzona',
    description: 'Scatola in cartone grezzo con salsa ai peperoncini, miele di castagno e cucchiaio in noce.',
    ingredients: 'Vedi singoli prodotti.',
    weight: '950g',
    expiry: 'Variabile',
    batchInfo: 'Lotto da 90 cassette',
    image: '/src/assets/images/artisanal_tomato_sauce_1796129739927.jpg',
    aspect: 'aspect-[4/3]'
  }
];

interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'tutti' | 'salse' | 'conserve' | 'oggetti' | 'regali' | 'giornale'>('tutti');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [shippingForm, setShippingForm] = useState({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    payment: 'twint'
  });

  const [animateCounter, setAnimateCounter] = useState(false);
  const heroImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll('.reveal-section');
    sections.forEach((sec, idx) => {
      (sec as HTMLElement).style.transitionDelay = `${idx * 80}ms`;
      observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!heroImageRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroImageRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const filteredProducts = activeCategory === 'tutti' || activeCategory === 'giornale'
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingCost = cartSubtotal >= 80 || cartSubtotal === 0 ? 0 : 7.00;
  const cartTotal = cartSubtotal + shippingCost;

  const addToCart = (product: Product, qty: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + qty } 
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setAnimateCounter(true);
    setTimeout(() => setAnimateCounter(false), 400);
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
    setCart([]);
  };

  return (
    <div className="min-h-screen text-[#2A211B] bg-[#F4ECDD] flex flex-col font-sans selection:bg-[#A8442A] selection:text-[#F4ECDD] overflow-x-hidden">
      
      {/* HEADER A TRE ZONE */}
      <header className="px-6 lg:px-12 py-5 border-b border-custom grid grid-cols-3 items-center sticky top-0 bg-[#F4ECDD] z-40">
        
        {/* ZONA SINISTRA: 5 link con sottolineatura hover */}
        <nav className="flex flex-col gap-1 text-[11px] font-medium uppercase tracking-widest">
          {(['salse', 'conserve', 'oggetti', 'regali', 'giornale'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                document.getElementById('prodotti')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-left hover:text-[#A8442A] transition-premium hover-underline w-max"
            >
              / {cat}
            </button>
          ))}
        </nav>

        {/* ZONA CENTRO: Il marchio */}
        <div className="text-center">
          <a href="#" className="font-display font-bold text-2xl lg:text-3xl tracking-wide uppercase inline-block hover-underline">
            Bottega Ticinese
          </a>
        </div>

        {/* ZONA DESTRA: Chi siamo & Carrello (0) */}
        <div className="flex items-center justify-end gap-6 text-xs uppercase tracking-wider font-semibold">
          <a href="#artigiani" className="hover:text-[#A8442A] transition-premium hover-underline hidden sm:inline-block">
            Chi siamo
          </a>
          <button 
            onClick={() => { setIsCartOpen(true); setCheckoutStep('cart'); }}
            className="py-2 px-3 border border-custom hover:border-[#2A211B] transition-premium flex items-center gap-2 hover:tracking-widest"
          >
            <span>Carrello</span>
            <span className={`text-[#A8442A] inline-block ${animateCounter ? 'animate-counter' : ''}`}>
              ({cartCount})
            </span>
          </button>
        </div>
      </header>

      {/* HERO SECTION: Spaziatura verticale non uniforme 96px (py-24) */}
      <section className="reveal-section px-6 lg:px-12 py-24 border-b border-custom relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        
        {/* Badge piccolo e tondo in ocra, rotazione continua */}
        <div className="absolute top-6 right-6 lg:right-16 z-20 pointer-events-none animate-badge-float">
          <div className="bg-[#C8922E] text-[#F4ECDD] w-24 h-24 rounded-full flex items-center justify-center p-2 text-center shadow-xs border border-[#2A211B]/20">
            <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">
              Fatto a mano in Ticino
            </span>
          </div>
        </div>

        {/* Titolo asimmetrico che sfora leggermente a destra su desktop */}
        <div className="lg:col-span-8 z-10">
          <div className="text-[11px] tracking-widest uppercase text-[#C8922E] mb-3">
            Laboratorio artigianale di valli e colline
          </div>
          <h1 className="font-display font-bold text-6xl sm:text-7xl lg:text-[115px] uppercase leading-[0.88] tracking-tight lg:w-[110%]">
            Raccogliamo, cuociamo, <span className="text-[#A8442A]">invasiamo</span> in piccoli lotti.
          </h1>
        </div>

        {/* Foto del prodotto simbolo con parallasse desktop */}
        <div className="lg:col-span-4 relative flex justify-center lg:justify-end">
          <div ref={heroImageRef} className="w-64 lg:w-80 aspect-[3/4] border border-custom bg-[#D9BF9B]/20 overflow-hidden transform lg:-translate-y-4 transition-transform duration-200">
            <img 
              src={PRODUCTS[0].image} 
              alt={PRODUCTS[0].name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        <div className="lg:col-span-12 pt-6 border-t border-custom flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <p className="text-sm max-w-xl leading-relaxed">
            Conserve tradizionali e oggetti in legno massello nati dall'incontro tra materie prime locali e gesti antichi.
          </p>
          <button 
            onClick={() => {
              setActiveCategory('tutti');
              document.getElementById('prodotti')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs uppercase tracking-widest font-semibold py-3 px-6 bg-[#A8442A] text-[#F4ECDD] rounded-[1px] transition-premium hover:tracking-widest"
          >
            Vedi catalogo completo
          </button>
        </div>
      </section>

      {/* FASCIA SCURA TRA HERO E GRIGLIA PRODOTTI: Spaziatura 140px */}
      <section className="reveal-section bg-[#2A211B] text-[#F4ECDD] px-6 lg:px-12 pt-[140px] pb-0 relative overflow-hidden border-b border-custom">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="text-[12px] uppercase tracking-[0.15em] text-[#A8442A] mb-3 font-semibold">
            Dal lotto di ottobre
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-4xl uppercase tracking-tight max-w-xl leading-tight mb-10">
            Raccolto nei terrazzamenti soleggiati del Sopraceneri
          </h2>

          <div className="relative flex items-center justify-center my-6">
            <div className="absolute -left-36 lg:-left-56 text-[11px] uppercase tracking-widest text-[#D9BF9B] hidden sm:block">
              / Lotto 312
            </div>
            
            <div className="w-[280px] h-[280px] lg:w-[320px] lg:h-[320px] rounded-full bg-[#3A2E25] border border-white/20 flex items-center justify-center relative overflow-visible">
              <div className="w-[240px] h-[240px] lg:w-[270px] lg:h-[270px] rounded-full overflow-hidden relative -top-6">
                <img 
                  src={PRODUCTS[0].image} 
                  alt="Barattolo simbolo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-110 group-hover:scale-103 transition-premium" 
                />
              </div>
            </div>

            <div className="absolute -right-36 lg:-right-56 text-[11px] uppercase tracking-widest text-[#D9BF9B] hidden sm:block">
              / Peperoncino di Ticino
            </div>
          </div>
        </div>

        <div className="text-center overflow-hidden pt-8 select-none pointer-events-none">
          <span className="font-display font-bold text-[110px] sm:text-[140px] lg:text-[180px] uppercase tracking-tighter text-[#F4ECDD] opacity-15 block leading-[0.88] translate-y-8 lg:translate-y-12">
            ARTIGIANALE
          </span>
        </div>
      </section>

      {/* GRIGLIA PRODOTTI: Spaziatura 80px */}
      <section id="prodotti" className="reveal-section px-6 lg:px-12 py-20 border-b border-custom">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 pb-6 border-b border-custom">
          <div>
            <div className="text-[11px] tracking-widest uppercase text-[#C8922E] mb-1">Produzione attuale</div>
            <h2 className="font-display font-bold text-4xl uppercase tracking-wide">La Nostra Dispensa</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs tracking-wider uppercase">
            {(['tutti', 'salse', 'conserve', 'oggetti', 'regali', 'giornale'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`py-2 px-4 border transition-premium ${
                  activeCategory === cat 
                    ? 'border-[#2A211B] bg-[#2A211B] text-[#F4ECDD]' 
                    : 'border-custom hover:border-[#2A211B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredProducts.map((product, idx) => {
            const isWide = idx % 4 === 0;
            const colSpanClass = isWide ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <div 
                key={product.id}
                onClick={() => setActiveProduct(product)}
                className={`border border-custom p-6 bg-[#F4ECDD] hover:border-[#2A211B] transition-premium flex flex-col justify-between cursor-pointer group ${colSpanClass}`}
              >
                <div>
                  <div className={`w-full overflow-hidden mb-6 border border-custom bg-[#D9BF9B]/25 ${product.aspect}`}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-premium" 
                    />
                  </div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <span className="text-[11px] uppercase tracking-widest text-[#C8922E]">{product.origin}</span>
                    <span className="text-[11px] uppercase tracking-wider opacity-75">{product.weight}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl lg:text-3xl uppercase tracking-wide mb-3 group-hover:text-[#A8442A] transition-premium">
                    {product.name}
                  </h3>
                  <p className="text-xs leading-relaxed opacity-85 mb-6">
                    {product.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-custom flex items-center justify-between">
                  <div>
                    <span className="font-display font-bold text-2xl tracking-wide">
                      CHF {product.price.toFixed(2)}
                    </span>
                    <div className="text-[10px] uppercase opacity-60 tracking-wider">{product.batchInfo}</div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className="text-xs font-semibold tracking-wider uppercase py-2 px-4 border border-custom hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium hover:tracking-widest"
                  >
                    Aggiungi
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CHI SIAMO / ARTIGIANI */}
      <section id="artigiani" className="reveal-section px-6 lg:px-12 py-24 border-b border-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="text-[11px] tracking-widest uppercase text-[#C8922E] mb-2">Il metodo</div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl uppercase tracking-tight mb-6">
            Lavoriamo la terra e il legno con le nostre mani
          </h2>
          <p className="text-sm leading-relaxed mb-6 opacity-90">
            Sulle pendici di Bellinzona e nelle valli del Sopraceneri raccogliamo i frutti quando raggiungono il punto esatto di maturazione. Cuociamo nei paioli di rame in piccoli lotti per non perdere aromi e consistenze. Ogni vasetto riporta il numero del lotto e la provenienza precisa.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-wider font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8442A]"></span>
              <span>Coltivazione diretta</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8442A]"></span>
              <span>Paioli in rame</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8442A]"></span>
              <span>Legno locale</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 border border-custom p-8 bg-[#D9BF9B]/10">
          <div className="text-[11px] tracking-widest uppercase text-[#C8922E] mb-4">Nota di bottega</div>
          <blockquote className="font-display text-2xl lg:text-3xl uppercase tracking-wide leading-tight mb-6">
            "Non cerchiamo la quantità. Ogni stagione porta frutti diversi e rispettiamo i tempi che la terra richiede."
          </blockquote>
          <p className="text-xs uppercase tracking-wider opacity-75">— Davide & Elena, fondatori</p>
        </div>
      </section>

      {/* BLOCCO SPEDIZIONI E PAGAMENTI */}
      <section id="spedizioni" className="reveal-section bg-[#2A211B] text-[#F4ECDD] px-6 lg:px-12 py-24 border-b border-custom">
        <div className="max-w-4xl mb-12">
          <div className="text-[11px] tracking-widest uppercase text-[#D9BF9B] mb-2">Condizioni & Consegna</div>
          <h2 className="font-display font-bold text-4xl lg:text-5xl uppercase tracking-wide">
            Spedizioni in Svizzera & Pagamenti
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="border border-white/20 p-8">
            <div className="text-[11px] tracking-widest uppercase text-[#D9BF9B] mb-3">01 / Spedizione</div>
            <h3 className="font-display font-bold text-3xl uppercase tracking-wide mb-4">Posta Svizzera A-Post</h3>
            <p className="text-xs leading-relaxed opacity-85 mb-6">
              Affidiamo i pacchi alla Posta Svizzera per garantire consegne puntuali in 2–3 giorni lavorativi su tutto il territorio nazionale e nel Principato di Liechtenstein.
            </p>
            <div className="space-y-2 text-xs opacity-90 pt-4 border-t border-white/20">
              <div className="flex justify-between">
                <span>Tariffa standard:</span>
                <span className="font-display text-base">CHF 7.00</span>
              </div>
              <div className="flex justify-between">
                <span>Spedizione gratuita da:</span>
                <span className="font-display text-base">CHF 80.00</span>
              </div>
              <div className="flex justify-between">
                <span>Ritiro a mano in Ticino (Bellinzona):</span>
                <span className="font-display text-base">Gratuito su appuntamento</span>
              </div>
            </div>
          </div>

          <div className="border border-white/20 p-8">
            <div className="text-[11px] tracking-widest uppercase text-[#D9BF9B] mb-3">02 / Pagamento & Fiscalità</div>
            <h3 className="font-display font-bold text-3xl uppercase tracking-wide mb-4">TWINT, Carta & Fattura</h3>
            <p className="text-xs leading-relaxed opacity-85 mb-6">
              I pagamenti avvengono in totale sicurezza tramite i circuiti svizzeri e internazionali più affidabili.
            </p>
            <div className="space-y-2 text-xs opacity-90 pt-4 border-t border-white/20">
              <div className="flex justify-between">
                <span>Metodi accettati:</span>
                <span className="font-semibold uppercase tracking-wider">TWINT, PostFinance, Mastercard, Visa</span>
              </div>
              <div className="flex justify-between">
                <span>Fattura QR-bill (30 giorni):</span>
                <span>Disponibile per clienti registrati</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10 font-semibold text-[#D9BF9B]">
                <span>Tutti i prezzi includono l'IVA svizzera</span>
                <span>CH-VAT Reg.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="reveal-section px-6 lg:px-12 py-16 border-t border-custom flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-auto">
        <div>
          <div className="font-display font-bold text-xl tracking-wider uppercase mb-1">Bottega Ticinese</div>
          <p className="text-xs opacity-75">Via Cantonale 42, 6500 Bellinzona, Svizzera — Tel. +41 91 825 44 10</p>
          <p className="text-[11px] opacity-60 mt-1">© 2026 Bottega Ticinese Sagl. Tutti i diritti riservati.</p>
        </div>
        <div className="flex items-center gap-6 text-xs uppercase tracking-wider font-medium">
          <a href="#spedizioni" className="hover:text-[#A8442A] transition-premium hover-underline">Spedizioni</a>
          <a href="#" className="hover:text-[#A8442A] transition-premium hover-underline">Note Legali</a>
          <a href="#" className="hover:text-[#A8442A] transition-premium hover-underline">Privacy</a>
          <a href="#" className="hover:text-[#A8442A] transition-premium hover-underline">Contatti</a>
        </div>
      </footer>

      {/* SCHEDA PRODOTTO (MODAL) */}
      {activeProduct && (
        <div className="fixed inset-0 bg-[#2A211B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-[#F4ECDD] border border-custom max-w-4xl w-full p-6 lg:p-10 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveProduct(null)}
              className="absolute top-6 right-6 text-xs font-semibold tracking-widest uppercase py-2 px-4 border border-custom hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium"
            >
              Chiudi [X]
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start mt-4">
              <div className="aspect-[4/3] border border-custom bg-[#D9BF9B]/20 overflow-hidden">
                <img 
                  src={activeProduct.image} 
                  alt={activeProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-widest text-[#C8922E] mb-2">
                  Origine: {activeProduct.origin} — {activeProduct.batchInfo}
                </div>
                <h3 className="font-display font-bold text-3xl lg:text-4xl uppercase tracking-wide mb-4">
                  {activeProduct.name}
                </h3>
                <div className="font-display font-bold text-3xl text-[#A8442A] mb-4">
                  CHF {activeProduct.price.toFixed(2)}
                </div>

                <p className="text-xs lg:text-sm leading-relaxed opacity-90 mb-6">
                  {activeProduct.description}
                </p>

                <div className="space-y-3 mb-8 pt-6 border-t border-custom text-xs">
                  <div>
                    <span className="font-semibold uppercase tracking-wider block mb-1">Ingredienti:</span>
                    <span className="opacity-80">{activeProduct.ingredients}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-semibold uppercase tracking-wider block mb-1">Peso / Formato:</span>
                      <span className="opacity-80">{activeProduct.weight}</span>
                    </div>
                    <div>
                      <span className="font-semibold uppercase tracking-wider block mb-1">Conservazione:</span>
                      <span className="opacity-80">Scadenza {activeProduct.expiry}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8 pt-6 border-t border-custom">
                  <div className="text-[11px] uppercase tracking-widest font-semibold text-[#C8922E] mb-3">Come usarla</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex gap-3">
                      <span className="font-mono font-bold text-[#A8442A]">01</span>
                      <span className="opacity-85">Aprire il vasetto a temperatura ambiente per sprigionare tutti i profumi naturali.</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="font-mono font-bold text-[#A8442A]">02</span>
                      <span className="opacity-85">Abbinare a formaggi di alpeggio stagionati o carni bollite della tradizione.</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="font-mono font-bold text-[#A8442A]">03</span>
                      <span className="opacity-85">Conservare in frigorifero dopo l'apertura e consumare entro trenta giorni.</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      addToCart(activeProduct);
                      setActiveProduct(null);
                    }}
                    className="flex-grow bg-[#A8442A] text-[#F4ECDD] text-xs font-semibold tracking-widest uppercase py-4 rounded-[1px] hover:opacity-95 transition-premium hover:tracking-widest"
                  >
                    Aggiungi al Carrello — CHF {activeProduct.price.toFixed(2)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CARRELLO DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-[#2A211B]/60 backdrop-blur-xs z-50 flex justify-end transition-opacity duration-400">
          <div className="bg-[#F4ECDD] border-l border-custom w-full max-w-md h-full flex flex-col p-6 lg:p-8 overflow-y-auto transform transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]">
            <div className="flex items-center justify-between pb-6 border-b border-custom mb-6">
              <div className="font-display font-bold text-2xl uppercase tracking-wide">Carrello della Spesa</div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-xs font-semibold tracking-widest uppercase py-1.5 px-3 border border-custom hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium"
              >
                Chiudi [X]
              </button>
            </div>

            {checkoutStep === 'success' ? (
              <div className="my-auto text-center py-12">
                <div className="w-12 h-12 rounded-full bg-[#A8442A] text-[#F4ECDD] flex items-center justify-center mx-auto mb-4 font-bold text-xl">✓</div>
                <h3 className="font-display font-bold text-3xl uppercase tracking-wide mb-3">Ordine Registrato</h3>
                <p className="text-xs leading-relaxed opacity-85 mb-8">
                  Il vostro ordine è stato preso in carico. Spediremo i vasetti direttamente dal nostro laboratorio di Bellinzona con Posta A-Post.
                </p>
                <button
                  onClick={() => { setCheckoutStep('cart'); setIsCartOpen(false); }}
                  className="bg-[#2A211B] text-[#F4ECDD] text-xs font-semibold tracking-widest uppercase py-3 px-6 rounded-[1px] transition-premium"
                >
                  Torna allo Shop
                </button>
              </div>
            ) : checkoutStep === 'shipping' ? (
              <form onSubmit={handleCheckoutSubmit} className="flex flex-col flex-grow">
                <div className="text-xs uppercase tracking-widest text-[#C8922E] mb-4">Indirizzo di Spedizione Svizzera</div>
                
                <div className="space-y-4 mb-6 flex-grow">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider mb-1">Nome e Cognome</label>
                    <input 
                      required
                      type="text" 
                      value={shippingForm.name}
                      onChange={e => setShippingForm({...shippingForm, name: e.target.value})}
                      className="w-full bg-[#F4ECDD] border border-custom p-3 text-xs focus:border-[#2A211B] outline-none"
                      placeholder="es. Tiziano Bernasconi"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider mb-1">Indirizzo</label>
                    <input 
                      required
                      type="text" 
                      value={shippingForm.address}
                      onChange={e => setShippingForm({...shippingForm, address: e.target.value})}
                      className="w-full bg-[#F4ECDD] border border-custom p-3 text-xs focus:border-[#2A211B] outline-none"
                      placeholder="es. Via San Gottardo 15"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider mb-1">CAP</label>
                      <input 
                        required
                        type="text" 
                        value={shippingForm.postalCode}
                        onChange={e => setShippingForm({...shippingForm, postalCode: e.target.value})}
                        className="w-full bg-[#F4ECDD] border border-custom p-3 text-xs focus:border-[#2A211B] outline-none"
                        placeholder="es. 6500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider mb-1">Città / Località</label>
                      <input 
                        required
                        type="text" 
                        value={shippingForm.city}
                        onChange={e => setShippingForm({...shippingForm, city: e.target.value})}
                        className="w-full bg-[#F4ECDD] border border-custom p-3 text-xs focus:border-[#2A211B] outline-none"
                        placeholder="es. Bellinzona"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider mb-1">Modalità di Pagamento</label>
                    <select 
                      value={shippingForm.payment}
                      onChange={e => setShippingForm({...shippingForm, payment: e.target.value})}
                      className="w-full bg-[#F4ECDD] border border-custom p-3 text-xs focus:border-[#2A211B] outline-none uppercase"
                    >
                      <option value="twint">TWINT (Istantaneo)</option>
                      <option value="card">Carta di Credito</option>
                      <option value="invoice">Fattura QR-bill (30 giorni)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-custom mt-auto">
                  <div className="flex justify-between items-center mb-4 text-xs font-semibold">
                    <span>Totale complessivo (IVA incl.):</span>
                    <span className="font-display text-2xl">CHF {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="w-1/3 border border-custom text-xs font-semibold uppercase tracking-wider py-3 hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium"
                    >
                      Indietro
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-[#A8442A] text-[#F4ECDD] text-xs font-semibold uppercase tracking-widest py-3 rounded-[1px] hover:opacity-95 transition-premium"
                    >
                      Conferma Ordine
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="flex flex-col flex-grow">
                {cart.length === 0 ? (
                  <div className="my-auto text-center py-12">
                    <p className="text-xs uppercase tracking-wider opacity-70 mb-4">Il carrello è vuoto</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="border border-custom text-xs font-semibold uppercase tracking-wider py-2 px-6 hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium"
                    >
                      Scegli i prodotti
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 flex-grow overflow-y-auto mb-6">
                      {cart.map(item => (
                        <div key={item.product.id} className="border border-custom p-4 flex items-center justify-between gap-4">
                          <div className="w-16 h-16 border border-custom bg-[#D9BF9B]/20 shrink-0 overflow-hidden">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-display font-bold text-lg uppercase leading-tight">{item.product.name}</h4>
                            <div className="text-xs opacity-75">CHF {item.product.price.toFixed(2)} cad.</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-7 h-7 border border-custom flex items-center justify-center text-xs font-bold hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium"
                            >
                              -
                            </button>
                            <span className="text-xs font-semibold w-5 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-7 h-7 border border-custom flex items-center justify-center text-xs font-bold hover:bg-[#2A211B] hover:text-[#F4ECDD] transition-premium"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-custom mt-auto">
                      <div className="space-y-2 mb-4 text-xs">
                        <div className="flex justify-between opacity-80">
                          <span>Subtotale prodotti:</span>
                          <span>CHF {cartSubtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between opacity-80">
                          <span>Spedizione (A-Post Svizzera):</span>
                          <span>{shippingCost === 0 ? 'Gratuita (da CHF 80)' : 'CHF 7.00'}</span>
                        </div>
                        <div className="flex justify-between font-bold text-sm pt-2 border-t border-custom">
                          <span>Totale (IVA inclusa):</span>
                          <span className="font-display text-2xl">CHF {cartTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setCheckoutStep('shipping')}
                        className="w-full bg-[#A8442A] text-[#F4ECDD] text-xs font-semibold uppercase tracking-widest py-4 rounded-[1px] hover:opacity-95 transition-premium"
                      >
                        Procedi al Checkout
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
