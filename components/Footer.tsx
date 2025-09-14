
import React from 'react';
import { FacebookIcon, InstagramIcon, PinterestIcon } from './Icons';

interface FooterProps {
  navigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-black text-gray-400">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div className="col-span-1 md:col-span-2 text-center md:text-left">
            <h4 className="font-serif text-xl mb-4 text-brand-offwhite">MORE & MORE</h4>
            <p className="text-sm max-w-sm mx-auto md:mx-0">Crafting timeless jewellery for the modern soul. Each piece is a story waiting to be told.</p>
          </div>

          {/* Links Section */}
          <div className="text-center md:text-left">
            <h5 className="font-sans uppercase tracking-wider text-sm font-semibold mb-4 text-brand-offwhite">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('about'); }} className="hover:text-white">About Us</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h5 className="font-sans uppercase tracking-wider text-sm font-semibold mb-4 text-brand-offwhite text-center md:text-left">Newsletter</h5>
            <p className="text-sm mb-4 text-center md:text-left">Join our mailing list for updates on new arrivals and special offers.</p>
            <form className="flex max-w-sm mx-auto md:mx-0">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-3 py-2 text-sm bg-gray-800 border border-gray-600 text-white focus:outline-none focus:border-brand-blue"
              />
              <button className="bg-brand-blue text-white px-4 hover:bg-opacity-80 transition-colors" type="submit">
                &rarr;
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} More & More Jewellery. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="Pinterest"><PinterestIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;