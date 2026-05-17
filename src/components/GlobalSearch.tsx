import { useState } from 'react';
import { Search as SearchIcon, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { SKIN_CONCERNS } from '../data/beautyData';
import { HAIR_PROBLEMS } from '../data/haircareData';

export default function GlobalSearch({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [query, setQuery] = useState('');

  const results = [
    ...SKIN_CONCERNS.map(c => ({ ...c, type: 'Skin', href: `/skincare/${c.id}` })),
    ...HAIR_PROBLEMS.map(h => ({ ...h, type: 'Hair', href: `/haircare` }))
  ].filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-md"
          />
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b flex items-center gap-4">
              <SearchIcon className="text-stone-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for concerns, routines, or ingredients..."
                className="flex-1 bg-transparent border-none outline-none text-lg font-medium"
              />
              <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full">
                <X className="w-5 h-5 text-stone-400" />
              </button>
            </div>
            
            <div className="max-h-[60vh] overflow-y-auto p-6">
              {query.length > 0 ? (
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-2 mb-4">Results</h4>
                  {results.map(item => (
                    <Link
                      key={item.id}
                      to={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-brand-cream transition-colors group"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-stone-800">{item.title}</span>
                        <span className="text-[10px] uppercase text-brand-clay font-bold">{item.type} Concern</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-brand-olive group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                  {results.length === 0 && (
                    <p className="text-center py-12 text-stone-400 text-sm italic">No results found for "{query}"</p>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-stone-400 space-y-4">
                  <p className="text-sm font-medium">Try searching for "Acne", "Dandruff", or "Glowing skin"</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
