import React, { useState, useMemo } from 'react';
import { Dish, Category, Reservation } from '../types';
import { CATEGORIES, formatPrice, TABLE_DATA } from '../constants';
import { 
  Plus, Trash2, Edit2, X, Save, LayoutDashboard, 
  ListFilter, PieChart, Package, Star, Award, 
  AlertCircle, CheckCircle2, ChevronRight, Eye,
  CalendarCheck, Clock, Users, MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  dishes: Dish[];
  reservations: Reservation[];
  onAdd: (dish: Dish) => void;
  onUpdate: (dish: Dish) => void;
  onDelete: (id: string) => void;
  onDeleteReservation: (id: string) => void;
  onClose: () => void;
}

type AdminTab = 'overview' | 'inventory' | 'categories' | 'reservations';

export default function AdminPanel({ 
  dishes, 
  reservations,
  onAdd, 
  onUpdate, 
  onDelete, 
  onDeleteReservation,
  onClose 
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const emptyDish: Dish = {
    id: '',
    name: '',
    price: 0,
    description: '',
    category: CATEGORIES[1],
    imageUrl: '',
    isSoldOut: false,
    isRecommended: false,
    isBestSeller: false,
  };

  const [formData, setFormData] = useState<Dish>(emptyDish);

  // Stats
  const stats = useMemo(() => ({
    total: dishes.length,
    recommended: dishes.filter(d => d.isRecommended).length,
    soldOut: dishes.filter(d => d.isSoldOut).length,
    bestSellers: dishes.filter(d => d.isBestSeller).length,
  }), [dishes]);

  const filteredDishes = dishes.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdding) {
      onAdd({ ...formData, id: Date.now().toString() });
    } else if (editingDish) {
      onUpdate(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData(emptyDish);
    setEditingDish(null);
    setIsAdding(false);
  };

  const startEdit = (dish: Dish) => {
    setEditingDish(dish);
    setFormData(dish);
    setIsAdding(false);
    setActiveTab('inventory');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-dark/95 backdrop-blur-xl" 
        onClick={onClose} 
      />
      
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-6xl h-full md:h-[85vh] bg-white md:rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
      >
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-dark text-white p-6 flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gold rounded-lg">
              <LayoutDashboard size={20} className="text-white" />
            </div>
            <h2 className="font-serif text-xl font-bold">Smart Admin</h2>
          </div>

          <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === 'overview' ? 'bg-gold text-white' : 'hover:bg-white/10 text-white/60'}`}
            >
              <PieChart size={18} /> <span className="text-sm font-bold">Resumen</span>
            </button>
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === 'inventory' ? 'bg-gold text-white' : 'hover:bg-white/10 text-white/60'}`}
            >
              <Package size={18} /> <span className="text-sm font-bold">Inventario</span>
            </button>
            <button 
              onClick={() => setActiveTab('categories')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === 'categories' ? 'bg-gold text-white' : 'hover:bg-white/10 text-white/60'}`}
            >
              <ListFilter size={18} /> <span className="text-sm font-bold">Categorías</span>
            </button>
            <button 
              onClick={() => setActiveTab('reservations')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === 'reservations' ? 'bg-gold text-white' : 'hover:bg-white/10 text-white/60'}`}
            >
              <CalendarCheck size={18} /> <span className="text-sm font-bold">Reservas</span>
            </button>
          </nav>

          <div className="mt-auto hidden md:block">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Estado del Sistema</p>
              <div className="flex items-center gap-2 text-xs text-green-400 font-bold">
                <CheckCircle2 size={12} /> Online & Sincronizado
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col overflow-hidden bg-cream/30">
          <header className="p-6 border-b border-dark/5 flex justify-between items-center bg-white">
            <div>
              <h3 className="text-xs font-bold text-dark/40 uppercase tracking-[0.2em] mb-1">Panel de Control</h3>
              <h2 className="font-serif text-2xl font-bold text-dark">
                {activeTab === 'overview' && 'Vista General'}
                {activeTab === 'inventory' && 'Gestión de Productos'}
                {activeTab === 'categories' && 'Configuración de Menú'}
                {activeTab === 'reservations' && 'Log de Reservas'}
              </h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-dark/5 rounded-full transition-colors">
              <X size={24} />
            </button>
          </header>

          <div className="flex-grow overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div 
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Total Platos', value: stats.total, icon: Package, color: 'bg-blue-500' },
                      { label: 'Recomendados', value: stats.recommended, icon: Award, color: 'bg-gold' },
                      { label: 'Más Vendidos', value: stats.bestSellers, icon: Star, color: 'bg-purple-500' },
                      { label: 'Agotados', value: stats.soldOut, icon: AlertCircle, color: 'bg-red-500' },
                    ].map((stat, i) => (
                      <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-dark/5">
                        <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
                          <stat.icon size={20} />
                        </div>
                        <p className="text-dark/40 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-dark">{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Recent Activity / Quick Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-dark/5">
                      <h4 className="font-serif text-xl font-bold mb-6">Acciones Rápidas</h4>
                      <div className="space-y-3">
                        <button 
                          onClick={() => { setActiveTab('inventory'); setIsAdding(true); }}
                          className="w-full flex items-center justify-between p-4 bg-cream rounded-2xl hover:bg-gold hover:text-white transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <Plus size={20} />
                            <span className="font-bold">Agregar nuevo plato</span>
                          </div>
                          <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <button 
                          onClick={() => setActiveTab('inventory')}
                          className="w-full flex items-center justify-between p-4 bg-cream rounded-2xl hover:bg-dark hover:text-white transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <Eye size={20} />
                            <span className="font-bold">Ver inventario completo</span>
                          </div>
                          <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-dark/5">
                      <h4 className="font-serif text-xl font-bold mb-6">Estado del Menú</h4>
                      <div className="flex items-center justify-center h-40 border-2 border-dashed border-dark/5 rounded-2xl">
                        <p className="text-dark/20 text-sm font-medium italic">Gráficos de rendimiento próximamente...</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'inventory' && (
                <motion.div 
                  key="inventory"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col lg:flex-row gap-8 h-full"
                >
                  {/* List Section */}
                  <div className={`flex-grow space-y-4 ${(isAdding || editingDish) ? 'hidden lg:block lg:w-1/2' : 'w-full'}`}>
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                      <div className="relative flex-grow">
                        <input 
                          type="text" 
                          placeholder="Buscar por nombre o categoría..."
                          value={searchQuery}
                          onChange={e => setSearchQuery(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-dark/10 focus:ring-2 focus:ring-gold outline-none shadow-sm"
                        />
                        <ListFilter size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/30" />
                      </div>
                      <button 
                        onClick={() => { setIsAdding(true); setFormData(emptyDish); }}
                        className="bg-dark text-white px-6 py-3 rounded-2xl font-bold hover:bg-gold transition-all shadow-lg flex items-center justify-center gap-2"
                      >
                        <Plus size={20} /> Nuevo
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      {filteredDishes.map(dish => (
                        <div key={dish.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-dark/5 hover:border-gold/30 transition-all group shadow-sm">
                          <div className="relative">
                            <img src={dish.imageUrl} className="w-16 h-16 rounded-xl object-cover shadow-md" alt="" referrerPolicy="no-referrer" />
                            {dish.isSoldOut && <div className="absolute inset-0 bg-red-500/40 rounded-xl flex items-center justify-center"><AlertCircle size={16} className="text-white" /></div>}
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-bold text-dark">{dish.name}</p>
                              <span className="text-[10px] px-2 py-0.5 bg-cream rounded-full text-dark/40 font-bold uppercase">{dish.category}</span>
                            </div>
                            <p className="text-sm text-gold font-bold">{formatPrice(dish.price)}</p>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => startEdit(dish)} className="p-3 bg-cream text-dark/60 hover:bg-dark hover:text-white rounded-xl transition-all">
                              <Edit2 size={18} />
                            </button>
                            <button onClick={() => onDelete(dish.id)} className="p-3 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                      {filteredDishes.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-dark/5">
                          <p className="text-dark/30 font-medium italic">No se encontraron productos.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Form Section */}
                  {(isAdding || editingDish) && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full lg:w-1/2 bg-white p-8 rounded-3xl shadow-xl border border-dark/5 flex flex-col"
                    >
                      <div className="flex justify-between items-center mb-8">
                        <h4 className="font-serif text-2xl font-bold text-dark">
                          {isAdding ? 'Nuevo Producto' : 'Editar Producto'}
                        </h4>
                        <button onClick={resetForm} className="p-2 hover:bg-dark/5 rounded-full">
                          <X size={20} />
                        </button>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto pr-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="col-span-full">
                            <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Nombre del Plato</label>
                            <input 
                              required
                              type="text" 
                              value={formData.name}
                              onChange={e => setFormData({...formData, name: e.target.value})}
                              className="w-full p-4 rounded-2xl border border-dark/10 bg-cream/20 focus:ring-2 focus:ring-gold outline-none transition-all"
                              placeholder="Ej: Risotto de Trufa"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Precio ($ CLP)</label>
                            <input 
                              required
                              type="number" 
                              step="1"
                              value={formData.price}
                              onChange={e => setFormData({...formData, price: parseInt(e.target.value) || 0})}
                              className="w-full p-4 rounded-2xl border border-dark/10 bg-cream/20 focus:ring-2 focus:ring-gold outline-none transition-all"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Categoría</label>
                            <select 
                              value={formData.category}
                              onChange={e => setFormData({...formData, category: e.target.value})}
                              className="w-full p-4 rounded-2xl border border-dark/10 bg-cream/20 focus:ring-2 focus:ring-gold outline-none transition-all appearance-none"
                            >
                              {CATEGORIES.filter(c => c !== 'Todos').map(c => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Descripción Detallada</label>
                          <textarea 
                            required
                            value={formData.description}
                            onChange={e => setFormData({...formData, description: e.target.value})}
                            className="w-full p-4 rounded-2xl border border-dark/10 bg-cream/20 focus:ring-2 focus:ring-gold outline-none h-32 resize-none transition-all"
                            placeholder="Describe los ingredientes y preparación..."
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">URL de Imagen</label>
                          <div className="flex gap-4 items-start">
                            <div className="flex-grow">
                              <input 
                                required
                                type="url" 
                                value={formData.imageUrl}
                                onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                                className="w-full p-4 rounded-2xl border border-dark/10 bg-cream/20 focus:ring-2 focus:ring-gold outline-none transition-all"
                                placeholder="https://images.unsplash.com/..."
                              />
                            </div>
                            {formData.imageUrl && (
                              <div className="w-16 h-16 rounded-xl overflow-hidden border border-dark/10 shadow-sm shrink-0">
                                <img src={formData.imageUrl} className="w-full h-full object-cover" alt="Preview" referrerPolicy="no-referrer" />
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="bg-cream/30 p-6 rounded-3xl space-y-4 border border-dark/5">
                          <p className="text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Etiquetas de Marketing</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="flex items-center gap-3 cursor-pointer group p-3 bg-white rounded-xl border border-dark/5 hover:border-gold/30 transition-all">
                              <input 
                                type="checkbox" 
                                checked={formData.isRecommended}
                                onChange={e => setFormData({...formData, isRecommended: e.target.checked})}
                                className="w-5 h-5 rounded-lg border-dark/10 text-gold focus:ring-gold"
                              />
                              <span className="text-sm font-bold text-dark/70 group-hover:text-dark">Recomendado</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group p-3 bg-white rounded-xl border border-dark/5 hover:border-gold/30 transition-all">
                              <input 
                                type="checkbox" 
                                checked={formData.isBestSeller}
                                onChange={e => setFormData({...formData, isBestSeller: e.target.checked})}
                                className="w-5 h-5 rounded-lg border-dark/10 text-gold focus:ring-gold"
                              />
                              <span className="text-sm font-bold text-dark/70 group-hover:text-dark">Más Vendido</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group p-3 bg-white rounded-xl border border-dark/5 hover:border-red-500/30 transition-all">
                              <input 
                                type="checkbox" 
                                checked={formData.isSoldOut}
                                onChange={e => setFormData({...formData, isSoldOut: e.target.checked})}
                                className="w-5 h-5 rounded-lg border-dark/10 text-red-500 focus:ring-red-500"
                              />
                              <span className="text-sm font-bold text-dark/70 group-hover:text-dark">Agotado</span>
                            </label>
                          </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                          <button 
                            type="button"
                            onClick={resetForm}
                            className="flex-grow py-4 rounded-2xl font-bold border border-dark/10 hover:bg-dark/5 transition-all"
                          >
                            Cancelar
                          </button>
                          <button 
                            type="submit"
                            className="flex-grow py-4 bg-dark text-white rounded-2xl font-bold hover:bg-gold shadow-xl hover:shadow-gold/20 transition-all flex items-center justify-center gap-2"
                          >
                            <Save size={20} /> Guardar Cambios
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {activeTab === 'categories' && (
                <motion.div 
                  key="categories"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-dark/5 max-w-2xl"
                >
                  <h4 className="font-serif text-xl font-bold mb-6">Configuración de Categorías</h4>
                  <div className="space-y-4">
                    {CATEGORIES.map(cat => (
                      <div key={cat} className="flex items-center justify-between p-4 bg-cream rounded-2xl">
                        <span className="font-bold text-dark">{cat}</span>
                        <div className="flex gap-2">
                          {cat !== 'Todos' && (
                            <span className="text-[10px] font-bold text-dark/30 uppercase tracking-widest">Sistema</span>
                          )}
                        </div>
                      </div>
                    ))}
                    <p className="text-xs text-dark/40 italic mt-6">
                      * Las categorías están predefinidas en esta versión. Conecta una base de datos real para editarlas dinámicamente.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'reservations' && (
                <motion.div 
                  key="reservations"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center bg-white p-8 rounded-3xl shadow-sm border border-dark/5">
                    <div>
                      <h4 className="font-serif text-2xl font-bold text-dark">Log de Reservas</h4>
                      <p className="text-dark/40 text-sm">Registro cronológico de clientes y mesas</p>
                    </div>
                    <div className="bg-gold/10 text-gold px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                      <CalendarCheck size={16} />
                      {reservations.length} Reservas Totales
                    </div>
                  </div>

                  <div className="space-y-4">
                    {reservations.length === 0 ? (
                      <div className="py-20 text-center bg-white rounded-3xl border border-dark/5 shadow-sm">
                        <CalendarCheck size={48} className="mx-auto text-dark/10 mb-4" />
                        <p className="text-dark/40 font-medium">No hay reservas registradas todavía.</p>
                      </div>
                    ) : (
                      [...reservations].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(res => (
                        <div key={res.id} className="bg-white p-6 rounded-3xl border border-dark/5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between gap-6">
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-dark text-white rounded-full flex items-center justify-center font-bold">
                                {res.customerName.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-dark">{res.customerName}</p>
                                <p className="text-xs text-dark/40">{res.contact}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-4">
                              <div className="flex items-center gap-1.5 text-xs font-medium text-dark/60">
                                <CalendarCheck size={14} className="text-gold" />
                                <span>{res.date}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs font-medium text-dark/60">
                                <Clock size={14} className="text-gold" />
                                <span>{res.timeSlot} — {res.endTime}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs font-medium text-dark/60">
                                <Users size={14} className="text-gold" />
                                <span>{res.peopleCount} Personas</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs font-medium text-dark/60">
                                <MapPin size={14} className="text-gold" />
                                <span>Mesa {TABLE_DATA.find(t => t.id === res.tableId)?.number}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 border-t md:border-t-0 md:border-l border-dark/5 pt-4 md:pt-0 md:pl-6">
                            <div className="text-right hidden md:block">
                              <p className="text-[10px] font-bold text-dark/20 uppercase tracking-widest mb-1">ID Reserva</p>
                              <p className="text-xs font-mono text-dark/40">{res.id}</p>
                            </div>
                            <button 
                              onClick={() => onDeleteReservation(res.id)}
                              className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                              title="Eliminar Reserva"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </motion.div>
    </div>
  );
}
