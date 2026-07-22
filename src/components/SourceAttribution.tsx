import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Building2, 
  Car, 
  Factory, 
  Trash2, 
  Wind, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  AlertTriangle,
  History
} from 'lucide-react';
import { Cell, PieChart, Pie, ResponsiveContainer } from 'recharts';

export const SourceAttribution: React.FC = () => {
  const { simulatedAttribution, currentCity } = useSimulation();

  const data = [
    { name: 'Construction Dust', value: simulatedAttribution.construction, color: '#f59e0b', icon: Building2 },
    { name: 'Vehicular Traffic', value: simulatedAttribution.traffic, color: '#3b82f6', icon: Car },
    { name: 'Industrial Stack', value: simulatedAttribution.industrial, color: '#8b5cf6', icon: Factory },
    { name: 'Garbage Incineration', value: simulatedAttribution.garbage, color: '#f43f5e', icon: Trash2 },
    { name: 'Aeolian & Natural', value: simulatedAttribution.natural, color: '#10b981', icon: Wind },
  ].filter(item => item.value > 0);

  // Confidence calculations based on active sensors
  const totalSensors = currentCity.constructionSites.length + currentCity.industrialZones.length + currentCity.hotspots.length;
  const confidenceScore = totalSensors > 4 ? 94 : 88;

  return (
    <div className="glass-panel p-6 space-y-6">
      {/* Title & Agent Header */}
      <div className="flex items-center justify-between border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-brand-violet animate-pulse" />
          <div>
            <h3 className="font-semibold text-slate-100">AI Source Attribution Agent</h3>
            <p className="text-xs text-cyber-textMuted font-mono">Dynamic multi-point apportionment analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-brand-violet/10 border border-brand-violet/20 font-mono text-xs text-brand-violet">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Confidence: {confidenceScore}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Recharts Apportionment Pie Chart */}
        <div className="h-48 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute flex flex-col items-center">
            <span className="text-2xl font-bold text-slate-100 font-mono">100%</span>
            <span className="text-[9px] uppercase font-mono font-bold text-cyber-textMuted">Apportioned</span>
          </div>
        </div>

        {/* Breakdown Indicators */}
        <div className="space-y-3">
          {data.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.name} className="flex items-center justify-between p-2 bg-slate-900/30 border border-cyber-border rounded">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-6 rounded-full" style={{ backgroundColor: item.color }} />
                  <Icon className="h-4 w-4 text-cyber-textMuted" />
                  <span className="text-xs text-slate-200 font-medium">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-100 font-mono" style={{ color: item.color }}>
                  {item.value}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Attribution Evidence Package */}
      <div className="border-t border-cyber-border pt-4 space-y-4">
        <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted tracking-wider block">
          Telemetry Apportionment Reasoning
        </label>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          {/* Satellite Analytics */}
          <div className="glass-panel-light p-3 space-y-1">
            <span className="text-[9px] text-brand-blue uppercase font-bold flex items-center gap-1">
              <Layers className="h-3 w-3" /> Orbital Thermal Hotspots
            </span>
            <p className="text-slate-300 leading-normal">
              {currentCity.hotspots.length > 0
                ? `Sentinel-5P detected ${currentCity.hotspots.length} active thermal anomalies in proximity, consistent with biomass/stubble fires.`
                : 'No active thermal anomalies detected within city boundaries by Sentinel-5P / MODIS.'}
            </p>
          </div>

          {/* Traffic Analytics */}
          <div className="glass-panel-light p-3 space-y-1">
            <span className="text-[9px] text-brand-cyan uppercase font-bold flex items-center gap-1">
              <Car className="h-3 w-3" /> Traffic Telematics
            </span>
            <p className="text-slate-300 leading-normal">
              Average speed on central road corridors is {currentCity.center[0] === 28.6139 ? '12 km/h' : '18 km/h'} due to congestion, causing heavy cold-start diesel exhaust plumes.
            </p>
          </div>

          {/* Weather Evidence */}
          <div className="glass-panel-light p-3 space-y-1">
            <span className="text-[9px] text-brand-emerald uppercase font-bold flex items-center gap-1">
              <Wind className="h-3 w-3" /> Meteorological Dispersion
            </span>
            <p className="text-slate-300 leading-normal">
              Wind flow is from the NNE at {currentCity.weather.windSpeed} km/h. Boundary layer height is restricted at 820m, trapping PM10/SO2 particulates near surface.
            </p>
          </div>

          {/* Historical Evidence */}
          <div className="glass-panel-light p-3 space-y-1">
            <span className="text-[9px] text-brand-violet uppercase font-bold flex items-center gap-1">
              <History className="h-3 w-3" /> Historical Comparison
            </span>
            <p className="text-slate-300 leading-normal">
              Today\'s PM10 concentration is 38% higher than the 30-day running baseline, highly correlated with local construction excavation intensity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SourceAttribution;
