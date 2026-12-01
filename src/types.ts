export type Lang = 'it' | 'de' | 'fr' | 'en';

export type PageId = 'home' | 'catalogo' | 'bottega' | 'giornale' | 'spedizioni';

export type ProductCategory = 'salse' | 'conserve' | 'oggetti' | 'regali';

export interface LocalizedText {
  it: string;
  de: string;
  fr: string;
  en: string;
}

export interface Product {
  id: string;
  category: ProductCategory;
  price: number;
  origin: string;
  weight: string;
  image: string;
  fallbackImage: string;
  video?: string;
  featured?: boolean;
  name: LocalizedText;
  description: LocalizedText;
  ingredients: LocalizedText;
  expiry: LocalizedText;
  batchInfo: LocalizedText;
  pairing: LocalizedText;
}

export interface JournalArticle {
  id: string;
  category: 'raccolta' | 'ricette' | 'legno';
  date: LocalizedText;
  readTime: LocalizedText;
  location: string;
  image: string;
  fallbackImage: string;
  relatedProductIds: string[];
  title: LocalizedText;
  excerpt: LocalizedText;
  paragraphs: {
    it: string[];
    de: string[];
    fr: string[];
    en: string[];
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}
