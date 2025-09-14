
import React, { useState } from 'react';
import { SearchIcon, UserIcon, ShoppingBagIcon, MenuIcon, XIcon, Logo } from './Icons';

interface HeaderProps {
  navigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ navigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = ["Home", "About Us", "Contact Us", "Product", "News", "Shops"];
  const half = Math.ceil(navLinks.length / 2);
  const leftNavLinks = navLinks.slice(0, half);
  const rightNavLinks = navLinks.slice(half);

  const pageMap: { [key: string]: string } = {
    'home': 'home',
    'about-us': 'about',
    'contact-us': 'contact',
    'product': 'product',
    'news': 'news',
    'shops': 'shops',
  };

  const handleNavClick = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    const pageKey = link.toLowerCase().replace(/\s+/g, '-');
    const targetPage = pageMap[pageKey] || 'home';
    navigate(targetPage);
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="relative bg-brand-blue z-10">
      <div className="bg-black text-white text-xs text-center py-2 font-sans">
        Free Shipping On Orders Over $100
      </div>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Left Section: Nav (Desktop) / Menu (Mobile) */}
          <div className="flex-1 flex justify-start items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden" aria-label="Open menu">
              <MenuIcon />
            </button>
            <nav className="hidden md:flex items-center space-x-8">
              {leftNavLinks.map((link) => (
                <a key={link} href="#" onClick={(e) => handleNavClick(e, link)} className="font-sans uppercase text-sm tracking-wider hover:opacity-75 transition-opacity duration-300">
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Section: Logo */}
          <div className="flex-shrink-0 mx-4">
             <a href="#" onClick={(e) => { e.preventDefault(); navigate('home'); }} aria-label="More & More Homepage">
               <Logo />
             </a>
          </div>

          {/* Right Section: Nav (Desktop) & Icons */}
          <div className="flex-1 flex justify-end items-center">
            <nav className="hidden md:flex items-center space-x-8">
              {rightNavLinks.map((link) => (
                <a key={link} href="#" onClick={(e) => handleNavClick(e, link)} className="font-sans uppercase text-sm tracking-wider hover:opacity-75 transition-opacity duration-300">
                  {link}
                </a>
              ))}
            </nav>
            <div className="flex items-center space-x-4 md:ml-8">
              <button className="hover:opacity-75 transition-opacity duration-300" aria-label="Search">
                <SearchIcon />
              </button>
              <button className="hover:opacity-75 transition-opacity duration-300" aria-label="User account">
                <UserIcon />
              </button>
              <button className="hover:opacity-75 transition-opacity duration-300" aria-label="Shopping bag">
                <ShoppingBagIcon />
              </button>
            </div>
          </div>

        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`fixed top-0 left-0 h-full w-full bg-brand-blue transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
          <div className="flex justify-end p-6">
              <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                  <XIcon />
              </button>
          </div>
          <nav className="flex flex-col items-center justify-center h-full -mt-16 space-y-8">
              {navLinks.map((link) => (
              <a key={link} href="#" className="font-sans uppercase text-lg tracking-wider hover:opacity-75 transition-opacity duration-300" onClick={(e) => handleNavClick(e, link)}>
                  {link}
              </a>
              ))}
          </nav>
      </div>
    </header>
  );
};

export default Header;
