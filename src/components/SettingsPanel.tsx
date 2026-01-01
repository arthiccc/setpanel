import { useState, useEffect } from 'react';
import { 
  User, 
  Bell, 
  Lock, 
  Eye, 
  Moon, 
  Sun, 
  Settings as SettingsIcon,
  LogOut,
  Mail,
  Shield,
  Smartphone,
  ChevronRight,
  Globe,
  Database,
  Cloud,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';

type Section = 'account' | 'notifications' | 'security' | 'appearance' | 'data';

export default function SettingsPanel() {
  const [activeSection, setActiveSection] = useState<Section>('account');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const menuItems = [
    { id: 'account', label: 'Account', icon: User, description: 'Profile, email, and personal info' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alerts and push messages' },
    { id: 'security', label: 'Security', icon: Lock, description: 'Password and authentication' },
    { id: 'appearance', label: 'Appearance', icon: Eye, description: 'Themes and visual preferences' },
    { id: 'data', label: 'Data & Privacy', icon: Database, description: 'Storage and usage data' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-500 font-sans selection:bg-blue-100 dark:selection:bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-10 px-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
              <SettingsIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">System Settings</h1>
          </div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Manage your workspace and account preferences.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Navigation */}
          <nav className="w-full lg:w-80 space-y-2 sticky top-8">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id as Section)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    "w-full group flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 text-left border-2",
                    isActive
                      ? "bg-white dark:bg-slate-900 border-blue-600/10 dark:border-blue-500/20 shadow-xl shadow-blue-500/5"
                      : "bg-transparent border-transparent hover:bg-white dark:hover:bg-slate-900/50 hover:border-slate-200 dark:hover:border-slate-800"
                  )}
                >
                  <div className={cn(
                    "p-2.5 rounded-xl transition-colors",
                    isActive 
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/30" 
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700"
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className={cn(
                      "font-bold text-sm leading-tight transition-colors",
                      isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-700 dark:text-slate-300"
                    )}>
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className={cn(
                    "w-4 h-4 mt-1 transition-transform",
                    isActive ? "text-blue-600 dark:text-blue-400 rotate-90 lg:rotate-0" : "text-slate-300 dark:text-slate-700"
                  )} />
                </button>
              );
            })}
            
            <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
              <button className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-500 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group">
                <div className="p-2.5 rounded-xl bg-red-100 dark:bg-red-900/20 group-hover:bg-red-200 dark:group-hover:bg-red-900/30">
                  <LogOut className="w-5 h-5" />
                </div>
                Logout session
              </button>
            </div>
          </nav>

          {/* Main Content Area */}
          <main className="flex-1 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-8 md:p-12">
              {activeSection === 'account' && <AccountSection />}
              {activeSection === 'notifications' && <NotificationsSection />}
              {activeSection === 'security' && <SecuritySection />}
              {activeSection === 'appearance' && <AppearanceSection darkMode={darkMode} setDarkMode={setDarkMode} />}
              {activeSection === 'data' && <DataSection />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, description }: { title: string, description: string }) {
  return (
    <div className="mb-10 animate-in fade-in slide-in-from-top-2 duration-500">
      <h2 className="text-2xl font-black tracking-tight mb-2">{title}</h2>
      <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">{description}</p>
    </div>
  );
}

function AccountSection() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title="Account Details" 
        description="View and update your personal information, avatar, and linked email addresses." 
      />
      
      <div className="space-y-10">
        <div className="flex flex-col sm:flex-row items-center gap-8 p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-blue-500/20 overflow-hidden">
              <User className="w-16 h-16" />
            </div>
            <button className="absolute -bottom-2 -right-2 p-2.5 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-blue-600 hover:scale-110 transition-transform">
              <Cloud className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <h3 className="text-xl font-bold">Profile Picture</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Upload a high-resolution image for your profile.</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors">Change Photo</button>
              <button className="px-5 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">Remove</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
            <input 
              type="text" 
              defaultValue="Alex Rivera"
              className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 focus:border-blue-500 focus:ring-0 outline-none transition-all font-medium"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                defaultValue="alex@company.io"
                className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 focus:border-blue-500 focus:ring-0 outline-none transition-all font-medium"
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-3">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Biography</label>
            <textarea 
              rows={4}
              placeholder="Tell us about yourself..."
              className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 focus:border-blue-500 focus:ring-0 outline-none transition-all font-medium resize-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}

