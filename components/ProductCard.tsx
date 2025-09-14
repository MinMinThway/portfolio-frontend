import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group text-center cursor-pointer" onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}>
      <div className="overflow-hidden mb-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-auto object-cover aspect-square group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
      <h3 className="font-serif text-base sm:text-lg">{product.name}</h3>
      <p className="font-sans text-sm text-gray-400 mt-1">{product.price}</p>
    </div>
  );
};

export default ProductCard;