import React, { useState } from 'react';
import { 
  Search, 
  BrainCircuit, 
  Share2, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  Network,
  Database,
  Filter,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

// --- Animations ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const ResearchIntelligence: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setIsSearching(true);
    setHasResults(false);
    
    // Simulate AI Processing
    setTimeout(() => {
      setIsSearching(false);
      setHasResults(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        {/* Animated Network Nodes */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* --- Page Header --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-purple-400 mb-6">
              <Sparkles size={14} /> AI Knowledge Engine
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6">
              Research <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Intelligence</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Ask complex biological questions. Our AI mines millions of papers, patents, and clinical trials to generate hypotheses and connect hidden insights.
            </motion.p>

            {/* --- Search Interface --- */}
            <motion.div variants={fadeInUp} className="max-w-3xl mx-auto relative z-20">
              <form onSubmit={handleSearch} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-[#0a0f1c] rounded-2xl p-2 flex items-center border border-slate-800 focus-within:border-slate-600 transition-colors">
                  <Search className={`ml-4 w-6 h-6 ${isSearching ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
                  <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="E.g., 'What are the emerging resistance mechanisms to KRAS G12C inhibitors?'" 
                    className="w-full bg-transparent border-none text-white px-4 py-4 focus:ring-0 focus:outline-none text-lg placeholder:text-slate-600"
                  />
                  <button 
                    type="submit"
                    disabled={isSearching || !query}
                    className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSearching ? 'Analyzing...' : 'Generate Insights'}
                    {!isSearching && <ArrowRight size={18} />}
                  </button>
                </div>
              </form>
              
              {/* Suggestion Chips */}
              {!hasResults && !isSearching && (
                <div className="flex flex-wrap justify-center gap-2 mt-4 text-sm">
                  <span className="text-slate-500">Try searching:</span>
                  {['Alzheimer\'s biomarkers', 'CRISPR off-target effects', 'mRNA vaccine stability', 'Protein folding AlphaFold'].map((tag, i) => (
                    <button 
                      key={i}
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1 bg-slate-900/50 border border-slate-800 rounded-full text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* --- Results Section (Conditional) --- */}
          {hasResults && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-3 gap-8"
            >
              {/* Left: AI Summary */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-[#0a0f1c]/80 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10">
                     <BrainCircuit size={100} />
                   </div>
                   
                   <div className="flex items-center gap-3 mb-6">
                     <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                       <Sparkles size={16} className="text-white" />
                     </div>
                     <h2 className="text-xl font-bold text-white">AI-Generated Synthesis</h2>
                   </div>

                   <div className="prose prose-invert prose-slate max-w-none">
                     <p className="text-slate-300 leading-relaxed">
                       Analysis of <strong>1,420</strong> recent publications suggests emerging resistance mechanisms involve novel secondary mutations in the switch-II pocket of KRAS, specifically Y96D and R68S. 
                     </p>
                     <p className="text-slate-300 leading-relaxed mt-4">
                       Furthermore, network analysis reveals a potential bypass signaling pathway via <strong>MET amplification</strong> and <strong>AURKA overexpression</strong>. Combination therapies targeting SHP2 have shown promise in preclinical models (Confidence: 94%).
                     </p>
                   </div>

                   <div className="mt-8 flex gap-4 border-t border-slate-800/50 pt-6">
                     <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700 transition-colors">
                       <Share2 size={16} /> Share Report
                     </button>
                     <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700 transition-colors">
                       <Download size={16} /> Export PDF
                     </button>
                   </div>
                </div>

                {/* Source Citations */}
                <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-2xl p-6">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <BookOpen size={18} className="text-cyan-400" /> Key Sources
                  </h3>
                  <div className="space-y-4">
                    <SourceCard 
                      title="Acquired Resistance to KRAS G12C Inhibition in Cancer"
                      journal="Nature Medicine"
                      year="2024"
                      citations={142}
                    />
                    <SourceCard 
                      title="Polyclonal mechanisms of resistance to sotorasib"
                      journal="New England Journal of Medicine"
                      year="2023"
                      citations={89}
                    />
                    <SourceCard 
                      title="SHP2 inhibition sensitizes KRAS-mutant cancers"
                      journal="Cell Discovery"
                      year="2024"
                      citations={56}
                    />
                  </div>
                </div>
              </div>

              {/* Right: Knowledge Graph Visualization */}
              <div className="lg:col-span-1">
                <div className="bg-[#0a0f1c] border border-slate-800 rounded-2xl p-6 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-white flex items-center gap-2">
                      <Network size={18} className="text-green-400" /> Concept Map
                    </h3>
                    <button className="p-2 hover:bg-slate-800 rounded-lg">
                      <Filter size={16} className="text-slate-500" />
                    </button>
                  </div>

                  {/* Pseudo Graph Visualization */}
                  <div className="flex-grow bg-[#050912] rounded-xl relative overflow-hidden min-h-[400px] border border-slate-800/50">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-full h-full">
                         {/* Central Node */}
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-purple-600/20 border border-purple-500 text-purple-200 rounded-full flex items-center justify-center text-xs font-bold z-10">
                           KRAS
                         </div>

                         {/* Connected Nodes */}
                         <GraphNode label="MET" x="20%" y="30%" color="border-cyan-500 bg-cyan-500/10 text-cyan-200" />
                         <GraphNode label="SHP2" x="80%" y="40%" color="border-green-500 bg-green-500/10 text-green-200" />
                         <GraphNode label="Y96D" x="30%" y="70%" color="border-red-500 bg-red-500/10 text-red-200" />
                         <GraphNode label="AURKA" x="70%" y="20%" color="border-yellow-500 bg-yellow-500/10 text-yellow-200" />

                         {/* Connecting Lines (SVG) */}
                         <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                           <line x1="50%" y1="50%" x2="20%" y2="30%" stroke="currentColor" strokeWidth="1" className="text-slate-500" />
                           <line x1="50%" y1="50%" x2="80%" y2="40%" stroke="currentColor" strokeWidth="1" className="text-slate-500" />
                           <line x1="50%" y1="50%" x2="30%" y2="70%" stroke="currentColor" strokeWidth="1" className="text-slate-500" />
                           <line x1="50%" y1="50%" x2="70%" y2="20%" stroke="currentColor" strokeWidth="1" className="text-slate-500" />
                         </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex gap-2 text-xs text-slate-500 justify-center">
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-purple-500"/> Target</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyan-500"/> Gene</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"/> Mutation</div>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* --- Recent Activity Section --- */}
          {!hasResults && !isSearching && (
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.3 }}
               className="mt-24"
            >
              <div className="flex items-center gap-2 mb-8 border-b border-slate-800 pb-4">
                 <Database className="text-slate-400" size={20} />
                 <h2 className="text-xl font-bold text-white">Recent Research Sessions</h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <HistoryCard 
                   query="p53 folding dynamics" 
                   date="2 hours ago" 
                   findings="124 Papers" 
                   type="Protein Structure"
                />
                <HistoryCard 
                   query="Glioblastoma immunotherapy targets" 
                   date="Yesterday" 
                   findings="56 Trials" 
                   type="Clinical"
                />
                <HistoryCard 
                   query="CRISPR-Cas9 vs Cas12a specificity" 
                   date="3 days ago" 
                   findings="89 Papers" 
                   type="Comparative"
                />
              </div>
            </motion.div>
          )}

        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

// --- Helper Components ---

const SourceCard = ({ title, journal, year, citations }: any) => (
  <div className="flex justify-between items-start p-4 bg-[#050912] rounded-xl border border-slate-800/50 hover:border-cyan-500/30 transition-colors cursor-pointer group">
    <div>
      <h4 className="font-medium text-slate-300 group-hover:text-cyan-400 transition-colors leading-tight mb-2">{title}</h4>
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-400">{journal}</span>
        <span>{year}</span>
      </div>
    </div>
    <div className="text-xs font-mono text-slate-500 whitespace-nowrap">
      Cited by {citations}
    </div>
  </div>
);

const GraphNode = ({ label, x, y, color }: any) => (
  <div 
    className={`absolute w-12 h-12 rounded-full border flex items-center justify-center text-[10px] font-bold z-10 shadow-lg backdrop-blur-sm ${color}`}
    style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
  >
    {label}
  </div>
);

const HistoryCard = ({ query, date, findings, type }: any) => (
  <div className="bg-[#0a0f1c]/40 border border-slate-800 rounded-xl p-6 hover:bg-[#0f1623] hover:border-slate-700 transition-all cursor-pointer group">
    <div className="flex justify-between items-start mb-4">
       <div className="p-2 bg-slate-900 rounded-lg text-purple-400 group-hover:text-cyan-400 transition-colors">
         <BrainCircuit size={20} />
       </div>
       <span className="text-xs text-slate-500">{date}</span>
    </div>
    <h3 className="font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{query}</h3>
    <div className="flex justify-between items-center text-xs text-slate-500 mt-4">
      <span>{findings}</span>
      <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">{type}</span>
    </div>
  </div>
);

export default ResearchIntelligence;