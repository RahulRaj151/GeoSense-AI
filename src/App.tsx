import React, { useState } from 'react';
import { SimulationProvider, useSimulation } from './context/SimulationContext';
import Sidebar from './components/Sidebar';
import AirQualityCards from './components/AirQualityCards';
import SourceAttribution from './components/SourceAttribution';
import ForecastChart from './components/ForecastChart';
import RecommendationEngine from './components/RecommendationEngine';
import HealthRiskAI from './components/HealthRiskAI';
import DigitalTwin from './components/DigitalTwin';
import EnforcementIntel from './components/EnforcementIntel';
import PolicySimulator from './components/PolicySimulator';
import MultiCityCompare from './components/MultiCityCompare';
import LeafletMap from './components/LeafletMap';
import AICopilot from './components/AICopilot';
import { 
  Menu, 
  User, 
  Map as MapIcon, 
  Compass, 
  Bell, 
  Info,
  Sliders,
  Sparkles
} from 'lucide-react';

const DashboardContent: React.FC<{ activeTab: string; setActiveTab: (tab: string) => void }> = ({ activeTab, setActiveTab }) => {
  const { currentCity, simulatedAqi, layers, toggleLayer, userRole } = useSimulation();

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-cyber-bg text-slate-100">
      {/* Top Header Bar */}
      <header className="h-16 border-b border-cyber-border px-6 flex items-center justify-between bg-cyber-bg/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3">
          <Menu className="h-5 w-5 md:hidden text-cyber-textMuted" />
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-brand-blue" />
            <span className="font-bold text-sm tracking-wider uppercase font-mono">{activeTab.replace('-', ' ')} Mode</span>
          </div>
          <span className="h-4 w-px bg-cyber-border hidden sm:inline"></span>
          <div className="text-xs text-cyber-textMuted hidden sm:flex items-center gap-1 font-mono">
            <span>Operational Center:</span>
            <span className="text-slate-200 font-bold">{currentCity.name}</span>
          </div>
        </div>

        {/* Global Notifications and Profile Status */}
        <div className="flex items-center gap-4">
          {/* Quick Stats Banner */}
          <div className="hidden md:flex items-center gap-2 bg-slate-900/50 border border-cyber-border px-3 py-1 rounded font-mono text-xs">
            <Sparkles className="h-3.5 w-3.5 text-brand-cyan animate-pulse" />
            <span>Active Sensors: <span className="text-brand-cyan font-bold">142</span></span>
            <span className="h-3 w-px bg-cyber-border"></span>
            <span>Target AQI: <span className="text-brand-rose font-bold">{simulatedAqi}</span></span>
          </div>

          <button className="relative p-1.5 rounded hover:bg-slate-800 text-cyber-textMuted hover:text-slate-200 transition-colors">
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-brand-rose"></span>
          </button>
          
          <div className="flex items-center gap-2 border border-cyber-border rounded px-2.5 py-1 bg-slate-900/40">
            <div className="h-5 w-5 rounded-full bg-brand-violet/20 flex items-center justify-center border border-brand-violet/40">
              <User className="h-3 w-3 text-brand-violet" />
            </div>
            <span className="text-xs font-medium font-mono text-cyber-textMuted">{userRole}</span>
          </div>
        </div>
      </header>

      {/* Main Viewport Workspace */}
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* TAB 1: Command Center Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Real-time compositions */}
            <AirQualityCards />

            {/* AI apportionments and forecasting charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SourceAttribution />
              <ForecastChart />
            </div>

            {/* AI Interventions and City Comparison grids */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <RecommendationEngine />
              <MultiCityCompare />
            </div>
          </div>
        )}

        {/* TAB 2: Fullscreen GIS Map View */}
        {activeTab === 'map' && (
          <div className="h-full flex flex-col md:flex-row gap-6 min-h-[500px]">
            {/* Fullscreen Map Frame */}
            <div className="flex-1 h-full min-h-[450px]">
              <LeafletMap />
            </div>

            {/* Float Layer Control Sidebar */}
            <div className="w-full md:w-64 glass-panel p-6 shrink-0 flex flex-col gap-4 font-mono text-xs">
              <h3 className="font-bold text-slate-100 uppercase border-b border-cyber-border pb-2 flex items-center gap-1.5">
                <MapIcon className="h-4 w-4 text-brand-blue" /> GIS Layer Controls
              </h3>
              
              <div className="space-y-3">
                {Object.keys(layers).map((layerKey) => (
                  <label 
                    key={layerKey} 
                    className="flex items-center justify-between p-2 rounded bg-slate-900/40 border border-cyber-border hover:border-cyber-borderHover cursor-pointer select-none"
                  >
                    <span className="capitalize">{layerKey.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <input 
                      type="checkbox"
                      checked={layers[layerKey as keyof typeof layers]}
                      onChange={() => toggleLayer(layerKey)}
                      className="rounded bg-cyber-bg border-cyber-border text-brand-blue focus:ring-0 focus:ring-offset-0"
                    />
                  </label>
                ))}
              </div>

              <div className="flex items-start gap-1.5 p-2.5 rounded bg-slate-950/20 text-[9px] text-cyber-textMuted border border-cyber-border">
                <Info className="h-4 w-4 text-brand-cyan shrink-0" />
                <span>Layers draw dynamically from Sentinel-5P, NASA FIRMS, and local municipal road vector caches.</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Policy Simulation levers */}
        {activeTab === 'policy' && <PolicySimulator />}

        {/* TAB 4: Enforcement priorities & TSP routing */}
        {activeTab === 'enforcement' && <EnforcementIntel />}

        {/* TAB 5: 3D Urban Digital Twin */}
        {activeTab === 'digital-twin' && <DigitalTwin />}

        {/* TAB 6: Health center advisories */}
        {activeTab === 'health' && <HealthRiskAI />}

      </main>

      {/* Floating conversational AI Copilot (always running in background) */}
      <AICopilot />
    </div>
  );
};

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  return (
    <SimulationProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-cyber-bg font-sans">
        {/* Navigation Command Center Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* Main Dashboard workspace */}
        <DashboardContent activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </SimulationProvider>
  );
};

export default App;
