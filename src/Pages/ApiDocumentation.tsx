import React from 'react';
import { 
  Book, 
  Key, 
  Server, 
  Shield, 
  Code, 
  Terminal, 
  FileText,
  AlertTriangle,
  Zap,
  Globe,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

// --- Animations ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const ApiDocumentation: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white flex flex-col overflow-x-hidden">
      
      {/* --- Background --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#02040a_120%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"
        />
      </div>

      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        <Navbar />
      </div>

      <main className="relative z-10 flex-grow pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* --- Header --- */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mb-16 border-b border-slate-800 pb-12"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-cyan-400 mb-6">
              <Terminal size={14} /> Developer Resources
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-white mb-6">
              Platform API <span className="text-slate-500">Documentation</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-slate-400 text-lg leading-relaxed max-w-2xl">
              Welcome to the BioAI Neural Engine API. This documentation covers the architectural principles, authentication methods, and core resources available for integrating our genomic intelligence into your applications.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-12">
            
            {/* --- Sidebar Navigation (Sticky) --- */}
            <div className="hidden md:block md:col-span-3">
              <div className="sticky top-32 space-y-1 border-l border-slate-800 pl-4">
                <NavHashLink href="#overview" label="Overview" active />
                <NavHashLink href="#authentication" label="Authentication" />
                <NavHashLink href="#base-url" label="Base URL & Versioning" />
                <NavHashLink href="#resources" label="Core Resources" />
                <NavHashLink href="#errors" label="Errors & Status Codes" />
                <NavHashLink href="#rate-limiting" label="Rate Limiting" />
              </div>
            </div>

            {/* --- Main Content --- */}
            <div className="md:col-span-9 space-y-16">
              
              {/* 1. Overview */}
              <Section id="overview" title="Overview" icon={<Book className="text-cyan-400" />}>
                <p className="mb-4">
                  The BioAI API is organized around <strong>RESTful principles</strong>. Our API has predictable resource-oriented URLs, accepts form-encoded request bodies, returns JSON-encoded responses, and uses standard HTTP response codes, authentication, and verbs.
                </p>
                <p>
                  This platform enables researchers to programmatically access our <strong>Genomic Analysis Engine</strong>, <strong>Literature Mining tools</strong>, and <strong>Multi-modal Fusion models</strong> without needing to interact with the GUI dashboard.
                </p>
              </Section>

              {/* 2. Authentication */}
              <Section id="authentication" title="Authentication" icon={<Key className="text-yellow-400" />}>
                <p className="mb-4">
                  The BioAI API uses <strong>API keys</strong> to authenticate requests. You can view and manage your API keys in the <span className="text-cyan-400 cursor-pointer hover:underline">Dashboard Settings</span>.
                </p>
                <div className="bg-[#0a0f1c] border border-slate-800 rounded-lg p-6 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                    <Shield size={16} /> Security Note
                  </div>
                  <p className="text-sm">
                    Your API keys carry many privileges, so be sure to keep them secure! Do not share your secret API keys in publicly accessible areas such as GitHub, client-side code, and so forth.
                  </p>
                </div>
                <p className="mb-4">
                  Authentication to the API is performed via HTTP Basic Auth. Provide your API key as the basic auth username value. You do not need to provide a password.
                </p>
                <div className="font-mono text-sm bg-slate-900 p-4 rounded border border-slate-800 text-slate-300">
                  Authorization: Bearer bio_live_...
                </div>
              </Section>

              {/* 3. Base URL */}
              <Section id="base-url" title="Base URL & Versioning" icon={<Globe className="text-purple-400" />}>
                <p className="mb-4">
                  All API requests should be made to the following base URL:
                </p>
                <div className="font-mono text-sm bg-slate-900 p-4 rounded border border-slate-800 text-cyan-400 mb-6">
                  https://api.bioai.platform/v1
                </div>
                <p>
                  We define API versions in the URL. As we release new versions, the previous versions will remain available for a deprecation period of 12 months.
                </p>
              </Section>

              {/* 4. Core Resources */}
              <Section id="resources" title="Core Resources" icon={<Server className="text-green-400" />}>
                <div className="space-y-6">
                  <ResourceItem 
                    method="GET" 
                    endpoint="/genomics/variants/{id}" 
                    desc="Retrieves detailed annotation data for a specific genetic variant ID." 
                  />
                  <ResourceItem 
                    method="POST" 
                    endpoint="/analysis/jobs" 
                    desc="Submits a new sequencing file (FASTQ/BAM) for processing. Returns a Job ID." 
                  />
                  <ResourceItem 
                    method="GET" 
                    endpoint="/research/literature" 
                    desc="Searches the knowledge graph for papers related to specific genes or phenotypes." 
                  />
                  <ResourceItem 
                    method="POST" 
                    endpoint="/models/predict" 
                    desc="Runs inference using the Multi-modal Fusion Model on provided patient data." 
                  />
                </div>
              </Section>

              {/* 5. Errors */}
              <Section id="errors" title="Errors & Status Codes" icon={<AlertTriangle className="text-red-400" />}>
                <p className="mb-6">
                  BioAI uses standard HTTP response codes to indicate the success or failure of an API request.
                </p>
                <div className="overflow-hidden rounded-xl border border-slate-800">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-900 text-slate-200">
                      <tr>
                        <th className="p-4 font-semibold">Code</th>
                        <th className="p-4 font-semibold">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 bg-[#0a0f1c]">
                      <tr>
                        <td className="p-4 font-mono text-green-400">200 - OK</td>
                        <td className="p-4 text-slate-400">Everything worked as expected.</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-mono text-yellow-400">400 - Bad Request</td>
                        <td className="p-4 text-slate-400">The request was unacceptable, often due to missing a required parameter.</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-mono text-yellow-400">401 - Unauthorized</td>
                        <td className="p-4 text-slate-400">No valid API key provided.</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-mono text-red-400">429 - Too Many Requests</td>
                        <td className="p-4 text-slate-400">Too many requests hit the API too quickly.</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-mono text-red-400">500 - Server Error</td>
                        <td className="p-4 text-slate-400">Something went wrong on our end.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Section>

              {/* 6. Rate Limiting */}
              <Section id="rate-limiting" title="Rate Limiting" icon={<Zap className="text-orange-400" />}>
                <p className="mb-4">
                  To ensure the stability of the platform, the API is rate limited. Rate limits are applied per API key.
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-400 ml-2">
                  <li><strong>Free Tier:</strong> 1,000 requests per hour.</li>
                  <li><strong>Pro Tier:</strong> 50,000 requests per hour.</li>
                  <li><strong>Enterprise:</strong> Unlimited (subject to fair use).</li>
                </ul>
                <p className="mt-4">
                  If you exceed the limit, you will receive a <code className="text-red-400">429 Too Many Requests</code> response. The headers of the response will indicate when you can retry the request.
                </p>
              </Section>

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

const NavHashLink = ({ href, label, active }: { href: string, label: string, active?: boolean }) => (
  <a 
    href={href} 
    className={`block py-2 px-3 text-sm transition-colors border-l-2 ${active ? 'border-cyan-400 text-white font-medium' : 'border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-700'}`}
  >
    {label}
  </a>
);

const Section = ({ id, title, icon, children }: { id: string, title: string, icon: React.ReactNode, children: React.ReactNode }) => (
  <motion.section 
    id={id}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={staggerContainer}
    className="scroll-mt-32"
  >
    <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
      <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </motion.div>
    <motion.div variants={fadeInUp} className="text-slate-400 leading-relaxed">
      {children}
    </motion.div>
  </motion.section>
);

const ResourceItem = ({ method, endpoint, desc }: { method: string, endpoint: string, desc: string }) => (
  <div className="border border-slate-800 rounded-lg p-4 bg-[#0a0f1c] hover:border-slate-700 transition-colors">
    <div className="flex items-center gap-3 mb-2 font-mono text-sm">
      <span className={`px-2 py-1 rounded text-xs font-bold ${
        method === 'GET' ? 'bg-blue-900/30 text-blue-400' : 
        method === 'POST' ? 'bg-green-900/30 text-green-400' : 
        'bg-slate-800 text-slate-400'
      }`}>
        {method}
      </span>
      <span className="text-white">{endpoint}</span>
    </div>
    <p className="text-sm text-slate-500">{desc}</p>
  </div>
);

export default ApiDocumentation;