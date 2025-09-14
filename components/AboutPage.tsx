import React, { useState, useEffect } from 'react';
import { fetchData } from '../utils/api';
import { API_ROUTES } from '../utils/apiRoutes';
import type { AboutPageContent } from '../types';

const AboutPage: React.FC = () => {
  const [content, setContent] = useState<AboutPageContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true);
        const data = await fetchData<AboutPageContent>(API_ROUTES.ABOUT_US);
        setContent(data);
      } catch (err) {
        setError('Failed to load content. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  if (loading) {
    return (
      <div className="py-16 sm:py-24" style={{minHeight: '60vh'}}>
        <div className="container mx-auto px-6 text-center">
          <p className="font-sans text-lg animate-pulse">Loading content...</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="py-16 sm:py-24" style={{minHeight: '60vh'}}>
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-4xl md:text-5xl mb-6 text-red-400">Error</h1>
          <p className="font-sans text-lg text-gray-300">{error || 'Could not load page content.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="w-full h-[40vh] md:h-[60vh] overflow-hidden mb-12">
            <img 
              src={content.heroImage} 
              alt="Jewellery crafting tools"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-center">
            <h1 className="font-serif text-4xl md:text-5xl mb-6">{content.title}</h1>
            <p className="font-sans text-gray-300 leading-relaxed max-w-2xl mx-auto">
              {content.intro}
            </p>
          </div>

          <div className="my-16 sm:my-24 border-t border-gray-700 w-1/4 mx-auto"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 mb-16 sm:mb-24">
            <div className="text-center md:text-left">
              <h2 className="font-serif text-3xl md:text-4xl mb-4">{content.philosophyTitle}</h2>
              <p className="font-sans text-gray-300 leading-relaxed">
                {content.philosophyText}
              </p>
            </div>
            <div className="w-full h-80 overflow-hidden">
                <img 
                    src={content.philosophyImage} 
                    alt="Close up of a gemstone"
                    className="w-full h-full object-cover"
                />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="w-full h-80 overflow-hidden md:order-2">
                <img 
                    src={content.craftsmanshipImage} 
                    alt="Artisan working on a ring"
                    className="w-full h-full object-cover"
                />
            </div>
             <div className="text-center md:text-left md:order-1">
              <h2 className="font-serif text-3xl md:text-4xl mb-4">{content.craftsmanshipTitle}</h2>
              <p className="font-sans text-gray-300 leading-relaxed">
                {content.craftsmanshipText}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutPage;
