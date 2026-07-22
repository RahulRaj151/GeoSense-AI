import React from 'react';
import { useSimulation, UserRole } from '../context/SimulationContext';
import { 
  Activity, 
  Map as MapIcon, 
  ShieldAlert, 
  TrendingUp, 
  Heart, 
  Layers, 
  Sliders, 
  Eye, 
  Cpu, 
  Users,
  Compass
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { userRole, setUserRole, currentCityName, setCurrentCityName } = useSimulation();

  const navigationItems = [
    { id: 'dashboard', label: 'Command Center', icon: Activity, roles: ['Admin', 'Government'] },
    { id: 'map', label: 'GIS Live Map', icon: MapIcon, roles: ['Admin', 'Government', 'Citizen'] },
    { id: 'policy', label: 'Policy Simulator', icon: Sliders, roles: ['Admin', 'Government'] },
    { id: 'enforcement', label: 'Enforcement Intel', icon: ShieldAlert, roles: ['Admin', 'Government'] },
    { id: 'digital-twin', label: 'Urban Digital Twin', icon: Eye, roles: ['Admin', 'Government'] },
    { id: 'health', label: 'Citizen Health AI', icon: Heart, roles: ['Admin', 'Citizen', 'Government'] },
  ];

  const cities = ['Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Hyderabad', 'Kolkata', 'Bhubaneswar'];

  return (
    <aside className="w-64 border-r border-cyber-border bg-cyber-bg flex flex-col h-screen shrink-0 text-slate-200">
      {/* Brand Header */}
      <div className="p-6 border-b border-cyber-border flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-violet flex items-center justify-center shadow-glow-blue">
          <Compass className="h-6 w-6 text-white animate-spin-slow" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-wider text-white">GeoSense AI</h1>
          <p className="text-[10px] text-brand-cyan tracking-widest uppercase font-mono font-bold">Urban Operating OS</p>
        </div>
      </div>

      {/* Role-Based Access Control Switcher */}
      <div className="p-4 border-b border-cyber-border bg-slate-900/30">
        <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted block mb-2">
          Access Credentials
        </label>
        <div className="grid grid-cols-3 gap-1 p-1 bg-cyber-bg/80 border border-cyber-border rounded-md">
          {(['Citizen', 'Government', 'Admin'] as UserRole[]).map((role) => (
            <button
              key={role}
              onClick={() => {
                setUserRole(role);
                // Adjust default tab if role doesn't support the current active one
                if (role === 'Citizen' && activeTab !== 'health' && activeTab !== 'map') {
                  setActiveTab('health');
                }
              }}
              className={`text-[10px] py-1.5 rounded transition-all font-medium ${
                userRole === role
                  ? 'bg-brand-blue/20 text-brand-blue border border-brand-blue/30'
                  : 'text-cyber-textMuted hover:text-slate-200'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* City Navigator */}
      <div className="p-4 border-b border-cyber-border">
        <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted block mb-2">
          Target Smart City
        </label>
        <select
          value={currentCityName}
          onChange={(e) => setCurrentCityName(e.target.value)}
          className="w-full bg-cyber-bg/85 border border-cyber-border text-slate-200 py-2 px-3 rounded-md focus:outline-none focus:border-brand-blue text-sm font-medium"
        >
          {cities.map((city) => (
            <option key={city} value={city} className="bg-cyber-bg">
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <label className="px-3 text-[10px] uppercase font-mono font-bold text-cyber-textMuted block mb-2">
          Operations Dashboard
        </label>
        {navigationItems
          .filter((item) => item.roles.includes(userRole))
          .map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all font-medium group ${
                  isActive
                    ? 'bg-brand-blue/10 text-brand-blue border-l-4 border-brand-blue font-semibold'
                    : 'text-cyber-textMuted hover:text-slate-100 hover:bg-slate-800/20'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-brand-blue' : 'text-cyber-textMuted group-hover:text-slate-300'
                }`} />
                <span>{item.label}</span>
              </button>
            );
          })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-cyber-border flex flex-col gap-1 text-[10px] text-cyber-textMuted bg-slate-900/10 font-mono">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          <span>Sentinel-5P Connection: Live</span>
        </div>
        <div className="flex items-center gap-2">
          <Cpu className="h-3 w-3 text-brand-cyan" />
          <span>Decision Intel Engine: Active</span>
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
