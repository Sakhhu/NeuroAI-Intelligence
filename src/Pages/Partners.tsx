import React from 'react';
import { 
  Globe2, 
  Cpu, 
  Handshake, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Network,
  Cloud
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

const Partners: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2], x: [50, -50, 50], y: [-20, 20, -20] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[20%] w-[50vw] h-[50vw] bg-indigo-600/10 rounded-full blur-[150px] will-change-transform" 
        />
        <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1], x: [-30, 30, -30], y: [30, -30, 30] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[10%] w-[40vw] h-[40vw] bg-cyan-500/10 rounded-full blur-[150px] will-change-transform" 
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
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Global Ecosystem
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Powering Discovery with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Industry Leaders</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
              We collaborate with the world's leading technology providers, research institutions, and healthcare organizations to deliver the next generation of bioinformatics.
            </motion.p>
          </motion.div>

          {/* --- Partner Tiers / Categories --- */}
          
          {/* Strategic Tech Partners */}
          <motion.section 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
             className="mb-24"
          >
            <div className="flex items-center gap-4 mb-10 border-b border-slate-800 pb-4">
              <Cpu className="text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Infrastructure & Technology</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <PartnerCard name="NVIDIA" sub="Compute Partner" type="nvidia" />
              <PartnerCard name="AWS Cloud" sub="Cloud Infrastructure" type="aws" />
              <PartnerCard name="Google Cloud" sub="AI Research" type="google" />
              <PartnerCard name="Microsoft Azure" sub="Enterprise Scale" type="azure" />
            </div>
          </motion.section>

          {/* Research Institutes */}
          <motion.section 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
             className="mb-24"
          >
            <div className="flex items-center gap-4 mb-10 border-b border-slate-800 pb-4">
              <Globe2 className="text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Research Consortia</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <PartnerCard name="Genomics Institute" sub="Data Sharing" type="genomics" />
              <PartnerCard name="Broad Institute" sub="Variant Analysis" type="broad" />
              <PartnerCard name="Global Biobank" sub="Population Health" type="biobank" />
            </div>
          </motion.section>

          {/* --- Why Partner With Us? --- */}
          <section className="bg-[#0a0f1c]/50 border border-slate-800 rounded-3xl p-8 md:p-16 mb-24 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
             
             <div className="text-center max-w-3xl mx-auto relative z-10">
               <h2 className="text-3xl font-bold text-white mb-12">Why Join the BioAI Ecosystem?</h2>
               
               <div className="grid md:grid-cols-3 gap-8 text-left">
                 <div className="space-y-4">
                   <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800">
                     <Network className="text-cyan-400" />
                   </div>
                   <h3 className="font-bold text-white">Early Access</h3>
                   <p className="text-sm text-slate-400">Get priority access to our latest models and alpha APIs before public release.</p>
                 </div>
                 <div className="space-y-4">
                   <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800">
                     <ShieldCheck className="text-green-400" />
                   </div>
                   <h3 className="font-bold text-white">Joint Security</h3>
                   <p className="text-sm text-slate-400">Collaborate on secure, federated learning protocols for sensitive patient data.</p>
                 </div>
                 <div className="space-y-4">
                   <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800">
                     <Zap className="text-yellow-400" />
                   </div>
                   <h3 className="font-bold text-white">Co-Marketing</h3>
                   <p className="text-sm text-slate-400">Showcase your solutions to our network of 200+ enterprise research institutions.</p>
                 </div>
               </div>
             </div>
          </section>

          {/* --- CTA Section --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/20">
               <Handshake className="text-white w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Become a Partner</h2>
            <p className="text-slate-400 mb-8 max-w-lg">
              Interested in integrating with BioAI or exploring a strategic alliance? Let's build the future of medicine together.
            </p>
            <button className="bg-white text-black font-bold px-8 py-4 rounded-xl hover:bg-cyan-50 transition-all flex items-center gap-2 group">
              Apply for Partnership 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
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

// --- Helper Component: Partner Card with Visual Logos ---
const PartnerCard = ({ name, sub, type }: { name: string, sub: string, type: string }) => {
  return (
    <motion.div 
      variants={fadeInUp}
      className="group bg-[#0a0f1c]/40 border border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center gap-4 hover:bg-[#0f1623] hover:border-cyan-500/30 transition-all duration-300 cursor-pointer h-48"
    >
      {/* Dynamic Logo Rendering */}
      <div className="h-16 w-16 mb-2 flex items-center justify-center transition-transform group-hover:scale-110">
        {type === 'nvidia' && (
          <svg viewBox="0 0 24 24" className="w-12 h-12 fill-green-500">
            <path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8-8-3.6-8-8zm13 0c0-2.8-2.2-5-5-5s-5 2.2-5 5 2.2 5 5 5 5-2.2 5-5z" opacity="0.5"/>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 14c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
          </svg>
        )}
        {type === 'aws' && (
          <div className="relative w-14 h-10">
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-orange-400 rounded-full transform rotate-3" />
            <div className="absolute top-0 left-2 text-xl font-bold text-white tracking-widest">AWS</div>
          </div>
        )}
        {type === 'google' && (
          <div className="flex gap-1">
             <div className="w-5 h-5 bg-blue-500 rounded-full" />
             <div className="w-5 h-5 bg-red-500 rounded-full" />
             <div className="w-5 h-5 bg-yellow-400 rounded-full" />
             <div className="w-5 h-5 bg-green-500 rounded-full" />
          </div>
        )}
        {type === 'azure' && (
          <div className="grid grid-cols-2 gap-1">
            <div className="w-5 h-5 bg-[#f25022]"></div>
            <div className="w-5 h-5 bg-[#7fba00]"></div>
            <div className="w-5 h-5 bg-[#00a4ef]"></div>
            <div className="w-5 h-5 bg-[#ffb900]"></div>
          </div>
        )}
        {/* Generic Research Icons */}
        {type === 'genomics' && <Globe2 className="w-12 h-12 text-cyan-400" />}
        {type === 'broad' && <Cpu className="w-12 h-12 text-purple-400" />}
        {type === 'biobank' && <Cloud className="w-12 h-12 text-blue-400" />}
      </div>

      <div className="text-center">
        <div className="font-bold text-slate-200 group-hover:text-white transition-colors text-lg">
           {name}
        </div>
        <div className="text-xs font-medium text-slate-500 uppercase tracking-wider group-hover:text-cyan-500/80 transition-colors mt-1">
          {sub}
        </div>
      </div>
    </motion.div>
  );
};

export default Partners;