import React from 'react';
import { Github, Twitter, Linkedin, Mail, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-900 bg-[#02040a] text-slate-400 font-sans">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded flex items-center justify-center text-white font-bold">
              B
            </div>
            <span className="text-xl font-bold text-white tracking-tight">BioAI</span>
          </div>
          <p className="text-sm leading-relaxed">
            Accelerating scientific discovery with our enterprise-grade AI platform for genomics and research intelligence.
          </p>
          <div className="flex gap-4 pt-2">
            <SocialLink href="#" icon={<Twitter size={18} />} />
            <SocialLink href="#" icon={<Github size={18} />} />
            <SocialLink href="#" icon={<Linkedin size={18} />} />
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="text-white font-semibold mb-6">Platform</h4>
          <ul className="space-y-3 text-sm">
            <FooterLink href="/genomicanalysis">Genomic Analysis</FooterLink>
            <FooterLink href="/researchintelligence">Research Intelligence</FooterLink>
            <FooterLink href="/multimodalprocessing">Multi-modal Processing</FooterLink>
            <FooterLink href="/securitycompliance">Security & Compliance</FooterLink>
            <FooterLink href="/apidocumentation">API Documentation</FooterLink>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="text-white font-semibold mb-6">Company</h4>
          <ul className="space-y-3 text-sm">
            <FooterLink href="AboutUs">About Us</FooterLink>
            <FooterLink href="Careers">Careers</FooterLink>
            <FooterLink href="Blog">Blog</FooterLink>
            <FooterLink href="Partners">Partners</FooterLink>
            <FooterLink href="Contact">Contact</FooterLink>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
          <p className="text-sm mb-4">Subscribe to our newsletter for the latest research breakthroughs.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-cyan-500 text-white transition-colors"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-cyan-500 hover:text-cyan-400">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div>© 2025 BioAI Platform. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="PrivacyPolicy" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="TermsOfService" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="CookieSettings" className="hover:text-cyan-400 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper ComponentsDon't rewrite 
const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <a href={href} className="hover:text-cyan-400 transition-colors flex items-center gap-2 group">
      {children}
    </a>
  </li>
);

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a 
    href={href} 
    className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-cyan-500 hover:text-white transition-all duration-300"
  >
    {icon}
  </a>
);

export default Footer;