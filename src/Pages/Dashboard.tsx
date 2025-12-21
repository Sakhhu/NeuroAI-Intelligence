import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Shield,
  Eye,
  Key,
  RefreshCw,
  Download,
  Trash2,
  HardDrive
} from 'lucide-react';

// --- User Data Configuration ---
const USER_DATA = {
  firstName: "Prabhav",
  fullName: "Prabhav Srivastava",
  email: "Prabhav@bio.ai",
  role: "Research Scientist",
  institution: "BioAI Institute"
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'settings'>('dashboard');

  const handleLogout = () => {
    navigate('/login');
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

// --- SUB-COMPONENTS ---

const DashboardView = () => (
  <>
    <div>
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

// --- SETTINGS VIEW WITH FUNCTIONAL TABS ---
const SettingsView = () => {
  // Local state for Settings Tab navigation
  const [settingsTab, setSettingsTab] = useState<'profile' | 'privacy' | 'data' | 'api'>('profile');

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-500">Manage your account, privacy, and platform preferences</p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-8 border-b border-slate-800/50 pb-1">
        <SettingsTab 
          icon={<User size={16} />} 
          label="Profile" 
          active={settingsTab === 'profile'} 
          onClick={() => setSettingsTab('profile')} 
        />
        <SettingsTab 
          icon={<Lock size={16} />} 
          label="Privacy" 
          active={settingsTab === 'privacy'} 
          onClick={() => setSettingsTab('privacy')} 
        />
        <SettingsTab 
          icon={<Database size={16} />} 
          label="Data" 
          active={settingsTab === 'data'} 
          onClick={() => setSettingsTab('data')} 
        />
        <SettingsTab 
          icon={<Terminal size={16} />} 
          label="API" 
          active={settingsTab === 'api'} 
          onClick={() => setSettingsTab('api')} 
        />
      </div>

      {/* --- PROFILE CONTENT --- */}
      {settingsTab === 'profile' && (
        <div className="space-y-6">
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
                <InputGroup label="Full Name" defaultValue={USER_DATA.fullName} />
                <InputGroup label="Email Address" defaultValue={USER_DATA.email} type="email" />
                <InputGroup label="Institution" defaultValue={USER_DATA.institution} />
                <InputGroup label="Role" defaultValue={USER_DATA.role} />
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2.5 px-6 rounded-lg transition-colors text-sm">
                Save Changes
              </button>
            </div>
          </div>

          <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
             <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
               <Bell size={18} className="text-cyan-400" /> Notifications
             </h2>
             <div className="space-y-1">
                <ToggleRow label="Analysis Complete" desc="Notify when genomic analysis finishes" active={true} />
                <ToggleRow label="New Relevant Papers" desc="Alert when matching papers are published" active={true} />
                <ToggleRow label="AI Insights" desc="Notifications for AI-generated discoveries" active={true} />
                <ToggleRow label="Platform Updates" desc="New features and improvements" active={false} />
             </div>
          </div>
        </div>
      )}

      {/* --- PRIVACY CONTENT --- */}
      {settingsTab === 'privacy' && (
        <div className="space-y-6">
          <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
               <Shield size={18} className="text-green-400" /> Privacy & Security
            </h2>
            <div className="space-y-1">
               <ToggleRow label="Profile Visibility" desc="Allow other researchers to find your profile" active={true} />
               <ToggleRow label="Two-Factor Authentication" desc="Require email code when logging in" active={false} />
               <ToggleRow label="Data Sharing" desc="Share anonymized data with research partners" active={false} />
            </div>
          </div>
          
          <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
             <h2 className="text-lg font-bold text-white mb-6">Password</h2>
             <div className="space-y-4 max-w-md">
                <InputGroup label="Current Password" type="password" placeholder="••••••••" />
                <InputGroup label="New Password" type="password" placeholder="••••••••" />
                <button className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm border border-slate-700">
                  Update Password
                </button>
             </div>
          </div>
        </div>
      )}

      {/* --- DATA CONTENT --- */}
      {settingsTab === 'data' && (
        <div className="space-y-6">
           <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
             <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                    <HardDrive size={18} className="text-blue-400" /> Storage Usage
                  </h2>
                  <p className="text-sm text-slate-500">You have used 45% of your allocated storage.</p>
                </div>
                <div className="text-2xl font-bold text-white">450GB <span className="text-sm text-slate-500 font-normal">/ 1TB</span></div>
             </div>
             
             <div className="w-full bg-slate-800 rounded-full h-2 mb-6">
               <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#02040a] p-4 rounded-lg border border-slate-800">
                   <div className="text-slate-500 text-xs mb-1">Genomic Data</div>
                   <div className="text-white font-bold">320 GB</div>
                </div>
                <div className="bg-[#02040a] p-4 rounded-lg border border-slate-800">
                   <div className="text-slate-500 text-xs mb-1">Model Checkpoints</div>
                   <div className="text-white font-bold">110 GB</div>
                </div>
                <div className="bg-[#02040a] p-4 rounded-lg border border-slate-800">
                   <div className="text-slate-500 text-xs mb-1">Documents</div>
                   <div className="text-white font-bold">20 GB</div>
                </div>
             </div>
           </div>

           <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
              <h2 className="text-lg font-bold text-white mb-6">Data Management</h2>
              <div className="flex flex-col gap-4">
                 <div className="flex items-center justify-between p-4 bg-[#02040a] border border-slate-800 rounded-lg">
                    <div className="flex items-center gap-3">
                       <Download className="text-slate-400" size={20} />
                       <div>
                          <div className="text-sm text-white font-medium">Export Data</div>
                          <div className="text-xs text-slate-500">Download all your research data as a ZIP archive</div>
                       </div>
                    </div>
                    <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">Download</button>
                 </div>
                 
                 <div className="flex items-center justify-between p-4 bg-red-900/10 border border-red-900/30 rounded-lg">
                    <div className="flex items-center gap-3">
                       <Trash2 className="text-red-400" size={20} />
                       <div>
                          <div className="text-sm text-red-200 font-medium">Delete Account</div>
                          <div className="text-xs text-red-400/70">Permanently remove all data and access</div>
                       </div>
                    </div>
                    <button className="text-red-400 hover:text-red-300 text-sm font-medium">Delete</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* --- API CONTENT --- */}
      {settingsTab === 'api' && (
         <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-8">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
               <Terminal size={18} className="text-yellow-400" /> API Configuration
            </h2>
            <p className="text-slate-500 text-sm mb-6">Manage API keys for programmatic access to the BioAI Platform.</p>

            <div className="space-y-4">
               <div>
                  <label className="text-xs text-slate-500 font-medium mb-2 block">Active API Key</label>
                  <div className="flex gap-2">
                     <div className="flex-1 bg-[#02040a] border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-400 font-mono flex items-center justify-between">
                        <span>bio_live_sk_8293...9283</span>
                        <Eye size={16} className="cursor-pointer hover:text-white" />
                     </div>
                     <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-4 rounded-lg flex items-center gap-2 text-sm transition-colors">
                        <RefreshCw size={14} /> Regenerate
                     </button>
                  </div>
               </div>

               <div className="p-4 bg-yellow-900/10 border border-yellow-900/30 rounded-lg flex gap-3 items-start mt-4">
                  <Key className="text-yellow-500 mt-0.5" size={16} />
                  <div>
                     <div className="text-sm text-yellow-200 font-medium">Security Note</div>
                     <div className="text-xs text-yellow-500/80 mt-1">
                        Do not share your API key. If you suspect it has been compromised, regenerate it immediately.
                     </div>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

// --- HELPER COMPONENTS ---

const NavItem = ({ icon, label, active = false, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 w-full p-2 rounded text-sm transition-colors ${active ? 'text-white bg-slate-800 border-l-2 border-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
  >
    {icon} {label}
  </button>
);

const SettingsTab = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${active ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
  >
    {icon} {label}
  </button>
);

const InputGroup = ({ label, defaultValue, type = "text", placeholder }: any) => (
  <div className="space-y-2">
    <label className="text-xs text-slate-500 font-medium">{label}</label>
    <input 
      type={type} 
      defaultValue={defaultValue} 
      placeholder={placeholder}
      className="w-full bg-[#02040a] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-600" 
    />
  </div>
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