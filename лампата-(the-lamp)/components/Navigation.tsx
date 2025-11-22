import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Globe } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../contexts/LanguageContext';

const Navigation: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  // Mapping translation keys to section IDs
  const navLinks = [
    { label: t.nav.menu, id: 'menu' },
    { label: t.nav.locations, id: 'locations' },
    { label: t.nav.book, id: 'book' },
    { label: t.nav.ask, id: 'ask-the-lamp' }
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'bg' : 'en');
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${scrolled ? 'bg-lamp-dark/90 shadow-lg py-2' : 'bg-lamp-dark/50 py-4'} backdrop-blur-md border-b border-white/5`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            className="cursor-pointer text-lamp-gold hover:text-white transition-colors duration-300" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Logo className="w-24 h-auto" />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="text-stone-300 hover:text-lamp-gold transition-colors uppercase text-xs font-bold tracking-[0.15em] relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lamp-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-stone-300 hover:text-lamp-gold transition-colors text-xs font-bold uppercase tracking-wider border border-white/10 px-3 py-1.5 rounded-full"
            >
                <Globe size={14} />
                <span>{language === 'en' ? 'BG' : 'EN'}</span>
            </button>

            <a 
              href="https://takeaway.com" 
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 bg-lamp-accent hover:bg-amber-600 text-white px-5 py-2 rounded-full transition-all transform hover:scale-105 font-semibold text-sm shadow-[0_0_15px_rgba(217,119,6,0.4)] hover:shadow-[0_0_25px_rgba(217,119,6,0.6)]"
            >
              <ShoppingBag size={16} />
              <span>{t.nav.order}</span>
            </a>

            {/* Mobile/Tablet Menu Toggle */}
            <button 
                className="lg:hidden text-stone-300 hover:text-lamp-gold transition-colors p-2"
                onClick={() => setIsMobileMenuOpen(true)}
            >
                <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile/Tablet Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0f0f11] z-[70] overflow-y-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] 
        ${isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-10 pointer-events-none'}`}
      >
         {/* Background Elements */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-lamp-gold/5 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-lamp-accent/5 rounded-full blur-[100px]"></div>

         <div className="min-h-screen flex flex-col items-center justify-center relative p-4">
             <button 
                className="absolute top-6 right-6 text-stone-400 hover:text-white p-2 transition-transform hover:rotate-90 duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
             >
                 <X size={32} />
             </button>

             <div className="flex flex-col items-center gap-8 z-10">
                <Logo className="w-32 h-auto text-lamp-gold mb-8 animate-[fadeInUp_0.5s_ease-out]" />

                {navLinks.map((item, index) => (
                    <a 
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`text-4xl text-stone-300 hover:text-lamp-gold transition-all duration-500 serif transform tracking-wide 
                      ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                    style={{ transitionDelay: `${150 + (index * 100)}ms` }}
                    >
                    {item.label}
                    </a>
                ))}
                 <a 
                    href="https://takeaway.com" 
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 bg-lamp-accent text-white px-10 py-4 rounded-full mt-12 text-lg font-bold tracking-wider transition-all duration-500 transform shadow-lg hover:bg-amber-600
                      ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                    style={{ transitionDelay: '600ms' }}
                 >
                    <ShoppingBag size={20} />
                    <span>{t.nav.orderDelivery}</span>
                </a>
             </div>
         </div>
      </div>
    </>
  );
};

export default Navigation;
