
import React from 'react';
import type { NewsArticle } from '../types';

interface NewsArticleCardProps {
  article: NewsArticle;
}

const NewsArticleCard: React.FC<NewsArticleCardProps> = ({ article }) => {
  return (
    <div className="group">
      <div className="overflow-hidden mb-6">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
      <div className="text-left">
        <p className="font-sans text-xs uppercase tracking-widest text-gray-400 mb-2">{article.date}</p>
        <h3 className="font-serif text-xl sm:text-2xl mb-3 text-brand-offwhite">{article.title}</h3>
        <p className="font-sans text-gray-300 mb-4 text-sm leading-relaxed">{article.excerpt}</p>
        <a href="#" className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300">
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsArticleCard;