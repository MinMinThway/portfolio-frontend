import React, { useState, useEffect, useCallback } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { NewsArticle } from '../types';
import NewsArticleCard from './NewsArticleCard';
import { SearchIcon } from './Icons';

const PAGE_SIZE = 6;

const NewsPage: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSearch, setCurrentSearch] = useState('');
  const [loadingMore, setLoadingMore] = useState(false);

  const loadArticles = useCallback(async (currentPage: number, search: string, isNewSearch: boolean) => {
    if (currentPage === 1) setLoading(true);
    if (currentPage > 1) setLoadingMore(true);
    setError(null);

    try {
      const newArticles = await fetchData<NewsArticle[]>(API_ROUTES.NEWS.getNews(currentPage, PAGE_SIZE, search));
      setArticles(prev => (isNewSearch || currentPage === 1) ? newArticles : [...prev, ...newArticles]);
      setHasMore(newArticles.length === PAGE_SIZE);
    } catch (err) {
      setError('Failed to load articles. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadArticles(1, '', true);
  }, [loadArticles]);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPage(1);
    setCurrentSearch(searchTerm);
    loadArticles(1, searchTerm, true);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadArticles(nextPage, currentSearch, false);
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl">News & Updates</h1>
          <p className="font-sans text-gray-300 mt-2">Discover the stories behind our collections and our craft.</p>
        </div>

        <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto mb-16 relative">
          <label htmlFor="search-articles" className="sr-only">Search articles</label>
          <input
            id="search-articles"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles by keyword..."
            className="w-full bg-transparent border-b border-gray-600 py-3 pl-4 pr-12 text-brand-offwhite placeholder-gray-500 focus:outline-none focus:border-brand-offwhite transition-colors"
          />
          <button type="submit" className="absolute right-0 top-0 h-full px-4 text-gray-400 hover:text-white transition-colors" aria-label="Search">
            <SearchIcon />
          </button>
        </form>

        {loading && (
          <div className="text-center" style={{minHeight: '40vh'}}>
            <p className="font-sans text-lg animate-pulse">Loading articles...</p>
          </div>
        )}

        {error && (
          <div className="text-center text-red-400" style={{minHeight: '40vh'}}>
            <p className="font-sans text-lg">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {articles.length === 0 ? (
               <div className="text-center" style={{minHeight: '40vh'}}>
                <p className="font-sans text-lg text-gray-400">No articles found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {articles.map((article) => (
                  <NewsArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}

            <div className="text-center mt-16">
              {loadingMore ? (
                 <p className="font-sans text-lg animate-pulse">Loading more...</p>
              ) : (
                hasMore && articles.length > 0 && (
                  <button 
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="font-sans uppercase tracking-wider text-sm bg-brand-offwhite text-brand-blue px-8 py-3 hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50"
                  >
                    Load More
                  </button>
                )
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NewsPage;
