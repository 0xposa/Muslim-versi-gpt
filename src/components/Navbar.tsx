import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { APP_LANGUAGES } from '../constants/uiLabels';
import { useLanguage } from '../context/LanguageContext';
import { LANDING_TRANSLATIONS } from '../constants/landingTranslations';

export default function Navbar() {
  const navigate = useNavigate();
  const { appLanguage, setAppLanguage } = useLanguage();
  const [isAppLangOpen, setIsAppLangOpen] = useState(false);
  const appLangRef = useRef<HTMLDivElement>(null);

  const t = LANDING_TRANSLATIONS[appLanguage] || LANDING_TRANSLATIONS['English'];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (appLangRef.current && !appLangRef.current.contains(event.target as Node)) {
        setIsAppLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 w-full bg-[#FDFBF7]/95 text-stone-900 z-50 border-b border-stone-200/80">
        <div className="w-full max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <div 
            onClick={() => navigate('/')}
            className="font-['Playfair_Display'] text-xl md:text-2xl font-semibold tracking-tight cursor-pointer hover:opacity-70 transition-opacity"
          >
            Muslim Plus<span className="text-emerald-700">.</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative" ref={appLangRef}>
              <button
                onClick={() => setIsAppLangOpen(!isAppLangOpen)}
                className="inline-flex items-center gap-2 px-3 py-2 text-stone-600 hover:text-stone-950 font-medium text-xs transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <span className="font-semibold tracking-wide">{appLanguage}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-stone-400 shrink-0 transition-transform duration-200 ${isAppLangOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isAppLangOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-stone-200 py-1 z-50 max-h-72 overflow-y-auto"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-100 mb-1">
                      {t.selectLanguage}
                    </div>
                    {APP_LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setAppLanguage(lang);
                          setIsAppLangOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between hover:bg-stone-50 transition-colors cursor-pointer ${
                          appLanguage === lang ? 'font-semibold text-emerald-900 bg-emerald-50' : 'text-stone-600'
                        }`}
                      >
                        <span>{lang}</span>
                        {appLanguage === lang && <Check className="w-4 h-4 text-emerald-700" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </nav>
      <div className="h-[65px] md:h-[73px] w-full shrink-0" aria-hidden="true" />
    </>
  );
}
