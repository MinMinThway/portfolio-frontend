
import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import CategoryShowcase from './components/CategoryShowcase';
import BrandPromise from './components/BrandPromise';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import ProductPage from './components/ProductPage';
import NewsPage from './components/NewsPage';
import ShopsPage from './components/ShopsPage';
import ShopDetailPage from './components/ShopDetailPage';
import ProductDetailPage from './components/ProductDetailPage';

const App: React.FC = () => {
  const [page, setPage] = useState('home');
  const [activeId, setActiveId] = useState<number | string | null>(null);

  const navigate = (pageName: string, id: number | string | null = null) => {
    setPage(pageName);
    setActiveId(id);
    window.scrollTo(0, 0);
  };
  
  const setPageSimple = (pageName: string) => navigate(pageName);

  return (
    <div className="bg-brand-blue font-sans text-brand-offwhite">
      <Header navigate={setPageSimple} />
      <main>
        {page === 'home' && (
          <>
            <HeroSection />
            <FeaturedProducts navigate={navigate} />
            <CategoryShowcase />
            <BrandPromise />
            <InstagramFeed />
          </>
        )}
        {page === 'about' && <AboutPage />}
        {page === 'contact' && <ContactPage />}
        {page === 'product' && <ProductPage navigate={navigate} />}
        {page === 'product-detail' && activeId && <ProductDetailPage productId={activeId} navigate={setPageSimple} />}
        {page === 'news' && <NewsPage />}
        {page === 'shops' && <ShopsPage navigate={navigate} />}
        {page === 'shop-detail' && activeId && <ShopDetailPage shopId={activeId} navigate={setPageSimple} />}
      </main>
      <Footer navigate={setPageSimple} />
    </div>
  );
};

export default App;