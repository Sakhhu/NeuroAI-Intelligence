import React, { useState } from 'react';
import { 
  Layers, 
  Dna, 
  ScanFace, 
  Activity, 
  Upload, 
  Play, 
  Maximize2, 
  Share2, 
  Database,
  FileJson,
  ImageIcon,
  Settings,
  ChevronRight,
  Brain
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

const MultiModalProcessing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'fusion' | 'spatial' | 'clinical'>('fusion');
  const [processingState, setProcessingState] = useState(0); // 0: Idle, 1: Processing, 2: Complete

  const handleRunFusion = () => {
    setProcessingState(1);
    setTimeout(() => setProcessingState(2), 3000);
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-yellow-600/10 rounded-full blur-[120px]" 
        />
         <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px]" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* --- Header --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-800/60 pb-8"
          >
            <div>
               <motion.div variants={fadeInUp} className="flex items-center gap-2 text-yellow-400 font-medium mb-2">
                 <Layers size={20} /> Unified Data Workspace
               </motion.div>
               <motion.h1 variants={fadeInUp} className="text-3xl md:text-5xl font-bold text-white">
                 Multi-modal Processing
               </motion.h1>
               <motion.p variants={fadeInUp} className="text-slate-400 mt-2 max-w-2xl">
                 Integrate genomics, proteomics, and medical imaging into a single high-dimensional model for holistic patient analysis.
               </motion.p>
            </div>
            
            <motion.div variants={fadeInUp} className="flex gap-3">
              <button className="px-4 py-2 bg-[#0a0f1c] border border-slate-700 rounded-lg hover:border-slate-500 transition-colors flex items-center gap-2 text-sm">
                <Settings size={16} /> Pipeline Config
              </button>
              <button className="px-4 py-2 bg-yellow-600 hover:bg-yellow-500 text-white font-bold rounded-lg transition-colors flex items-center gap-2 text-sm shadow-lg shadow-yellow-900/20">
                <Share2 size={16} /> Export Model
              </button>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* --- Left Column: Data Ingestion (4 cols) --- */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="bg-[#0a0f1c]/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Database size={18} className="text-slate-400" /> Data Sources
                </h2>
                
                <div className="space-y-4">
                  <DataSourceCard 
                    icon={<Dna size={20} className="text-cyan-400" />}
                    title="Genomic Data"
                    desc="WGS / RNA-Seq (FASTQ)"
                    status="ready"
                  />
                  <DataSourceCard 
                    icon={<Activity size={20} className="text-green-400" />}
                    title="Proteomics"
                    desc="Mass Spec Abundance (CSV)"
                    status="ready"
                  />
                  <DataSourceCard 
                    icon={<ScanFace size={20} className="text-purple-400" />}
                    title="Imaging"
                    desc="MRI / CT Scans (DICOM)"
                    status="empty"
                  />
                  <DataSourceCard 
                    icon={<FileJson size={20} className="text-yellow-400" />}
                    title="Clinical Records"
                    desc="EHR / FHIR Data"
                    status="ready"
                  />
                </div>

                <div className="mt-6 pt-6 border-t border-slate-800">
                  <button className="w-full py-3 border border-dashed border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2 text-sm">
                    <Upload size={16} /> Add New Modality
                  </button>
                </div>
              </div>

              {/* Fusion Controls */}
              <div className="bg-[#0a0f1c]/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                 <h2 className="text-lg font-bold text-white mb-4">Fusion Strategy</h2>
                 <div className="space-y-4">
                   <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                      <span className="text-sm text-slate-300">Method</span>
                      <select className="bg-transparent text-sm text-cyan-400 font-medium outline-none text-right cursor-pointer">
                        <option>Late Fusion (Ensemble)</option>
                        <option>Early Fusion (Concat)</option>
                        <option>Transformer Cross-Attn</option>
                      </select>
                   </div>
                   <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-800">
                      <span className="text-sm text-slate-300">Dimensionality</span>
                      <span className="text-sm text-slate-400">PCA + UMAP</span>
                   </div>
                   
                   <button 
                     onClick={handleRunFusion}
                     disabled={processingState === 1}
                     className="w-full mt-2 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
                   >
                     {processingState === 1 ? (
                       <>Processing <span className="animate-spin">⟳</span></>
                     ) : processingState === 2 ? (
                       <>Update Model <Play size={16} /></>
                     ) : (
                       <>Run Fusion <Play size={16} /></>
                     )}
                   </button>
                 </div>
              </div>
            </motion.div>

            {/* --- Center/Right: Visualization Workspace (8 cols) --- */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="lg:col-span-8 flex flex-col gap-6"
            >
              
              {/* Tab Navigation */}
              <div className="flex gap-2 p-1 bg-[#0a0f1c] border border-slate-800 rounded-xl w-fit">
                <TabButton active={activeTab === 'fusion'} onClick={() => setActiveTab('fusion')} label="Latent Space Fusion" icon={<Layers size={16} />} />
                <TabButton active={activeTab === 'spatial'} onClick={() => setActiveTab('spatial')} label="Spatial Transcriptomics" icon={<ImageIcon size={16} />} />
                <TabButton active={activeTab === 'clinical'} onClick={() => setActiveTab('clinical')} label="3D Structural" icon={<Brain size={16} />} />
              </div>

              {/* Main Visualizer Canvas */}
              <div className="flex-grow bg-[#050912] border border-slate-800 rounded-2xl relative overflow-hidden min-h-[500px] group">
                
                {/* Simulated Visual Content based on Tab */}
                <div className="absolute inset-0 flex items-center justify-center">
                   {activeTab === 'fusion' && (
                     <div className="relative w-full h-full p-8">
                        {/* Abstract Network Graph */}
                        <svg className="w-full h-full text-slate-700" viewBox="0 0 400 300">
                           {/* Connecting Lines */}
                           <motion.path 
                              d="M 50 150 Q 200 50 350 150" fill="none" stroke="url(#grad1)" strokeWidth="2"
                              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }}
                           />
                           <motion.path 
                              d="M 50 150 Q 200 250 350 150" fill="none" stroke="url(#grad1)" strokeWidth="2"
                              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.5 }}
                           />
                           <motion.line 
                              x1="50" y1="150" x2="350" y2="150" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" 
                              initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 1 }}
                           />
                           
                           <defs>
                             <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                               <stop offset="0%" stopColor="#0891b2" />
                               <stop offset="100%" stopColor="#ca8a04" />
                             </linearGradient>
                           </defs>

                           {/* Nodes */}
                           <circle cx="50" cy="150" r="8" className="fill-cyan-500" />
                           <circle cx="200" cy="50" r="6" className="fill-purple-500 opacity-50" />
                           <circle cx="200" cy="250" r="6" className="fill-green-500 opacity-50" />
                           <circle cx="350" cy="150" r="12" className="fill-yellow-500 animate-pulse" />
                        </svg>
                        
                        {/* Overlay Data Labels */}
                        <div className="absolute top-[40%] left-[10%] text-xs text-cyan-400 font-mono">Genomics Input</div>
                        <div className="absolute top-[40%] right-[10%] text-xs text-yellow-400 font-mono text-right">Fused Representation</div>
                        
                        {processingState === 2 && (
                          <motion.div 
                            initial={{ scale: 0 }} animate={{ scale: 1 }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900/80 backdrop-blur-md px-6 py-4 rounded-xl border border-yellow-500/30 text-center"
                          >
                             <div className="text-2xl font-bold text-white">0.94 AUC</div>
                             <div className="text-xs text-slate-400">Prediction Confidence</div>
                          </motion.div>
                        )}
                     </div>
                   )}

                   {activeTab === 'clinical' && (
                     <div className="relative w-full h-full flex items-center justify-center">
                        {/* Simulated 3D Brain/Protein */}
                        <div className="relative w-64 h-64 border border-slate-700/50 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                           <div className="absolute inset-4 border border-slate-700/50 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                           <div className="absolute inset-8 border border-slate-700/50 rounded-full animate-[spin_10s_linear_infinite]" />
                           <Brain size={120} className="text-slate-600 animate-pulse" />
                           
                           {/* Scanning Line */}
                           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent h-1/4 w-full top-1/4 animate-scan" />
                        </div>
                        <div className="absolute bottom-8 text-center">
                           <div className="text-white font-medium">Volumetric Analysis</div>
                           <div className="text-xs text-slate-500">Segmentation Layer Active</div>
                        </div>
                     </div>
                   )}
                </div>

                {/* Toolbar */}
                <div className="absolute bottom-6 right-6 flex gap-2">
                   <button className="p-2 bg-slate-900/80 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                      <Maximize2 size={18} />
                   </button>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-6">
                <MetricCard label="Feature Overlap" value="87%" sub="Cross-modal alignment" color="text-green-400" />
                <MetricCard label="Data Sparsity" value="12%" sub="Missing values imputed" color="text-yellow-400" />
                <MetricCard label="Inference Time" value="1.2s" sub="End-to-end latency" color="text-cyan-400" />
              </div>

            </motion.div>

          </div>
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

// --- Helper Components ---

const DataSourceCard = ({ icon, title, desc, status }: any) => (
  <div className="flex items-center gap-4 p-3 rounded-xl border border-slate-800 bg-[#050912] hover:bg-slate-900/50 transition-colors group cursor-pointer">
    <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 group-hover:border-slate-700">
      {icon}
    </div>
    <div className="flex-grow">
      <div className="text-sm font-bold text-slate-200">{title}</div>
      <div className="text-xs text-slate-500">{desc}</div>
    </div>
    <div>
      {status === 'ready' && <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />}
      {status === 'empty' && <div className="w-2 h-2 rounded-full bg-slate-700" />}
    </div>
  </div>
);

const TabButton = ({ active, onClick, label, icon }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
      active 
      ? 'bg-slate-800 text-white shadow-sm' 
      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
    }`}
  >
    {icon} {label}
  </button>
);

const MetricCard = ({ label, value, sub, color }: any) => (
  <div className="bg-[#0a0f1c]/50 border border-slate-800 p-4 rounded-xl">
    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{label}</div>
    <div className={`text-2xl font-bold ${color} mb-1`}>{value}</div>
    <div className="text-xs text-slate-600">{sub}</div>
  </div>
);

export default MultiModalProcessing;