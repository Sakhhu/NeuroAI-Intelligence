import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  FileKey, 
  Server, 
  Eye, 
  Globe, 
  CheckCircle2, 
  FileText,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

// --- Animations ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const SecurityCompliance: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-green-900/10 to-transparent blur-[100px]" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* --- Header Section --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/20 border border-green-800 text-xs font-medium text-green-400 mb-6">
              <ShieldCheck size={14} /> Trust Center
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Security, Privacy, and <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500">Global Compliance</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
              BioAI Platform is architected with a "Security First" methodology. We adhere to the strictest global standards to ensure the integrity, confidentiality, and availability of genomic data.
            </motion.p>
          </motion.div>

          {/* --- Core Security Pillars --- */}
          <motion.section 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
             className="grid md:grid-cols-3 gap-6 mb-24"
          >
             <InfoCard 
               icon={<Lock className="text-green-400" />}
               title="Encryption Everywhere"
               description="All data is encrypted at rest using AES-256 algorithms and in transit via TLS 1.3. Your research data is never exposed in plain text."
             />
             <InfoCard 
               icon={<Eye className="text-cyan-400" />}
               title="Zero-Trust Access"
               description="We utilize strict Role-Based Access Control (RBAC) and Multi-Factor Authentication (MFA) to ensure only authorized personnel access sensitive datasets."
             />
             <InfoCard 
               icon={<Server className="text-purple-400" />}
               title="Data Sovereignty"
               description="Select your data residency region (US, EU, APAC) to comply with local data protection laws. Data never leaves your chosen jurisdiction."
             />
          </motion.section>

          {/* --- Detailed Architecture Section --- */}
          <div className="grid lg:grid-cols-3 gap-12 mb-24">
            
            {/* Left: Text Content */}
            <div className="lg:col-span-2 space-y-12">
              
              <section>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <FileKey size={24} className="text-slate-500" /> 
                  Compliance Certifications
                </h2>
                <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="space-y-6">
                    <ComplianceRow 
                      title="HIPAA Compliant" 
                      desc="We adhere to the Health Insurance Portability and Accountability Act standards for safeguarding Protected Health Information (PHI)."
                    />
                    <div className="h-px bg-slate-800/50" />
                    <ComplianceRow 
                      title="GDPR Ready" 
                      desc="Fully compliant with the General Data Protection Regulation for data subjects within the European Union, including Right to Erasure."
                    />
                    <div className="h-px bg-slate-800/50" />
                    <ComplianceRow 
                      title="SOC 2 Type II" 
                      desc="Audited annually by independent third-party firms to verify our security, availability, and confidentiality controls."
                    />
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <AlertTriangle size={24} className="text-slate-500" /> 
                  Vulnerability Management
                </h2>
                <div className="prose prose-invert text-slate-400 max-w-none">
                  <p>
                    Our security team conducts continuous automated scanning and quarterly manual penetration testing. We maintain a Bug Bounty program to incentivize responsible disclosure of vulnerabilities.
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mt-4 marker:text-cyan-500">
                    <li>Static Application Security Testing (SAST) in CI/CD pipelines.</li>
                    <li>Dynamic Application Security Testing (DAST) on staging environments.</li>
                    <li>Container scanning for Docker image vulnerabilities (CVEs).</li>
                    <li>Real-time intrusion detection systems (IDS) on all infrastructure.</li>
                  </ul>
                </div>
              </section>

              <section>
                 <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <RefreshCw size={24} className="text-slate-500" /> 
                  Business Continuity
                </h2>
                <p className="text-slate-400 mb-6">
                  Our infrastructure is designed for high availability with N+1 redundancy across multiple Availability Zones.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <StatBox label="Uptime SLA" value="99.99%" />
                  <StatBox label="RPO (Recovery Point)" value="< 5 Mins" />
                  <StatBox label="RTO (Recovery Time)" value="< 1 Hour" />
                  <StatBox label="Backup Retention" value="30 Days" />
                </div>
              </section>

            </div>

            {/* Right: Sidebar / Resources */}
            <div className="lg:col-span-1 space-y-8">
              
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                <h3 className="font-bold text-white mb-4">Download Resources</h3>
                <ul className="space-y-3">
                  <DocLink title="Security Whitepaper (2025)" />
                  <DocLink title="SOC 3 Report" />
                  <DocLink title="HIPAA BAA Template" />
                  <DocLink title="Penetration Test Summary" />
                </ul>
              </div>

              <div className="bg-gradient-to-b from-green-900/20 to-slate-900/50 border border-green-900/30 rounded-xl p-6">
                 <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                   <CheckCircle2 size={18} className="text-green-500" /> System Status
                 </h3>
                 <div className="flex items-center gap-2 mb-4">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-sm text-green-400">All Systems Operational</span>
                 </div>
                 <div className="text-xs text-slate-500">Last updated: Just now</div>
              </div>

            </div>
          </div>

          {/* --- Footer Note --- */}
          <div className="text-center border-t border-slate-800 pt-12">
            <p className="text-slate-500 text-sm">
              For specific security inquiries or to report a vulnerability, please contact our security team at <span className="text-cyan-400">security@bioai.platform</span>.
            </p>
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

const InfoCard = ({ icon, title, description }: any) => (
  <motion.div 
    variants={fadeInUp}
    className="bg-[#0a0f1c]/50 border border-slate-800 p-8 rounded-2xl"
  >
    <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6 border border-slate-800">
      {React.cloneElement(icon, { size: 24 })}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const ComplianceRow = ({ title, desc }: { title: string, desc: string }) => (
  <div className="flex gap-4">
    <div className="mt-1">
      <CheckCircle2 className="text-green-500" size={20} />
    </div>
    <div>
      <h3 className="font-bold text-white mb-1">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  </div>
);

const StatBox = ({ label, value }: { label: string, value: string }) => (
  <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg text-center">
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
  </div>
);

const DocLink = ({ title }: { title: string }) => (
  <li>
    <a href="#" className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors group">
      <FileText size={16} />
      <span className="group-hover:underline underline-offset-4 decoration-cyan-500/50">{title}</span>
    </a>
  </li>
);

export default SecurityCompliance;