import React from 'react';
import { 
  Users, 
  Target, 
  Award, 
  Globe2, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Twitter,
  Microscope,
  Code2,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

// --- Reusing Animation Variants for Consistency ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

// --- Reusing the Background Component (Simplified for this file) ---
const Background = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#02040a] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-cyan-600/10 rounded-full blur-[120px]" />
    </div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen text-slate-300 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden flex flex-col">
      <Background />
      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-24">
        
        {/* --- Hero Section --- */}
        <section className="pt-20 pb-20 max-w-4xl mx-auto px-6 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-cyan-400 mx-auto">
              <Sparkles className="w-3 h-3" />
              Our Story
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              Bridging the Gap Between <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Biology and Bytecode</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
              We are a collective of scientists, engineers, and dreamers dedicated to decoding the complexity of life through the precision of Artificial Intelligence.
            </motion.p>
          </motion.div>
        </section>

        {/* --- Stats / Impact Strip --- */}
        <section className="border-y border-slate-800/50 bg-[#0a0f1c]/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Founded", value: "2022" },
                { label: "Team Members", value: "45+" },
                { label: "Papers Published", value: "120+" },
                { label: "Data Processed", value: "4PB" }
              ].map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-cyan-500/80 font-medium uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Mission & Values --- */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              <p className="text-slate-400 leading-relaxed">
                Traditional bioinformatics is often bottlenecked by computational limits and siloed data. We built BioAI to shatter those barriers. 
              </p>
              <p className="text-slate-400 leading-relaxed">
                By integrating Large Language Models (LLMs) with high-throughput genomic data, we aren't just analyzing data faster; we are uncovering patterns that were previously invisible to the human eye.
              </p>
              
              <div className="pt-4 grid gap-4">
                {[
                  { icon: Target, title: "Precision", text: "Zero-tolerance for error in clinical data processing." },
                  { icon: Globe2, title: "Accessibility", text: "Democratizing access to high-end research tools." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                      <item.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{item.title}</h3>
                      <p className="text-slate-500 text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden group"
            >
              {/* Abstract Visual Representation of the Mission */}
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(6,182,212,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-shimmer" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="relative w-48 h-48">
                    <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]" />
                    <div className="absolute inset-4 border-2 border-indigo-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Microscope className="w-12 h-12 text-slate-600 group-hover:text-cyan-400 transition-colors duration-500" />
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- The Team --- */}
        <section className="py-24 bg-[#0a0f1c]/30">
          <div className="max-w-7xl mx-auto px-6">
             <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4">Meet the Builders</h2>
                <p className="text-slate-400">Architects of the next generation of biological research.</p>
             </div>

             <div className="grid md:grid-cols-3 gap-6">
                <TeamCard 
                  name="Dr. Elena Rostova"
                  role="Founder & CEO"
                  bio="Former lead researcher at GenTech. PhD in Computational Biology from MIT."
                  tags={['Strategy', 'Genomics']}
                  delay={0}
                />
                <TeamCard 
                  name="James Liu"
                  role="CTO"
                  bio="Ex-Google AI Principle Engineer. Specialist in Transformer models and distributed systems."
                  tags={['AI Architecture', 'Cloud']}
                  delay={0.2}
                />
                <TeamCard 
                  name="Sarah O'Connor"
                  role="Head of Bioinformatics"
                  bio="15 years experience in clinical sequencing and variant interpretation."
                  tags={['Oncology', 'Data Science']}
                  delay={0.4}
                />
             </div>
          </div>
        </section>

        {/* --- CTA Section --- */}
        <section className="py-24 max-w-4xl mx-auto px-6 text-center">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-12 rounded-2xl relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
             
             <h2 className="text-3xl font-bold text-white mb-6 relative z-10">Join the Revolution</h2>
             <p className="text-slate-400 mb-8 relative z-10">
               We are always looking for brilliant minds to join our mission. Engineers, biologists, and data scientists—let's build the future together.
             </p>
             
             <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
               <button className="bg-white text-slate-950 font-bold px-8 py-3 rounded-lg hover:bg-cyan-50 transition-colors flex items-center justify-center gap-2">
                 View Open Positions <ArrowRight className="w-4 h-4" />
               </button>
               <button className="px-8 py-3 rounded-lg text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors">
                 Contact Team
               </button>
             </div>
          </motion.div>
        </section>

      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

// --- Helper Components ---

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  tags: string[];
  delay: number;
}

const TeamCard: React.FC<TeamCardProps> = ({ name, role, bio, tags, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
      className="group bg-[#02040a] border border-slate-800 hover:border-cyan-500/30 p-6 rounded-xl transition-all duration-300 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/0 to-slate-800/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-start justify-between mb-4">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-slate-500 border border-slate-700 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-all">
          <Users className="w-8 h-8" />
        </div>
        <div className="flex gap-2">
          <Linkedin className="w-4 h-4 text-slate-600 hover:text-white cursor-pointer transition-colors" />
          <Twitter className="w-4 h-4 text-slate-600 hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
      <p className="text-cyan-400 text-sm font-medium mb-4">{role}</p>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        {bio}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span key={i} className="px-2 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-400 group-hover:border-slate-700 transition-colors">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default About;