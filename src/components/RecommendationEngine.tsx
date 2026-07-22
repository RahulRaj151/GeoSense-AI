import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Building2, 
  Car, 
  Factory, 
  TreePine, 
  Train, 
  Droplet, 
  ArrowDownRight, 
  ShieldAlert, 
  Zap, 
  Check 
} from 'lucide-react';

interface RecommendationItem {
  id: string;
  policyKey: 'banDieselTrucks' | 'increaseEvBuses' | 'stopConstruction' | 'closeIndustries' | 'increaseMetro' | 'plantTrees';
  title: string;
  description: string;
  source: string;
  aqiImpact: number;
  cost: string;
  carbonReduction: string;
  priorityScore: number;
  impactScore: 'High' | 'Medium' | 'Critical' | 'Low';
  icon: React.ComponentType<{ className?: string }>;
}

export const RecommendationEngine: React.FC = () => {
  const { policies, togglePolicy, simulatedAqi } = useSimulation();

  const recommendations: RecommendationItem[] = [
    {
      id: 'rec-1',
      policyKey: 'stopConstruction',
      title: 'Halt excavation at high-spiking sites',
      description: 'Temporarily pause earth excavation and concrete mixing at Sites 12, 14, and 18.',
      source: 'Construction Dust (42%)',
      aqiImpact: -45,
      cost: 'Low (Compensations)',
      carbonReduction: '8.4 Tons CO2eq/day',
      priorityScore: 96,
      impactScore: 'Critical',
      icon: Building2
    },
    {
      id: 'rec-2',
      policyKey: 'closeIndustries',
      title: 'Close Mayapuri Smelting Stack temporarily',
      description: 'Enforce temporary stack shutdowns in Mayapuri scrap industrial zone to arrest SO2 plume.',
      source: 'Industrial Stack (15%)',
      aqiImpact: -38,
      cost: 'High (Business Loss)',
      carbonReduction: '24.5 Tons CO2eq/day',
      priorityScore: 89,
      impactScore: 'High',
      icon: Factory
    },
    {
      id: 'rec-3',
      policyKey: 'banDieselTrucks',
      title: 'Enact heavy diesel truck traffic diversions',
      description: 'Restrict heavy commercial diesel trucks from entering central corridors between 8 AM and 10 PM.',
      source: 'Vehicular Traffic (28%)',
      aqiImpact: -32,
      cost: 'Medium (Logistics Delay)',
      carbonReduction: '18.2 Tons CO2eq/day',
      priorityScore: 84,
      impactScore: 'High',
      icon: Car
    },
    {
      id: 'rec-4',
      policyKey: 'increaseEvBuses',
      title: 'Increase electric bus frequency in Dwarka',
      description: 'Inject 45 spare electric feeder buses into the Dwarka sector to capture heavy commuters.',
      source: 'Vehicular Traffic (28%)',
      aqiImpact: -15,
      cost: 'Low (Operational Cost)',
      carbonReduction: '5.2 Tons CO2eq/day',
      priorityScore: 78,
      impactScore: 'Medium',
      icon: Train
    },
    {
      id: 'rec-5',
      policyKey: 'increaseMetro',
      title: 'Boost Metro transit frequencies',
      description: 'Decrease headway on Blue and Magenta lines during peak periods to encourage rapid transit.',
      source: 'Vehicular Traffic (28%)',
      aqiImpact: -12,
      cost: 'Medium (Power Draw)',
      carbonReduction: '3.6 Tons CO2eq/day',
      priorityScore: 72,
      impactScore: 'Medium',
      icon: Zap
    },
    {
      id: 'rec-6',
      policyKey: 'plantTrees',
      title: 'Deploy micro-forestry along urban greenbelts',
      description: 'Initiate dense afforestation buffer planting near high-traffic bypass highways.',
      source: 'Aeolian & Natural (6%)',
      aqiImpact: -8,
      cost: 'Low (Capital Grant)',
      carbonReduction: '45 Tons/year (Mature)',
      priorityScore: 65,
      impactScore: 'Low',
      icon: TreePine
    }
  ];

  return (
    <div className="glass-panel p-6 space-y-6">
      {/* Engine Header */}
      <div className="flex items-center justify-between border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-brand-emerald animate-pulse" />
          <div>
            <h3 className="font-semibold text-slate-100">AI Mitigation Recommendation Engine</h3>
            <p className="text-xs text-cyber-textMuted font-mono">Dynamic policy optimization based on active drivers</p>
          </div>
        </div>
        <div className="text-right font-mono text-xs">
          <span className="text-cyber-textMuted">Forecasted:</span>{' '}
          <span className="text-brand-cyan font-bold">{simulatedAqi} AQI</span>
        </div>
      </div>

      {/* Recommendations Cards List */}
      <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
        {recommendations.map((rec) => {
          const Icon = rec.icon;
          const isActive = policies[rec.policyKey];
          return (
            <div 
              key={rec.id} 
              className={`p-4 border rounded-lg transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                isActive 
                  ? 'bg-brand-emerald/10 border-brand-emerald/40 shadow-glow-green' 
                  : 'bg-slate-900/30 border-cyber-border hover:border-cyber-borderHover'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Visual Icon Badge */}
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center shrink-0 ${
                  isActive ? 'bg-brand-emerald/20 text-brand-emerald' : 'bg-slate-800 text-cyber-textMuted'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-medium text-sm text-slate-100">{rec.title}</h4>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyber-textMuted border border-cyber-border">
                      {rec.source}
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      rec.impactScore === 'Critical' ? 'bg-brand-rose/20 text-brand-rose' :
                      rec.impactScore === 'High' ? 'bg-brand-amber/20 text-brand-amber' : 'bg-brand-blue/20 text-brand-blue'
                    }`}>
                      {rec.impactScore}
                    </span>
                  </div>
                  <p className="text-xs text-cyber-textMuted">{rec.description}</p>

                  {/* Telemetry metadata metrics */}
                  <div className="flex items-center gap-4 pt-2 font-mono text-[10px] text-cyber-textMuted">
                    <span className="flex items-center gap-1">
                      Cost: <span className="text-slate-300 font-bold">{rec.cost}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      Carbon Drop: <span className="text-slate-300 font-bold">{rec.carbonReduction}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      Score: <span className="text-brand-blue font-bold">{rec.priorityScore}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end shrink-0">
                <div className="flex items-center gap-1 text-brand-emerald font-mono text-xs font-bold bg-brand-emerald/10 border border-brand-emerald/20 px-2 py-1 rounded">
                  <ArrowDownRight className="h-3.5 w-3.5" />
                  <span>{rec.aqiImpact} AQI</span>
                </div>
                
                <button
                  onClick={() => togglePolicy(rec.policyKey)}
                  className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition-all flex items-center gap-1 border ${
                    isActive 
                      ? 'bg-brand-emerald border-brand-emerald text-cyber-bg' 
                      : 'bg-cyber-bg hover:bg-slate-800 border-cyber-border text-slate-200'
                  }`}
                >
                  {isActive ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Enacted</span>
                    </>
                  ) : (
                    <span>Deploy</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default RecommendationEngine;
