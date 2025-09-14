
import React from 'react';

const ShowcaseItem: React.FC<{
    title: string;
    description: string;
    imageUrl: string;
    imagePosition?: 'left' | 'right';
}> = ({ title, description, imageUrl, imagePosition = 'left' }) => {
    const imageOrder = imagePosition === 'left' ? 'md:order-1' : 'md:order-2';
    const textOrder = imagePosition === 'left' ? 'md:order-2' : 'md:order-1';

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">
            <div className={`overflow-hidden ${imageOrder}`}>
                <img src={imageUrl} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
            </div>
            <div className={`text-center md:text-left ${textOrder}`}>
                <h3 className="font-serif text-2xl sm:text-3xl mb-4">{title}</h3>
                <p className="text-gray-300 mb-6 max-w-md mx-auto md:mx-0">{description}</p>
                <a href="#" className="font-sans uppercase tracking-wider text-sm border-b-2 border-brand-offwhite pb-1 text-brand-offwhite hover:opacity-75 transition-opacity duration-300">
                    Shop Now
                </a>
            </div>
        </div>
    );
};


const CategoryShowcase: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-6 space-y-16 md:space-y-20">
        <ShowcaseItem
            title="The Ring Collection"
            description="From delicate bands to statement pieces, find the perfect ring to symbolize your unique story."
            imageUrl="https://picsum.photos/id/211/800/600"
            imagePosition="left"
        />
        <ShowcaseItem
            title="Elegant Necklaces"
            description="Adorn yourself with our collection of fine necklaces, designed to add a touch of sophistication to any look."
            imageUrl="https://picsum.photos/id/212/800/600"
            imagePosition="right"
        />
      </div>
    </section>
  );
};

export default CategoryShowcase;