import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Sliders, ShieldAlert, AlertCircle, TrendingDown, Users, DollarSign, Heart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const PolicySimulator: React.FC = () => {
  const { policies, togglePolicy, resetPolicies, simulatedAqi, currentCity } = useSimulation();

  // Dynamic calculations for the policy charts
  const baseAqi = currentCity.aqi;
  const aqiChange = simulatedAqi - baseAqi;

  // Calculate stats based on active policies
  let dailyCost = 0; // in Millions INR
  let carbonSaved = 0; // in Tons CO2
  let hospitalReduction = 0; // % drop
  let satisfaction = 62; // base %

  if (policies.banDieselTrucks) {
    dailyCost += 1.8;
    carbonSaved += 18.2;
    hospitalReduction += 8;
    satisfaction += 8;
  }
  if (policies.increaseEvBuses) {
    dailyCost += 0.8;
    carbonSaved += 5.2;
    hospitalReduction += 4;
    satisfaction += 5;
  }
  if (policies.stopConstruction) {
    dailyCost += 4.5;
    carbonSaved += 8.4;
    hospitalReduction += 12;
    satisfaction += 10;
  }
  if (policies.closeIndustries) {
    dailyCost += 12.0;
    carbonSaved += 24.5;
    hospitalReduction += 15;
    satisfaction += 12;
  }
  if (policies.increaseMetro) {
    dailyCost += 1.2;
    carbonSaved += 3.6;
    hospitalReduction += 2;
    satisfaction += 4;
  }
  if (policies.plantTrees) {
    dailyCost += 0.4;
    carbonSaved += 1.2;
    hospitalReduction += 1;
    satisfaction += 3;
  }

  const comparisonData = [
    { name: 'Air Quality', Base: baseAqi, Projected: simulatedAqi },
  ];

  const benefitsData = [
    { name: 'Carbon Drop (Tons)', value: carbonSaved, fill: '#10b981' },
    { name: 'Hospital Red. (%)', value: hospitalReduction, fill: '#3b82f6' },
    { name: 'Citizen Sat. (%)', value: satisfaction, fill: '#8b5cf6' },
    { name: 'Daily Cost (M INR)', value: dailyCost, fill: '#f43f5e' }
  ];

  const policyItems = [
    { key: 'banDieselTrucks', label: 'Ban Diesel Trucks', desc: 'Divert commercial diesel traffic', cost: '1.8M INR/d', impact: 'Medium' },
    { key: 'increaseEvBuses', label: 'Increase EV Buses', desc: 'Deploy feeder electric transit', cost: '0.8M INR/d', impact: 'Low' },
    { key: 'stopConstruction', label: 'Stop Construction', desc: 'Pause active excavation works', cost: '4.5M INR/d', impact: 'Critical' },
    { key: 'closeIndustries', label: 'Close Industries', desc: 'Shutdown major smelting stacks', cost: '12.0M INR/d', impact: 'Critical' },
    { key: 'increaseMetro', label: 'Increase Metro', desc: 'Boost headway frequencies', cost: '1.2M INR/d', impact: 'Medium' },
    { key: 'plantTrees', label: 'Plant Urban Forests', desc: 'Afforestation buffers along roads', cost: '0.4M INR/d', impact: 'Low' }
  ];

  return (
    <div className="space-y-6 text-slate-200">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2">
          <Sliders className="h-5 w-5 text-brand-blue" />
          <div>
            <h3 className="font-semibold text-slate-100">Urban Policy Simulation Engine</h3>
            <p className="text-xs text-cyber-textMuted font-mono">Evaluate socio-economic costs and ecological benefits</p>
          </div>
        </div>

        <button
          onClick={resetPolicies}
          className="px-3 py-1 rounded bg-slate-900 border border-cyber-border text-xs font-mono font-bold hover:bg-slate-800 text-slate-200"
        >
          Reset All Policies
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Levers List Selector */}
        <div className="glass-panel p-6 space-y-4">
          <h3 className="text-xs uppercase font-mono font-bold text-cyber-textMuted tracking-wider flex items-center gap-1.5">
            <Sliders className="h-4 w-4" /> Administrative Policy Levers
          </h3>

          <div className="space-y-3">
            {policyItems.map((policy) => {
              const active = policies[policy.key as keyof typeof policies];
              return (
                <div 
                  key={policy.key}
                  onClick={() => togglePolicy(policy.key as any)}
                  className={`p-3 border rounded-lg cursor-pointer transition-all flex items-center justify-between gap-4 ${
                    active 
                      ? 'bg-brand-blue/15 border-brand-blue/40 shadow-glow-blue' 
                      : 'bg-slate-900/30 border-cyber-border hover:border-cyber-borderHover'
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-200 block">{policy.label}</span>
                    <span className="text-[10px] text-cyber-textMuted block font-mono">{policy.desc}</span>
                  </div>

                  <div className="text-right font-mono text-[9px] text-cyber-textMuted shrink-0">
                    <p>Est: {policy.cost}</p>
                    <span className={`inline-block px-1 rounded font-bold mt-1 ${
                      policy.impact === 'Critical' ? 'bg-brand-rose/15 text-brand-rose' : 'bg-brand-amber/15 text-brand-amber'
                    }`}>
                      {policy.impact}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Charts & Analytics Visuals */}
        <div className="xl:col-span-2 space-y-6">
          {/* Metrics summary cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-panel p-4 flex items-center gap-3">
              <div className="h-9 w-9 bg-brand-emerald/10 text-brand-emerald rounded-lg flex items-center justify-center shrink-0">
                <TrendingDown className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-cyber-textMuted block">AQI Net Change</span>
                <span className="text-base font-bold text-brand-emerald font-mono">{aqiChange} pts</span>
              </div>
            </div>

            <div className="glass-panel p-4 flex items-center gap-3">
              <div className="h-9 w-9 bg-brand-cyan/10 text-brand-cyan rounded-lg flex items-center justify-center shrink-0">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-cyber-textMuted block">Hospital Load Red.</span>
                <span className="text-base font-bold text-brand-cyan font-mono">-{hospitalReduction}%</span>
              </div>
            </div>

            <div className="glass-panel p-4 flex items-center gap-3">
              <div className="h-9 w-9 bg-brand-rose/10 text-brand-rose rounded-lg flex items-center justify-center shrink-0">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-cyber-textMuted block">Daily Econ Loss</span>
                <span className="text-base font-bold text-brand-rose font-mono">{dailyCost.toFixed(1)}M INR</span>
              </div>
            </div>

            <div className="glass-panel p-4 flex items-center gap-3">
              <div className="h-9 w-9 bg-brand-violet/10 text-brand-violet rounded-lg flex items-center justify-center shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono text-cyber-textMuted block">Citizen Support</span>
                <span className="text-base font-bold text-brand-violet font-mono">{satisfaction}%</span>
              </div>
            </div>
          </div>

          {/* Recharts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AQI Comparison Chart */}
            <div className="glass-panel p-4 space-y-4">
              <span className="text-[10px] font-mono font-bold text-cyber-textMuted block uppercase">AQI Impact (Lower is better)</span>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} fontFamily="monospace" />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
                    <Bar dataKey="Base" fill="#64748b" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Projected" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Policy Impact Indexes */}
            <div className="glass-panel p-4 space-y-4">
              <span className="text-[10px] font-mono font-bold text-cyber-textMuted block uppercase">Policy Performance Indexes</span>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={benefitsData} layout="vertical" margin={{ top: 5, right: 10, left: 30, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" />
                    <XAxis type="number" stroke="#64748b" fontSize={10} tickLine={false} fontFamily="monospace" />
                    <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={8} tickLine={false} axisLine={false} fontFamily="monospace" />
                    <Tooltip />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PolicySimulator;
