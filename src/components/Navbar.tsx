import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Sparkles, Heart, User, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import GlobalSearch from './GlobalSearch';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Skincare', href: '/skincare' },
    { name: 'Haircare', href: '/haircare' },
    { name: 'Body Care', href: '/bodycare' },
    { name: 'Eye Care', href: '/eyecare' },
    { name: 'Health', href: '/health' },
    { name: 'DIY Hub', href: '/diy-remedies' },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-8 py-4 border-b",
        isScrolled ? "bg-white/80 backdrop-blur-md border-brand-border" : "bg-brand-bg/50 border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <h1 className="serif-italic text-2xl tracking-tighter text-brand-green">BlushBerry</h1>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors hover:text-brand-green",
                location.pathname === link.href ? "text-brand-green border-b border-brand-green" : "text-brand-muted"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-white rounded-full transition-colors"
          >
            <Search className="w-4 h-4 text-brand-muted" />
          </button>
          <Link to="/routine-planner" className="hidden sm:block bg-brand-green text-white px-6 py-2 rounded text-[11px] uppercase font-bold tracking-widest hover:bg-brand-green/90 transition-colors">
            Routine Planner
          </Link>
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden border-t"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-stone-700"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/routine-planner"
                onClick={() => setIsOpen(false)}
                className="bg-brand-olive text-white px-6 py-3 rounded-xl text-center font-medium"
              >
                Routine Planner
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
