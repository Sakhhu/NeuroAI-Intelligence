import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  Search, 
  Beaker, 
  Activity, 
  Lightbulb, 
  Plus,
  User,
  Bell,
  Menu,
  Layers,
} from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 flex font-sans">
      
      {/* Sidebar - Matches image dark left panel */}
      <aside className="w-64 border-r border-slate-800 bg-[#0B1221] hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <div className="text-cyan-400">BioAI</div> PLATFORM
          </div>
        </div>

        <div className="px-4 py-2">
          <button className="flex items-center gap-2 w-full text-slate-400 hover:text-white hover:bg-slate-800/50 p-2 rounded transition-colors mb-6 text-sm">
            <Plus size={16} /> New Session
          </button>

          <nav className="space-y-1">
            <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
            <NavItem icon={<Settings size={18} />} label="Settings" />
            <NavItem icon={<LogOut size={18} />} label="Logout" />
          </nav>

          <div className="mt-8">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2 mb-3">Your Sessions</div>
            <div className="space-y-1">
              <SessionItem label="BRCA1 mutation analysis" />
              <SessionItem label="COVID-19 variant study" />
              <SessionItem label="Gene Expression Analysis" />
              <SessionItem label="Protein folding prediction" />
              <SessionItem label="Drug Response Model" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-[#02040a]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search projects, genes, research..." 
              className="w-full bg-[#0B1221] border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-slate-700 text-slate-300"
            />
          </div>
          <div className="flex items-center gap-4">
             <Bell className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
             <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
               <div className="text-right hidden sm:block">
                 <div className="text-sm text-white font-medium">Harshit Srivastava</div>
                 <div className="text-xs text-slate-500">Harshit@Bio.ai</div>
               </div>
               <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                 <User size={16} />
               </div>
             </div>
          </div>
        </header>

        <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Welcome Text */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Welcome back, Harshit Srivastava</h1>
            <p className="text-slate-500">Here's what's happening with your research today.</p>
          </div>

          {/* Stats Cards Row - Matches image layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              icon={<Beaker size={20} className="text-cyan-400" />} 
              label="RESEARCH SESSIONS" 
              value="12" 
              subtext="3 this week" 
              trend="+2 this week"
            />
            <StatCard 
              icon={<Activity size={20} className="text-purple-400" />} 
              label="ANALYSES COMPLETE" 
              value="67" 
              subtext="Across all projects" 
              trend="+12% from last month"
            />
            <StatCard 
              icon={<Lightbulb size={20} className="text-green-400" />} 
              label="NEW INSIGHTS" 
              value="23" 
              subtext="This week" 
              trend="+8 new today"
            />
          </div>

          {/* Research Suite Area */}
          <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <div className="flex items-center gap-2 text-white font-medium text-lg">
                <Layers className="text-cyan-400" size={20} /> Research Suite
              </div>
              <div className="flex bg-[#02040a] rounded-lg p-1 border border-slate-800 text-xs font-medium">
                <button className="px-3 py-1 text-slate-400 hover:text-white">All</button>
                <button className="px-3 py-1 bg-cyan-600 text-white rounded shadow">Research</button>
                <button className="px-3 py-1 text-slate-400 hover:text-white">Analysis</button>
                <button className="px-3 py-1 text-slate-400 hover:text-white">Personalization</button>
              </div>
            </div>

            {/* Research Engine Input */}
            <div className="bg-[#1e293b]/30 border border-slate-700/50 rounded-lg p-6 mb-6">
               <div className="flex items-center gap-2 mb-3 text-cyan-400 text-sm font-medium">
                 <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> Research Engine
               </div>
               <div className="relative">
                 <input 
                   type="text" 
                   placeholder="Ask a research question... (e.g., 'What are the latest findings on PARP inhibitor resistance?')"
                   className="w-full bg-[#02040a] border border-slate-700 rounded-lg p-4 text-sm focus:outline-none focus:border-cyan-500 text-slate-300 placeholder:text-slate-600"
                 />
                 <button className="absolute right-2 top-2 bg-cyan-500 hover:bg-cyan-400 text-black font-medium px-4 py-2 rounded text-sm transition-colors flex items-center gap-2">
                   <Search size={14} /> Research
                 </button>
               </div>
               <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                 <input type="checkbox" checked readOnly className="rounded border-slate-700 bg-transparent text-cyan-500" />
                 Include recent publications
               </div>
            </div>

            {/* Recent Literature List */}
            <div className="space-y-3">
              <div className="text-sm font-medium text-slate-400 mb-2">Recent Literature</div>
              <LiteratureItem 
                title="Novel BRCA1 variants of uncertain significance..." 
                source="Chen et al. · Nature Genetics · 2024" 
              />
              <LiteratureItem 
                title="Machine learning approaches for variant classification..." 
                source="Smith et al. · Genome Medicine · 2024" 
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

// Dashboard Helper Components
const NavItem = ({ icon, label, active = false }: any) => (
  <button className={`flex items-center gap-3 w-full p-2 rounded text-sm transition-colors ${active ? 'text-white bg-slate-800 border-l-2 border-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>
    {icon} {label}
  </button>
);

const SessionItem = ({ label }: { label: string }) => (
  <button className="block w-full text-left px-2 py-1.5 text-xs text-cyan-500/80 hover:text-cyan-400 truncate hover:bg-slate-800/30 rounded transition-colors">
    {label}
  </button>
);

const StatCard = ({ icon, label, value, subtext, trend }: any) => (
  <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</div>
      <div className="p-2 bg-slate-800/50 rounded-lg border border-slate-700/50">{icon}</div>
    </div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <div className="flex justify-between items-center text-xs">
      <span className="text-slate-500">{subtext}</span>
      <span className="text-green-400 bg-green-900/20 px-1.5 py-0.5 rounded border border-green-900/30">{trend}</span>
    </div>
  </div>
);

const LiteratureItem = ({ title, source }: any) => (
  <div className="p-4 bg-[#02040a] border border-slate-800 rounded-lg hover:border-slate-600 cursor-pointer transition-colors group">
    <div className="font-medium text-slate-200 group-hover:text-cyan-400 transition-colors">{title}</div>
    <div className="text-xs text-slate-500 mt-1">{source}</div>
  </div>
);

export default Dashboard;