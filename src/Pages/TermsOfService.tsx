import React from 'react';
import { 
  Scale, 
  FileWarning, 
  AlertTriangle, 
  CheckSquare, 
  Ban, 
  CreditCard, 
  HelpCircle,
  Gavel,
  ScrollText,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

// --- Shared Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// --- Background Component (Home Theme: Cyan/Blue) ---
const Background = () => (
  <div className="fixed inset-0 z-0 pointer-events-none bg-[#02040a] overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
    <div className="absolute top-[-20%] right-[30%] w-[60vw] h-[60vw] bg-cyan-600/10 rounded-full blur-[120px]" />
    <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-600/10 rounded-full blur-[120px]" />
  </div>
);

const TermsOfService = () => {
  const lastUpdated = "December 14, 2024";

  return (
    <div className="min-h-screen text-slate-300 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden flex flex-col">
      <Background />
      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-28 pb-20">
        
        {/* --- Header Section --- */}
        <section className="max-w-4xl mx-auto px-6 mb-16 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-cyan-400 mx-auto">
              <Scale className="w-3 h-3" />
              Legal Agreements
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Terms of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Service & Usage</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Please read these terms carefully before using the BioAI platform. These terms govern your access to our genomic analysis tools and AI research capabilities.
            </motion.p>
          </motion.div>
        </section>

        {/* --- Main Content --- */}
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[300px_1fr] gap-12 items-start">
          
          {/* Sidebar / Navigation */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block sticky top-32 p-6 rounded-xl border border-slate-800 bg-[#0a0f1c]/50 backdrop-blur-md"
          >
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-cyan-500" /> Sections
            </h3>
            <nav className="space-y-1">
              {[
                'Acceptance of Terms',
                'AI Disclaimer',
                'User Responsibilities',
                'Intellectual Property',
                'Payment Terms',
                'Termination'
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  className="block px-3 py-2 text-sm text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-all"
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              Version 2.4 • Effective {lastUpdated}
            </div>
          </motion.aside>

          {/* Terms Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            
            {/* 1. Acceptance */}
            <TermSection 
              id="acceptance-of-terms" 
              icon={<CheckSquare className="w-6 h-6 text-cyan-400" />} 
              title="1. Acceptance of Terms"
            >
              <p>
                By creating an account or accessing BioAI ("the Platform"), you agree to be legally bound by these Terms of Service. If you are using the Platform on behalf of an organization (e.g., a university or pharmaceutical company), you represent that you have the authority to bind that organization to these terms.
              </p>
            </TermSection>

            {/* 2. AI & Medical Disclaimer (RE-STYLED TO BLUE/CYAN THEME) */}
            <TermSection 
              id="ai-disclaimer" 
              icon={<AlertTriangle className="w-6 h-6 text-blue-400" />} 
              title="2. AI & Medical Disclaimer"
            >
              <div className="bg-[#0f172a] border border-blue-900/50 rounded-xl p-6 mb-4 relative overflow-hidden group">
                 {/* Decorative glow for the alert box */}
                 <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-600" />
                 <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
                 
                 <h4 className="text-cyan-400 font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                    <FileWarning className="w-4 h-4" /> Research Use Only
                 </h4>
                 <p className="text-slate-300 text-sm leading-relaxed relative z-10">
                    BioAI is a research tool designed to assist in data analysis. <strong>It is not a medical device.</strong> The outputs generated by our AI models should not be used for direct clinical diagnosis, treatment decisions, or patient management without independent verification by qualified healthcare professionals.
                 </p>
              </div>
              <p>
                You acknowledge that AI models can produce "hallucinations" or factually incorrect outputs. You agree to independently verify any AI-generated hypothesis before publishing research or making critical decisions based on such data.
              </p>
            </TermSection>

            {/* 3. User Responsibilities */}
            <TermSection 
              id="user-responsibilities" 
              icon={<ShieldCheck className="w-6 h-6 text-indigo-400" />} 
              title="3. Prohibited Activities"
            >
              <p className="mb-4">To maintain the integrity of our scientific infrastructure, you agree not to:</p>
              <ul className="grid gap-3">
                <ListItem text="Reverse engineer, decompile, or attempt to extract the source code or model weights of our AI." />
                <ListItem text="Use the platform to develop a competing foundation model." />
                <ListItem text="Upload unanonymized patient data (PHI) without a Business Associate Agreement (BAA) in place." />
                <ListItem text="Perform automated scraping or load testing that degrades service performance." />
              </ul>
            </TermSection>

            {/* 4. IP Rights */}
            <TermSection 
              id="intellectual-property" 
              icon={<Gavel className="w-6 h-6 text-purple-400" />} 
              title="4. Intellectual Property"
            >
              <div className="grid md:grid-cols-2 gap-4">
                 <div className="bg-[#0a0f1c] p-5 rounded-lg border border-slate-800 hover:border-cyan-500/30 transition-colors">
                    <div className="font-semibold text-white mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-500" /> Your Data
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">You retain full ownership of all datasets, genomic sequences, and research inputs you upload. We claim no IP rights over your scientific discoveries.</p>
                 </div>
                 <div className="bg-[#0a0f1c] p-5 rounded-lg border border-slate-800 hover:border-indigo-500/30 transition-colors">
                    <div className="font-semibold text-white mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" /> Our Platform
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">BioAI retains ownership of the underlying software, AI algorithms, interface designs, and usage analytics data.</p>
                 </div>
              </div>
            </TermSection>

            {/* 5. Payment */}
            <TermSection 
              id="payment-terms" 
              icon={<CreditCard className="w-6 h-6 text-emerald-400" />} 
              title="5. Subscription & Payment"
            >
              <p>
                Services are billed on a subscription basis (Monthly or Annually). Compute credits for heavy AI processing (e.g., Whole Genome Alignment) are billed separately based on usage. 
              </p>
              <p className="mt-2 text-sm text-slate-500 bg-slate-900/50 p-3 rounded border border-slate-800/50 inline-block">
                Refunds are only issued for service downtime exceeding 99.9% SLA commitments, calculated on a pro-rata basis.
              </p>
            </TermSection>

             {/* 6. Termination */}
             <TermSection 
              id="termination" 
              icon={<Ban className="w-6 h-6 text-rose-400" />} 
              title="6. Termination"
            >
              <p>
                We reserve the right to suspend or terminate accounts that violate these terms, specifically regarding the upload of malicious bio-data or violation of API rate limits.
              </p>
            </TermSection>

          </motion.div>
        </div>

        {/* --- Contact Footer --- */}
        <section className="max-w-7xl mx-auto px-6 mt-20">
            <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10">
                    <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                        <HelpCircle className="w-5 h-5 text-cyan-400" />
                        Questions about our Terms?
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">Our legal team is available to clarify enterprise agreements.</p>
                </div>
                <button className="relative z-10 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-cyan-500/50 px-6 py-2 rounded-lg font-medium transition-all">
                    Contact Legal Team
                </button>
            </div>
        </section>

      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

// --- Helper Components ---

const TermSection = ({ id, icon, title, children }: { id: string, icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <motion.section 
    id={id}
    variants={fadeInUp}
    className="scroll-mt-32 border-b border-slate-800/50 pb-12 last:border-0"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
        {icon}
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
    </div>
    <div className="text-slate-400 leading-relaxed space-y-4">
      {children}
    </div>
  </motion.section>
);

const ListItem = ({ text }: { text: string }) => (
  <li className="flex gap-3 text-sm text-slate-400 group">
    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0 group-hover:shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all" />
    <span className="group-hover:text-slate-300 transition-colors">{text}</span>
  </li>
);

export default TermsOfService;