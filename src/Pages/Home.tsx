import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, ArrowRight, BarChart3, Shield, Cpu, Globe, Users, TrendingUp, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'Neural Networks',
      description: 'Advanced deep learning models powered by cutting-edge research',
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      icon: Cpu,
      title: 'High Performance',
      description: 'Lightning-fast processing with optimized algorithms',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance standards',
      gradient: 'from-pink-500 to-red-600'
    },
    {
      icon: Globe,
      title: 'Global Scale',
      description: 'Distributed infrastructure for worldwide access',
      gradient: 'from-red-500 to-orange-600'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Comprehensive insights with live data visualization',
      gradient: 'from-orange-600 to-amber-600'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamless teamwork with advanced sharing tools',
      gradient: 'from-amber-600 to-yellow-600'
    }
  ];

  const stats = [
    { value: '10M+', label: 'API Calls Daily', icon: TrendingUp },
    { value: '99.9%', label: 'Uptime', icon: Shield },
    { value: '50K+', label: 'Active Users', icon: Users },
    { value: '24/7', label: 'Support', icon: Star }
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'AI Research Lead',
      company: 'TechCorp',
      content: 'NeuroAI has revolutionized our research workflow. The platform\'s speed and accuracy are unmatched.',
      avatar: 'SC'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Data Scientist',
      company: 'DataLabs',
      content: 'The best AI platform I\'ve ever used. It\'s intuitive, powerful, and incredibly reliable.',
      avatar: 'MR'
    },
    {
      name: 'Emily Watson',
      role: 'ML Engineer',
      company: 'StartupX',
      content: 'NeuroAI helped us cut development time by 70%. Absolutely game-changing for our team.',
      avatar: 'EW'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-amber-900/20" />
        
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gradient-to-r from-indigo-500/30 to-purple-500/30 blur-3xl animate-float"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        />
        
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-gradient-to-r from-amber-500/30 to-orange-500/30 blur-3xl animate-float"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-lg shadow-purple-500/25 animate-pulse-glow">
                <Brain className="text-white w-12 h-12 animate-rotate-slow" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 opacity-30 blur-xl" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="text-gradient">NeuroAI</span>
              <br />
              <span className="text-3xl md:text-5xl text-amber-400">Intelligence</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Pioneering the future of artificial intelligence with advanced neural networks 
              and cutting-edge machine learning platforms
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => navigate('/signin')}
                className="group relative overflow-hidden bg-gradient-to-r from-amber-400 to-orange-500 text-black text-lg font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                <span className="relative flex items-center gap-2">
                  Get Started <Zap size={20} />
                </span>
              </motion.button>
              
              <motion.button
                onClick={() => navigate('/platform')}
                className="group bg-white/10 backdrop-blur-sm border border-indigo-500/30 text-white text-lg font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/20 hover:border-indigo-400/50 hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center gap-2">
                  Explore Platform <ArrowRight size={20} />
                </span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 mb-4">
                  <stat.icon className="text-white" size={24} />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful <span className="text-gradient">Features</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Everything you need to build, deploy, and scale AI applications
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group relative p-8 bg-white/5 backdrop-blur-sm border border-indigo-500/20 rounded-2xl hover:bg-white/10 hover:border-indigo-400/40 transition-all duration-300 hover:scale-105 card-hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6`}>
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trusted by <span className="text-gradient">Leaders</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              See what industry experts are saying about NeuroAI
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="p-8 bg-white/5 backdrop-blur-sm border border-indigo-500/20 rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">{testimonial.role}</div>
                    <div className="text-indigo-400 text-sm">{testimonial.company}</div>
                  </div>
                </div>
                <p className="text-slate-300 italic leading-relaxed">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-3xl p-12 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Transform Your <span className="text-gradient">Research?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of researchers and developers using NeuroAI to push the boundaries of artificial intelligence
            </p>
            
            <motion.button
              onClick={() => navigate('/signin')}
              className="group relative overflow-hidden bg-gradient-to-r from-amber-400 to-orange-500 text-black text-lg font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              <span className="relative flex items-center gap-2">
                Start Free Trial <ArrowRight size={20} />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
