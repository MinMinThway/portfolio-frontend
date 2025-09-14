
import React from 'react';
import { GiftIcon, SparklesIcon, GlobeAltIcon } from './Icons';

interface PromiseItemProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const PromiseItem: React.FC<PromiseItemProps> = ({ icon, title, description }) => {
    return (
        <div className="text-center px-4">
            <div className="flex justify-center mb-4 text-brand-offwhite">
                {icon}
            </div>
            <h3 className="font-serif text-xl mb-2">{title}</h3>
            <p className="text-gray-300 text-sm">{description}</p>
        </div>
    );
}

const BrandPromise: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            <PromiseItem 
                icon={<SparklesIcon />} 
                title="Exceptional Quality" 
                description="Each piece is handcrafted by skilled artisans using only the finest materials, ensuring timeless beauty and durability."
            />
            <PromiseItem 
                icon={<GlobeAltIcon />} 
                title="Ethically Sourced" 
                description="We are committed to responsible sourcing, using recycled precious metals and conflict-free gemstones."
            />
            <PromiseItem 
                icon={<GiftIcon />} 
                title="Beautifully Packaged" 
                description="Your jewellery arrives in our signature packaging, making it a perfect gift for yourself or a loved one."
            />
        </div>
      </div>
    </section>
  );
};

export default BrandPromise;