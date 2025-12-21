import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import for navigation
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
  Layers,
  Save,
  Lock,
  Database,
  Terminal,
  Shield
} from 'lucide-react';

// --- User Data Configuration ---
const USER_DATA = {
  firstName: "Prabhav",
  fullName: "Prabhav Srivastava",
  email: "Prabhav@bio.ai",
  role: "Research Scientist",
  institution: "BioAI "
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate(); // Hook for navigation
  const [activeView, setActiveView] = useState<'dashboard' | 'settings'>('dashboard');

  const handleLogout = () => {
    // You can add clearAuthToken() logic here if needed
    console.log("Logging out...");
    navigate('/login'); // Redirect to Login page
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 flex font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-[#0B1221] hidden md:flex flex-col fixed h-full z-10">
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
            <NavItem 
              icon={<LayoutDashboard size={18} />} 
              label="Dashboard" 
              active={activeView === 'dashboard'} 
              onClick={() => setActiveView('dashboard')}
            />
            <NavItem 
              icon={<Settings size={18} />} 
              label="Settings" 
              active={activeView === 'settings'} 
              onClick={() => setActiveView('settings')}
            />
            {/* Logout Button with functionality */}
            <NavItem 
              icon={<LogOut size={18} />} 
              label="Logout" 
              onClick={handleLogout} 
            />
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
      <main className="flex-1 ml-0 md:ml-64 overflow-y-auto min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-[#02040a]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search projects, genes, research..." 
              className="w-full bg-[#0B1221] border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-slate-700 text-slate-300 placeholder:text-slate-600"
            />
          </div>
          <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
              <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                <div className="text-right hidden sm:block">
                  <div className="text-sm text-white font-medium">{USER_DATA.fullName}</div>
                  <div className="text-xs text-slate-500">{USER_DATA.email}</div>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  <User size={16} />
                </div>
              </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
          {activeView === 'dashboard' ? <DashboardView /> : <SettingsView />}
        </div>
      </main>
    </div>
  );
};

// --- VIEWS ---

const DashboardView = () => (
  <>
    <div>
      {/* Dynamic First Name Welcome */}
      <h1 className="text-3xl font-bold text-white mb-1">Welcome back, {USER_DATA.firstName}</h1>
      <p className="text-slate-500">Here's what's happening with your research today.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard 
        icon={<Beaker size={20} className="text-cyan-400" />} 
        label="RESEARCH SESSIONS" value="12" subtext="3 this week" trend="+2 this week"
      />
      <StatCard 
        icon={<Activity size={20} className="text-purple-400" />} 
        label="ANALYSES COMPLETE" value="67" subtext="Across all projects" trend="+12% from last month"
      />
      <StatCard 
        icon={<Lightbulb size={20} className="text-green-400" />} 
        label="NEW INSIGHTS" value="23" subtext="This week" trend="+8 new today"
      />
    </div>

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

      <div className="space-y-3">
        <div className="text-sm font-medium text-slate-400 mb-2">Recent Literature</div>
        <LiteratureItem title="Novel BRCA1 variants of uncertain significance..." source="Chen et al. · Nature Genetics · 2024" />
        <LiteratureItem title="Machine learning approaches for variant classification..." source="Smith et al. · Genome Medicine · 2024" />
      </div>
    </div>
  </>
);

const SettingsView = () => (
  <div className="max-w-5xl">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
      <p className="text-slate-500">Manage your account, privacy, and platform preferences</p>
    </div>

    <div className="flex gap-4 mb-8">
      <SettingsTab icon={<User size={16} />} label="Profile" active />
      <SettingsTab icon={<Lock size={16} />} label="Privacy" />
      <SettingsTab icon={<Database size={16} />} label="Data" />
      <SettingsTab icon={<Terminal size={16} />} label="API" />
    </div>

    <div className="space-y-6">
      
      {/* Profile Information Card */}
      <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
        <h2 className="text-lg font-bold text-white mb-6">Profile Information</h2>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-900/20">
               <User size={40} className="text-white" />
            </div>
            <button className="px-4 py-2 bg-[#02040a] border border-slate-700 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:border-slate-600 transition-colors w-full">
              Change Avatar
            </button>
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs text-slate-500 font-medium">Full Name</label>
              <input type="text" defaultValue={USER_DATA.fullName} className="w-full bg-[#02040a] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-slate-500 font-medium">Email Address</label>
              <input type="email" defaultValue={USER_DATA.email} className="w-full bg-[#02040a] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-slate-500 font-medium">Institution</label>
              <input type="text" defaultValue={USER_DATA.institution} className="w-full bg-[#02040a] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600" />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-slate-500 font-medium">Role</label>
              <input type="text" defaultValue={USER_DATA.role} className="w-full bg-[#02040a] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600" />
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end">
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2.5 px-6 rounded-lg transition-colors text-sm">
            Save Changes
          </button>
        </div>
      </div>

      {/* Notifications Card */}
      <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
         <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
           <Bell size={18} className="text-cyan-400" /> Notifications
         </h2>
         <div className="space-y-1">
            <ToggleRow 
              label="Analysis Complete" 
              desc="Notify when genomic analysis finishes" 
              active={true} 
            />
            <ToggleRow 
              label="New Relevant Papers" 
              desc="Alert when matching papers are published" 
              active={true} 
            />
            <ToggleRow 
              label="AI Insights" 
              desc="Notifications for AI-generated discoveries" 
              active={true} 
            />
            <ToggleRow 
              label="Platform Updates" 
              desc="New features and improvements" 
              active={false} 
            />
         </div>
      </div>

    </div>
  </div>
);

// --- HELPER COMPONENTS ---

const NavItem = ({ icon, label, active = false, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 w-full p-2 rounded text-sm transition-colors ${active ? 'text-white bg-slate-800 border-l-2 border-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
  >
    {icon} {label}
  </button>
);

const SettingsTab = ({ icon, label, active }: any) => (
  <button className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${active ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
    {icon} {label}
  </button>
);

const ToggleRow = ({ label, desc, active }: any) => (
   <div className="flex items-center justify-between py-4 border-b border-slate-800/50 last:border-0">
      <div>
         <div className="text-white text-sm font-medium mb-1">{label}</div>
         <div className="text-xs text-slate-500">{desc}</div>
      </div>
      <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${active ? 'bg-cyan-500' : 'bg-slate-700'}`}>
         <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${active ? 'left-6' : 'left-1'}`} />
      </div>
   </div>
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