function NotificationsSection() {
  const options = [
    { id: 'n1', label: 'In-app notifications', desc: 'Alerts while you are using the dashboard', default: true },
    { id: 'n2', label: 'Email digest', desc: 'A weekly summary of your activity', default: false },
    { id: 'n3', label: 'Security alerts', desc: 'Critical notifications about account safety', default: true },
    { id: 'n4', label: 'Marketing updates', desc: 'Stay in the loop with new features', default: false },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title="Notifications" 
        description="Choose how and when you want to be notified about your workspace activity." 
      />

      <div className="space-y-4">
        {options.map((opt) => (
          <div key={opt.id} className="group flex items-center justify-between p-6 rounded-3xl border-2 border-slate-50 dark:border-slate-800/50 bg-slate-50/30 dark:bg-slate-950/30 hover:border-blue-500/20 transition-all">
            <div className="space-y-1">
              <h3 className="font-bold">{opt.label}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-500 font-medium">{opt.desc}</p>
            </div>
            <Toggle defaultChecked={opt.default} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SecuritySection() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title="Security & Auth" 
        description="Protect your account with modern security standards like 2FA and secure passwords." 
      />

      <div className="space-y-8">
        <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-black text-white shadow-2xl">
          <div className="flex items-start justify-between mb-6">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
              <Shield className="w-8 h-8 text-blue-400" />
            </div>
            <span className="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-xs font-black uppercase tracking-widest border border-green-500/30">
              Highly Secure
            </span>
          </div>
          <h3 className="text-2xl font-black mb-2">Two-Factor Auth</h3>
          <p className="text-slate-400 font-medium mb-8">Add an additional layer of protection to your account using TOTP apps.</p>
          <button className="w-full sm:w-auto px-8 py-3.5 bg-white text-black rounded-2xl font-black hover:bg-slate-100 transition-all">
            Configure 2FA
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl border-2 border-slate-100 dark:border-slate-800 hover:border-blue-500/20 transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                <Smartphone className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="font-black">Active Devices</h4>
            </div>
            <p className="text-sm text-slate-500 mb-6 font-medium">Currently logged in on 3 devices.</p>
            <button className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">Manage Sessions</button>
          </div>
          <div className="p-6 rounded-3xl border-2 border-slate-100 dark:border-slate-800 hover:border-blue-500/20 transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl">
                <Globe className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h4 className="font-black">Login History</h4>
            </div>
            <p className="text-sm text-slate-500 mb-6 font-medium">Last login from London, UK.</p>
            <button className="text-sm font-bold text-amber-600 dark:text-amber-400 hover:underline">View All Logs</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppearanceSection({ darkMode, setDarkMode }: { darkMode: boolean, setDarkMode: (v: boolean) => void }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title="Visual Identity" 
        description="Personalize your workspace environment to suit your productivity needs." 
      />

      <div className="space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ThemeCard 
            label="Daylight" 
            active={!darkMode} 
            onClick={() => setDarkMode(false)}
            icon={<Sun className="w-6 h-6" />}
            colors="bg-white"
          />
          <ThemeCard 
            label="Midnight" 
            active={darkMode} 
            onClick={() => setDarkMode(true)}
            icon={<Moon className="w-6 h-6" />}
            colors="bg-slate-950"
          />
        </div>

        <div className="space-y-6">
          <h3 className="font-black text-lg">System Layout</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="font-bold">Compact Mode</span>
              <Toggle />
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="font-bold">High Contrast Text</span>
              <Toggle />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DataSection() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title="Data & Privacy" 
        description="Control how your data is processed and manage your export preferences." 
      />

      <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-dashed">
        <div className="flex flex-col items-center text-center space-y-6 py-10">
          <div className="w-20 h-20 rounded-3xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
            <Database className="w-10 h-10 text-slate-400 dark:text-slate-600" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-black">Export Personal Data</h3>
            <p className="text-slate-500 dark:text-slate-500 max-w-sm font-medium">Download a JSON copy of all your settings, preferences, and workspace data.</p>
          </div>
          <button className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-black rounded-2xl font-black hover:scale-105 transition-all">
            Request Export
          </button>
        </div>
      </div>
    </div>
  );
}

function ThemeCard({ label, active, onClick, icon, colors }: { label: string, active: boolean, onClick: () => void, icon: React.ReactNode, colors: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "relative group flex flex-col items-start gap-4 p-6 rounded-[2rem] border-4 transition-all duration-500 overflow-hidden",
        active 
          ? "border-blue-600 bg-white dark:bg-slate-900 shadow-2xl shadow-blue-500/10" 
          : "border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 hover:border-slate-200 dark:hover:border-slate-800"
      )}
    >
      <div className={cn(
        "p-3 rounded-2xl transition-colors duration-500",
        active ? "bg-blue-600 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
      )}>
        {icon}
      </div>
      <div className="w-full space-y-3">
        <p className={cn("font-black uppercase tracking-widest text-xs", active ? "text-blue-600 dark:text-blue-400" : "text-slate-400")}>
          {label}
        </p>
        <div className={cn("w-full h-24 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden", colors)}>
          <div className="p-3 space-y-2">
            <div className="w-1/2 h-2 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-900" />
            <div className="w-3/4 h-2 rounded-full bg-slate-100 dark:bg-slate-900" />
          </div>
        </div>
      </div>
      {active && (
        <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
          <Check className="w-5 h-5 text-white" />
        </div>
      )}
    </button>
  );
}

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [enabled, setEnabled] = useState(defaultChecked);
  
  return (
    <button
      onClick={() => setEnabled(!enabled)}
      role="switch"
      aria-checked={enabled}
      className={cn(
        "relative inline-flex h-8 w-14 items-center rounded-full transition-all duration-500 outline-none focus:ring-4 focus:ring-blue-500/20",
        enabled ? "bg-blue-600 shadow-lg shadow-blue-500/30" : "bg-slate-200 dark:bg-slate-800"
      )}
    >
      <span
        className={cn(
          "inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-500 ease-in-out shadow-sm",
          enabled ? "translate-x-7" : "translate-x-1"
        )}
      />
    </button>
  );
}