import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  MessageSquare, 
  Globe, 
  Twitter, 
  Linkedin, 
  Github 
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

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSent(false), 3000); // Reset success message
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background (Reused for consistency) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2], x: [-50, 50, -50], y: [-20, 20, -20] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[20%] w-[40vw] h-[40vw] bg-indigo-600/20 rounded-full blur-[150px] will-change-transform" 
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.3, 0.2], x: [50, -50, 50], y: [20, -20, 20] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[150px] will-change-transform" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-cyan-400 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              We are Online 24/7
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Get in Touch with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">BioAI</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Have questions about our enterprise solutions? Our team of researchers and engineers is ready to help you accelerate your discovery.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column: Contact Info Cards */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-6"
            >
              <ContactCard 
                icon={<Mail className="text-cyan-400" size={24} />}
                title="Email Support"
                value="support@bioai.platform"
                subtext="Response time: < 2 hours"
              />
              <ContactCard 
                icon={<Phone className="text-purple-400" size={24} />}
                title="Enterprise Sales"
                value="+1 (555) 123-4567"
                subtext="Mon-Fri, 9am - 6pm EST"
              />
              <ContactCard 
                icon={<MapPin className="text-green-400" size={24} />}
                title="Global HQ"
                value="42 Science Park, Cambridge, MA"
                subtext="02142, United States"
              />

              {/* Social Links */}
              <motion.div variants={fadeInUp} className="pt-8">
                <h3 className="text-white font-medium mb-4">Connect on Social</h3>
                <div className="flex gap-4">
                  <SocialBtn icon={<Twitter size={20} />} />
                  <SocialBtn icon={<Linkedin size={20} />} />
                  <SocialBtn icon={<Github size={20} />} />
                  <SocialBtn icon={<Globe size={20} />} />
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: Glassmorphic Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Glow behind form */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-3xl blur-xl opacity-50" />
              
              <div className="relative bg-[#0a0f1c]/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <MessageSquare className="text-cyan-400" size={24} />
                  Send a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <InputGroup label="Full Name" name="name" placeholder="Mr. Prabhav Srivastava" value={formState.name} onChange={handleChange} />
                    <InputGroup label="Email Address" name="email" type="email" placeholder="Prabhav@Bio.ai" value={formState.email} onChange={handleChange} />
                  </div>
                  
                  <InputGroup label="Subject" name="subject" placeholder="Research Collaboration Inquiry" value={formState.subject} onChange={handleChange} />
                  
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Message</label>
                    <textarea 
                      name="message"
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell us about your research needs..."
                      className="w-full bg-[#050912] border border-slate-800 text-white rounded-xl p-4 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600 resize-none"
                    />
                  </div>

                  <button 
                    disabled={isSubmitting || isSent}
                    className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 relative overflow-hidden group ${isSent ? 'bg-green-600' : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500'}`}
                  >
                    {isSubmitting ? (
                       <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : isSent ? (
                       <>Message Sent Successfully <CheckCircle2 size={18} /></>
                    ) : (
                       <>Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                </form>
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

const ContactCard = ({ icon, title, value, subtext }: any) => (
  <motion.div 
    variants={fadeInUp}
    className="bg-[#0a0f1c]/50 border border-slate-800 hover:border-cyan-500/30 p-6 rounded-xl flex items-start gap-5 group transition-all duration-300 hover:-translate-y-1"
  >
    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <div className="text-white text-lg font-bold tracking-tight mb-1">{value}</div>
      <div className="text-slate-500 text-xs">{subtext}</div>
    </div>
  </motion.div>
);

const InputGroup = ({ label, name, type = "text", placeholder, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">{label}</label>
    <input 
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-[#050912] border border-slate-800 text-white rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
    />
  </div>
);

const SocialBtn = ({ icon }: any) => (
  <a href="#" className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-cyan-600 hover:border-cyan-500 transition-all duration-300">
    {icon}
  </a>
);

import { CheckCircle2 } from 'lucide-react';

export default Contact;