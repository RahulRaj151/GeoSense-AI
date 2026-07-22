import React from 'react';
import { useSimulation, InspectionTask } from '../context/SimulationContext';
import { 
  ShieldAlert, 
  MapPin, 
  Camera, 
  FileText, 
  Navigation, 
  AlertTriangle, 
  Check, 
  Play 
} from 'lucide-react';

export const EnforcementIntel: React.FC = () => {
  const { inspections, optimizedRoute, triggerInspectionAction } = useSimulation();

  const getPriorityColor = (score: number) => {
    if (score >= 90) return 'text-brand-rose bg-brand-rose/10 border-brand-rose/20';
    if (score >= 75) return 'text-brand-amber bg-brand-amber/10 border-brand-amber/20';
    return 'text-brand-blue bg-brand-blue/10 border-brand-blue/20';
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 text-slate-200">
      {/* Target Inspections Queue */}
      <div className="xl:col-span-2 space-y-4">
        <div className="glass-panel p-6">
          <div className="flex items-center gap-2 border-b border-cyber-border pb-3 mb-4">
            <ShieldAlert className="h-5 w-5 text-brand-rose" />
            <div>
              <h3 className="font-semibold text-slate-100">Enforcement Target Dispatch Queue</h3>
              <p className="text-xs text-cyber-textMuted font-mono">Prioritized based on sensor anomalies and satellite signatures</p>
            </div>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {inspections.length === 0 ? (
              <div className="text-center py-8 text-cyber-textMuted font-mono text-xs">
                No active violations detected. Enforcement operations clear.
              </div>
            ) : (
              inspections.map((task) => (
                <div key={task.id} className="p-4 bg-slate-900/40 border border-cyber-border rounded-lg space-y-4 hover:border-cyber-borderHover transition-all">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-100">{task.name}</span>
                        <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-cyber-textMuted border border-cyber-border">
                          {task.type}
                        </span>
                      </div>
                      <p className="text-xs text-cyber-textMuted flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> Coords: {task.lat.toFixed(4)}, {task.lng.toFixed(4)}
                      </p>
                    </div>

                    <div className={`px-2.5 py-1 border rounded text-xs font-mono font-bold ${getPriorityColor(task.priorityScore)}`}>
                      Score: {task.priorityScore}%
                    </div>
                  </div>

                  {/* Violation Details */}
                  <div className="bg-slate-950/40 p-3 rounded border border-cyber-border text-xs leading-relaxed font-mono text-brand-amber flex items-start gap-2">
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                    <span>{task.reason}</span>
                  </div>

                  {/* Evidence Package Accordion */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10px] font-mono">
                    <div className="bg-slate-950/20 p-2.5 rounded border border-cyber-border space-y-1 text-cyber-textMuted">
                      <span className="text-brand-cyan font-bold flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5" /> Satellite Anomalies Log
                      </span>
                      <p>{task.evidence.satelliteLog}</p>
                    </div>

                    <div className="bg-slate-950/20 p-2.5 rounded border border-cyber-border space-y-1 text-cyber-textMuted">
                      <span className="text-brand-violet font-bold flex items-center gap-1">
                        <Camera className="h-3.5 w-3.5" /> Environmental Audit Records
                      </span>
                      <p>Historical Violations: {task.evidence.historicalViolations} warnings. Permit: {task.permitStatus}</p>
                    </div>
                  </div>

                  {/* Action Dispatch Buttons */}
                  <div className="flex items-center justify-end gap-2 border-t border-cyber-border pt-3">
                    <button
                      onClick={() => triggerInspectionAction(task.id, 'warn')}
                      className="px-2.5 py-1.5 rounded text-xs font-mono font-bold bg-slate-900 border border-cyber-border hover:bg-slate-800 text-slate-200"
                    >
                      Issue Warning
                    </button>
                    
                    {task.type === 'Construction' ? (
                      <button
                        onClick={() => triggerInspectionAction(task.id, 'pause')}
                        className="px-2.5 py-1.5 rounded text-xs font-mono font-bold bg-brand-amber/20 border border-brand-amber/30 hover:bg-brand-amber/30 text-brand-amber"
                      >
                        Enforce Pause
                      </button>
                    ) : (
                      <button
                        onClick={() => triggerInspectionAction(task.id, 'close')}
                        className="px-2.5 py-1.5 rounded text-xs font-mono font-bold bg-brand-rose/20 border border-brand-rose/30 hover:bg-brand-rose/30 text-brand-rose"
                      >
                        Halt Plant
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Optimized Routing Inspector Card */}
      <div className="space-y-6">
        <div className="glass-panel p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-cyber-border pb-3">
            <Navigation className="h-5 w-5 text-brand-blue" />
            <h3 className="font-semibold text-slate-100">Optimized Route Plan</h3>
          </div>

          <p className="text-xs text-cyber-textMuted leading-normal">
            To maximize compliance enforcement efficiency, the AI Dispatcher has computed the shortest inspector path (TSP) covering all outstanding violation nodes.
          </p>

          {/* Route Metrics */}
          <div className="grid grid-cols-2 gap-4 font-mono text-center">
            <div className="bg-slate-900/60 p-3 border border-cyber-border rounded">
              <span className="text-[10px] text-cyber-textMuted block uppercase">Total Distance</span>
              <span className="text-xl font-bold text-slate-200">18.4 km</span>
            </div>
            <div className="bg-slate-900/60 p-3 border border-cyber-border rounded">
              <span className="text-[10px] text-cyber-textMuted block uppercase">Nodes Covered</span>
              <span className="text-xl font-bold text-slate-200">{inspections.length} Stations</span>
            </div>
          </div>

          {/* Waypoints path */}
          <div className="space-y-3 font-mono text-xs">
            <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted tracking-wider block">
              Optimized Sequence
            </label>
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              <div className="flex items-center gap-2 p-2 bg-slate-900/30 border border-cyber-border rounded">
                <span className="h-4 w-4 bg-brand-blue/20 text-brand-blue rounded-full flex items-center justify-center font-bold text-[10px]">HQ</span>
                <span className="text-[10px] text-slate-300">CPCB Command Center (Base)</span>
              </div>

              {inspections.map((task, index) => (
                <div key={task.id} className="flex items-center gap-2 p-2 bg-slate-900/30 border border-cyber-border rounded ml-4 border-l-2 border-l-brand-blue">
                  <span className="h-4 w-4 bg-slate-800 text-cyber-textMuted rounded-full flex items-center justify-center font-bold text-[10px]">
                    {index + 1}
                  </span>
                  <div className="truncate">
                    <p className="text-[10px] text-slate-300 font-bold truncate">{task.name}</p>
                    <p className="text-[9px] text-cyber-textMuted">{task.type} node</p>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-2 p-2 bg-slate-900/30 border border-cyber-border rounded">
                <span className="h-4 w-4 bg-brand-blue/20 text-brand-blue rounded-full flex items-center justify-center font-bold text-[10px]">HQ</span>
                <span className="text-[10px] text-slate-300">CPCB Command Center (Return)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EnforcementIntel;
