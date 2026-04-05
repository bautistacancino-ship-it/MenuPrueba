import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, CheckCircle2, MapPin } from 'lucide-react';
import { TABLE_DATA, TIME_SLOTS } from '../constants';
import { Reservation } from '../types';

interface ReservationModalProps {
  onClose: () => void;
  onConfirm: (reservation: Reservation) => void;
  existingReservations: Reservation[];
}

export default function ReservationModal({ onClose, onConfirm, existingReservations }: ReservationModalProps) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('');
  const [people, setPeople] = useState(2);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [customerInfo, setCustomerInfo] = useState({ name: '', contact: '' });
  const [isSuccess, setIsSuccess] = useState(false);

  // Calculate table availability
  const availableTables = useMemo(() => {
    if (!date || !time) return [];
    const reservedTableIds = existingReservations
      .filter(r => r.date === date && r.timeSlot === time)
      .map(r => r.tableId);
    
    return TABLE_DATA.filter(table => !reservedTableIds.includes(table.id) && table.capacity >= people);
  }, [date, time, people, existingReservations]);

  const handleConfirm = () => {
    if (!selectedTable) return;
    
    const [hours, minutes] = time.split(':').map(Number);
    const endMinutes = minutes + 90;
    const endHours = hours + Math.floor(endMinutes / 60);
    const finalMinutes = endMinutes % 60;
    const endTime = `${String(endHours).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')}`;

    const newReservation: Reservation = {
      id: Math.random().toString(36).substr(2, 9),
      customerName: customerInfo.name,
      contact: customerInfo.contact,
      peopleCount: people,
      tableId: selectedTable,
      date,
      timeSlot: time,
      endTime,
      createdAt: new Date().toISOString(),
    };

    onConfirm(newReservation);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="absolute inset-0 bg-dark/90 backdrop-blur-md"
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center"
        >
          <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="font-serif text-3xl font-bold text-dark mb-2">¡Reserva Exitosa!</h2>
          <p className="text-dark/60 mb-8">Hemos registrado tu mesa para el {date} a las {time}.</p>
          <button 
            onClick={onClose}
            className="w-full py-4 bg-dark text-white rounded-2xl font-bold hover:bg-gold transition-all"
          >
            Entendido
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-dark/5 flex justify-between items-center bg-cream/20">
          <div>
            <h2 className="font-serif text-2xl font-bold text-dark">Reserva tu Mesa</h2>
            <p className="text-dark/40 text-xs uppercase tracking-widest font-bold">Paso {step} de 3</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-dark/5 rounded-full transition-all">
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Fecha</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/40" size={18} />
                      <input 
                        type="date" 
                        min={new Date().toISOString().split('T')[0]}
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-dark/10 bg-cream/10 focus:ring-2 focus:ring-gold outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Personas</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/40" size={18} />
                      <select 
                        value={people}
                        onChange={e => setPeople(parseInt(e.target.value))}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-dark/10 bg-cream/10 focus:ring-2 focus:ring-gold outline-none appearance-none"
                      >
                        {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Persona' : 'Personas'}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-4">Horarios Disponibles (Turnos de 90 min)</label>
                  <div className="grid grid-cols-3 gap-3">
                    {TIME_SLOTS.map(slot => (
                      <button
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={`py-4 rounded-2xl font-bold transition-all border ${
                          time === slot 
                            ? 'bg-dark text-white border-dark shadow-lg' 
                            : 'bg-white text-dark border-dark/10 hover:border-gold'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  disabled={!date || !time}
                  onClick={() => setStep(2)}
                  className="w-full py-5 bg-dark text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuar a Selección de Mesa
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div className="bg-cream/20 p-6 rounded-3xl border border-dark/5">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-xl font-bold text-dark">Mapa de Mesas</h3>
                    <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-white border border-dark/10" />
                        <span>Libre</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-dark/10" />
                        <span>Ocupada</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-gold" />
                        <span>Tu Selección</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative aspect-square w-full max-w-md mx-auto bg-white rounded-2xl border border-dark/5 p-4 shadow-inner">
                    {TABLE_DATA.map(table => {
                      const isAvailable = availableTables.some(t => t.id === table.id);
                      const isSelected = selectedTable === table.id;
                      
                      return (
                        <button
                          key={table.id}
                          disabled={!isAvailable}
                          onClick={() => setSelectedTable(table.id)}
                          style={{ 
                            left: `${table.position.x}%`, 
                            top: `${table.position.y}%`,
                            transform: 'translate(-50%, -50%)'
                          }}
                          className={`absolute w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-all shadow-md ${
                            isSelected 
                              ? 'bg-gold text-white scale-110 z-10' 
                              : isAvailable 
                                ? 'bg-white text-dark border border-dark/10 hover:border-gold hover:scale-105' 
                                : 'bg-dark/5 text-dark/20 cursor-not-allowed'
                          }`}
                        >
                          {table.number}
                          {!isAvailable && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-grow py-5 border-2 border-dark/5 rounded-2xl font-bold hover:bg-dark/5 transition-all">
                    Atrás
                  </button>
                  <button
                    disabled={!selectedTable}
                    onClick={() => setStep(3)}
                    className="flex-[2] py-5 bg-dark text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-gold transition-all disabled:opacity-50"
                  >
                    Confirmar Mesa
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div className="bg-cream/20 p-6 rounded-3xl border border-dark/5 space-y-4">
                  <h3 className="font-serif text-xl font-bold text-dark mb-4">Tus Datos</h3>
                  <div>
                    <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Nombre Completo</label>
                    <input 
                      required
                      type="text" 
                      value={customerInfo.name}
                      onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})}
                      placeholder="Ej: Juan Pérez"
                      className="w-full p-4 rounded-2xl border border-dark/10 bg-white focus:ring-2 focus:ring-gold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-dark/40 uppercase tracking-widest mb-2">Teléfono o Email</label>
                    <input 
                      required
                      type="text" 
                      value={customerInfo.contact}
                      onChange={e => setCustomerInfo({...customerInfo, contact: e.target.value})}
                      placeholder="Ej: +56 9 1234 5678"
                      className="w-full p-4 rounded-2xl border border-dark/10 bg-white focus:ring-2 focus:ring-gold outline-none"
                    />
                  </div>
                </div>

                <div className="bg-dark text-white p-6 rounded-3xl shadow-xl space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 border-b border-white/10 pb-2 mb-4">Resumen de Reserva</h4>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} className="text-gold" />
                      <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock size={16} className="text-gold" />
                      <span>{time} — {
                        (() => {
                          const [h, m] = time.split(':').map(Number);
                          const em = m + 90;
                          const eh = h + Math.floor(em / 60);
                          const fm = em % 60;
                          return `${String(eh).padStart(2, '0')}:${String(fm).padStart(2, '0')}`;
                        })()
                      }</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm">
                      <Users size={16} className="text-gold" />
                      <span>{people} Personas</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={16} className="text-gold" />
                      <span>Mesa {TABLE_DATA.find(t => t.id === selectedTable)?.number}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="flex-grow py-5 border-2 border-dark/5 rounded-2xl font-bold hover:bg-dark/5 transition-all">
                    Atrás
                  </button>
                  <button
                    disabled={!customerInfo.name || !customerInfo.contact}
                    onClick={handleConfirm}
                    className="flex-[2] py-5 bg-gold text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-dark transition-all disabled:opacity-50"
                  >
                    Finalizar Reserva
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
