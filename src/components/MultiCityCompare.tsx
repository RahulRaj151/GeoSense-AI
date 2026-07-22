import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { CITIES } from '../utils/mockData';
import { 
  Building2, 
  Car, 
  Factory, 
  Wind, 
  Activity, 
  Heart, 
  CheckCircle2, 
  Globe 
} from 'lucide-react';

export const MultiCityCompare: React.FC = () => {
  const { currentCityName, setCurrentCityName } = useSimulation();

  const citiesList = Object.values(CITIES);

  const getAqiColor = (aqi: number) => {
    if (aqi <= 50) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5';
    if (aqi <= 100) return 'text-brand-emerald border-brand-emerald/30 bg-brand-emerald/5';
    if (aqi <= 200) return 'text-brand-amber border-brand-amber/30 bg-brand-amber/5';
    if (aqi <= 300) return 'text-orange-400 border-orange-500/30 bg-orange-500/5';
    return 'text-brand-rose border-brand-rose/30 bg-brand-rose/5';
  };

  const getPrimarySourceIcon = (attribution: typeof CITIES.Delhi.sourceAttribution) => {
    const max = Math.max(attribution.construction, attribution.traffic, attribution.industrial);
    if (max === attribution.construction) return { name: 'Construction Dust', icon: Building2, color: 'text-brand-amber' };
    if (max === attribution.traffic) return { name: 'Vehicular Traffic', icon: Car, color: 'text-brand-blue' };
    return { name: 'Industrial Emissions', icon: Factory, color: 'text-brand-violet' };
  };

  return (
    <div className="glass-panel p-6 space-y-6 text-slate-200">
      {/* Module Title */}
      <div className="flex items-center gap-2 border-b border-cyber-border pb-4">
        <Globe className="h-5 w-5 text-brand-cyan animate-pulse" />
        <div>
          <h3 className="font-semibold text-slate-100">National Multi-City Command Center</h3>
          <p className="text-xs text-cyber-textMuted font-mono">Cross-municipal telemetry aggregation and performance indexing</p>
        </div>
      </div>

      {/* Grid Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {citiesList.map((city) => {
          const isActive = currentCityName === city.name;
          const aqiStyle = getAqiColor(city.aqi);
          const srcInfo = getPrimarySourceIcon(city.sourceAttribution);
          const SrcIcon = srcInfo.icon;

          // Perform metrics calculation
          const performanceScore = Math.max(45, 100 - Math.round(city.aqi * 0.15));
          const healthIndex = Math.max(40, 100 - Math.round(city.aqi * 0.18));

          return (
            <div 
              key={city.name}
              onClick={() => setCurrentCityName(city.name)}
              className={`p-4 border rounded-lg cursor-pointer transition-all flex flex-col justify-between min-h-[190px] relative ${
                isActive 
                  ? 'bg-brand-cyan/10 border-brand-cyan shadow-glow-blue' 
                  : 'bg-slate-900/30 border-cyber-border hover:border-cyber-borderHover'
              }`}
            >
              {/* City Title */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-100">{city.name}</h4>
                  <span className="text-[9px] text-cyber-textMuted font-mono uppercase block">Geo Center</span>
                </div>
                {isActive && (
                  <span className="text-[8px] font-mono font-bold bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan px-1.5 py-0.5 rounded">
                    Active Target
                  </span>
                )}
              </div>

              {/* AQI Display */}
              <div className="my-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-cyber-textMuted block font-mono">Telemetry AQI</span>
                  <span className={`text-3xl font-extrabold font-mono ${aqiStyle}`}>
                    {city.aqi}
                  </span>
                </div>

                {/* Primary Source representation */}
                <div className="text-right flex flex-col items-end">
                  <span className="text-[9px] text-cyber-textMuted font-mono block">Primary Driver</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <SrcIcon className={`h-4.5 w-4.5 ${srcInfo.color}`} />
                    <span className="text-xs font-semibold text-slate-200">{srcInfo.name}</span>
                  </div>
                </div>
              </div>

              {/* Administrative metrics */}
              <div className="border-t border-cyber-border pt-3 grid grid-cols-2 gap-2 text-[9px] font-mono text-cyber-textMuted">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-emerald" />
                  <div>
                    <span className="block text-slate-400 font-bold">{performanceScore}%</span>
                    <span>Admin Score</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-brand-rose" />
                  <div>
                    <span className="block text-slate-400 font-bold">{healthIndex}%</span>
                    <span>Health Index</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default MultiCityCompare;
