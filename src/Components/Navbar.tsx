import React, { useState, useEffect } from 'react';
import { Menu, X, Brain, Zap, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation Links Configuration
  const navLinks = [
    { name: 'Features', path: '/features' },
    { name: 'Platform', path: '/platform' },
    { name: 'Research', path: '/research' },
    { name: 'Partners', path: '/partners' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#0F0F23]/90 backdrop-blur-2xl border-b border-indigo-500/20 shadow-lg' 
          : 'bg-transparent border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* --- Logo Area --- */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all duration-500 group-hover:scale-105">
            <Brain className="text-white w-7 h-7 group-hover:rotate-12 transition-transform duration-700 ease-in-out" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white tracking-tight leading-none group-hover:text-indigo-300 transition-colors duration-300">
              NeuroAI
            </span>
            <span className="text-[10px] font-medium text-amber-400 tracking-widest uppercase">
              Intelligence
            </span>
          </div>
        </Link>

        {/* --- Desktop Navigation --- */}
        <div className="hidden md:flex items-center gap-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 p-1.5 rounded-2xl border border-indigo-500/20 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name}
                to={link.path}
                className={`relative px-6 py-3 text-sm font-medium rounded-xl transition-all duration-400 ${
                  isActive 
                    ? 'text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-purple-500/25' 
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span 
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* --- Action Buttons --- */}
        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={() => navigate('/login')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 relative group px-4 py-2"
          >
            Log In
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
          </button>
          
          <button 
            onClick={() => navigate('/getstarted')}
            className="group relative overflow-hidden bg-gradient-to-r from-amber-400 to-orange-500 text-black text-sm font-bold px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(251,191,36,0.4)] hover:scale-105"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            <span className="relative flex items-center gap-2">
              Get Started <Zap size={16} className="text-black" />
            </span>
          </button>
        </div>

        {/* --- Mobile Menu Toggle --- */}
        <button 
          className="md:hidden p-3 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-105"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* --- Mobile Menu Dropdown --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-gradient-to-b from-[#0F0F23] to-[#1A1B3A] border-b border-indigo-500/20 overflow-hidden backdrop-blur-xl"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between text-lg font-medium text-slate-300 hover:text-amber-400 py-3 border-b border-slate-700/50 group transition-all duration-300"
                >
                  {link.name}
                  <ArrowRight size={18} className="opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              ))}
              
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button 
                  onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}
                  className="w-full py-3 rounded-xl border border-indigo-500/30 text-slate-300 font-medium hover:bg-indigo-500/10 transition-all duration-300 hover:border-indigo-500/50"
                >
                  Log In
                </button>
                <button 
                  onClick={() => { navigate('/getstarted'); setIsMobileMenuOpen(false); }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all duration-300 hover:scale-105"
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;