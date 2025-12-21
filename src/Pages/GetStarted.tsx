import React, { useState } from 'react';
import { 
  Check, 
  Zap, 
  Building2, 
  FlaskConical, 
  Code2, 
  ArrowRight, 
  HelpCircle,
  ShieldCheck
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

const GetStarted: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-cyan-600/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[150px]" 
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* --- Header --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Discovery</span> Journey
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Choose the plan that fits your research needs. From individual exploration to enterprise-scale genomic processing.
            </motion.p>

            {/* Billing Toggle */}
            <motion.div variants={fadeInUp} className="flex justify-center items-center gap-4 mb-16">
              <span className={`text-sm font-medium transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
              <button 
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className="w-14 h-8 bg-slate-800 rounded-full relative px-1 transition-colors border border-slate-700 hover:border-slate-600 focus:outline-none"
              >
                <motion.div 
                  className="w-6 h-6 bg-cyan-500 rounded-full shadow-lg"
                  animate={{ x: billingCycle === 'monthly' ? 0 : 24 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <span className={`text-sm font-medium transition-colors flex items-center gap-2 ${billingCycle === 'yearly' ? 'text-white' : 'text-slate-500'}`}>
                Yearly <span className="text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">SAVE 20%</span>
              </span>
            </motion.div>
          </motion.div>

          {/* --- Pricing Cards --- */}
          <motion.div 
             initial="hidden"
             animate="visible"
             variants={staggerContainer}
             className="grid lg:grid-cols-3 gap-8 mb-24"
          >
             {/* Starter Plan */}
             <PricingCard 
               title="Researcher"
               price="0"
               period="Forever"
               desc="For individual scientists exploring public datasets and basic models."
               features={[
                 "Access to public datasets (1TB)",
                 "Basic Variant Calling Pipeline",
                 "Shared CPU Compute",
                 "Community Support",
                 "3 Projects Limit"
               ]}
               buttonText="Create Free Account"
               variant="basic"
             />

             {/* Pro Plan (Highlighted) */}
             <div className="relative transform lg:-translate-y-4">
               <div className="absolute inset-0 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-3xl blur-lg opacity-20" />
               <PricingCard 
                 title="Professional"
                 price={billingCycle === 'monthly' ? "199" : "159"}
                 period="per user / mo"
                 desc="For professional researchers requiring GPU acceleration and private storage."
                 features={[
                   "Everything in Researcher",
                   "Private Storage (10TB)",
                   "NVIDIA A100 GPU Access",
                   "Advanced AlphaFold Models",
                   "Priority Email Support",
                   "Unlimited Projects"
                 ]}
                 buttonText="Start 14-Day Trial"
                 variant="pro"
                 popular
               />
             </div>

             {/* Enterprise Plan */}
             <PricingCard 
               title="Institution"
               price="Custom"
               period=""
               desc="For labs and organizations needing dedicated infrastructure and compliance."
               features={[
                 "Everything in Professional",
                 "Dedicated VPC & H100 Clusters",
                 "HIPAA / GDPR BAA",
                 "SSO & Audit Logs",
                 "24/7 Dedicated Success Manager",
                 "Custom API Rate Limits"
               ]}
               buttonText="Contact Sales"
               variant="enterprise"
             />
          </motion.div>

          {/* --- Persona Selection (Help user choose) --- */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="mb-24"
          >
             <div className="text-center mb-12">
               <h2 className="text-2xl font-bold text-white mb-4">Not sure where to start?</h2>
               <p className="text-slate-400">Select your role to find the recommended path.</p>
             </div>

             <div className="grid md:grid-cols-3 gap-6">
                <PersonaCard 
                  icon={<FlaskConical className="text-cyan-400" />}
                  title="Academic Researcher"
                  desc="I need to analyze sequencing data for my thesis or grant project."
                  rec="Researcher Plan"
                />
                <PersonaCard 
                  icon={<Code2 className="text-purple-400" />}
                  title="Bioinformatics Engineer"
                  desc="I want to build custom pipelines and integrate the API."
                  rec="Professional Plan"
                />
                <PersonaCard 
                  icon={<Building2 className="text-green-400" />}
                  title="Clinical Director"
                  desc="I need secure, compliant infrastructure for patient data."
                  rec="Institution Plan"
                />
             </div>
          </motion.div>

          {/* --- FAQ / Trust Section --- */}
          <div className="bg-[#0a0f1c]/50 border border-slate-800 rounded-3xl p-8 md:p-12 text-center">
             <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-900 rounded-xl mb-6 border border-slate-800">
               <ShieldCheck className="text-white" />
             </div>
             <h2 className="text-2xl font-bold text-white mb-4">Secure by Design</h2>
             <p className="text-slate-400 max-w-2xl mx-auto mb-8">
               We process data for the world's leading research institutions. Our platform is SOC 2 Type II certified, GDPR compliant, and utilizes end-to-end AES-256 encryption.
             </p>
             <div className="flex flex-wrap justify-center gap-4 text-sm font-bold text-slate-500 uppercase tracking-wider">
               <span className="px-4 py-2 bg-slate-900 rounded border border-slate-800">SOC 2</span>
               <span className="px-4 py-2 bg-slate-900 rounded border border-slate-800">HIPAA</span>
               <span className="px-4 py-2 bg-slate-900 rounded border border-slate-800">GDPR</span>
               <span className="px-4 py-2 bg-slate-900 rounded border border-slate-800">ISO 27001</span>
             </div>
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

const PricingCard = ({ title, price, period, desc, features, buttonText, variant, popular }: any) => {
  const isPro = variant === 'pro';
  
  return (
    <motion.div 
      variants={fadeInUp}
      className={`relative flex flex-col h-full rounded-3xl p-8 border transition-all duration-300 ${
        isPro 
          ? 'bg-[#0a0f1c] border-cyan-500/30 shadow-2xl shadow-cyan-900/10' 
          : 'bg-[#0a0f1c]/50 border-slate-800 hover:border-slate-700'
      }`}
    >
      {popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
          Most Popular
        </div>
      )}

      <div className="mb-8">
        <h3 className={`text-lg font-bold mb-2 ${isPro ? 'text-white' : 'text-slate-300'}`}>{title}</h3>
        <div className="flex items-end gap-1 mb-4">
          <span className="text-4xl font-bold text-white">{price === 'Custom' ? '' : '$'}{price}</span>
          <span className="text-slate-500 mb-1">{period}</span>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
      </div>

      <div className="flex-grow space-y-4 mb-8">
        {features.map((feature: string, i: number) => (
          <div key={i} className="flex items-start gap-3">
            <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${isPro ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-400'}`}>
              <Check size={12} strokeWidth={3} />
            </div>
            <span className="text-sm text-slate-300">{feature}</span>
          </div>
        ))}
      </div>

      <button className={`w-full py-4 rounded-xl font-bold transition-all ${
        isPro 
          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/20' 
          : 'bg-slate-800 hover:bg-slate-700 text-white'
      }`}>
        {buttonText}
      </button>
    </motion.div>
  );
};

const PersonaCard = ({ icon, title, desc, rec }: any) => (
  <motion.div 
    variants={fadeInUp}
    className="bg-[#0a0f1c]/30 border border-slate-800 p-6 rounded-xl text-left hover:border-slate-700 transition-colors"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
        {icon}
      </div>
      <h3 className="font-bold text-white">{title}</h3>
    </div>
    <p className="text-sm text-slate-400 mb-4">{desc}</p>
    <div className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-900/50 p-2 rounded border border-slate-800/50">
      <HelpCircle size={12} className="text-slate-500" /> Recommended: <span className="text-cyan-400">{rec}</span>
    </div>
  </motion.div>
);

export default GetStarted;