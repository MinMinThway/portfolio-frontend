import React, { useState, useEffect } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { ShopLocation } from '../types';

interface ShopDetailPageProps {
    shopId: number | string;
    navigate: (page: string) => void;
}

const ShopDetailPage: React.FC<ShopDetailPageProps> = ({ shopId, navigate }) => {
    const [shop, setShop] = useState<ShopLocation | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadShopDetails = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchData<ShopLocation>(API_ROUTES.LOCATIONS.getLocationById(shopId));
                setShop(data);
            } catch (err) {
                setError('Failed to load shop details. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadShopDetails();
    }, [shopId]);

    if (loading) {
        return (
            <div className="py-16 sm:py-24" style={{minHeight: '60vh'}}>
                <div className="container mx-auto px-6 text-center">
                    <p className="font-sans text-lg animate-pulse">Loading shop details...</p>
                </div>
            </div>
        );
    }

    if (error || !shop) {
        return (
            <div className="py-16 sm:py-24" style={{minHeight: '60vh'}}>
                <div className="container mx-auto px-6 text-center">
                    <h1 className="font-serif text-4xl md:text-5xl mb-6 text-red-400">Error</h1>
                    <p className="font-sans text-lg text-gray-300">{error || 'Could not load shop details.'}</p>
                     <div className="mt-8">
                        <button 
                            onClick={() => navigate('shops')} 
                            className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300"
                        >
                            &larr; Back to All Shops
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="py-16 sm:py-24">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-12 text-center md:text-left">
                         <button 
                            onClick={() => navigate('shops')} 
                            className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300"
                        >
                            &larr; Back to All Shops
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                         <div className="w-full h-96 overflow-hidden">
                            <img 
                                src={shop.imageUrl} 
                                alt={`${shop.city} store front`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="font-serif text-4xl md:text-5xl mb-4">{shop.city}</h1>
                             <div className="text-gray-300 space-y-4 font-sans leading-relaxed">
                                <p>
                                  {shop.addressLines.map((line, index) => (
                                    <React.Fragment key={index}>
                                      {line}
                                      <br />
                                    </React.Fragment>
                                  ))}
                                </p>
                                <p><strong>Phone:</strong> {shop.phone}</p>
                                <p><strong>Hours:</strong> {shop.hours}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopDetailPage;