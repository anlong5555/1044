import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { ChevronRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const imageUrl = product.image.startsWith('/') 
    ? product.image 
    : `https://picsum.photos/seed/${product.image}/400/300`;

  return (
    <Link to={`/product/${product.id}`} className="product-card group">
      <div className="card-img-wrap">
        <img 
          src={imageUrl} 
          alt={product.name} 
          referrerPolicy="no-referrer"
          className="group-hover:scale-110 transition-transform duration-700"
        />
        {product.badge && (
          <div className={`absolute top-4 left-4 text-white text-[10px] font-black px-3 py-1.5 rounded-full z-10 shadow-lg backdrop-blur-md ${product.badgeType === 'gold' ? 'gold-gradient' : 'bg-accent'}`}>
            {product.badge}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      <div className="p-3 md:p-5 flex-1 flex flex-col">
        <div className="text-[9px] text-text-light font-black tracking-[0.2em] uppercase mb-2 opacity-70">
          {product.brand.split(' · ')[0]}
        </div>
        <h3 className="text-sm md:text-base font-bold text-text leading-snug mb-3 line-clamp-2 min-h-[2.8em] group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="text-[9px] font-bold text-primary-light bg-primary/5 px-2.5 py-1 rounded-full border border-primary/10">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="mt-auto flex items-end justify-between gap-1">
          <div className="flex flex-col min-w-0">
            <span className="text-[9px] md:text-[10px] text-text-light font-medium mb-0.5 truncate">{product.spec}</span>
            <div className="flex items-baseline gap-1 flex-wrap">
              <span className="text-accent text-xl md:text-2xl font-black leading-none font-mono tracking-tighter">
                <span className="text-[10px] md:text-xs font-bold mr-0.5">¥</span>{product.livePrice}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] text-text-light line-through opacity-50">
                  ¥{product.originalPrice}
                </span>
              )}
            </div>
          </div>
          
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center group-hover:bg-accent transition-colors duration-300 shadow-md">
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
      
      <div className="px-3 py-2 md:px-5 md:py-3 bg-primary/5 border-t border-primary/5 flex items-center">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></div>
          <span className="text-[10px] text-primary font-black uppercase tracking-wider">
            {product.commission || 'Exclusive'}
          </span>
        </div>
      </div>
    </Link>
  );
};
