import React from 'react';
import { 
  Server, 
  Shield, 
  Database, 
  Workflow, 
  Cpu, 
  Lock, 
  Globe, 
  Zap,
  Code2,
  FileDigit,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

// --- Animations ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Platform: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        {/* Tech Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-10" />
        
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px]" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* --- Hero Section --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-24"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-cyan-400 mb-6">
              <Server size={14} /> Enterprise Infrastructure
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              The Operating System for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Biological Intelligence</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
              Built on a cloud-native, GPU-accelerated architecture designed to handle petabytes of genomic data with zero latency.
            </motion.p>
          </motion.div>

          {/* --- The Pipeline Visualization --- */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="mb-32"
          >
             <div className="text-center mb-12">
               <h2 className="text-2xl font-bold text-white">End-to-End Processing Pipeline</h2>
             </div>

             {/* Pipeline Flow */}
             <div className="relative grid md:grid-cols-4 gap-8">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-slate-800 via-cyan-900 to-slate-800 -z-10" />
                
                <PipelineStep 
                  step="01" 
                  title="Ingestion" 
                  icon={<Database />}
                  desc="High-throughput upload of FASTQ, BAM, and VCF files via secure S3 tunnels." 
                />
                <PipelineStep 
                  step="02" 
                  title="Normalization" 
                  icon={<FileDigit />}
                  desc="Automated quality control, trimming, and alignment to reference genomes (hg38)." 
                />
                <PipelineStep 
                  step="03" 
                  title="Neural Inference" 
                  icon={<Cpu />}
                  desc="Data is passed through transformer models running on NVIDIA H100 clusters." 
                />
                <PipelineStep 
                  step="04" 
                  title="Knowledge Graph" 
                  icon={<Globe />}
                  desc="Results are mapped to our semantic graph to identify novel biological relationships." 
                />
             </div>
          </motion.div>

          {/* --- Core Architecture Grid --- */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            
            {/* Security Block */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#0a0f1c]/80 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group"
            >
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Shield size={120} />
               </div>
               <div className="relative z-10">
                 <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-6 border border-green-500/20">
                   <Lock className="text-green-400" />
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-4">Zero-Trust Security</h3>
                 <p className="text-slate-400 mb-6">
                   Your data never leaves our encrypted enclave. We employ a zero-trust architecture with granular access controls and audit logging for every API call.
                 </p>
                 <ul className="space-y-3">
                   <CheckItem label="SOC 2 Type II Certified" />
                   <CheckItem label="HIPAA & GDPR Compliant" />
                   <CheckItem label="AES-256 Data Encryption" />
                 </ul>
               </div>
            </motion.div>

            {/* Scalability Block */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#0a0f1c]/80 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group"
            >
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Server size={120} />
               </div>
               <div className="relative z-10">
                 <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/20">
                   <Zap className="text-cyan-400" />
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-4">Elastic Scalability</h3>
                 <p className="text-slate-400 mb-6">
                   Built on Kubernetes, our platform auto-scales compute resources based on workload. Run 10 or 10,000 samples simultaneously without performance degradation.
                 </p>
                 <ul className="space-y-3">
                   <CheckItem label="Auto-scaling GPU Nodes" />
                   <CheckItem label="Multi-Region Availability" />
                   <CheckItem label="99.99% Uptime SLA" />
                 </ul>
               </div>
            </motion.div>

          </div>

          {/* --- Integration Section --- */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="border-t border-slate-800 pt-20"
          >
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-white mb-4">Seamless Integration</h2>
               <p className="text-slate-400">Connect BioAI to your existing data ecosystem.</p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <IntegrationCard name="Python SDK" icon={<Code2 />} />
                <IntegrationCard name="R Studio" icon={<FileDigit />} />
                <IntegrationCard name="Jupyter" icon={<Workflow />} />
                <IntegrationCard name="REST API" icon={<Globe />} />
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

const PipelineStep = ({ step, title, icon, desc }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative flex flex-col items-center text-center group"
  >
    <div className="w-16 h-16 bg-[#0a0f1c] border-2 border-slate-700 rounded-2xl flex items-center justify-center mb-6 z-10 group-hover:border-cyan-500 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300">
      <div className="text-slate-400 group-hover:text-cyan-400 transition-colors">
        {React.cloneElement(icon, { size: 28 })}
      </div>
    </div>
    <div className="text-xs font-bold text-slate-500 mb-2 font-mono">STEP {step}</div>
    <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed max-w-[200px]">{desc}</p>
  </motion.div>
);

const CheckItem = ({ label }: { label: string }) => (
  <li className="flex items-center gap-3 text-slate-300">
    <CheckCircle2 size={16} className="text-green-400" />
    {label}
  </li>
);

const IntegrationCard = ({ name, icon }: any) => (
  <div className="bg-[#0a0f1c]/50 border border-slate-800 p-6 rounded-xl flex items-center justify-center gap-3 hover:bg-[#0f1623] hover:border-cyan-500/30 transition-all cursor-pointer group">
    <div className="text-slate-500 group-hover:text-cyan-400 transition-colors">{icon}</div>
    <span className="font-bold text-slate-300 group-hover:text-white transition-colors">{name}</span>
  </div>
);

export default Platform;