import { useState, useEffect, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dish, Category, Reservation } from './types';
import { INITIAL_DISHES, CATEGORIES, TABLE_DATA, TIME_SLOTS } from './constants';
import MenuCard from './components/MenuCard';
import DishDetail from './components/DishDetail';
import AdminPanel from './components/AdminPanel';
import ReservationModal from './components/ReservationModal';
import { Settings, ChefHat, UtensilsCrossed, Info, Home, CalendarCheck } from 'lucide-react';

export default function App() {
  // State
  const [view, setView] = useState<'home' | 'menu'>('home');
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin123') {
      setIsAdminOpen(true);
      setIsLoginOpen(false);
      setPasswordInput('');
    } else {
      alert('Código incorrecto. Intente con "admin123"');
    }
  };

  // Load from LocalStorage
  useEffect(() => {
    const savedDishes = localStorage.getItem('smart_menu_dishes');
    const savedReservations = localStorage.getItem('smart_menu_reservations');

    if (savedDishes) {
      try {
        const parsedDishes: Dish[] = JSON.parse(savedDishes);
        const mergedDishes = [...parsedDishes];
        INITIAL_DISHES.forEach(initialDish => {
          if (!mergedDishes.some(d => d.id === initialDish.id)) {
            mergedDishes.push(initialDish);
          }
        });
        setDishes(mergedDishes);
      } catch (e) {
        setDishes(INITIAL_DISHES);
      }
    } else {
      setDishes(INITIAL_DISHES);
    }

    if (savedReservations) {
      try {
        setReservations(JSON.parse(savedReservations));
      } catch (e) {
        setReservations([]);
      }
    }

    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('smart_menu_dishes', JSON.stringify(dishes));
      localStorage.setItem('smart_menu_reservations', JSON.stringify(reservations));
    }
  }, [dishes, reservations, isLoaded]);

  // Filtered Dishes
  const filteredDishes = useMemo(() => {
    if (selectedCategory === 'Todos') return dishes;
    return dishes.filter(dish => dish.category === selectedCategory);
  }, [dishes, selectedCategory]);

  // Handlers
  const handleAddDish = (newDish: Dish) => setDishes([...dishes, newDish]);
  const handleUpdateDish = (updatedDish: Dish) => {
    setDishes(dishes.map(d => d.id === updatedDish.id ? updatedDish : d));
  };
  const handleDeleteDish = (id: string) => setDishes(dishes.filter(d => d.id !== id));

  const handleAddReservation = (res: Reservation) => setReservations([...reservations, res]);
  const handleDeleteReservation = (id: string) => setReservations(reservations.filter(r => r.id !== id));

  return (
    <div className="min-h-screen pb-20 bg-cream/30">
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
          >
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-dark/5 rounded-full blur-3xl" />
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center z-10"
            >
              <div className="p-6 bg-dark text-white rounded-full shadow-2xl mb-8 inline-block mx-auto">
                <ChefHat size={48} />
              </div>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-dark mb-4 tracking-tight">
                L'Art de la Cuisine
              </h1>
              <p className="text-gold font-light tracking-[0.3em] text-sm uppercase mb-12">
                Experiencia Gastronómica de Autor
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setView('menu')}
                  className="flex-grow py-5 bg-dark text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-gold transition-all flex items-center justify-center gap-3"
                >
                  <UtensilsCrossed size={20} />
                  Ver la Carta
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsReservationOpen(true)}
                  className="flex-grow py-5 bg-white text-dark border-2 border-dark/5 rounded-2xl font-bold text-lg shadow-lg hover:border-gold transition-all flex items-center justify-center gap-3"
                >
                  <CalendarCheck size={20} className="text-gold" />
                  Reservar Mesa
                </motion.button>
              </div>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 text-dark/30 text-[10px] uppercase tracking-[0.2em]"
            >
              Rancagua, Chile • Est. 2024
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <header className="pt-12 pb-8 px-6 text-center relative overflow-hidden">
              <button 
                onClick={() => setView('home')}
                className="absolute top-6 left-6 p-3 bg-white shadow-md rounded-full text-dark/40 hover:text-dark transition-all flex items-center justify-center"
                title="Volver al Menú Principal"
              >
                <Home size={20} />
              </button>
              
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-dark text-white rounded-full shadow-xl">
                    <ChefHat size={32} />
                  </div>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-2 tracking-tight">
                  L'Art de la Cuisine
                </h1>
                <p className="text-dark/40 font-light tracking-[0.2em] text-xs uppercase">
                  Nuestra Carta
                </p>
              </motion.div>
              
              {/* Admin Toggle */}
              <button 
                onClick={() => setIsLoginOpen(true)}
                className="absolute top-6 right-6 p-3 bg-white shadow-md rounded-full text-dark/40 hover:text-dark hover:shadow-lg transition-all"
                title="Panel de Administración"
              >
                <Settings size={20} />
              </button>
            </header>

            {/* Category Navigation (Sticky) */}
            <nav className="sticky top-0 z-40 py-4 glass-effect shadow-sm">
              <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex overflow-x-auto no-scrollbar gap-3 pb-1">
                  {CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                        selectedCategory === category 
                          ? 'category-pill-active' 
                          : 'category-pill-inactive'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </nav>

            {/* Menu Grid */}
            <main className="max-w-screen-xl mx-auto px-6 py-8">
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {filteredDishes.map(dish => (
                    <div key={dish.id}>
                      <MenuCard 
                        dish={dish} 
                        onClick={() => setSelectedDish(dish)} 
                      />
                    </div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredDishes.length === 0 && (
                <div className="py-20 text-center">
                  <UtensilsCrossed size={48} className="mx-auto text-dark/10 mb-4" />
                  <p className="text-dark/40 font-medium">No hay platos en esta categoría todavía.</p>
                </div>
              )}
            </main>

            {/* Footer Info */}
            <footer className="px-6 py-12 border-t border-dark/5 text-center">
              <div className="max-w-md mx-auto space-y-6">
                <div className="flex justify-center gap-8 text-dark/40">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Horario</span>
                    <span className="text-sm">13:00 — 23:00</span>
                  </div>
                  <div className="w-px h-8 bg-dark/10" />
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Ubicación</span>
                    <span className="text-sm">Rancagua, Chile</span>
                  </div>
                </div>
                <p className="text-dark/30 text-[10px] leading-relaxed">
                  Todos nuestros productos son de proximidad y temporada. <br />
                  Precios con IVA incluido. Información de alérgenos disponible bajo petición.
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {selectedDish && (
          <DishDetail 
            dish={selectedDish} 
            onClose={() => setSelectedDish(null)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isLoginOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLoginOpen(false)}
              className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm text-center"
            >
              <div className="w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-dark mb-2">Acceso Admin</h3>
              <p className="text-dark/40 text-sm mb-6">Ingrese el código de acceso para gestionar el menú.</p>
              
              <form onSubmit={handleLogin} className="space-y-4">
                <input 
                  autoFocus
                  type="password" 
                  placeholder="Código (demo: admin123)"
                  value={passwordInput}
                  onChange={e => setPasswordInput(e.target.value)}
                  className="w-full p-4 rounded-2xl border border-dark/10 bg-cream/20 focus:ring-2 focus:ring-gold outline-none text-center font-bold tracking-widest"
                />
                <div className="flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsLoginOpen(false)}
                    className="flex-grow py-4 rounded-2xl font-bold border border-dark/10 hover:bg-dark/5 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-grow py-4 bg-dark text-white rounded-2xl font-bold hover:bg-gold shadow-xl transition-all"
                  >
                    Entrar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isReservationOpen && (
          <ReservationModal 
            existingReservations={reservations}
            onConfirm={handleAddReservation}
            onClose={() => setIsReservationOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel 
            dishes={dishes}
            reservations={reservations}
            onAdd={handleAddDish}
            onUpdate={handleUpdateDish}
            onDelete={handleDeleteDish}
            onDeleteReservation={handleDeleteReservation}
            onClose={() => setIsAdminOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Floating Info Button (Marketing) */}
      <div className="fixed bottom-6 right-6 z-30">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-gold text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        >
          <Info size={24} />
        </motion.button>
      </div>
    </div>
  );
}
