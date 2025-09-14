import React, { useState, useEffect, useCallback } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { ShopLocation } from '../types';

const PAGE_SIZE = 4;

interface ShopsPageProps {
  navigate: (page: string, id: number) => void;
}

const ShopLocationItem: React.FC<{ 
  location: ShopLocation; 
  imagePosition: 'left' | 'right';
  onViewDetails: () => void;
}> = ({ location, imagePosition, onViewDetails }) => {
    const imageOrder = imagePosition === 'left' ? 'md:order-1' : 'md:order-2';
    const textOrder = imagePosition === 'left' ? 'md:order-2' : 'md:order-1';

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">
            <div className={`overflow-hidden ${imageOrder}`}>
                <img src={location.imageUrl} alt={`${location.city} store front`} className="w-full h-full object-cover"/>
            </div>
            <div className={`text-center md:text-left ${textOrder}`}>
                <h3 className="font-serif text-2xl sm:text-3xl mb-4">{location.city}</h3>
                <div className="text-gray-300 space-y-4 font-sans mb-6">
                    <p>
                      {location.addressLines.map((line, index) => (
                        <React.Fragment key={index}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </p>
                    <p>{location.phone}</p>
                </div>
                 <a href="#" onClick={(e) => { e.preventDefault(); onViewDetails(); }} className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300">
                    View Details
                </a>
            </div>
        </div>
    );
};


const ShopsPage: React.FC<ShopsPageProps> = ({ navigate }) => {
  const [locations, setLocations] = useState<ShopLocation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadLocations = useCallback(async (currentPage: number) => {
    if (currentPage === 1) setLoading(true);
    else setLoadingMore(true);
    setError(null);

    try {
      const newLocations = await fetchData<ShopLocation[]>(API_ROUTES.LOCATIONS.getLocations(currentPage, PAGE_SIZE));
      setLocations(prev => currentPage === 1 ? newLocations : [...prev, ...newLocations]);
      setHasMore(newLocations.length === PAGE_SIZE);
    } catch (err) {
      setError('Failed to load locations. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadLocations(1);
  }, [loadLocations]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadLocations(nextPage);
  };

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
         <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl">Our Shops</h1>
          <p className="font-sans text-gray-300 mt-2">Visit us in person at our exclusive locations.</p>
        </div>
        
        {loading && (
          <div className="text-center" style={{minHeight: '40vh'}}>
            <p className="font-sans text-lg animate-pulse">Loading locations...</p>
          </div>
        )}

        {error && (
          <div className="text-center text-red-400" style={{minHeight: '40vh'}}>
            <p className="font-sans text-lg">{error}</p>
          </div>
        )}
        
        {!loading && !error && (
          <>
            <div className="space-y-16 md:space-y-20">
                {locations.map((location, index) => (
                    <ShopLocationItem 
                        key={location.id} 
                        location={location} 
                        imagePosition={index % 2 === 0 ? 'left' : 'right'} 
                        onViewDetails={() => navigate('shop-detail', location.id)}
                    />
                ))}
            </div>

            <div className="text-center mt-16">
              {loadingMore ? (
                 <p className="font-sans text-lg animate-pulse">Loading more...</p>
              ) : (
                hasMore && locations.length > 0 && (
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

export default ShopsPage;