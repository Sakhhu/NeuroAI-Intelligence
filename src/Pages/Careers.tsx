import React from 'react';
import { 
  Briefcase, 
  Globe, 
  ArrowRight, 
  MapPin, 
  Cpu,
  HeartPulse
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

const Careers: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        {/* Animated Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2], x: [-30, 30, -30], y: [-30, 30, -30] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[150px] will-change-transform" 
        />
        <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.3, 0.2], x: [30, -30, 30], y: [30, -30, 30] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[150px] will-change-transform" 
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
              We are Hiring
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Build the Future of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Computational Biology</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
              Join a world-class team of engineers, scientists, and researchers working at the intersection of AI and Genomics.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex justify-center gap-4">
              <a href="#open-roles" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-cyan-900/20 flex items-center gap-2">
                View Open Roles <ArrowRight size={18} />
              </a>
            </motion.div>
          </motion.div>

          {/* --- Culture/Benefits Grid --- */}
          <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
             className="grid md:grid-cols-3 gap-6 mb-32"
          >
             <BenefitCard 
               icon={<Cpu className="text-cyan-400" />}
               title="Cutting-Edge Tech"
               description="Work with the latest large language models (LLMs) and massive genomic datasets on our custom H100 clusters."
             />
             <BenefitCard 
               icon={<Globe className="text-purple-400" />}
               title="Remote-First"
               description="We hire the best talent regardless of location. Work from home, a co-working space, or the beach."
             />
             <BenefitCard 
               icon={<HeartPulse className="text-pink-400" />}
               title="Impactful Work"
               description="Your code doesn't just optimize ads. It helps cure diseases and unravel the mysteries of human DNA."
             />
          </motion.div>

          {/* --- Open Positions Section --- */}
          <section id="open-roles" className="max-w-5xl mx-auto">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="flex items-end justify-between mb-10 border-b border-slate-800 pb-4"
            >
               <div>
                 <h2 className="text-3xl font-bold text-white mb-1">Open Positions</h2>
                 <p className="text-slate-500">Come join our mission.</p>
               </div>
               <div className="text-sm text-cyan-400 font-medium">12 Roles Available</div>
            </motion.div>

            <div className="space-y-4">
              <DepartmentLabel label="Engineering" />
              <JobCard 
                title="Senior Full Stack Engineer"
                type="Full-time"
                location="Remote / NYC"
                tags={['React', 'Node.js', 'GraphQL']}
              />
              <JobCard 
                title="Machine Learning Infrastructure Engineer"
                type="Full-time"
                location="Remote / SF"
                tags={['Python', 'Kubernetes', 'PyTorch']}
              />
              <JobCard 
                title="Frontend Developer (Design Systems)"
                type="Full-time"
                location="Remote"
                tags={['TypeScript', 'Tailwind', 'Figma']}
              />

              <div className="mt-8"></div>
              <DepartmentLabel label="Research & Science" />
              <JobCard 
                title="Lead Bioinformatics Scientist"
                type="Full-time"
                location="Boston, MA"
                tags={['Genomics', 'NGS', 'Python']}
              />
              <JobCard 
                title="Computational Biologist"
                type="Contract"
                location="Remote"
                tags={['R', 'Data Analysis', 'Biology']}
              />
            </div>
            
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               className="mt-16 p-8 bg-slate-900/50 border border-slate-800 rounded-2xl text-center"
            >
               <h3 className="text-xl font-bold text-white mb-2">Don't see the right role?</h3>
               <p className="text-slate-400 mb-6">We are always looking for exceptional talent. Send us your CV.</p>
               <button className="text-cyan-400 font-medium hover:text-cyan-300 flex items-center justify-center gap-2 mx-auto">
                 <MailIcon /> Email Recruiting
               </button>
            </motion.div>

          </section>

        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

// --- Helper Components ---

const BenefitCard = ({ icon, title, description }: any) => (
  <motion.div 
    variants={fadeInUp}
    className="bg-[#0a0f1c]/50 border border-slate-800 p-8 rounded-2xl hover:bg-[#0f1623] hover:border-slate-700 transition-all group"
  >
    <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-slate-800">
      {React.cloneElement(icon, { size: 24 })}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const DepartmentLabel = ({ label }: { label: string }) => (
  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 mt-6 px-2">
    {label}
  </div>
);

// --- UPDATED JOB CARD WITH APPLY BUTTON ---
const JobCard = ({ title, type, location, tags }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.005, backgroundColor: 'rgba(15, 23, 42, 0.8)' }}
    className="bg-[#0a0f1c]/40 border border-slate-800 p-6 rounded-xl cursor-pointer transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6"
  >
    {/* Left Side: Info and Tags */}
    <div className="space-y-4 flex-1">
      <div>
        <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 mt-2">
          <span className="flex items-center gap-1"><Briefcase size={12} /> {type}</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> {location}</span>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {tags.map((tag: string, i: number) => (
          <span key={i} className="px-2.5 py-0.5 bg-slate-800/50 rounded-full text-[11px] text-slate-400 border border-slate-700/50 whitespace-nowrap">
            {tag}
          </span>
        ))}
      </div>
    </div>

    {/* Right Side: Apply Button */}
    <div className="flex shrink-0 md:self-center mt-2 md:mt-0">
      <button 
        onClick={(e) => { e.stopPropagation(); alert("Redirecting to application form..."); }}
        className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black text-sm font-bold rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20"
      >
        Apply Now 
        <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
      </button>
    </div>
  </motion.div>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
)

export default Careers;