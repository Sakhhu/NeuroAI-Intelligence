import React, { useState } from 'react';
import { 
  Cookie, 
  ShieldCheck, 
  BarChart3, 
  Megaphone, 
  Save, 
  RotateCcw,
  Check,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

// --- Background Component ---
const Background = () => (
  <div className="fixed inset-0 z-0 pointer-events-none bg-[#02040a] overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
    <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[50vw] h-[50vw] bg-blue-900/10 rounded-full blur-[120px]" />
  </div>
);

// --- Types ---
type CookieCategory = 'essential' | 'functional' | 'analytics' | 'marketing';

interface CookieState {
  essential: boolean;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

const CookieSettings = () => {
  // State for toggles
  const [preferences, setPreferences] = useState<CookieState>({
    essential: true, // Always true (locked)
    functional: true,
    analytics: false,
    marketing: false
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleToggle = (category: CookieCategory) => {
    if (category === 'essential') return; // Prevent toggling essential
    setPreferences(prev => ({ ...prev, [category]: !prev[category] }));
    setIsSaved(false); // Reset save state on change
  };

  const handleSave = () => {
    // Logic to save to local storage or backend would go here
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReset = () => {
    setPreferences({
      essential: true,
      functional: false,
      analytics: false,
      marketing: false
    });
    setIsSaved(false);
  };

  return (
    <div className="min-h-screen text-slate-300 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden flex flex-col">
      <Background />
      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20">
        
        <div className="max-w-3xl mx-auto px-6">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
              <Cookie className="w-8 h-8 text-blue-400" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">Cookie Preferences</h1>
            <p className="text-slate-400 max-w-lg mx-auto leading-relaxed">
              Manage how BioAI uses cookies to enhance your research experience. 
              We believe in transparency and giving you full control over your data.
            </p>
          </motion.div>

          {/* Controls Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Top Info Banner */}
            <div className="bg-blue-900/10 border-b border-blue-900/20 p-4 flex gap-3 items-start">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-200/80">
                Your privacy is paramount. Changes made here will apply immediately to your current browser session. 
                Essential cookies cannot be disabled as they are required for the platform's security.
              </p>
            </div>

            {/* Cookie Categories List */}
            <div className="divide-y divide-slate-800/50">
              
              <CookieItem 
                title="Essential & Security"
                description="Strictly necessary for authentication, load balancing, and preventing fraud. The platform cannot function without these."
                icon={<ShieldCheck className="w-5 h-5 text-emerald-400" />}
                isOn={preferences.essential}
                isLocked={true}
                onToggle={() => handleToggle('essential')}
              />

              <CookieItem 
                title="Functionality & Preferences"
                description="Remember your language settings, dashboard layout, and last viewed genome sequences."
                icon={<RotateCcw className="w-5 h-5 text-blue-400" />}
                isOn={preferences.functional}
                onToggle={() => handleToggle('functional')}
              />

              <CookieItem 
                title="Analytics & Performance"
                description="Help us understand how researchers use our tools so we can improve AI model latency and UX."
                icon={<BarChart3 className="w-5 h-5 text-purple-400" />}
                isOn={preferences.analytics}
                onToggle={() => handleToggle('analytics')}
              />

              <CookieItem 
                title="Marketing & Research Grants"
                description="Used to show you relevant grant opportunities, conference alerts, and feature announcements."
                icon={<Megaphone className="w-5 h-5 text-amber-400" />}
                isOn={preferences.marketing}
                onToggle={() => handleToggle('marketing')}
              />

            </div>

            {/* Footer Actions */}
            <div className="p-6 bg-[#02040a]/50 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button 
                onClick={handleReset}
                className="text-sm text-slate-500 hover:text-white transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-3 h-3" /> Reset to Defaults
              </button>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className={`
                  px-8 py-3 rounded-lg font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-lg
                  ${isSaved ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-blue-600 hover:bg-blue-500'}
                `}
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4" /> Preferences Saved
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Changes
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

// --- Helper Components ---

interface CookieItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isOn: boolean;
  isLocked?: boolean;
  onToggle: () => void;
}

const CookieItem: React.FC<CookieItemProps> = ({ title, description, icon, isOn, isLocked = false, onToggle }) => {
  return (
    <div className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between hover:bg-slate-800/30 transition-colors group">
      <div className="flex gap-4">
        <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 group-hover:border-slate-700 transition-colors">
          {icon}
        </div>
        <div>
          <h3 className="text-white font-semibold flex items-center gap-2">
            {title}
            {isLocked && <span className="text-[10px] uppercase tracking-wider bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">Required</span>}
          </h3>
          <p className="text-sm text-slate-400 mt-1 max-w-md leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Custom Toggle Switch */}
      <button 
        onClick={onToggle}
        disabled={isLocked}
        className={`
          relative w-12 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shrink-0
          ${isOn ? 'bg-blue-600' : 'bg-slate-700'}
          ${isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        <motion.div 
          layout
          className="absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-md"
          animate={{ x: isOn ? 20 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
};

export default CookieSettings;