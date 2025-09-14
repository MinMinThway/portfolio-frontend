import React, { useState, useEffect } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { Product } from '../types';
import { ShoppingBagIcon } from './Icons';

interface ProductDetailPageProps {
    productId: number | string;
    navigate: (page: string) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, navigate }) => {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProductDetails = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchData<Product>(API_ROUTES.PRODUCTS.getProductById(productId));
                setProduct(data);
            } catch (err) {
                setError('Failed to load product details. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadProductDetails();
    }, [productId]);

    if (loading) {
        return (
            <div className="py-16 sm:py-24" style={{minHeight: '80vh'}}>
                <div className="container mx-auto px-6 text-center">
                    <p className="font-sans text-lg animate-pulse">Loading product...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="py-16 sm:py-24" style={{minHeight: '80vh'}}>
                <div className="container mx-auto px-6 text-center">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6 text-red-400">Error</h1>
                    <p className="font-sans text-lg text-gray-300">{error || 'Could not load product details.'}</p>
                     <div className="mt-8">
                        <button 
                            onClick={() => navigate('product')} 
                            className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300"
                        >
                            &larr; Back to All Products
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="py-16 sm:py-24">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-8 text-left">
                         <button 
                            onClick={() => navigate('product')} 
                            className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300"
                        >
                            &larr; All Products
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-12 md:gap-16">
                         <div className="w-full aspect-square overflow-hidden">
                            <img 
                                src={product.imageUrl} 
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="md:pt-8">
                            <p className="font-sans uppercase tracking-widest text-xs text-gray-400 mb-2">{product.category}</p>
                            <h1 className="font-serif text-4xl md:text-5xl mb-4">{product.name}</h1>
                            <p className="font-serif text-2xl text-gray-300 mb-6">{product.price}</p>
                            <p className="font-sans text-gray-300 leading-relaxed mb-8">{product.description}</p>
                            
                            <button className="w-full flex items-center justify-center font-sans uppercase tracking-wider text-sm bg-brand-offwhite text-brand-blue px-8 py-4 hover:bg-opacity-90 transition-all duration-300">
                                <ShoppingBagIcon />
                                <span className="ml-2">Add to Bag</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;