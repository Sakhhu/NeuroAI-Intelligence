import React from 'react';
import { 
  Shield, 
  Lock, 
  Eye, 
  FileText, 
  Server, 
  Globe, 
  CheckCircle2,
  Download,
  Mail
} from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

// --- Animation Variants ---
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

// --- Background Component ---
const Background = () => (
  <div className="fixed inset-0 z-0 pointer-events-none bg-[#02040a] overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
    <div className="absolute top-[-20%] left-[20%] w-[50vw] h-[50vw] bg-emerald-900/10 rounded-full blur-[120px]" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-900/10 rounded-full blur-[120px]" />
  </div>
);

const PrivacyPolicy = () => {
  const lastUpdated = "December 14, 2024";

  return (
    <div className="min-h-screen text-slate-300 font-sans selection:bg-emerald-500 selection:text-white overflow-x-hidden flex flex-col">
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
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/20 border border-emerald-900/50 text-xs font-medium text-emerald-400 mx-auto">
              <Shield className="w-3 h-3" />
              Legal Documentation
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Privacy & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Data Protection</span>
            </motion.h1>

            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 text-sm text-slate-500">
              <span>Last Updated: {lastUpdated}</span>
              <span className="w-1 h-1 rounded-full bg-slate-700" />
              <button className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors">
                <Download className="w-3 h-3" /> Download PDF
              </button>
            </motion.div>
          </motion.div>
        </section>

        {/* --- Main Content --- */}
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[300px_1fr] gap-12 items-start">
          
          {/* Sidebar / Table of Contents (Sticky) */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block sticky top-32 p-6 rounded-xl border border-slate-800 bg-[#0a0f1c]/50 backdrop-blur-md"
          >
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-500" /> Contents
            </h3>
            <nav className="space-y-1">
              {['Introduction', 'Data Collection', 'Genomic Data', 'Data Usage', 'Security Measures', 'Your Rights'].map((item, i) => (
                <a 
                  key={i} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="block px-3 py-2 text-sm text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-all"
                >
                  {item}
                </a>
              ))}
            </nav>
            
            <div className="mt-8 pt-6 border-t border-slate-800">
              <div className="text-xs text-slate-500 mb-2">Need help?</div>
              <a href="mailto:privacy@bioai.com" className="flex items-center gap-2 text-sm font-medium text-white hover:text-emerald-400 transition-colors">
                <Mail className="w-4 h-4" /> privacy@bioai.com
              </a>
            </div>
          </motion.aside>

          {/* Policy Text Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            
            {/* 1. Introduction */}
            <PolicySection 
              id="introduction" 
              icon={<Globe className="w-6 h-6 text-cyan-400" />}
              title="1. Introduction"
            >
              <p>
                At BioAI, we are committed to advancing scientific discovery while maintaining the highest standards of data privacy and security. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our platform.
              </p>
              <p>
                We adhere to strict compliance standards including <strong className="text-white">GDPR, HIPAA, and SOC 2 Type II</strong>. By accessing our services, you consent to the data practices described in this policy.
              </p>
            </PolicySection>

            {/* 2. Data Collection */}
            <PolicySection 
              id="data-collection" 
              icon={<Eye className="w-6 h-6 text-purple-400" />}
              title="2. Data We Collect"
            >
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <DataCard 
                  title="Personal Information" 
                  items={['Name and email address', 'Institutional affiliation', 'Billing information', 'Account credentials']}
                />
                <DataCard 
                  title="Usage Data" 
                  items={['IP address & device info', 'Browser type & version', 'Pages visited & duration', 'Time zone settings']}
                />
              </div>
            </PolicySection>

            {/* 3. Genomic Data (Specific to Theme) */}
            <PolicySection 
              id="genomic-data" 
              icon={<Server className="w-6 h-6 text-emerald-400" />}
              title="3. Genomic & Research Data"
            >
              <p className="mb-4">
                Given the nature of our platform, we process sensitive biological data. We treat this data with the highest level of confidentiality:
              </p>
              <ul className="space-y-3 bg-[#0a0f1c] border border-slate-800 rounded-xl p-6">
                <li className="flex gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span><strong>Anonymization:</strong> All uploaded genomic datasets are automatically de-identified upon ingestion.</span>
                </li>
                <li className="flex gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span><strong>Isolation:</strong> Research data is stored in isolated containers, separate from user account metadata.</span>
                </li>
                <li className="flex gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span><strong>Ownership:</strong> You retain full intellectual property rights and ownership of any data you upload or analyze on our platform.</span>
                </li>
              </ul>
            </PolicySection>

            {/* 4. Security */}
            <PolicySection 
              id="security-measures" 
              icon={<Lock className="w-6 h-6 text-rose-400" />}
              title="4. Security Measures"
            >
              <p>
                We implement state-of-the-art security measures designed to protect your information:
              </p>
              <div className="mt-4 grid gap-3">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                  <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                  <span className="text-sm">End-to-end encryption (AES-256) for data at rest and in transit.</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                  <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                  <span className="text-sm">Multi-Factor Authentication (MFA) enforcement for all enterprise accounts.</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                  <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                  <span className="text-sm">Regular third-party penetration testing and vulnerability assessments.</span>
                </div>
              </div>
            </PolicySection>

            {/* 5. Footer Note */}
            <div className="pt-8 border-t border-slate-800 text-sm text-slate-500">
              <p>
                By using BioAI, you acknowledge that you have read and understood this Privacy Policy. 
                We reserve the right to update this policy at any time. Significant changes will be communicated via email.
              </p>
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

const PolicySection = ({ id, icon, title, children }: { id: string, icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <motion.section 
    id={id}
    variants={fadeInUp}
    className="scroll-mt-32"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
    <div className="text-slate-400 leading-relaxed text-lg space-y-4">
      {children}
    </div>
  </motion.section>
);

const DataCard = ({ title, items }: { title: string, items: string[] }) => (
  <div className="bg-[#0a0f1c] border border-slate-800 p-5 rounded-xl hover:border-emerald-500/30 transition-colors">
    <h3 className="text-white font-semibold mb-3">{title}</h3>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2 text-sm text-slate-500">
          <div className="w-1 h-1 rounded-full bg-emerald-500 mt-2 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default PrivacyPolicy;