import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  TrendingUp, 
  Brain, 
  HelpCircle, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine,
  Area
} from 'recharts';

export const ForecastChart: React.FC = () => {
  const { simulatedAqi, currentCityName } = useSimulation();

  // Dynamically calculate forecasts based on simulated current AQI
  const forecastData = [
    { name: 'Current', aqi: simulatedAqi, min: simulatedAqi - 5, max: simulatedAqi + 5, weather: 'Windy', traffic: 'Moderate' },
    { name: '6 hrs', aqi: Math.round(simulatedAqi * 1.05), min: Math.round(simulatedAqi * 0.98), max: Math.round(simulatedAqi * 1.12), weather: 'Cooling', traffic: 'Rush Hour' },
    { name: '12 hrs', aqi: Math.round(simulatedAqi * 0.92), min: Math.round(simulatedAqi * 0.82), max: Math.round(simulatedAqi * 1.02), weather: 'Windy', traffic: 'Night Freight' },
    { name: '24 hrs', aqi: Math.round(simulatedAqi * 0.85), min: Math.round(simulatedAqi * 0.72), max: Math.round(simulatedAqi * 0.98), weather: 'Clear', traffic: 'Standard' },
    { name: '48 hrs', aqi: Math.round(simulatedAqi * 0.78), min: Math.round(simulatedAqi * 0.62), max: Math.round(simulatedAqi * 0.94), weather: 'Light Rain', traffic: 'Standard' },
    { name: '72 hrs', aqi: Math.round(simulatedAqi * 0.74), min: Math.round(simulatedAqi * 0.55), max: Math.round(simulatedAqi * 0.92), weather: 'Windy', traffic: 'Reduced' }
  ];

  const trendDirection = forecastData[3].aqi < simulatedAqi ? 'down' : 'up';
  const percentageChange = Math.abs(Math.round(((forecastData[3].aqi - simulatedAqi) / simulatedAqi) * 100));

  // Custom tooltips for glassmorphic visual consistency
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-panel-light p-3 border border-cyber-border text-xs font-mono">
          <p className="font-bold text-slate-100 mb-1">{label} Forecast</p>
          <p className="text-brand-blue">AQI Index: <span className="font-bold">{data.aqi}</span></p>
          <p className="text-cyber-textMuted">Confidence Interval: <span className="font-bold">{data.min} - {data.max}</span></p>
          <p className="text-brand-emerald">Atmosphere: <span className="font-bold">{data.weather}</span></p>
          <p className="text-brand-amber">Road Load: <span className="font-bold">{data.traffic}</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-6 space-y-6">
      {/* Forecasting Agent Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-brand-blue animate-pulse" />
          <div>
            <h3 className="font-semibold text-slate-100">Predictive Forecasting Agent</h3>
            <p className="text-xs text-cyber-textMuted font-mono">Autoregressive LSTM & Prophet ensemble projections</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Projections Indicator */}
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="text-cyber-textMuted">24h Projection:</span>
            <div className={`flex items-center font-bold ${trendDirection === 'down' ? 'text-brand-emerald' : 'text-brand-rose'}`}>
              {trendDirection === 'down' ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
              <span>{trendDirection === 'down' ? '-' : '+'}{percentageChange}%</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-brand-blue/10 border border-brand-blue/20 font-mono text-xs text-brand-blue">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Model confidence: 91.2%</span>
          </div>
        </div>
      </div>

      {/* Forecast Line Chart View */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.04)" />
            <XAxis 
              dataKey="name" 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false}
              fontFamily="JetBrains Mono, Fira Code, monospace"
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false}
              axisLine={false}
              domain={[0, 'dataMax + 80']}
              fontFamily="JetBrains Mono, Fira Code, monospace"
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* National Ambient Air Quality standard limit threshold reference line */}
            <ReferenceLine y={100} stroke="#10b981" strokeDasharray="3 3" label={{ value: 'Safe Limit', fill: '#10b981', fontSize: 9, position: 'top', fontFamily: 'monospace' }} />
            <ReferenceLine y={200} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Poor Limit', fill: '#f59e0b', fontSize: 9, position: 'top', fontFamily: 'monospace' }} />

            <Line 
              type="monotone" 
              dataKey="aqi" 
              stroke="#3b82f6" 
              strokeWidth={3} 
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6, fill: '#60a5fa', strokeWidth: 0 }}
            />
            {/* Shading/Line for upper/lower bounds of confidence */}
            <Line 
              type="monotone" 
              dataKey="max" 
              stroke="rgba(59, 130, 246, 0.25)" 
              strokeDasharray="4 4"
              strokeWidth={1}
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="min" 
              stroke="rgba(59, 130, 246, 0.25)" 
              strokeDasharray="4 4"
              strokeWidth={1}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Explanation of trends */}
      <div className="bg-slate-900/40 p-4 border border-cyber-border rounded-lg text-xs leading-relaxed text-slate-300 font-mono">
        <span className="text-brand-blue uppercase font-bold block mb-1">Explainable AI Forecast Insights</span>
        The model projects AQI will climb to <span className="text-brand-amber font-bold">{forecastData[1].aqi}</span> in the next 6 hours due to peak evening truck corridors and high dust emissions. A cold front bringing wind gusts up to 18 km/h starting around 2 AM will accelerate particle dispersion, dropping values by <span className="text-brand-emerald font-bold">-{Math.round(simulatedAqi * 0.15)} AQI</span> within 24 hours.
      </div>
    </div>
  );
};
export default ForecastChart;
