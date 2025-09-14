import React, { useState, useEffect } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface FeaturedProductsProps {
  navigate: (page: string, id: number) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ navigate }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchData<Product[]>(API_ROUTES.PRODUCTS.getProducts(1, 4));
        setProducts(data);
      } catch (err) {
        setError('Could not load featured products.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadFeaturedProducts();
  }, []);

  const handleProductClick = (productId: number) => {
    navigate('product-detail', productId);
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl">Featured Collection</h2>
          <p className="font-sans text-gray-300 mt-2">Our most loved pieces, chosen by you.</p>
        </div>
        {loading && <div className="text-center"><p>Loading products...</p></div>}
        {error && <div className="text-center text-red-400"><p>{error}</p></div>}
        {!loading && !error && (
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product.id)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;