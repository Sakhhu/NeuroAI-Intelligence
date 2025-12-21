import React from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  User, 
  Tag,
  Search,
  ChevronRight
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

const Blog: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2], x: [-50, 50, -50], y: [-20, 20, -20] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] right-[0%] w-[60vw] h-[60vw] bg-indigo-600/10 rounded-full blur-[180px] will-change-transform" 
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1], x: [50, -50, 50], y: [20, -20, 20] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[150px] will-change-transform" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* --- Header Section --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-cyan-400 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Insights & Updates
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Latest from the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">BioAI Lab</span>
            </motion.h1>
            
            <motion.div variants={fadeInUp} className="max-w-xl mx-auto relative">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
               <input 
                 type="text" 
                 placeholder="Search articles, topics, or authors..." 
                 className="w-full bg-[#0a0f1c]/50 border border-slate-800 rounded-full py-4 pl-12 pr-6 text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-600"
               />
            </motion.div>
          </motion.div>

          {/* --- Featured Article --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24 group cursor-pointer"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#0a0f1c] border border-slate-800 grid md:grid-cols-2 hover:border-cyan-500/30 transition-all duration-500">
               
               {/* Image Side */}
               <div className="relative h-64 md:h-auto overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/40 to-blue-900/40 mix-blend-overlay z-10" />
                 {/* Placeholder for actual image */}
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700" />
               </div>

               {/* Content Side */}
               <div className="p-8 md:p-12 flex flex-col justify-center relative">
                 <div className="flex items-center gap-4 mb-6">
                   <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-bold uppercase tracking-wider">Featured</span>
                   <div className="flex items-center gap-2 text-xs text-slate-500">
                     <Calendar size={14} /> Dec 15, 2025
                   </div>
                 </div>
                 
                 <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                   The Future of Genomic Sequencing with Large Language Models
                 </h2>
                 <p className="text-slate-400 mb-8 line-clamp-3 leading-relaxed">
                   How we are utilizing transformer architectures to predict protein folding structures with 99.9% accuracy, revolutionizing drug discovery timelines.
                 </p>
                 
                 <div className="flex items-center justify-between mt-auto">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                       <User size={18} className="text-slate-400" />
                     </div>
                     <div>
                       <div className="text-sm font-medium text-white">Dr. Sarah Chen</div>
                       <div className="text-xs text-slate-500">Head of AI Research</div>
                     </div>
                   </div>
                   <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-500 group-hover:text-black transition-all">
                     <ArrowRight size={18} />
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>

          {/* --- Filters (Optional visual element) --- */}
          <div className="flex flex-wrap gap-2 mb-12">
            {['All', 'Genomics', 'Machine Learning', 'Case Studies', 'Company News'].map((cat, i) => (
              <button key={i} className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${i===0 ? 'bg-cyan-600 border-cyan-500 text-white' : 'bg-[#0a0f1c] border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* --- Post Grid --- */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            <BlogCard 
              image="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2000&auto=format&fit=crop"
              category="Machine Learning"
              title="Accelerating Variant Detection"
              excerpt="New algorithms reduce processing time by 40% while maintaining clinical-grade accuracy."
              author="Alex Rivera"
              date="Dec 10, 2025"
              readTime="5 min read"
            />
            <BlogCard 
              image="https://images.unsplash.com/photo-1530210124550-912dc1381cb8?q=80&w=2070&auto=format&fit=crop"
              category="Case Studies"
              title="Rare Disease Diagnosis: A Case Study"
              excerpt="How BioAI Platform helped identify a novel mutation in a pediatric cardiology case."
              author="Dr. Emily Weiss"
              date="Nov 28, 2025"
              readTime="8 min read"
            />
            <BlogCard 
              image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
              category="Company News"
              title="BioAI Raises Series B Funding"
              excerpt="We are thrilled to announce $50M in new funding to expand our research capabilities."
              author="James Thorne"
              date="Nov 15, 2025"
              readTime="3 min read"
            />
            <BlogCard 
               image="https://images.unsplash.com/photo-1581093458791-9f302e6d8359?q=80&w=2070&auto=format&fit=crop"
               category="Genomics"
               title="Understanding CRISPR Off-target Effects"
               excerpt="Using deep learning to predict and mitigate unwanted edits in gene therapy."
               author="Dr. Sarah Chen"
               date="Oct 30, 2025"
               readTime="12 min read"
            />
             <BlogCard 
               image="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop"
               category="Security"
               title="Securing Genomic Data in the Cloud"
               excerpt="Our approach to SOC 2 compliance and end-to-end encryption for sensitive patient data."
               author="Michael Ross"
               date="Oct 12, 2025"
               readTime="6 min read"
            />
             <BlogCard 
               image="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop"
               category="Data Science"
               title="The Rise of Multi-omics Integration"
               excerpt="Combining proteomics and metabolomics for a holistic view of human health."
               author="Alex Rivera"
               date="Sep 28, 2025"
               readTime="7 min read"
            />
          </div>

          {/* --- Newsletter CTA --- */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="bg-gradient-to-r from-slate-900 to-[#0a0f1c] border border-slate-800 rounded-3xl p-12 text-center relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
             
             <h2 className="text-3xl font-bold text-white mb-4 relative z-10">Stay at the forefront of Bio-Tech</h2>
             <p className="text-slate-400 mb-8 max-w-lg mx-auto relative z-10">
               Get the latest research summaries, product updates, and industry insights delivered to your inbox.
             </p>
             
             <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative z-10">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="flex-1 bg-[#02040a] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
               />
               <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-cyan-50 transition-colors">
                 Subscribe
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

// --- Helper Component: Blog Card ---
const BlogCard = ({ image, category, title, excerpt, author, date, readTime }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className="group flex flex-col h-full bg-[#0a0f1c]/40 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300"
  >
    {/* Image */}
    <div className="h-48 overflow-hidden relative">
      <div className="absolute inset-0 bg-slate-900/20 z-10 group-hover:bg-transparent transition-colors" />
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute top-4 left-4 z-20">
        <span className="px-2 py-1 bg-black/60 backdrop-blur-md text-cyan-400 text-[10px] font-bold uppercase tracking-wider rounded border border-slate-700">
          {category}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 flex-grow flex flex-col">
      <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
        <span className="flex items-center gap-1"><Calendar size={12} /> {date}</span>
        <span className="flex items-center gap-1"><Clock size={12} /> {readTime}</span>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
        {excerpt}
      </p>
      
      <div className="flex items-center gap-2 pt-4 border-t border-slate-800/50 mt-auto">
        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
          {author.charAt(0)}
        </div>
        <span className="text-xs font-medium text-slate-300">{author}</span>
        <ChevronRight size={14} className="ml-auto text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  </motion.div>
);

export default Blog;