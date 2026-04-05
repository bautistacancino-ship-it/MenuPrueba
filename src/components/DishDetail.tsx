import { motion } from 'motion/react';
import { Dish } from '../types';
import { X, Award, Star } from 'lucide-react';
import { formatPrice } from '../constants';

interface DishDetailProps {
  dish: Dish;
  onClose: () => void;
}

export default function DishDetail({ dish, onClose }: DishDetailProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
      />
      
      <motion.div
        layoutId={`dish-${dish.id}`}
        className="relative w-full max-w-2xl bg-cream rounded-3xl overflow-hidden shadow-2xl z-10"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row h-full">
          <div className="md:w-1/2 aspect-square md:aspect-auto">
            <motion.img
              layoutId={`image-${dish.id}`}
              src={dish.imageUrl}
              alt={dish.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
            <div className="flex flex-wrap gap-2 mb-4">
              {dish.isRecommended && (
                <span className="bg-gold/10 text-gold text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <Award size={12} /> RECOMENDADO DEL CHEF
                </span>
              )}
              {dish.isBestSeller && (
                <span className="bg-dark/5 text-dark/60 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" /> MÁS VENDIDO
                </span>
              )}
            </div>

            <h2 className="font-serif text-3xl font-bold text-dark mb-2">{dish.name}</h2>
            <p className="text-gold text-2xl font-medium mb-6">{formatPrice(dish.price)}</p>
            
            <div className="flex-grow">
              <h4 className="text-xs font-bold tracking-widest text-dark/40 uppercase mb-2">Descripción</h4>
              <p className="text-dark/70 leading-relaxed font-light">
                {dish.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-dark/10">
              <button 
                disabled={dish.isSoldOut}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  dish.isSoldOut 
                    ? 'bg-dark/10 text-dark/30 cursor-not-allowed' 
                    : 'bg-dark text-white hover:bg-gold shadow-lg hover:shadow-gold/20'
                }`}
              >
                {dish.isSoldOut ? 'PRODUCTO AGOTADO' : 'PEDIR AHORA'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
