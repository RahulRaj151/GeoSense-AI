import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { HEALTH_TRANSLATIONS } from '../utils/mockData';
import { 
  Heart, 
  User, 
  MapPin, 
  Languages, 
  AlertTriangle,
  Activity,
  Smile,
  Info,
  ShieldCheck
} from 'lucide-react';

export const HealthRiskAI: React.FC = () => {
  const { 
    citizenProfile, 
    updateCitizenProfile, 
    citizenHealthReport, 
    simulatedAqi 
  } = useSimulation();

  const lang = citizenProfile.language;
  const t = HEALTH_TRANSLATIONS[lang] || HEALTH_TRANSLATIONS.English;

  const languages = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Bengali'];

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
      case 'Moderate':
        return 'bg-brand-emerald/10 border-brand-emerald/30 text-brand-emerald';
      case 'High':
        return 'bg-brand-amber/10 border-brand-amber/30 text-brand-amber';
      case 'Severe':
        return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
      case 'Hazardous':
        return 'bg-brand-rose/10 border-brand-rose/30 text-brand-rose';
      default:
        return 'bg-slate-800 border-cyber-border text-slate-200';
    }
  };

  const handleMedicalHistoryChange = (key: 'asthma' | 'copd' | 'heartDisease' | 'pregnancy') => {
    updateCitizenProfile({
      medicalHistory: {
        ...citizenProfile.medicalHistory,
        [key]: !citizenProfile.medicalHistory[key]
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-slate-200">
      {/* Profiler Controls Card */}
      <div className="glass-panel p-6 space-y-5 lg:col-span-1">
        <div className="flex items-center gap-2 border-b border-cyber-border pb-3">
          <User className="h-5 w-5 text-brand-blue" />
          <h3 className="font-semibold text-slate-100">Citizen Profile Config</h3>
        </div>

        {/* Language Selection */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted flex items-center gap-1">
            <Languages className="h-3.5 w-3.5" /> Select Language / भाषा चुनें
          </label>
          <select
            value={citizenProfile.language}
            onChange={(e) => updateCitizenProfile({ language: e.target.value })}
            className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-brand-blue"
          >
            {languages.map((l) => (
              <option key={l} value={l} className="bg-cyber-bg">
                {l}
              </option>
            ))}
          </select>
        </div>

        {/* Age and Gender */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted">Age</label>
            <input
              type="number"
              value={citizenProfile.age}
              onChange={(e) => updateCitizenProfile({ age: parseInt(e.target.value) || 0 })}
              className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-brand-blue font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted">Gender</label>
            <select
              value={citizenProfile.gender}
              onChange={(e) => updateCitizenProfile({ gender: e.target.value })}
              className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-brand-blue"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Occupation & Location */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted">Occupation</label>
          <input
            type="text"
            value={citizenProfile.occupation}
            onChange={(e) => updateCitizenProfile({ occupation: e.target.value })}
            className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-brand-blue"
            placeholder="e.g. Traffic Cop, Teacher, Engineer"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted">Current Ward</label>
          <input
            type="text"
            value={citizenProfile.location}
            onChange={(e) => updateCitizenProfile({ location: e.target.value })}
            className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-brand-blue"
          />
        </div>

        {/* Medical History Conditions */}
        <div className="space-y-3 pt-2">
          <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted block">Clinical Vulnerabilities</label>
          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={citizenProfile.medicalHistory.asthma}
                onChange={() => handleMedicalHistoryChange('asthma')}
                className="rounded bg-cyber-bg border-cyber-border text-brand-blue focus:ring-0 focus:ring-offset-0"
              />
              <span>Asthma / Respiratory allergy</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={citizenProfile.medicalHistory.copd}
                onChange={() => handleMedicalHistoryChange('copd')}
                className="rounded bg-cyber-bg border-cyber-border text-brand-blue focus:ring-0 focus:ring-offset-0"
              />
              <span>COPD / Chronic respiratory disease</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={citizenProfile.medicalHistory.heartDisease}
                onChange={() => handleMedicalHistoryChange('heartDisease')}
                className="rounded bg-cyber-bg border-cyber-border text-brand-blue focus:ring-0 focus:ring-offset-0"
              />
              <span>Cardiac disorder / Heart disease</span>
            </label>
            {citizenProfile.gender === 'Female' && (
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={citizenProfile.medicalHistory.pregnancy}
                  onChange={() => handleMedicalHistoryChange('pregnancy')}
                  className="rounded bg-cyber-bg border-cyber-border text-brand-blue focus:ring-0 focus:ring-offset-0"
                />
                <span>Active Pregnancy</span>
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Diagnostic & Report Card */}
      <div className="glass-panel p-6 space-y-6 lg:col-span-2 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-cyber-border pb-3">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-brand-rose animate-pulse" />
            <h3 className="font-semibold text-slate-100">AI Clinical Diagnostic Report</h3>
          </div>
          <span className="text-[10px] font-mono text-cyber-textMuted">Local AQI: {simulatedAqi}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Circular Personal AQI index display */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-900/30 border border-cyber-border rounded-lg">
            <span className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted tracking-wider mb-2">
              {t.exposure}
            </span>
            <div className="text-4xl font-extrabold font-mono text-slate-100 flex items-baseline gap-1">
              {citizenHealthReport.exposureIndex}
              <span className="text-xs font-normal text-cyber-textMuted">PAQI</span>
            </div>
            <p className="text-[10px] text-cyber-textMuted font-mono text-center mt-2 max-w-[200px]">
              Scaled based on cardiovascular status, age, and occupation factors.
            </p>
          </div>

          {/* Diagnostic Risk Category */}
          <div className="space-y-3">
            <div className="space-y-1">
              <span className="text-xs font-mono text-cyber-textMuted block">{t.risk}</span>
              <div className={`px-4 py-2 border rounded text-lg font-bold font-mono text-center ${getRiskBadgeColor(citizenHealthReport.healthRisk)}`}>
                {citizenHealthReport.healthRisk}
              </div>
            </div>
            {citizenHealthReport.exposureIndex > simulatedAqi && (
              <div className="flex items-start gap-2 bg-brand-rose/10 border border-brand-rose/20 p-2.5 rounded text-[10px] leading-relaxed text-brand-rose font-mono">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
                <span>Diagnostic Alert: High clinical sensitivity. Risk levels are elevated relative to current outdoor AQI.</span>
              </div>
            )}
          </div>
        </div>

        {/* Clinical Advisories List */}
        <div className="space-y-3 pt-2">
          <label className="text-[10px] uppercase font-mono font-bold text-cyber-textMuted tracking-wider block border-b border-cyber-border pb-1">
            Clinical Advisories & Proactive Action Plan
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="glass-panel-light p-3 space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold text-brand-blue block">{t.outdoor}</span>
              <p className="text-slate-300 leading-normal">{citizenHealthReport.outdoorAdvisory}</p>
            </div>

            <div className="glass-panel-light p-3 space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold text-brand-teal block">{t.indoor}</span>
              <p className="text-slate-300 leading-normal">{citizenHealthReport.indoorAdvisory}</p>
            </div>

            <div className="glass-panel-light p-3 space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold text-brand-violet block">{t.mask}</span>
              <p className="text-slate-300 leading-normal">{citizenHealthReport.maskRecommendation}</p>
            </div>

            <div className="glass-panel-light p-3 space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold text-brand-amber block">{t.exercise}</span>
              <p className="text-slate-300 leading-normal">{citizenHealthReport.exerciseAdvisory}</p>
            </div>
          </div>
        </div>

        {/* Vulnerability Warnings & Disclaimers */}
        <div className="flex items-center gap-2 bg-slate-900/40 p-3 rounded-lg border border-cyber-border text-[9px] text-cyber-textMuted font-mono">
          <ShieldCheck className="h-4 w-4 text-brand-emerald shrink-0" />
          <span>Disclaimer: This AI advisory engine uses public clinical guidelines and telemetry correlation. If experiencing chest constriction or respiratory duress, consult hospital services immediately.</span>
        </div>
      </div>
    </div>
  );
};
export default HealthRiskAI;
