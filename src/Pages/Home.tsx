import React, { useEffect, useState, useRef } from 'react';
import { 
  Dna, 
  BrainCircuit, 
  Database, 
  Layers, 
  ChevronRight, 
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Zap,
  Activity
} from 'lucide-react';
import { motion, useInView, useSpring } from 'framer-motion';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import { useNavigate } from 'react-router-dom';

// --- CSS for custom animations (Gradient Text & Shimmer) ---
const customStyles = `
  @keyframes gradient-x {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  .animate-gradient-x {
    background-size: 200% 200%;
    animation: gradient-x 15s ease infinite;
  }
  @keyframes shimmer {
    100% { transform: translateX(100%); }
  }
  .animate-shimmer {
    animation: shimmer 2s infinite;
  }
`;

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const floatAnimation = {
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// --- Counter Component ---
const Counter = ({ value, label, delay }: { value: string, label: string, delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Parse number and suffix (e.g., "50M+" -> 50 and "M+")
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  
  const springValue = useSpring(0, { duration: 2000, bounce: 0 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      springValue.set(numericValue);
    }
  }, [isInView, numericValue, springValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplayValue(Math.floor(latest));
    });
  }, [springValue]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl font-bold text-white mb-1 flex justify-center">
        {displayValue}{suffix}
      </div>
      <div className="text-sm text-slate-500">{label}</div>
    </motion.div>
  );
};

