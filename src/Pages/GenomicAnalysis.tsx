import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileCode, 
  Settings, 
  Play, 
  Activity, 
  Dna, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  BarChart3,
  FileDigit,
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

const GenomicAnalysis: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [analysisStatus, setAnalysisStatus] = useState<'idle' | 'processing' | 'complete'>('idle');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleFileUpload = () => {
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setSelectedFile("patient_sample_004.fastq");
    }, 1500);
  };

  const startAnalysis = () => {
    if (!selectedFile) return;
    setAnalysisStatus('processing');
    // Simulate processing time
    setTimeout(() => {
      setAnalysisStatus('complete');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-50%] right-[-20%] w-[100vw] h-[100vw] bg-[radial-gradient(circle,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"
        />
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px]" />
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
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-800/60 pb-8"
          >
            <div>
               <motion.div variants={fadeInUp} className="flex items-center gap-2 text-cyan-400 font-medium mb-2">
                 <Dna size={20} /> Genomic Analysis Suite
               </motion.div>
               <motion.h1 variants={fadeInUp} className="text-3xl md:text-5xl font-bold text-white">
                 Variant Calling & Annotation
               </motion.h1>
               <motion.p variants={fadeInUp} className="text-slate-400 mt-2 max-w-2xl">
                 Upload FASTQ/BAM files to identify somatic and germline variants using our AI-accelerated GATK pipeline.
               </motion.p>
            </div>
            
            <motion.div variants={fadeInUp} className="flex gap-3">
              <button className="px-4 py-2 bg-[#0a0f1c] border border-slate-700 rounded-lg hover:border-slate-500 transition-colors flex items-center gap-2 text-sm">
                <Activity size={16} /> View Usage
              </button>
              <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-colors flex items-center gap-2 text-sm shadow-lg shadow-cyan-900/20">
                <FileDigit size={16} /> New Project
              </button>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* --- Left Col: Configuration --- */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-6"
            >
              
              {/* Upload Area */}
              <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <UploadCloud className="text-cyan-400" /> Input Data
                </h2>

                <div 
                  onClick={handleFileUpload}
                  className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${selectedFile ? 'border-green-500/50 bg-green-500/5' : 'border-slate-700 hover:border-cyan-500/50 hover:bg-[#0f1623]'}`}
                >
                  {isUploading ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                      <p className="text-cyan-400 font-medium">Uploading Sequence Data...</p>
                    </div>
                  ) : selectedFile ? (
                     <div className="flex flex-col items-center gap-3">
                       <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">
                         <FileCode size={24} />
                       </div>
                       <div>
                         <p className="text-white font-medium text-lg">{selectedFile}</p>
                         <p className="text-slate-500 text-sm">12.4 GB • FASTQ Format</p>
                       </div>
                       <button className="text-xs text-red-400 hover:text-red-300 mt-2 hover:underline">Remove File</button>
                     </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 group-hover:text-cyan-400 transition-colors">
                        <UploadCloud size={24} />
                      </div>
                      <div>
                        <p className="text-white font-medium">Click to Upload or Drag & Drop</p>
                        <p className="text-slate-500 text-sm mt-1">Supports FASTQ, BAM, VCF (Max 50GB)</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pipeline Settings */}
              <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Settings className="text-purple-400" /> Configuration
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Reference Genome</label>
                    <select className="w-full bg-[#050912] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none appearance-none cursor-pointer hover:border-slate-600 transition-colors">
                      <option>GRCh38 (hg38) - Recommended</option>
                      <option>GRCh37 (hg19)</option>
                      <option>T2T-CHM13</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Analysis Pipeline</label>
                    <select className="w-full bg-[#050912] border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none appearance-none cursor-pointer hover:border-slate-600 transition-colors">
                      <option>BioAI DeepVariant (GPU Accelerated)</option>
                      <option>GATK 4.0 Best Practices</option>
                      <option>FreeBayes</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Target Region</label>
                     <div className="flex gap-4">
                       <label className="flex items-center gap-2 cursor-pointer">
                         <input type="radio" name="region" defaultChecked className="accent-cyan-500" />
                         <span className="text-sm">Whole Genome</span>
                       </label>
                       <label className="flex items-center gap-2 cursor-pointer">
                         <input type="radio" name="region" className="accent-cyan-500" />
                         <span className="text-sm">Exome Only</span>
                       </label>
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Output Format</label>
                     <div className="flex gap-2">
                        <span className="px-3 py-1 bg-cyan-900/30 border border-cyan-800 text-cyan-400 text-xs rounded">VCF</span>
                        <span className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-400 text-xs rounded">gVCF</span>
                        <span className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-400 text-xs rounded">BAM</span>
                     </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-800/50 pt-6 flex justify-end">
                  <button 
                    onClick={startAnalysis}
                    disabled={!selectedFile || analysisStatus === 'processing'}
                    className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
                      !selectedFile 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : analysisStatus === 'processing'
                        ? 'bg-yellow-600/20 text-yellow-500 border border-yellow-600/50 cursor-wait'
                        : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/20'
                    }`}
                  >
                    {analysisStatus === 'processing' ? (
                      <>Processing <Activity className="animate-pulse" size={18} /></>
                    ) : analysisStatus === 'complete' ? (
                      <>Run Again <Play size={18} /></>
                    ) : (
                      <>Run Analysis <Play size={18} fill="currentColor" /></>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* --- Right Col: Status & History --- */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="space-y-6"
            >
              
              {/* Real-time Status Card */}
              {analysisStatus !== 'idle' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-2xl p-6 border ${analysisStatus === 'complete' ? 'bg-green-900/10 border-green-800/50' : 'bg-yellow-900/10 border-yellow-800/50'}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className={`font-bold ${analysisStatus === 'complete' ? 'text-green-400' : 'text-yellow-400'}`}>
                      {analysisStatus === 'complete' ? 'Analysis Complete' : 'Processing Job'}
                    </h3>
                    {analysisStatus === 'complete' ? <CheckCircle2 size={20} className="text-green-500" /> : <Activity size={20} className="text-yellow-500 animate-spin" />}
                  </div>
                  
                  <div className="space-y-3">
                    <StatusStep label="Alignment (BWA-MEM)" status="complete" />
                    <StatusStep label="Deduplication" status="complete" />
                    <StatusStep label="Variant Calling" status={analysisStatus === 'complete' ? 'complete' : 'processing'} />
                    <StatusStep label="Annotation (ClinVar)" status={analysisStatus === 'complete' ? 'complete' : 'pending'} />
                  </div>

                  {analysisStatus === 'complete' && (
                    <motion.button 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full mt-4 bg-green-600 hover:bg-green-500 text-white font-bold py-2 rounded-lg flex items-center justify-center gap-2"
                    >
                      <Download size={16} /> Download VCF Report
                    </motion.button>
                  )}
                </motion.div>
              )}

              {/* Recent Jobs List */}
              <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <Clock size={18} className="text-slate-400" /> Recent Runs
                  </h3>
                  <span className="text-xs text-cyan-400 hover:underline cursor-pointer">View All</span>
                </div>

                <div className="space-y-4">
                  <JobRow name="Cohort_Study_A_003" date="2 hours ago" status="success" />
                  <JobRow name="BRCA1_Panel_Test" date="Yesterday" status="success" />
                  <JobRow name="Lung_Biopsy_seq2" date="2 days ago" status="failed" />
                  <JobRow name="Whole_Exome_v4" date="3 days ago" status="success" />
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                 <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                   <BarChart3 size={18} className="text-slate-400" /> Monthly Usage
                 </h3>
                 <div className="space-y-4">
                   <div>
                     <div className="flex justify-between text-xs mb-1">
                       <span className="text-slate-400">Compute Hours</span>
                       <span className="text-white">84 / 100 hrs</span>
                     </div>
                     <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-cyan-500 w-[84%] rounded-full" />
                     </div>
                   </div>
                   <div>
                     <div className="flex justify-between text-xs mb-1">
                       <span className="text-slate-400">Storage</span>
                       <span className="text-white">450 GB / 1 TB</span>
                     </div>
                     <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-500 w-[45%] rounded-full" />
                     </div>
                   </div>
                 </div>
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

const StatusStep = ({ label, status }: { label: string, status: 'pending' | 'processing' | 'complete' }) => (
  <div className="flex items-center gap-3">
    <div className={`w-2 h-2 rounded-full ${
      status === 'complete' ? 'bg-green-500' : 
      status === 'processing' ? 'bg-yellow-500 animate-pulse' : 
      'bg-slate-700'
    }`} />
    <span className={`text-sm ${
      status === 'complete' ? 'text-slate-300' : 
      status === 'processing' ? 'text-white font-medium' : 
      'text-slate-600'
    }`}>{label}</span>
  </div>
);

const JobRow = ({ name, date, status }: { name: string, date: string, status: 'success' | 'failed' }) => (
  <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-800/50 hover:border-slate-700 transition-colors cursor-pointer group">
    <div>
      <div className="text-sm font-medium text-slate-300 group-hover:text-cyan-400 transition-colors truncate w-32 md:w-auto">{name}</div>
      <div className="text-xs text-slate-500">{date}</div>
    </div>
    <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
      status === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
      'bg-red-500/10 text-red-400 border border-red-500/20'
    }`}>
      {status}
    </div>
  </div>
);

export default GenomicAnalysis;