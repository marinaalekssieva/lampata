import React, { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';
import { getMenuRecommendation } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface AiRecommenderProps {
  isOn: boolean;
}

const AiRecommender: React.FC<AiRecommenderProps> = ({ isOn }) => {
  const { t, language } = useLanguage();
  const [mood, setMood] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    const result = await getMenuRecommendation(mood, language);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section id="ask-the-lamp" className={`py-24 px-6 transition-colors duration-700 ${isOn ? 'bg-lamp-dark' : 'bg-black'}`}>
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-lamp-gold mb-6 p-2 px-4 border border-lamp-gold/30 rounded-full bg-lamp-gold/5">
          <Sparkles size={16} />
          <span className="text-sm uppercase tracking-wider font-bold">{t.ai.badge}</span>
        </div>
        
        <h2 className={`text-4xl serif mb-6 transition-all duration-500 ${isOn ? 'text-white text-glow' : 'text-stone-600'}`}>
          {t.ai.title}
        </h2>
        
        <p className="text-stone-400 mb-10">
          {t.ai.desc}
        </p>

        <div className="relative max-w-xl mx-auto mb-12">
          <input
            type="text"
            placeholder={t.ai.placeholder}
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            className="w-full bg-stone-800/50 border border-stone-700 rounded-full py-4 px-8 text-white placeholder-stone-500 focus:outline-none focus:border-lamp-gold focus:ring-1 focus:ring-lamp-gold transition-all"
          />
          <button 
            onClick={handleAsk}
            disabled={loading || !mood}
            className="absolute right-2 top-2 bg-lamp-gold text-black p-2 rounded-full hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <span className="animate-spin block w-5 h-5 border-2 border-black border-t-transparent rounded-full"></span> : <Send size={20} />}
          </button>
        </div>

        {recommendation && (
          <div className="animate-fade-in bg-lamp-base border border-lamp-gold/20 p-8 rounded-xl relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-lamp-gold to-transparent"></div>
            <p className="serif text-xl text-lamp-glow leading-relaxed italic">
              "{recommendation}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AiRecommender;
