import React, { useState, useEffect } from 'react';
import { Category } from '../types';
import { MENU_ITEMS, CATEGORY_LABELS } from '../constants';
import { Sparkles, AlertCircle } from 'lucide-react';
import { getCategoryRecommendation } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

const MenuSection: React.FC = () => {
  const { t, language } = useLanguage();
  const categories = Object.values(Category);
  const [recommendations, setRecommendations] = useState<Record<string, string>>({});
  const [loadingState, setLoadingState] = useState<Record<string, boolean>>({});
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);

  const EUR_RATE = 1.95583;

  const formatPrice = (priceBgn: number) => {
    const priceEuro = (priceBgn / EUR_RATE).toFixed(2);
    return `${priceBgn} BGN / ${priceEuro} €`;
  };

  // Scroll Spy to update active category based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const navHeight = 80;
      const stickyBarHeight = 60;
      // Check slightly below the sticky header
      const checkPoint = window.scrollY + navHeight + stickyBarHeight + 50;

      let current = categories[0];
      
      for (const category of categories) {
        const element = document.getElementById(`category-${category}`);
        if (element) {
          if (element.offsetTop <= checkPoint) {
            current = category;
          }
        }
      }
      setActiveCategory(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories]);

  const handleRecommendation = async (category: Category) => {
    setLoadingState(prev => ({ ...prev, [category]: true }));
    try {
      const categoryName = CATEGORY_LABELS[category][language];
      const result = await getCategoryRecommendation(category, categoryName, language);
      setRecommendations(prev => ({ ...prev, [category]: result }));
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingState(prev => ({ ...prev, [category]: false }));
    }
  };

  const scrollToCategory = (category: string) => {
    const element = document.getElementById(`category-${category}`);
    if (element) {
        const navHeight = 80;
        const stickyBarHeight = 60; 
        const offset = navHeight + stickyBarHeight;
        
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
        setActiveCategory(category);
    }
  };

  return (
    <section id="menu" className="py-16 md:py-24 px-6 bg-lamp-base relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-lamp-gold/30 to-transparent"></div>
      
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl text-center text-lamp-gold serif mb-8 md:mb-10">{t.menu.title}</h2>
        
        {/* Sticky Category Navigation */}
        <div className="sticky top-20 z-40 bg-lamp-base/95 backdrop-blur-md border-y border-white/5 py-3 mb-12 shadow-xl -mx-6 md:mx-0 md:rounded-full md:border-x md:border-white/5 transition-all duration-300">
            <div className="flex items-center justify-start md:justify-center gap-6 md:gap-10 overflow-x-auto no-scrollbar px-6 md:px-0 w-full">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => scrollToCategory(category)}
                        className={`whitespace-nowrap text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 border-b-2 pb-1 px-1 shrink-0 ${
                            activeCategory === category 
                            ? 'text-lamp-gold border-lamp-gold' 
                            : 'text-stone-500 border-transparent hover:text-stone-300 hover:border-stone-700'
                        }`}
                    >
                        {CATEGORY_LABELS[category][language]}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="space-y-16 md:space-y-20">
          {categories.map((category) => (
            <div key={category} id={`category-${category}`} className="scroll-mt-44 md:scroll-mt-48">
              {/* Header Row with AI Button */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 md:mb-8 border-b border-white/10 pb-3 sm:pr-12">
                <h3 className="text-2xl text-white serif">
                  {CATEGORY_LABELS[category][language]}
                </h3>
                
                <div className="flex items-center gap-4">
                    <button 
                    onClick={() => handleRecommendation(category)}
                    disabled={loadingState[category]}
                    className="w-max group flex items-center gap-2 px-3 py-1.5 rounded-full border border-lamp-gold/30 bg-lamp-gold/5 hover:bg-lamp-gold/10 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                    <Sparkles size={14} className={`text-lamp-gold ${recommendations[category] ? '' : 'animate-pulse'}`} />
                    <span className="text-[10px] uppercase tracking-widest text-lamp-gold font-bold">
                        {recommendations[category] ? t.menu.askAgain : t.menu.askAi}
                    </span>
                    </button>

                    {loadingState[category] && (
                        <div className="flex items-center gap-2 animate-pulse">
                             <div className="w-3 h-3 border border-lamp-gold border-t-transparent rounded-full animate-spin"></div>
                             <span className="text-[10px] text-lamp-gold/80 uppercase tracking-widest">{t.menu.consulting}</span>
                        </div>
                    )}
                </div>
              </div>

              {/* AI Recommendation Display */}
              {recommendations[category] && (
                <div key={recommendations[category]} className="mb-10 relative animate-fadeInUp">
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-lamp-gold rounded-full shadow-[0_0_10px_rgba(255,183,0,0.5)]"></div>
                   <div className="pl-5 py-2 bg-gradient-to-r from-lamp-gold/5 to-transparent rounded-r-xl">
                      <p className="text-lamp-gold/90 italic serif text-lg">
                        "{recommendations[category]}"
                      </p>
                   </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 md:gap-y-10">
                {MENU_ITEMS.filter(item => item.category === category).map((item, index) => (
                  <div 
                    key={item.id}
                    style={{ animationDelay: `${index * 100}ms` }} 
                    className={`group relative cursor-default transition-all duration-500 ease-out opacity-0 animate-fadeInUp ${
                      item.highlight 
                        ? 'hover:scale-105 hover:z-10' 
                        : 'hover:translate-x-2'
                    }`}
                  >
                    
                    {/* Tooltip - Appears on hover - Desktop Only */}
                    <div className="hidden lg:block absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-4 w-72 p-5 bg-[#121214] border border-lamp-gold/20 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8),0_0_20px_-5px_rgba(255,183,0,0.15)] opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75 pointer-events-none transform translate-y-4 group-hover:translate-y-0 invisible group-hover:visible">
                       
                       <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-lamp-gold/40 rounded-tl-lg"></div>
                       <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-lamp-gold/40 rounded-tr-lg"></div>
                       <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-lamp-gold/40 rounded-bl-lg"></div>
                       <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-lamp-gold/40 rounded-br-lg"></div>

                       <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
                         <div className="w-1.5 h-1.5 rounded-full bg-lamp-gold shadow-[0_0_6px_rgba(255,183,0,0.8)] animate-pulse"></div>
                         <p className="text-lamp-gold/90 text-[10px] font-bold tracking-[0.2em] uppercase">{t.menu.details}</p>
                       </div>
                       
                       <p className="text-stone-300 text-sm leading-relaxed serif italic font-light">
                        {item.description[language]}
                       </p>

                       <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#121214] border-b border-r border-lamp-gold/20 transform rotate-45 shadow-[4px_4px_4px_-2px_rgba(0,0,0,0.3)]"></div>
                    </div>

                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className={`text-xl font-medium ${item.highlight ? 'text-lamp-gold' : 'text-stone-200'} group-hover:text-lamp-gold transition-colors`}>
                        {item.name[language]}
                      </h4>
                      
                      <div className="flex items-center gap-3">
                        {/* Allergen Icon with Tooltip */}
                        {item.allergens && item.allergens.length > 0 && (
                            <div className="relative group/allergen">
                                <AlertCircle size={14} className="text-stone-600 hover:text-lamp-gold transition-colors cursor-help" />
                                <div className="absolute bottom-full right-0 mb-2 w-max px-3 py-2 bg-stone-900/95 border border-lamp-gold/20 rounded shadow-[0_5px_20px_-5px_rgba(0,0,0,0.8)] opacity-0 group-hover/allergen:opacity-100 transition-opacity duration-200 z-50 pointer-events-none backdrop-blur-sm transform translate-y-1 group-hover/allergen:translate-y-0">
                                    <div className="text-[9px] uppercase tracking-widest text-lamp-gold mb-1 font-bold">{t.menu.contains}</div>
                                    <div className="text-xs text-stone-300">{item.allergens.map(a => a[language]).join(', ')}</div>
                                    <div className="absolute -bottom-1 right-1.5 w-2 h-2 bg-stone-900 border-b border-r border-lamp-gold/20 transform rotate-45"></div>
                                </div>
                            </div>
                        )}
                        <span className="text-lamp-accent font-mono text-xs sm:text-sm whitespace-nowrap">{formatPrice(item.price)}</span>
                      </div>
                    </div>
                    
                    <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-400 transition-colors line-clamp-3 lg:truncate">
                      {item.description[language]}
                    </p>
                    
                    <div className={`absolute -inset-4 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10 blur-xl ${
                      item.highlight ? 'bg-lamp-gold/15 shadow-[0_0_40px_rgba(255,183,0,0.1)]' : 'bg-lamp-gold/5'
                    }`}></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
