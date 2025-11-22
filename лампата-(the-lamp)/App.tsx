import React, { useState, useEffect, useRef } from 'react';
import Navigation from './components/Navigation';
import InteractiveLamp from './components/InteractiveLamp';
import MenuSection from './components/MenuSection';
import BookingForm from './components/BookingForm';
import AiRecommender from './components/AiRecommender';
import Map from './components/Map';
import Logo from './components/Logo';
import { MapPin, Phone, Instagram, Facebook, Navigation as NavIcon } from 'lucide-react';
import { LOCATIONS } from './constants';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

// Create a child component for the content so it can use the hook
const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const [isLightOn, setIsLightOn] = useState(true);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const parallaxRef = useRef<HTMLImageElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHeroLoaded(true);
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
      if (progressBarRef.current) {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = totalHeight > 0 ? (scrolled / totalHeight) * 100 : 0;
        progressBarRef.current.style.width = `${progress}%`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${isLightOn ? 'bg-lamp-dark' : 'bg-black'}`}>
      
      <div 
        ref={progressBarRef} 
        className="fixed top-0 left-0 h-1 bg-lamp-gold z-[100] shadow-[0_0_10px_rgba(255,183,0,0.5)]"
        style={{ width: '0%' }}
      ></div>

      <Navigation />
      
      <InteractiveLamp isOn={isLightOn} onToggle={() => setIsLightOn(!isLightOn)} />

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            ref={parallaxRef}
            src="./lampata-hero.jpg"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop";
              e.currentTarget.onerror = null;
            }}
            alt="Restaurant Ambience" 
            className={`w-full h-full object-cover transition-opacity duration-1000 will-change-transform ${isLightOn ? 'opacity-40' : 'opacity-10'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-lamp-dark via-transparent to-lamp-dark"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          <div className={`transition-all duration-1000 ease-out transform mb-8
            ${heroLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}
            ${isLightOn ? 'drop-shadow-[0_0_30px_rgba(255,183,0,0.4)]' : 'opacity-50'}
          `}>
             <Logo className="w-64 md:w-96 h-auto text-white" />
          </div>
          
          <p className="text-xl md:text-2xl text-lamp-gold/90 font-light tracking-[0.2em] uppercase mb-10 animate-[fadeInUp_1s_ease-out_0.5s_both]">
            {t.hero.subtitle}
          </p>
          <a 
            href="#book"
            className="inline-block border border-lamp-gold text-lamp-gold px-10 py-4 hover:bg-lamp-gold hover:text-black transition-all duration-300 uppercase tracking-widest text-sm font-bold animate-[fadeInUp_1s_ease-out_0.8s_both]"
          >
            {t.hero.cta}
          </a>
        </div>
      </header>

      <main>
        <MenuSection />
        
        <AiRecommender isOn={isLightOn} />

        {/* Locations Section */}
        <section id="locations" className="py-24 px-6 bg-lamp-base">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl text-center text-white serif mb-12">{t.nav.locations}</h2>
            
            <div className="w-full h-[500px] rounded-xl overflow-hidden border border-white/10 shadow-2xl mb-12 relative">
              <Map locations={LOCATIONS} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="bg-stone-900/50 border border-white/5 p-8 rounded-xl hover:border-lamp-gold/30 transition-colors group flex flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <MapPin className="w-8 h-8 text-lamp-accent group-hover:scale-110 transition-transform" />
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${loc.coordinates.lat},${loc.coordinates.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-white/5 rounded-full hover:bg-lamp-gold hover:text-black transition-colors"
                      title={t.map.directions}
                    >
                      <NavIcon size={16} />
                    </a>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{loc.name}</h3>
                  <p className="text-stone-400 mb-4 flex-grow">{loc.address}</p>
                  
                  <div className="flex items-center text-lamp-gold gap-2 pt-4 border-t border-white/5">
                    <Phone size={16} />
                    <span className="text-sm font-mono">{loc.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BookingForm />
      </main>

      <footer className="bg-black py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-lamp-gold mb-6">
                <Logo className="w-32 h-auto" />
            </div>
            <p className="text-stone-500 max-w-md">
              {t.footer.description}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t.footer.hours}</h4>
            <ul className="space-y-2 text-stone-500">
              <li className="flex justify-between"><span>{t.footer.monThu}</span> <span>11:00 - 23:00</span></li>
              <li className="flex justify-between text-stone-300"><span>{t.footer.friSat}</span> <span>11:00 - 01:00</span></li>
              <li className="flex justify-between"><span>{t.footer.sun}</span> <span>11:00 - 23:00</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t.footer.connect}</h4>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/lampata_restaurant/" 
                target="_blank" 
                rel="noreferrer" 
                className="text-stone-500 hover:text-lamp-gold transition-colors"
              >
                <Instagram />
              </a>
              <a 
                href="https://www.facebook.com/media/set/?set=a.124224463044945&type=3&locale=bg_BG" 
                target="_blank" 
                rel="noreferrer" 
                className="text-stone-500 hover:text-lamp-gold transition-colors"
              >
                <Facebook />
              </a>
            </div>
            <div className="mt-6">
               <a href="mailto:Lampata.lozenets@gmail.com" className="text-stone-500 hover:text-white transition-colors">Lampata.lozenets@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-stone-600 text-sm">
          © {new Date().getFullYear()} {t.footer.rights}
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;