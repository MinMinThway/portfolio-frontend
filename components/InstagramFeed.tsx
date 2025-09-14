
import React from 'react';
import { INSTAGRAM_IMAGES } from '../constants';

const InstagramFeed: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl">Follow Our Journey</h2>
          <a href="#" className="font-sans text-brand-offwhite mt-2 block hover:underline">@moreandmore</a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
          {INSTAGRAM_IMAGES.map((src, index) => (
            <div key={index} className="overflow-hidden aspect-square">
              <img
                src={src}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;