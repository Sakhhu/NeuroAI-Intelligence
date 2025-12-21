import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';


const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/50 bg-[#030712]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded flex items-center justify-center text-white font-bold">
            B
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            BioAI <span className="text-cyan-400 text-xs font-normal ml-1">PLATFORM</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="/features" className="hover:text-cyan-400 transition-colors">Features</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Platform</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Research</a>
          <a href="/contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => navigate('./login')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Login
          </button>
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold px-5 py-2.5 rounded-full transition-all shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            Request Demo
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#0B1221] border-b border-slate-800 p-6 flex flex-col gap-4 text-slate-300">
          <a href="#" className="hover:text-cyan-400">Features</a>
          <a href="#" className="hover:text-cyan-400">Platform</a>
          <a href="#" className="hover:text-cyan-400">Research</a>
          <a href="#" className="hover:text-cyan-400">Contact</a>
          <div className="h-px bg-slate-800 my-2" />
          <button onClick={() => navigate('/login')} className="text-left hover:text-white">Login</button>
          <button className="bg-cyan-500 text-black font-bold py-2 rounded">Request Demo</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;