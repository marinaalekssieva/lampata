import React, { useState, useEffect } from 'react';
import { LOCATIONS } from '../constants';
import { BookingFormData } from '../types';
import { Calendar, CheckCircle, Clock, Users, MapPin, X, Utensils } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BookingForm: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    locationId: LOCATIONS[0].id
  });
  const [submitted, setSubmitted] = useState(false);
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('book');
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      let isSectionInView = false;
      if (section) {
        const rect = section.getBoundingClientRect();
        isSectionInView = rect.top < viewportHeight && rect.bottom > 0;
      }

      const pastHero = scrollY > viewportHeight * 0.8;
      
      setIsStickyVisible(pastHero && !isSectionInView && !isModalOpen);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: 2,
        locationId: LOCATIONS[0].id
    });
  };

  const FormLayout = ({ isModal = false }) => {
    if (submitted) {
      const location = LOCATIONS.find(l => l.id === formData.locationId);
      const dateDisplay = formData.date 
        ? new Date(formData.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
        : formData.date;

      return (
        <div className={`w-full h-full flex flex-col items-center justify-center py-6 ${isModal ? 'text-white' : ''}`}>
            
            <div className="mb-6 relative">
                <div className="absolute inset-0 bg-lamp-gold/20 rounded-full animate-ping"></div>
                <div className="bg-lamp-gold text-black p-3 rounded-full relative z-10 animate-[fadeInUp_0.4s_ease-out]">
                    <CheckCircle size={32} strokeWidth={2.5} />
                </div>
            </div>

            <h3 className="text-2xl md:text-3xl serif text-white mb-2 animate-[fadeInUp_0.5s_ease-out_0.1s_both] text-center">{t.booking.successTitle}</h3>
            <p className="text-stone-400 text-sm mb-8 animate-[fadeInUp_0.5s_ease-out_0.2s_both]">{t.booking.successMsg}</p>

            {/* The Ticket */}
            <div className="relative w-full max-w-xs md:max-w-sm bg-[#161618] border border-white/5 shadow-2xl animate-[fadeInUp_0.6s_ease-out_0.3s_both] rounded-2xl overflow-hidden">
                
                <div className="bg-lamp-gold p-4 text-center border-b-2 border-dashed border-black/20">
                     <h4 className="text-black font-bold serif text-lg tracking-wider">{location?.name || "The Lamp"}</h4>
                     <p className="text-black/70 text-[10px] uppercase tracking-widest font-bold">Table Reservation</p>
                </div>

                <div className="p-6 md:p-8 flex flex-col gap-5 relative bg-gradient-to-b from-[#161618] to-[#0f0f11]">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-lamp-gold/5 rounded-full blur-2xl pointer-events-none"></div>
                    
                    <div className="space-y-4 relative z-10">
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                            <div className="flex items-center gap-2 text-stone-500">
                                <Calendar size={14} />
                                <span className="text-xs uppercase tracking-widest">{t.booking.date}</span>
                            </div>
                            <span className="text-white font-mono">{dateDisplay}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                            <div className="flex items-center gap-2 text-stone-500">
                                <Clock size={14} />
                                <span className="text-xs uppercase tracking-widest">{t.booking.time}</span>
                            </div>
                            <span className="text-white font-mono">{formData.time}</span>
                        </div>
                         <div className="flex justify-between items-center border-b border-white/5 pb-2">
                            <div className="flex items-center gap-2 text-stone-500">
                                <Users size={14} />
                                <span className="text-xs uppercase tracking-widest">{t.booking.guestsPlural}</span>
                            </div>
                            <span className="text-white font-mono">{formData.guests}</span>
                        </div>
                        <div className="flex justify-between items-center pt-1">
                            <div className="flex items-center gap-2 text-stone-500">
                                <MapPin size={14} />
                                <span className="text-xs uppercase tracking-widest">{t.booking.table}</span>
                            </div>
                            <span className="text-lamp-gold font-mono">{t.booking.pending}</span>
                        </div>
                    </div>

                    <div className="pt-4 mt-2 flex flex-col items-center gap-2 opacity-40">
                         <div className="flex h-8 w-full gap-1 justify-center overflow-hidden">
                            {[...Array(35)].map((_, i) => (
                                <div key={i} className={`w-${Math.random() > 0.5 ? '1' : '0.5'} h-full bg-white flex-shrink-0`}></div>
                            ))}
                         </div>
                         <span className="text-[10px] tracking-[0.4em] font-mono text-white">TICKET-{Math.floor(Math.random() * 10000)}</span>
                    </div>

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] z-20">
                        <div className="border-4 border-lamp-gold text-lamp-gold rounded-lg px-6 py-2 font-bold text-2xl uppercase tracking-widest opacity-0 animate-stamp shadow-[0_0_20px_rgba(255,183,0,0.4)] backdrop-blur-sm bg-black/20 whitespace-nowrap" style={{animationDelay: '0.9s', animationFillMode: 'forwards'}}>
                            {t.booking.confirmedStamp}
                        </div>
                    </div>
                </div>
            </div>

            <button 
                onClick={resetForm}
                className="mt-10 text-stone-500 hover:text-lamp-gold transition-colors text-xs uppercase tracking-[0.2em] flex items-center gap-2 animate-[fadeInUp_0.5s_ease-out_1.2s_both]"
            >
                <Utensils size={14} />
                {t.booking.makeAnother}
            </button>
        </div>
      );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className={`grid grid-cols-1 ${isModal ? 'md:grid-cols-1 gap-6' : 'md:grid-cols-2 gap-8'}`}>
                {/* Name */}
                <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-stone-500">{t.booking.fullName}</label>
                <input 
                    type="text" 
                    required
                    className="w-full bg-transparent border-b border-stone-700 focus:border-lamp-gold outline-none py-2 text-white transition-colors"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                />
                </div>

                {/* Email */}
                <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-stone-500">{t.booking.email}</label>
                <input 
                    type="email" 
                    required
                    className="w-full bg-transparent border-b border-stone-700 focus:border-lamp-gold outline-none py-2 text-white transition-colors"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                />
                </div>

                {/* Date */}
                <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500">
                    <Calendar size={14} /> {t.booking.date}
                </label>
                <input 
                    type="date" 
                    required
                    className="w-full bg-transparent border-b border-stone-700 focus:border-lamp-gold outline-none py-2 text-white transition-colors [color-scheme:dark]"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                />
                </div>

                {/* Time */}
                <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500">
                    <Clock size={14} /> {t.booking.time}
                </label>
                <input 
                    type="time" 
                    required
                    className="w-full bg-transparent border-b border-stone-700 focus:border-lamp-gold outline-none py-2 text-white transition-colors [color-scheme:dark]"
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                />
                </div>

                {/* Guests */}
                <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500">
                    <Users size={14} /> {t.booking.guestsPlural}
                </label>
                <select 
                    className="w-full bg-transparent border-b border-stone-700 focus:border-lamp-gold outline-none py-2 text-white transition-colors [&>option]:bg-stone-900"
                    value={formData.guests}
                    onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                >
                    {[1,2,3,4,5,6,7,8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? t.booking.guest : t.booking.guestsPlural}</option>
                    ))}
                    <option value={9}>9+ ({t.booking.callUs})</option>
                </select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500">
                    <MapPin size={14} /> {t.booking.location}
                </label>
                <select 
                    className="w-full bg-transparent border-b border-stone-700 focus:border-lamp-gold outline-none py-2 text-white transition-colors [&>option]:bg-stone-900"
                    value={formData.locationId}
                    onChange={e => setFormData({...formData, locationId: e.target.value})}
                >
                    {LOCATIONS.map(loc => (
                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                </select>
                </div>
            </div>

            <button 
                type="submit"
                className="w-full bg-lamp-gold text-black font-bold py-4 rounded hover:bg-amber-400 transition-colors uppercase tracking-wider mt-8"
            >
                {t.booking.confirm}
            </button>
        </form>
    );
  };

  return (
    <>
        {/* Main Static Section */}
        <section id="book" className="py-24 px-6 bg-lamp-dark relative">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-lamp-gold/5 rounded-full blur-3xl -z-10"></div>
            <div className="max-w-4xl mx-auto bg-stone-900/50 border border-white/5 p-8 md:p-12 rounded-2xl shadow-2xl backdrop-blur-sm">
                <h2 className="text-4xl text-center text-white serif mb-2">{t.booking.title}</h2>
                <p className="text-center text-stone-500 mb-12">{t.booking.subtitle}</p>
                <FormLayout />
            </div>
        </section>

        {/* Sticky Floating Button */}
        <div className={`fixed bottom-6 right-6 z-40 transition-all duration-500 transform ${isStickyVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'}`}>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-3 bg-lamp-gold text-black pl-5 pr-6 py-3 rounded-full shadow-[0_0_30px_rgba(255,183,0,0.3)] hover:scale-105 hover:bg-white transition-all font-bold uppercase tracking-widest text-xs"
            >
                <Utensils size={16} />
                <span>{t.booking.stickyBtn}</span>
            </button>
        </div>

        {/* Modal Overlay */}
        {isModalOpen && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
                {/* Backdrop */}
                <div 
                    className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity"
                    onClick={() => setIsModalOpen(false)}
                ></div>

                {/* Modal Content */}
                <div className="relative w-full max-w-lg bg-[#121214] border border-lamp-gold/20 rounded-2xl shadow-[0_0_60px_-10px_rgba(255,183,0,0.1)] overflow-hidden animate-[fadeInUp_0.3s_ease-out]">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-lamp-gold/5 to-transparent">
                        <h3 className="text-xl serif text-white">{t.booking.title}</h3>
                        <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <div className="p-6 md:p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                         <FormLayout isModal={true} />
                    </div>
                </div>
            </div>
        )}
    </>
  );
};

export default BookingForm;
