import { motion } from 'motion/react';
import { Dish } from '../types';
import { Star, Award } from 'lucide-react';
import { formatPrice } from '../constants';

interface MenuCardProps {
  dish: Dish;
  onClick: () => void;
}

export default function MenuCard({ dish, onClick }: MenuCardProps) {
  return (
    <motion.div
      layoutId={`dish-${dish.id}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
      }}
      whileTap={{ scale: 0.98 }}
      className="relative overflow-hidden rounded-2xl bg-white shadow-sm cursor-pointer group"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <motion.img
          layoutId={`image-${dish.id}`}
          src={dish.imageUrl}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {dish.isRecommended && (
            <span className="bg-gold text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg backdrop-blur-sm">
              <Award size={12} /> RECOMENDADO
            </span>
          )}
          {dish.isBestSeller && (
            <span className="bg-white/90 text-dark text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg backdrop-blur-sm">
              <Star size={12} fill="currentColor" /> MÁS VENDIDO
            </span>
          )}
        </div>

        {dish.isSoldOut && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-dark font-bold px-4 py-2 rounded-lg shadow-xl transform -rotate-12">
              AGOTADO
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif text-lg font-bold text-dark leading-tight">{dish.name}</h3>
          <span className="font-medium text-gold whitespace-nowrap ml-2">
            {formatPrice(dish.price)}
          </span>
        </div>
        <p className="text-dark/60 text-sm line-clamp-2 font-light">
          {dish.description}
        </p>
      </div>
    </motion.div>
  );
}
