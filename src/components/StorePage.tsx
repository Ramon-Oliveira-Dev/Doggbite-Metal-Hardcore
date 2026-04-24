import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shirt, ShoppingBag, Loader2, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface StorePageProps {
  products: Product[];
  isLoading: boolean;
  onBuy: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product; onBuy: (p: Product) => void }> = ({ product, onBuy }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = (product.images && product.images.length > 0)
    ? product.images
    : (product.gallery && product.gallery.length > 0 
      ? product.gallery 
      : [product.image_url || 'https://picsum.photos/seed/merch/400/400']);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="bg-zinc-900/40 backdrop-blur-md rounded-[32px] overflow-hidden border border-white/5 flex flex-row h-36 md:h-44 shadow-2xl group relative transition-all duration-500 hover:border-brand-neon/30 hover:shadow-[0_0_30px_rgba(158,255,0,0.1)]"
    >
      {/* Carousel Area - Horizontal Left */}
      <div className="w-36 md:w-44 h-full relative overflow-hidden bg-black shrink-0">
        {images.map((img, idx) => (
          <motion.img
            key={idx}
            src={img}
            alt={`${product.name} - ${idx}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: idx === currentImageIndex ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ))}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-zinc-900/40" />
        
        {/* Dots - Overlaid at base */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 w-full flex justify-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <div 
                key={idx}
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === currentImageIndex ? 'bg-brand-neon w-4 shadow-[0_0_8px_#9eff00]' : 'bg-white/10 w-1'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content - Right Side */}
      <div className="p-4 md:p-5 flex flex-col flex-grow min-w-0 justify-between relative">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[8px] font-black tracking-[0.2em] text-brand-neon/60 uppercase">DOGGBITE DROP</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          <h3 className="text-white font-black text-xs md:text-base uppercase italic tracking-tight truncate group-hover:text-brand-neon transition-colors">
            {product.name}
          </h3>
          <p className="text-brand-neon font-black text-xl md:text-2xl tracking-tighter italic drop-shadow-[0_0_10px_rgba(158,255,0,0.3)]">
            R$ {typeof product.price === 'number' ? product.price.toFixed(2).replace('.', ',') : product.price}
          </p>
          {product.description && (
            <p className="text-white/30 text-[8px] md:text-[10px] line-clamp-1 md:line-clamp-2 leading-tight uppercase font-bold tracking-wider mt-1">
              {product.description}
            </p>
          )}
        </div>

        <button 
          onClick={() => onBuy(product)}
          className="w-full bg-white/5 hover:bg-brand-neon hover:text-black text-white font-black py-2.5 md:py-3 rounded-xl uppercase tracking-[0.2em] text-[8px] md:text-[10px] transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 hover:border-brand-neon hover:shadow-[0_0_20px_rgba(158,255,0,0.4)] active:scale-95"
        >
          <ShoppingBag className="w-3 h-3 md:w-4 md:h-4" /> Comprar Agora
        </button>
      </div>
    </motion.div>
  );
};

export const StorePage: React.FC<StorePageProps> = ({ products, isLoading, onBuy }) => {
  return (
    <div className="bg-black/40 backdrop-blur-[12px] rounded-[40px] p-5 md:p-10 border border-brand-neon/20 shadow-[0_30px_60px_rgba(0,0,0,0.6)] space-y-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-brand-neon" />
            <h3 className="text-[10px] font-black tracking-[0.6em] text-brand-neon uppercase flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Merchandising
            </h3>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
            Loja <span className="text-brand-neon drop-shadow-[0_0_15px_rgba(158,255,0,0.5)]">Oficial</span>
          </h2>
        </div>
        <div className="flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-2xl self-start md:self-auto shadow-xl">
          <div className="w-2 h-2 rounded-full bg-brand-neon animate-pulse shadow-[0_0_12px_#9eff00]" />
          <span className="text-[10px] font-black tracking-[0.3em] text-white/80 uppercase">Coleção 2024</span>
        </div>
      </div>
      
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-32 gap-8">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-brand-neon animate-spin" />
            <div className="absolute inset-0 blur-2xl bg-brand-neon/30 animate-pulse" />
          </div>
          <p className="text-[10px] font-black tracking-[0.6em] text-white/40 uppercase animate-pulse">Sincronizando Estoque...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24 space-y-10 relative z-10">
          <div className="w-28 h-28 bg-brand-neon/5 rounded-full flex items-center justify-center mx-auto border border-brand-neon/10 relative group">
            <Shirt className="w-14 h-14 text-brand-neon/40 group-hover:text-brand-neon transition-colors duration-700" />
            <div className="absolute inset-0 rounded-full border border-brand-neon/20 animate-ping opacity-20" />
          </div>
          <div className="space-y-4">
            <p className="text-white font-black uppercase tracking-tighter text-2xl italic">Sold Out</p>
            <p className="text-white/40 text-xs max-w-xs mx-auto font-bold uppercase tracking-[0.2em] leading-relaxed">
              Novos drops em breve. Fique atento às redes sociais.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onBuy={onBuy} 
            />
          ))}
        </div>
      )}
    </div>
  );
};
