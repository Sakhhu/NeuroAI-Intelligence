import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Dna, AlertCircle, Cpu, Network, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const backgroundBlobAnim = {
  animate: {
    scale: [1, 1.1, 0.9, 1],
    x: [0, 50, -30, 0],
    y: [0, -30, 50, 0],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); 
  };

  // --- NEW: Helper to Auto-fill Demo Data ---
  const fillDemoData = () => {
    setFormData({
      email: 'researcher@bioai.com',
      password: 'bioai-demo-access'
    });
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login button clicked..."); // DEBUG LOG
    setLoading(true);
    setError('');

    setTimeout(() => {
      console.log("Navigating to dashboard now..."); // DEBUG LOG
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans flex items-center justify-center relative overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-100">
      
      {/* --- AI Themed Background Animations --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />
        <motion.div variants={backgroundBlobAnim} animate="animate" className="absolute top-[-25%] left-[-20%] w-[70vw] h-[70vw] bg-indigo-800/30 rounded-full blur-[180px] will-change-transform"/>
        <motion.div variants={backgroundBlobAnim} animate="animate" transition={{ delay: 5 }} className="absolute bottom-[-30%] right-[-20%] w-[60vw] h-[60vw] bg-cyan-800/30 rounded-full blur-[180px] will-change-transform"/>
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[150px]"/>
        {[...Array(6)].map((_, i) => (
          <motion.div key={i} className="absolute text-cyan-800/40" initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, scale: Math.random() * 0.5 + 0.5, opacity: 0 }} animate={{ y: [null, Math.random() * -200], rotate: [0, 360], opacity: [0, 0.4, 0] }} transition={{ duration: Math.random() * 15 + 15, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}>
             {i % 2 === 0 ? <Network size={24} /> : <Cpu size={24} />}
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#02040a_100%)]" />
      </div>

      {/* --- Login Card --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="bg-[#0B1221]/80 border border-slate-800/80 rounded-3xl shadow-2xl p-8 md:p-10 backdrop-blur-xl relative overflow-hidden group">
          
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/70 to-transparent" />

          {/* Header */}
          <div className="text-center mb-8">
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 mb-6 p-3 bg-slate-900/50 rounded-2xl border border-slate-800/50 backdrop-blur-sm">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20">
                <Dna className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight pl-1">BioAI <span className="text-cyan-400 font-light">PLATFORM</span></span>
            </motion.div>
            <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-slate-400 text-sm">Enter your credentials to access the neural engine.</p>
          </div>

          {/* --- NEW: Demo Credentials Button --- */}
          <div 
            onClick={fillDemoData}
            className="mb-6 p-3 bg-cyan-900/10 border border-cyan-800/30 rounded-xl cursor-pointer hover:bg-cyan-900/20 transition-all group/demo flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="bg-cyan-900/30 p-1.5 rounded-lg text-cyan-400">
                <Terminal size={16} />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Demo Mode</div>
                <div className="text-xs text-slate-400">Click to auto-fill sample credentials</div>
              </div>
            </div>
            <div className="text-xs font-mono text-slate-500 group-hover/demo:text-cyan-400 transition-colors">
              Auto-fill &rarr;
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            
            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-950/30 border border-red-900/50 rounded-xl p-3 flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle size={18} />
                {error}
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="researcher@bioai.com" className="w-full bg-[#0a0f1c] border border-slate-800 text-white rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-900/30 transition-all placeholder:text-slate-600 shadow-inner-light"/>
                <div className="absolute inset-0 rounded-xl bg-cyan-500/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs text-cyan-500 hover:text-cyan-400 transition-colors font-medium">Forgot Password?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full bg-[#0a0f1c] border border-slate-800 text-white rounded-xl py-3.5 pl-12 pr-12 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-900/30 transition-all placeholder:text-slate-600 shadow-inner-light"/>
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors p-1">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                 <div className="absolute inset-0 rounded-xl bg-cyan-500/5 opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity" />
              </div>
            </div>

            <button disabled={loading} className="w-full relative overflow-hidden bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 bg-[length:200%_auto] hover:bg-[position:right_center] text-white font-bold py-3.5 rounded-xl transition-all duration-500 transform active:scale-[0.98] shadow-lg shadow-cyan-900/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? (
                <div className="flex items-center gap-2">
                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                   <span>Authenticating...</span>
                </div>
              ) : (
                <>
                  Initiate Session <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              New to the platform?{' '}
              <a href="#" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors underline-offset-4 hover:underline">
                Request Research Access
              </a>
            </p>
          </div>
        </div>
        
        <div className="text-center mt-8 text-xs text-slate-500 font-medium">
          © 2025 BioAI Platform. Secured by Quantum Encryption.
        </div>
      </motion.div>
    </div>
  );
};

export default Login;