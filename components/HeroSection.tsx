
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] bg-gray-300">
      <img
        src="https://picsum.photos/id/1043/1800/1000"
        alt="Woman wearing elegant jewellery"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
        <div className="text-center text-white p-4 sm:p-6">
          <h1 className="font-serif text-4xl md:text-6xl font-medium mb-4 leading-tight">
            Timeless Elegance, Modern Style
          </h1>
          <p className="font-sans text-md md:text-lg max-w-lg mx-auto mb-8">
            Discover our new collection of handcrafted jewellery, designed to be cherished for a lifetime.
          </p>
          <a
            href="#"
            className="font-sans uppercase tracking-wider text-sm bg-white text-black px-8 py-3 hover:bg-opacity-90 transition-all duration-300"
          >
            Shop The Collection
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;