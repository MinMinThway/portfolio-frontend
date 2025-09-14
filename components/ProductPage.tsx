import React, { useState, useEffect, useCallback } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { Product, Category } from '../types';
import ProductCard from './ProductCard';

const PAGE_SIZE = 8;

interface ProductPageProps {
  navigate: (page: string, id: number) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ navigate }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await fetchData<Category[]>(API_ROUTES.CATEGORIES.getAll());
        setCategories([{ id: 0, name: 'All' }, ...cats]);
      } catch (err) {
        console.error("Failed to load categories:", err);
        setError("Could not load product categories. Please refresh the page.");
      }
    };
    loadCategories();
  }, []);

  const loadProducts = useCallback(async (currentPage: number, categoryId?: number) => {
    if (currentPage === 1) setLoading(true);
    else setLoadingMore(true);
    setError(null);

    try {
      const categoryParam = categoryId === 0 ? undefined : categoryId;
      const newProducts = await fetchData<Product[]>(API_ROUTES.PRODUCTS.getProducts(currentPage, PAGE_SIZE, categoryParam));
      setProducts(prev => currentPage === 1 ? newProducts : [...prev, ...newProducts]);
      setHasMore(newProducts.length === PAGE_SIZE);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    // Fetch products when categories have loaded, or when active category changes
    if (categories.length > 0) {
        loadProducts(1, activeCategory?.id);
    }
  }, [activeCategory, categories, loadProducts]);
  
  const handleCategoryClick = (category: Category) => {
    setPage(1);
    setActiveCategory(category);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadProducts(nextPage, activeCategory?.id);
  };

  const handleProductClick = (productId: number) => {
    navigate('product-detail', productId);
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl">All Products</h1>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 mb-6 md:mb-0">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category)}
                className={`font-sans uppercase tracking-wider text-sm pb-1 transition-colors duration-300 ${
                  (activeCategory?.id ?? 0) === category.id
                    ? 'border-b-2 border-brand-offwhite text-brand-offwhite'
                    : 'text-gray-400 hover:text-brand-offwhite'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        {loading && <div className="text-center py-20"><p>Loading...</p></div>}
        {error && <div className="text-center py-20 text-red-400"><p>{error}</p></div>}
        
        {!loading && !error && (
          <>
            {products.length === 0 ? (
              <div className="text-center py-20 text-gray-400"><p>No products found in this category.</p></div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product.id)} />
                ))}
              </div>
            )}
            
            <div className="text-center mt-16">
              {loadingMore ? (
                <p className="font-sans text-lg animate-pulse">Loading more...</p>
              ) : (
                hasMore && products.length > 0 && (
                  <button onClick={handleLoadMore} disabled={loadingMore} className="font-sans uppercase tracking-wider text-sm bg-brand-offwhite text-brand-blue px-8 py-3 hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50">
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

export default ProductPage;