export interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
  category: string;
  description: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface NewsArticle {
  id: number;
  imageUrl: string;
  date: string;
  title: string;
  excerpt: string;
}

export interface ShopLocation {
  id: number;
  city: string;
  addressLines: string[];
  phone: string;
  hours: string;
  imageUrl: string;
}

export interface AboutPageContent {
  heroImage: string;
  title: string;
  intro: string;
  philosophyTitle: string;
  philosophyText: string;
  philosophyImage: string;
  craftsmanshipTitle: string;
  craftsmanshipText: string;
  craftsmanshipImage: string;
}