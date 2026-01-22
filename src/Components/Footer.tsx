import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, ArrowRight, Brain, Mail, Phone, MapPin, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: 'Neural Networks', href: '/neural-networks' },
      { name: 'Research Tools', href: '/research-tools' },
      { name: 'Data Analytics', href: '/data-analytics' },
      { name: 'API Access', href: '/api-access' },
      { name: 'Documentation', href: '/documentation' }
    ],
    company: [
      { name: 'About NeuroAI', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Research Blog', href: '/blog' },
      { name: 'Partners', href: '/partners' },
      { name: 'Press Kit', href: '/press-kit' }
    ],
    resources: [
      { name: 'Help Center', href: '/help' },
      { name: 'Community', href: '/community' },
      { name: 'Tutorials', href: '/tutorials' },
      { name: 'Webinars', href: '/webinars' },
      { name: 'Whitepapers', href: '/whitepapers' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms of Service', href: '/terms-of-service' },
      { name: 'Cookie Policy', href: '/cookie-policy' },
      { name: 'Compliance', href: '/compliance' },
      { name: 'Security', href: '/security' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'GitHub', href: '#', icon: Github },
    { name: 'LinkedIn', href: '#', icon: Linkedin }
  ];

  return (
    <footer className="relative border-t border-indigo-500/20 bg-gradient-to-b from-[#0F0F23]/90 to-[#1A1B3A]/90 backdrop-blur-xl">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 blur-3xl animate-float" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          
          {/* Brand Section */}
          <motion.div 
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-lg shadow-purple-500/25">
                <Brain className="text-white w-7 h-7" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 opacity-30 blur-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">NeuroAI</h3>
                <p className="text-amber-400 text-xs font-medium tracking-wider uppercase">Intelligence</p>
              </div>
            </div>
            
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Pioneering the future of artificial intelligence research with cutting-edge neural networks and advanced machine learning platforms.
            </p>
            
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-indigo-500/20 flex items-center justify-center text-slate-400 hover:bg-indigo-500/20 hover:text-indigo-400 hover:border-indigo-400/40 transition-all duration-300 hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>

            {/* Contact Info */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors cursor-pointer group">
                <Mail size={16} className="text-indigo-400" />
                <span className="text-sm">contact@neuroai.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors cursor-pointer group">
                <Phone size={16} className="text-indigo-400" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors cursor-pointer group">
                <MapPin size={16} className="text-indigo-400" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold capitalize">
                {category === 'platform' && 'Platform'}
                {category === 'company' && 'Company'}
                {category === 'resources' && 'Resources'}
                {category === 'legal' && 'Legal'}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-indigo-400 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8 mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <Zap className="text-amber-400" size={24} />
                Stay Ahead of the Curve
              </h3>
              <p className="text-slate-400">
                Get the latest AI research breakthroughs and platform updates delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-64 px-4 py-3 bg-white/5 border border-indigo-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:bg-white/10 transition-all duration-300"
              />
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              className="text-slate-400 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              © {currentYear} NeuroAI Intelligence. All rights reserved.
            </motion.div>
            
            <motion.div
              className="flex gap-6 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <a href="/privacy-policy" className="text-slate-400 hover:text-indigo-400 transition-colors">
                Privacy
              </a>
              <a href="/terms-of-service" className="text-slate-400 hover:text-indigo-400 transition-colors">
                Terms
              </a>
              <a href="/cookies" className="text-slate-400 hover:text-indigo-400 transition-colors">
                Cookies
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
