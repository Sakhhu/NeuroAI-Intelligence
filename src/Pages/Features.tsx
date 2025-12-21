import React from 'react';
import { 
  Dna, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  Database, 
  Network,
  Share2,
  Lock,
  Cpu,
  ArrowRight,
  Code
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

const Features: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-50%] left-[-20%] w-[100vw] h-[100vw] bg-[radial-gradient(circle,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px]" 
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
              <Zap size={14} /> Unmatched Performance
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              The Engine for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Precision Medicine</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
              Explore the core technologies driving our platform. From GPU-accelerated variant calling to federated learning networks, we provide the infrastructure for next-gen discovery.
            </motion.p>
          </motion.div>

          {/* --- Feature Deep Dives --- */}
          
          {/* Feature 1: Genomics */}
          <FeatureSection 
            align="left"
            icon={<Dna size={32} className="text-cyan-400" />}
            title="GPU-Accelerated Genomics"
            desc="Process Whole Genome Sequencing (WGS) data 50x faster than traditional CPU pipelines. Our proprietary variant calling algorithm leverages NVIDIA H100 clusters to deliver clinical-grade accuracy in minutes, not days."
            points={[
              "99.99% SNP/Indel Accuracy",
              "Integrated GATK & DeepVariant Pipelines",
              "Automated CNV & SV Detection"
            ]}
            visual={
               <div className="relative w-full h-full bg-[#0a0f1c] rounded-2xl border border-slate-800 p-6 flex flex-col gap-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent" />
                  {/* Fake Code Block */}
                  <div className="font-mono text-xs text-slate-400 bg-[#02040a] p-4 rounded-lg border border-slate-800">
                    <div className="text-green-400">$ bioai run --pipeline wgs-accelerated</div>
                    <div className="mt-2 text-slate-500">Initializing CUDA streams... [OK]</div>
                    <div className="text-slate-500">Loading reference hg38... [OK]</div>
                    <div className="text-cyan-500">Processing chr1... 142,000 variants found</div>
                    <div className="text-cyan-500">Processing chr2... 138,000 variants found</div>
                    <div className="animate-pulse text-cyan-400 mt-2">_</div>
                  </div>
                  {/* Stats */}
                  <div className="flex gap-4">
                    <div className="flex-1 bg-slate-900 p-3 rounded-lg border border-slate-800">
                       <div className="text-xs text-slate-500">Speedup</div>
                       <div className="text-xl font-bold text-white">52x</div>
                    </div>
                    <div className="flex-1 bg-slate-900 p-3 rounded-lg border border-slate-800">
                       <div className="text-xs text-slate-500">Cost / Genome</div>
                       <div className="text-xl font-bold text-white">$4.20</div>
                    </div>
                  </div>
               </div>
            }
          />

          {/* Feature 2: Knowledge Graph */}
          <FeatureSection 
            align="right"
            icon={<BrainCircuit size={32} className="text-purple-400" />}
            title="Semantic Knowledge Graph"
            desc="Connect the dots between disparate data sources. Our AI continuously ingests PubMed, clinical trials, and patent databases to construct a living graph of biological entities, helping you generate novel hypotheses instantly."
            points={[
              "200M+ Connected Entities",
              "Real-time Literature Mining",
              "Automated Hypothesis Generation"
            ]}
            visual={
               <div className="relative w-full h-full bg-[#0a0f1c] rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)]" />
                  {/* Graph Visual */}
                  <div className="relative w-64 h-64">
                     <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="w-full h-full relative">
                        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-purple-500 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(168,85,247,0.5)] z-10" />
                        {[...Array(6)].map((_, i) => (
                           <div key={i} className="absolute w-3 h-3 bg-slate-600 rounded-full" style={{ top: `${Math.random()*100}%`, left: `${Math.random()*100}%` }} />
                        ))}
                        <svg className="absolute inset-0 w-full h-full text-slate-700/50">
                           <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="currentColor" />
                           <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="currentColor" />
                           <line x1="50%" y1="50%" x2="40%" y2="80%" stroke="currentColor" />
                        </svg>
                     </motion.div>
                  </div>
               </div>
            }
          />

          {/* Feature 3: Security */}
          <FeatureSection 
            align="left"
            icon={<ShieldCheck size={32} className="text-green-400" />}
            title="Federated Security"
            desc="Collaborate without compromising privacy. Our federated learning architecture allows you to train models on patient data across institutions without the raw data ever leaving the secure local environment."
            points={[
              "End-to-End Encryption (AES-256)",
              "Differential Privacy Guarantees",
              "HIPAA & GDPR Compliant Infrastructure"
            ]}
            visual={
               <div className="relative w-full h-full bg-[#0a0f1c] rounded-2xl border border-slate-800 p-8 flex items-center justify-center">
                  <div className="flex items-center gap-8">
                     <div className="w-20 h-24 bg-slate-900 border border-slate-700 rounded-lg flex flex-col items-center justify-center gap-2">
                        <Database size={20} className="text-slate-500" />
                        <div className="text-[10px] text-slate-500">Hospital A</div>
                     </div>
                     <div className="h-1 flex-1 bg-gradient-to-r from-slate-700 via-green-500 to-slate-700 relative">
                        <motion.div 
                           animate={{ x: [-20, 20, -20] }} 
                           transition={{ duration: 2, repeat: Infinity }}
                           className="absolute top-1/2 left-1/2 w-3 h-3 bg-green-400 rounded-full -translate-y-1/2 shadow-[0_0_10px_rgba(74,222,128,0.8)]" 
                        />
                     </div>
                     <div className="w-20 h-24 bg-slate-900 border border-slate-700 rounded-lg flex flex-col items-center justify-center gap-2">
                        <Database size={20} className="text-slate-500" />
                        <div className="text-[10px] text-slate-500">Hospital B</div>
                     </div>
                  </div>
                  <div className="absolute bottom-4 text-xs text-green-500 font-mono flex items-center gap-2">
                     <Lock size={12} /> Secure Tunnel Active
                  </div>
               </div>
            }
          />

          {/* --- Technical Specs Grid --- */}
          <div className="mt-32">
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-white mb-4">Built for Scale</h2>
               <p className="text-slate-400">Technical specifications for the modern enterprise.</p>
             </div>

             <div className="grid md:grid-cols-4 gap-6">
                <SpecCard icon={<Code />} title="API First" desc="REST & GraphQL endpoints for full programmatic control." />
                <SpecCard icon={<Network />} title="Cloud Agnostic" desc="Deploy on AWS, Azure, GCP, or On-Premise." />
                <SpecCard icon={<Cpu />} title="GPU Native" desc="Optimized for NVIDIA H100 and A100 tensor cores." />
                <SpecCard icon={<Share2 />} title="Open Standards" desc="Full support for GA4GH and FHIR standards." />
             </div>
          </div>

          {/* --- CTA --- */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="mt-32 bg-gradient-to-b from-[#0a0f1c] to-black border border-slate-800 rounded-3xl p-12 text-center"
          >
             <h2 className="text-3xl font-bold text-white mb-6">Ready to upgrade your research stack?</h2>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-black font-bold px-8 py-4 rounded-xl hover:bg-cyan-50 transition-all">
                   Start Free Trial
                </button>
                <button className="bg-transparent border border-slate-700 text-white font-bold px-8 py-4 rounded-xl hover:bg-slate-800 transition-all">
                   Read Documentation
                </button>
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

const FeatureSection = ({ align, icon, title, desc, points, visual }: any) => (
  <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={staggerContainer}
    className={`flex flex-col gap-12 items-center mb-32 ${align === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
  >
    {/* Text Content */}
    <div className="flex-1 space-y-6">
      <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-800">
        {icon}
      </div>
      <h2 className="text-3xl font-bold text-white">{title}</h2>
      <p className="text-slate-400 text-lg leading-relaxed">{desc}</p>
      
      <ul className="space-y-3 pt-4">
        {points.map((point: string, i: number) => (
          <li key={i} className="flex items-center gap-3 text-slate-300">
             <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
               <div className="w-2 h-2 rounded-full bg-cyan-400" />
             </div>
             {point}
          </li>
        ))}
      </ul>
    </div>

    {/* Visual Content */}
    <div className="flex-1 w-full aspect-square lg:aspect-video h-full min-h-[300px]">
       {visual}
    </div>
  </motion.div>
);

const SpecCard = ({ icon, title, desc }: any) => (
  <div className="bg-[#0a0f1c]/50 border border-slate-800 p-6 rounded-xl hover:border-cyan-500/30 transition-colors group">
    <div className="text-slate-500 mb-4 group-hover:text-cyan-400 transition-colors">{icon}</div>
    <h3 className="text-white font-bold mb-2">{title}</h3>
    <p className="text-sm text-slate-400">{desc}</p>
  </div>
);

export default Features;