const Background = () => {
  const floatingIcons = [
    { Icon: Dna, delay: 0, x: '10%', y: '20%' },
    { Icon: Code2, delay: 0.5, x: '85%', y: '15%' },
    { Icon: Cpu, delay: 0.2, x: '15%', y: '80%' },
    { Icon: Globe, delay: 0.8, x: '80%', y: '75%' },
    { Icon: Zap, delay: 1.2, x: '50%', y: '50%' },
    { Icon: Activity, delay: 1.5, x: '90%', y: '40%' },
  ];

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#02040a] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.2, 0.3],
          x: [-50, 50, -50],
          y: [-20, 20, -20]
        }}

        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut",
          opacity: { duration: 1 }
        }}
        className="absolute top-[-10%] left-[20%] w-[40vw] h-[40vw] bg-blue-600/20 rounded-full blur-[120px] will-change-transform" 
      />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.3, 0.2],
          x: [50, -50, 50],
          y: [20, -20, 20]
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "easeInOut",
          opacity: { duration: 1 }
        }}
        className="absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[150px] will-change-transform" 
      />

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, delay, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute text-slate-800/30 will-change-transform"
          initial={{ x: 0, y: 0, opacity: 0 }}
          style={{ left: x, top: y }}
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 10, -10, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: delay 
          }}
        >
          <Icon size={48} strokeWidth={1} />
        </motion.div>
      ))}
    </div>
  );
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  // Removed scroll parallax hooks to prevent overlapping

  return (
    <>
      <style>{customStyles}</style>
      <div className="min-h-screen text-slate-300 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden flex flex-col">
        <Background />
        <div className="fixed top-0 left-0 right-0 z-50 w-full">
          <Navbar />
        </div>
        <main className="relative z-10 flex-grow pt-24">
          <section className="pt-12 pb-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative">
            
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8 relative z-20"
              // Removed style={{ y: y1 }} to fix overlap
            >
              <motion.div 
                variants={fadeInUp} 
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-md text-xs font-medium text-cyan-400 cursor-default"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                Next-Gen Bioinformatics
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                AI-Powered <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 animate-gradient-x">Bioinformatics</span> <br />
                & Research Intelligence
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg text-slate-400 max-w-xl leading-relaxed">
                Accelerate scientific discovery with our enterprise-grade platform. Harness the power of AI for genomics, proteomics, and multi-modal research intelligence.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <button 
                  onClick={() => navigate('/researchintelligence')}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-lg font-medium transition-all flex items-center gap-2 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  Access Platform
                  <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex items-center gap-6 text-xs text-slate-500 mt-8">
                 <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500"/> HIPAA Compliant</span>
                 <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-yellow-500"/> SOC 2 Certified</span>
                 <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-blue-500"/> GDPR Ready</span>
              </motion.div>
            </motion.div>

            {/* 3D Floating Dashboard Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 1, delay: 0.2, type: "spring" }}
              // Removed style={{ y: y2 }} to fix overlap
              className="relative perspective-1000 z-10 hidden lg:block"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
              
              <motion.div 
                variants={floatAnimation}
                animate="animate"
                className="relative bg-[#0a0f1c]/90 backdrop-blur-2xl border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden"
              >
                
                <motion.div 
                  animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.6)] z-20 pointer-events-none"
                />

                <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                  <div className="text-sm text-slate-400 font-medium">Live Analysis</div>
                  <div className="flex items-center gap-2 text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded-full border border-green-900/50">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Processing
                  </div>
                </div>
                
                <div className="h-40 w-full bg-[#050912] rounded-lg mb-6 relative overflow-hidden flex items-center justify-center border border-slate-800/50">
                   <svg viewBox="0 0 200 60" className="w-full h-full text-cyan-500/80 stroke-current fill-none stroke-2">
                      <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "loop", repeatDelay: 1 }}
                        d="M0,50 Q20,40 40,50 T80,30 T120,40 T160,20 T200,30" 
                      />
                   </svg>
                   <div className="absolute inset-0 bg-gradient-to-t from-[#050912] via-transparent to-transparent"></div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Variants", val: "12,847" },
                    { label: "Genes", val: "342" },
                    { label: "Pathways", val: "89" }
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                      className="bg-[#050912] p-3 rounded-lg border border-slate-800/50 transition-colors cursor-default"
                    >
                      <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                      <div className="text-xl font-bold text-white tracking-tight">{item.val}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </section>

          <section className="border-y border-slate-800/50 bg-[#0a0f1c]/50 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <Counter value="50M+" label="Sequences Analyzed" delay={0} />
              <Counter value="99%" label="Accuracy Rate" delay={0.1} />
              <Counter value="200+" label="Research Institutions" delay={0.2} />
              <Counter value="24/7" label="AI Processing" delay={0.3} />
            </div>
          </section>

          <section id="features" className="py-32 max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-cyan-400 font-semibold tracking-wider text-xs uppercase mb-4"
              >
                Platform Capabilities
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-bold text-white mb-6"
              >
                Enterprise-Grade Research Tools
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-slate-400 max-w-2xl mx-auto"
              >
                Comprehensive suite of AI-powered tools designed for modern bioinformatics research and scientific discovery.
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FeatureCard 
                icon={<Dna className="w-6 h-6 text-cyan-400" />}
                title="Genomic Analysis"
                description="Advanced genome sequencing analysis with AI-powered variant detection and annotation."
                points={['Whole genome sequencing', 'Variant calling & annotation', 'Population genetics']}
                delay={0}
              />
              <FeatureCard 
                icon={<BrainCircuit className="w-6 h-6 text-purple-400" />}
                title="Research Intelligence"
                description="AI-driven literature analysis and hypothesis generation for accelerated discovery."
                points={['Smart literature mining', 'Hypothesis generation', 'Cross-reference analysis']}
                delay={0.1}
              />
              <FeatureCard 
                icon={<Database className="w-6 h-6 text-green-400" />}
                title="Personalized Recommendation Engine"
                description="Real-time, context-aware health optimization suggestions."
                points={['Personalized insights driven by user context', 'Real-time adaptive health recommendations', 'Intelligent optimization across health data']}
                delay={0.2}
              />
              <FeatureCard 
                icon={<Layers className="w-6 h-6 text-yellow-400" />}
                title="Multi-modal Processing"
                description="Unified analysis of genomics, proteomics, and metabolomics data streams."
                points={['Omics integration', '3D structure analysis', 'Pathway mapping']}
                delay={0.3}
              />
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 mb-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#0a0f1c] to-[#02040a] border border-slate-800 p-12 md:p-24 text-center group"
            >
              
               <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
               <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                 transition={{ duration: 5, repeat: Infinity }}
                 className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" 
               />
               
               <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Research?</h2>
               <p className="relative z-10 text-slate-400 mb-10 max-w-xl mx-auto">
                 Join leading research institutions worldwide using BioAI Platform to accelerate scientific discovery.
               </p>
               
               <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-3 rounded-lg transition-all w-full md:w-auto hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
                  >
                    Start Free Trial
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-medium px-8 py-3 rounded-lg transition-all w-full md:w-auto border border-slate-700 hover:border-slate-500"
                  >
                    Schedule Demo
                  </motion.button>
               </div>
            </motion.div>
          </section>
        </main>
        <div className="relative z-10">
        <Footer /></div>
      </div>
    </>
  );
};

// --- Helper Components ---

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  points: string[];
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, points, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.02, backgroundColor: "rgba(10, 15, 28, 1)" }}
      className="group bg-[#0a0f1c] hover:bg-[#111827] border border-slate-800 hover:border-cyan-500/30 p-8 rounded-xl transition-all duration-300 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-slate-900/50 rounded-lg flex items-center justify-center mb-6 border border-slate-800 group-hover:scale-110 group-hover:border-cyan-500/50 transition-all duration-300 shadow-lg group-hover:shadow-cyan-500/20">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {description}
        </p>
        <ul className="space-y-2">
          {points.map((point, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-slate-500 group-hover:text-slate-300 transition-colors">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default Home;