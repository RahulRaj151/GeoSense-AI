import React, { useState, useEffect } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Wind, 
  Droplets, 
  Thermometer, 
  CloudRain, 
  Compass, 
  Clock, 
  TrendingUp, 
  MapPin 
} from 'lucide-react';

export const AirQualityCards: React.FC = () => {
  const { 
    currentCity, 
    simulatedAqi, 
    simulatedPollutants, 
    viewLevel, 
    setViewLevel 
  } = useSimulation();

  // Local real-time jitter simulation (slight fluctuation to feel "alive")
  const [jitterAqi, setJitterAqi] = useState(simulatedAqi);
  const [jitterPollutants, setJitterPollutants] = useState(simulatedPollutants);

  useEffect(() => {
    setJitterAqi(simulatedAqi);
    setJitterPollutants(simulatedPollutants);
  }, [simulatedAqi, simulatedPollutants]);

  useEffect(() => {
    const timer = setInterval(() => {
      // Slighly adjust values by +/- 1 or 2 units to mimic live telemetry
      setJitterAqi((prev) => {
        const diff = Math.random() > 0.5 ? 1 : -1;
        return Math.max(30, Math.min(prev + diff, 500));
      });
      setJitterPollutants((prev) => ({
        ...prev,
        pm25: Math.max(2, prev.pm25 + (Math.random() > 0.5 ? 1 : -1)),
        pm10: Math.max(5, prev.pm10 + (Math.random() > 0.5 ? 2 : -2)),
        o3: Math.max(5, prev.o3 + (Math.random() > 0.5 ? 1 : -1))
      }));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const getAqiColor = (aqi: number) => {
    if (aqi <= 50) return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', glow: 'text-emerald-400 value-glow-green', label: 'Good' };
    if (aqi <= 100) return { bg: 'bg-brand-emerald/10', text: 'text-brand-emerald', border: 'border-brand-emerald/30', glow: 'text-brand-emerald value-glow-green', label: 'Satisfactory' };
    if (aqi <= 200) return { bg: 'bg-brand-amber/10', text: 'text-brand-amber', border: 'border-brand-amber/30', glow: 'text-brand-amber value-glow-amber', label: 'Moderate' };
    if (aqi <= 300) return { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30', glow: 'text-orange-400 value-glow-amber', label: 'Poor' };
    if (aqi <= 400) return { bg: 'bg-brand-rose/10', text: 'text-brand-rose', border: 'border-brand-rose/30', glow: 'text-brand-rose value-glow-red', label: 'Very Poor' };
    return { bg: 'bg-red-700/20', text: 'text-red-500', border: 'border-red-600/40', glow: 'text-red-500 value-glow-red', label: 'Severe' };
  };

  const aqiStyle = getAqiColor(jitterAqi);

  const pollutantsInfo = [
    { name: 'PM2.5', value: jitterPollutants.pm25, unit: 'µg/m³', desc: 'Fine Respirable Dust', threshold: 60 },
    { name: 'PM10', value: jitterPollutants.pm10, unit: 'µg/m³', desc: 'Coarse Inhalable Dust', threshold: 100 },
    { name: 'NO2', value: jitterPollutants.no2, unit: 'µg/m³', desc: 'Nitrogen Dioxide', threshold: 80 },
    { name: 'SO2', value: jitterPollutants.so2, unit: 'µg/m³', desc: 'Sulfur Dioxide', threshold: 80 },
    { name: 'CO', value: jitterPollutants.co, unit: 'mg/m³', desc: 'Carbon Monoxide', threshold: 2 },
    { name: 'Ozone', value: jitterPollutants.o3, unit: 'µg/m³', desc: 'Ground-level Ozone', threshold: 180 },
  ];

  return (
    <div className="space-y-6">
      {/* Real-time telemetry header and view level controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-brand-blue animate-pulse" />
          <div>
            <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
              Telemetry Diagnostics: <span className="text-brand-cyan">{currentCity.name}</span>
            </h2>
            <p className="text-xs text-cyber-textMuted font-mono">Live feeds: CPCB Ground Station & Sentinel-5P Orbit</p>
          </div>
        </div>

        {/* View Granularity Selection */}
        <div className="flex bg-slate-900/60 p-1 border border-cyber-border rounded-lg max-w-max self-start md:self-auto font-mono text-xs">
          {(['city', 'zone', 'ward', 'street'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setViewLevel(level)}
              className={`px-3 py-1.5 rounded transition-all capitalize font-medium ${
                viewLevel === level
                  ? 'bg-brand-blue/20 text-brand-blue border border-brand-blue/30'
                  : 'text-cyber-textMuted hover:text-slate-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main AQI Display */}
        <div className="glass-panel p-6 flex flex-col items-center justify-center min-h-[280px] text-center glow-pulse-blue">
          <label className="text-xs uppercase font-mono font-bold text-cyber-textMuted tracking-wider mb-4 flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Granularity: {viewLevel} Scale
          </label>
          
          <div className="relative flex items-center justify-center w-40 h-40">
            {/* Visual background ring */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                className={`transition-all duration-1000 ${
                  jitterAqi <= 100 ? 'stroke-brand-emerald' : jitterAqi <= 200 ? 'stroke-brand-amber' : 'stroke-brand-rose'
                }`}
                strokeWidth="10"
                strokeDasharray={440}
                strokeDashoffset={440 - (Math.min(jitterAqi, 500) / 500) * 440}
                fill="transparent"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={`text-5xl font-extrabold tracking-tight ${aqiStyle.glow}`}>
                {jitterAqi}
              </span>
              <span className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted tracking-wider mt-1">AQI Index</span>
            </div>
          </div>

          <div className={`mt-4 px-4 py-1.5 rounded-full text-xs font-mono font-bold border ${aqiStyle.bg} ${aqiStyle.text} ${aqiStyle.border}`}>
            {aqiStyle.label}
          </div>
        </div>

        {/* Major Chemical Pollutants Grid */}
        <div className="xl:col-span-2 glass-panel p-6">
          <h3 className="text-xs uppercase font-mono font-bold text-cyber-textMuted tracking-wider mb-4">Chemical Composition Telemetry</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {pollutantsInfo.map((p) => {
              const excess = p.value > p.threshold;
              return (
                <div key={p.name} className="glass-panel-light p-4 relative overflow-hidden flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-cyber-textMuted block font-semibold">{p.name}</span>
                      <span className="text-[9px] text-cyber-textMuted block font-mono">{p.desc}</span>
                    </div>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      excess ? 'bg-brand-rose/10 text-brand-rose border border-brand-rose/20' : 'bg-brand-emerald/10 text-brand-emerald'
                    }`}>
                      {excess ? 'Exceeded' : 'Safe'}
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold text-slate-100 font-mono">{p.value}</span>
                    <span className="text-[10px] text-cyber-textMuted font-mono">{p.unit}</span>
                  </div>
                  {/* Visual limit gauge at card bottom */}
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-800">
                    <div 
                      className={`h-full ${excess ? 'bg-brand-rose' : 'bg-brand-emerald'}`} 
                      style={{ width: `${Math.min(100, (p.value / p.threshold) * 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Meteorology Telemetry Card */}
      <div className="glass-panel p-6">
        <h3 className="text-xs uppercase font-mono font-bold text-cyber-textMuted tracking-wider mb-4">Boundary-Layer Meteorology Feeds</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
              <Thermometer className="h-5 w-5 text-brand-blue" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-cyber-textMuted block">Temperature</span>
              <span className="text-base font-bold text-slate-100">{currentCity.weather.temp}°C</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-teal/10 flex items-center justify-center shrink-0">
              <Droplets className="h-5 w-5 text-brand-teal" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-cyber-textMuted block">Humidity</span>
              <span className="text-base font-bold text-slate-100">{currentCity.weather.humidity}%</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-violet/10 flex items-center justify-center shrink-0">
              <Wind className="h-5 w-5 text-brand-violet" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-cyber-textMuted block">Wind Velocity</span>
              <span className="text-base font-bold text-slate-100">{currentCity.weather.windSpeed} km/h</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-cyan/10 flex items-center justify-center shrink-0">
              <Compass className="h-5 w-5 text-brand-cyan animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-cyber-textMuted block">Wind Direction</span>
              <span className="text-base font-bold text-slate-100">{currentCity.weather.windDir}° NNE</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center shrink-0">
              <CloudRain className="h-5 w-5 text-brand-blue" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-cyber-textMuted block">Rainfall</span>
              <span className="text-base font-bold text-slate-100">{currentCity.weather.rainfall} mm</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-amber/10 flex items-center justify-center shrink-0">
              <TrendingUp className="h-5 w-5 text-brand-amber" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-cyber-textMuted block">Atm Pressure</span>
              <span className="text-base font-bold text-slate-100">{currentCity.weather.pressure} hPa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AirQualityCards;
