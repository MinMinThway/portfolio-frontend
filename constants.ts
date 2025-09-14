import { NewsArticle } from './types';

export const INSTAGRAM_IMAGES: string[] = [
    'https://picsum.photos/id/10/400/400',
    'https://picsum.photos/id/20/400/400',
    'https://picsum.photos/id/30/400/400',
    'https://picsum.photos/id/40/400/400',
    'https://picsum.photos/id/50/400/400',
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 1,
    imageUrl: 'https://picsum.photos/id/234/800/600',
    date: 'October 26, 2023',
    title: 'The Art of Layering Necklaces',
    excerpt: 'Discover our secrets to creating the perfect layered look with pieces from our new collection. A touch of gold, a hint of sparkle.'
  },
  {
    id: 2,
    imageUrl: 'https://picsum.photos/id/345/800/600',
    date: 'October 15, 2023',
    title: 'Behind the Design: The Seraphina Collection',
    excerpt: 'Our lead designer walks through the inspiration behind our most celestial and sought-after collection to date.'
  },
  {
    id: 3,
    imageUrl: 'https://picsum.photos/id/456/800/600',
    date: 'September 30, 2023',
    title: 'A Guide to Ethical Gemstones',
    excerpt: 'Learn more about our commitment to sustainability and how we source our conflict-free gemstones responsibly.'
  }
];