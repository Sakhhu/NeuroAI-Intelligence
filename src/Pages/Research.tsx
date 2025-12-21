import React from 'react';
import { 
  Microscope, 
  FileText, 
  FlaskConical, 
  Atom, 
  ArrowRight, 
  Share2, 
  Download,
  Users,
  Lightbulb,
  Award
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

const Research: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[120px]" 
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
              <FlaskConical size={14} /> BioAI Labs
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Decoding Life with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Generative Intelligence</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed mb-12">
              Our interdisciplinary team of scientists and machine learning engineers is pushing the boundaries of what's possible in biology. We are moving from reading the code of life to writing it.
            </motion.p>

            {/* Key Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-slate-800 py-8 max-w-4xl mx-auto">
              <StatItem value="50+" label="Publications" />
              <StatItem value="12" label="Patents Granted" />
              <StatItem value="3" label="Nobel Laureates (Advisors)" />
              <StatItem value="5M+" label="Proteins Folded" />
            </motion.div>
          </motion.div>

          {/* --- Core Research Areas --- */}
          <motion.section 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
             className="mb-32"
          >
             <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-white mb-4">Core Research Areas</h2>
               <p className="text-slate-400">Where biology meets foundation models.</p>
             </div>

             <div className="grid md:grid-cols-3 gap-8">
               <ResearchAreaCard 
                 icon={<Atom size={32} className="text-cyan-400" />}
                 title="Generative Protein Design"
                 desc="Using diffusion models to design de novo proteins with specific catalytic properties and binding affinities, bypassing millions of years of evolution."
               />
               <ResearchAreaCard 
                 icon={<Microscope size={32} className="text-purple-400" />}
                 title="Single-Cell Dynamics"
                 desc="Modeling the temporal trajectory of individual cells during differentiation and disease progression using large-scale transformer architectures."
               />
               <ResearchAreaCard 
                 icon={<Users size={32} className="text-green-400" />}
                 title="Population Genomics"
                 desc="Identifying causal variants in diverse populations by training on federated, privacy-preserving datasets from biobanks worldwide."
               />
             </div>
          </motion.section>

          {/* --- Featured Publication (Highlighted) --- */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-gradient-to-r from-[#0a0f1c] to-[#0f1623] border border-slate-800 rounded-3xl p-8 md:p-12 mb-24 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
             
             <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
               <div className="md:col-span-2">
                 <div className="text-cyan-400 font-bold text-sm tracking-wider uppercase mb-2">Latest Breakthrough</div>
                 <h2 className="text-3xl font-bold text-white mb-4">
                   "AlphaFold 3.0: Integrating Small Molecules and Nucleic Acids"
                 </h2>
                 <p className="text-slate-400 mb-6 leading-relaxed">
                   Published in <span className="text-white font-serif italic">Nature</span>, our latest paper demonstrates a unified model capable of predicting the structure of complexes including proteins, nucleic acids, small molecules, ions, and modified residues.
                 </p>
                 <div className="flex gap-4">
                   <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-cyan-50 transition-colors flex items-center gap-2">
                     <FileText size={18} /> Read Paper
                   </button>
                   <button className="border border-slate-700 text-white font-bold px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2">
                     <Download size={18} /> Download Data
                   </button>
                 </div>
               </div>
               
               {/* Visual Abstract Placeholder */}
               <div className="h-48 md:h-full bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
                 <div className="relative z-10 bg-black/50 backdrop-blur-sm p-4 rounded-lg border border-white/10 text-center">
                   <Award className="text-yellow-400 w-8 h-8 mx-auto mb-2" />
                   <div className="font-bold text-white">Editor's Choice</div>
                 </div>
               </div>
             </div>
          </motion.div>

          {/* --- Publications List --- */}
          <motion.section 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
          >
            <div className="flex items-center justify-between mb-10 border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <FileText className="text-slate-400" /> Selected Publications
              </h2>
              <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1">
                View All <ArrowRight size={14} />
              </button>
            </div>

            <div className="space-y-4">
               <PublicationRow 
                 title="Scalable Diffusion Models for De Novo Protein Generation"
                 journal="ICML 2024"
                 authors="Chen S, et al."
                 date="July 2024"
               />
               <PublicationRow 
                 title="Uncovering Non-Coding Variants in Autism Spectrum Disorder"
                 journal="Science"
                 authors="Weiss E, Rivera A, et al."
                 date="May 2024"
               />
               <PublicationRow 
                 title="Attention Mechanisms in Genomic Sequence Alignment"
                 journal="Bioinformatics"
                 authors="Kumar R, et al."
                 date="Feb 2024"
               />
               <PublicationRow 
                 title="Federated Learning for Rare Disease Diagnosis"
                 journal="Nature Medicine"
                 authors="Thorne J, et al."
                 date="Jan 2024"
               />
            </div>
          </motion.section>

          {/* --- Collaboration CTA --- */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="mt-24 text-center"
          >
             <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-full border border-slate-800 mb-6">
               <Lightbulb className="text-yellow-400" size={32} />
             </div>
             <h2 className="text-3xl font-bold text-white mb-4">Have a Research Proposal?</h2>
             <p className="text-slate-400 max-w-xl mx-auto mb-8">
               We offer grants and compute credits for academic labs working on high-impact problems in computational biology.
             </p>
             <button className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-cyan-900/20">
               Submit Proposal
             </button>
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

const StatItem = ({ value, label }: { value: string, label: string }) => (
  <div className="text-center">
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
  </div>
);

const ResearchAreaCard = ({ icon, title, desc }: any) => (
  <motion.div 
    variants={fadeInUp}
    className="bg-[#0a0f1c]/50 border border-slate-800 p-8 rounded-2xl hover:bg-[#0f1623] hover:border-slate-700 transition-all group"
  >
    <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 border border-slate-800 group-hover:border-cyan-500/30 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-slate-400 leading-relaxed">
      {desc}
    </p>
  </motion.div>
);

const PublicationRow = ({ title, journal, authors, date }: any) => (
  <motion.div 
    variants={fadeInUp}
    className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-[#0a0f1c]/30 border border-slate-800 rounded-xl hover:border-cyan-500/30 transition-all cursor-pointer"
  >
    <div className="mb-2 md:mb-0">
      <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-1">
        {title}
      </h3>
      <div className="text-sm text-slate-500">
        <span className="text-slate-300 font-medium">{authors}</span> • {journal}
      </div>
    </div>
    <div className="flex items-center justify-between md:justify-end gap-6 min-w-[140px]">
      <span className="text-sm text-slate-500">{date}</span>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
          <Download size={16} />
        </button>
        <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
          <Share2 size={16} />
        </button>
      </div>
    </div>
  </motion.div>
);

export default Research;