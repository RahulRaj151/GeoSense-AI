import React, { useRef, useEffect, useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Play, Pause, RefreshCw, Eye, Info, Layers } from 'lucide-react';

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export const DigitalTwin: React.FC = () => {
  const { policies, timelineStep, setTimelineStep, currentCity } = useSimulation();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showWireframe, setShowWireframe] = useState(false);
  const particlesRef = useRef<SmokeParticle[]>([]);
  const animationFrameId = useRef<number | null>(null);

  // Time-based pollution modifier (representing diurnals)
  const getTimelineModifier = (step: string) => {
    switch (step) {
      case '8 AM': return 1.4; // Morning rush hour
      case '10 AM': return 1.1; // Late morning
      case '2 PM': return 0.7;  // Afternoon dispersal
      case '6 PM': return 1.5;  // Evening inversion + rush hour
      default: return 1.0;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = 360;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial particles
    const particles = particlesRef.current;

    // Simulation loop
    const render = () => {
      if (!ctx || !canvas) return;

      const width = canvas.width;
      const height = canvas.height;
      const timeMod = getTimelineModifier(timelineStep);

      // Clear with cyber dark grid color
      ctx.fillStyle = '#05070f';
      ctx.fillRect(0, 0, width, height);

      // Draw isometric grid lines
      ctx.strokeStyle = showWireframe ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSpacing = 40;
      
      // Draw isometric coordinate systems
      for (let x = -width; x < width * 2; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x - height * 1.5, height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 1.5, height);
        ctx.stroke();
      }

      // Wind parameters
      const windAngle = (currentCity.weather.windDir * Math.PI) / 180;
      const windSpeed = currentCity.weather.windSpeed * 0.15;
      const windX = Math.sin(windAngle) * windSpeed;
      const windY = -Math.cos(windAngle) * windSpeed;

      // Draw Wind Flow Indicators
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.12)';
      ctx.lineWidth = 2;
      const windArrowSpacing = 120;
      for (let wX = 50; wX < width; wX += windArrowSpacing) {
        for (let wY = 50; wY < height; wY += windArrowSpacing) {
          ctx.beginPath();
          ctx.moveTo(wX, wY);
          ctx.lineTo(wX + windX * 30, wY + windY * 30);
          ctx.stroke();
          
          // Draw arrowhead
          ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
          ctx.beginPath();
          ctx.arc(wX + windX * 30, wY + windY * 30, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Isometric drawing helper: converts cartesian coords (3D) to 2D
      const isoX = (x: number, y: number, z: number) => {
        return (x - y) * Math.cos(Math.PI / 6) + width / 2;
      };
      const isoY = (x: number, y: number, z: number) => {
        return (x + y) * Math.sin(Math.PI / 6) - z + height / 2 + 30;
      };

      // Draw isometric cubes (Buildings)
      const drawBlock = (x: number, y: number, w: number, h: number, zHeight: number, colorBase: string) => {
        const topX = isoX(x, y, zHeight);
        const topY = isoY(x, y, zHeight);

        const leftX = isoX(x + w, y, 0);
        const leftY = isoY(x + w, y, 0);

        const rightX = isoX(x, y + h, 0);
        const rightY = isoY(x, y + h, 0);

        const bleftX = isoX(x + w, y, zHeight);
        const bleftY = isoY(x + w, y, zHeight);

        const brightX = isoX(x, y + h, zHeight);
        const brightY = isoY(x, y + h, zHeight);

        const bottomX = isoX(x + w, y + h, 0);
        const bottomY = isoY(x + w, y + h, 0);

        const bbottomX = isoX(x + w, y + h, zHeight);
        const bbottomY = isoY(x + w, y + h, zHeight);

        const baseColor = showWireframe ? 'rgba(59, 130, 246, 0.08)' : colorBase;

        // Draw Left Face
        ctx.fillStyle = showWireframe ? 'transparent' : baseColor;
        ctx.beginPath();
        ctx.moveTo(leftX, leftY);
        ctx.lineTo(bleftX, bleftY);
        ctx.lineTo(bbottomX, bbottomY);
        ctx.lineTo(isoX(x + w, y + h, 0), isoY(x + w, y + h, 0));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = showWireframe ? 'rgba(59, 130, 246, 0.8)' : 'rgba(255, 255, 255, 0.08)';
        ctx.stroke();

        // Draw Right Face
        ctx.fillStyle = showWireframe ? 'transparent' : adjustColorBrightness(baseColor, -15);
        ctx.beginPath();
        ctx.moveTo(rightX, rightY);
        ctx.lineTo(brightX, brightY);
        ctx.lineTo(bbottomX, bbottomY);
        ctx.lineTo(isoX(x + w, y + h, 0), isoY(x + w, y + h, 0));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Draw Top Face
        ctx.fillStyle = showWireframe ? 'transparent' : adjustColorBrightness(baseColor, 15);
        ctx.beginPath();
        ctx.moveTo(topX, topY);
        ctx.lineTo(bleftX, bleftY);
        ctx.lineTo(bbottomX, bbottomY);
        ctx.lineTo(brightX, brightY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };

      // Draw Roads
      const drawRoad = (x: number, y: number, length: number, dir: 'x' | 'y') => {
        ctx.strokeStyle = showWireframe ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(isoX(x, y, 0), isoY(x, y, 0));
        if (dir === 'x') {
          ctx.lineTo(isoX(x + length, y, 0), isoY(x + length, y, 0));
        } else {
          ctx.lineTo(isoX(x, y + length, 0), isoY(x, y + length, 0));
        }
        ctx.stroke();
      };

      // Helper function to shift brightness
      function adjustColorBrightness(hex: string, percent: number) {
        if (!hex.startsWith('#')) return hex;
        let R = parseInt(hex.substring(1, 3), 16);
        let G = parseInt(hex.substring(3, 5), 16);
        let B = parseInt(hex.substring(5, 7), 16);

        R = Math.max(0, Math.min(255, R + percent));
        G = Math.max(0, Math.min(255, G + percent));
        B = Math.max(0, Math.min(255, B + percent));

        const rHex = R.toString(16).padStart(2, '0');
        const gHex = G.toString(16).padStart(2, '0');
        const bHex = B.toString(16).padStart(2, '0');

        return `#${rHex}${gHex}${bHex}`;
      }

      // Draw Roads Grid
      drawRoad(-180, -100, 360, 'x');
      drawRoad(-50, -180, 360, 'y');

      // Draw Urban Assets
      // Industrial Factory Stack
      drawBlock(-150, -150, 45, 45, 30, '#1e293b'); // Factory Base
      drawBlock(-130, -130, 10, 10, 60, '#334155'); // Stack Column

      // Construction Site
      drawBlock(80, 50, 50, 50, 15, '#451a03'); // Excavation crater
      
      // Draw Construction Crane (Visual Vectors)
      if (!showWireframe) {
        const craneX = isoX(100, 70, 0);
        const craneY = isoY(100, 70, 0);
        
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(craneX, craneY);
        ctx.lineTo(craneX, craneY - 60); // Vertical mast
        ctx.lineTo(craneX - 40, craneY - 60); // Horizontal jib (slewing arm)
        ctx.stroke();
        
        // Cable line
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(craneX - 30, craneY - 60);
        ctx.lineTo(craneX - 30, craneY - 30);
        ctx.stroke();
      }

      // Standard City Buildings (Skyscrapers)
      drawBlock(50, -120, 40, 40, 90, '#0f172a');
      drawBlock(-120, 80, 50, 50, 110, '#0f172a');
      drawBlock(-30, -120, 35, 35, 75, '#1e293b');

      // Particle Emitters (Smoke Stacks & Dust Plumes)
      if (isPlaying) {
        // Factory stack emitter (disabled when Close Industries is active)
        if (!policies.closeIndustries && Math.random() < 0.25 * timeMod) {
          particles.push({
            x: isoX(-125, -125, 60),
            y: isoY(-125, -125, 60),
            vx: windX + (Math.random() - 0.5) * 0.3,
            vy: windY - Math.random() * 0.8 - 0.2,
            size: Math.random() * 8 + 4,
            alpha: 0.7,
            color: '#64748b' // Industrial gray
          });
        }

        // Construction site dust plume (disabled when stopConstruction active)
        if (!policies.stopConstruction && Math.random() < 0.35 * timeMod) {
          particles.push({
            x: isoX(100, 70, 15) + (Math.random() - 0.5) * 20,
            y: isoY(100, 70, 15) + (Math.random() - 0.5) * 10,
            vx: windX + (Math.random() - 0.5) * 0.2,
            vy: windY - Math.random() * 0.3 - 0.1,
            size: Math.random() * 12 + 6,
            alpha: 0.5,
            color: '#b45309' // Excavation clay dust
          });
        }

        // Vehicles dust & exhaust (lower emission rates if trucks banned or EVs introduced)
        const trafficMod = policies.banDieselTrucks ? 0.3 : 1.0;
        if (Math.random() < 0.15 * timeMod * trafficMod) {
          particles.push({
            x: isoX(-100, -100, 0) + (Math.random() - 0.5) * 40,
            y: isoY(-100, -100, 0),
            vx: windX + (Math.random() - 0.5) * 0.2,
            vy: windY - Math.random() * 0.2 - 0.1,
            size: Math.random() * 6 + 3,
            alpha: 0.4,
            color: '#475569' // Exhaust carbon soot
          });
        }
      }

      // Update & Draw Particles (Pollution Clouds)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        if (isPlaying) {
          p.x += p.vx;
          p.y += p.vy;
          p.size += 0.1;
          p.alpha -= 0.003;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0; // Reset global alpha

        // Filter out dissolved particles
        if (p.alpha <= 0 || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
          particles.splice(i, 1);
        }
      }

      // Draw overall ambient smog cloud representation
      const cloudIntensity = Math.min(0.35, 0.05 + (timeMod * 0.1) + (policies.closeIndustries || policies.stopConstruction ? 0 : 0.1));
      ctx.fillStyle = 'rgba(245, 158, 11, 0.1)'; // Smog color tint
      ctx.globalAlpha = cloudIntensity;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1.0; // Reset

      // Render timeline diagnostics
      ctx.fillStyle = 'rgba(11, 15, 30, 0.8)';
      ctx.fillRect(10, 10, 140, 70);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, 140, 70);

      ctx.fillStyle = '#f8fafc';
      ctx.font = '10px monospace';
      ctx.fillText(`SIM TIME: ${timelineStep}`, 20, 26);
      ctx.fillText(`WIND VEC: ${currentCity.weather.windDir}°`, 20, 42);
      ctx.fillText(`PARTICULATES: ${particles.length}`, 20, 58);

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [policies, timelineStep, isPlaying, showWireframe, currentCity]);

  return (
    <div className="glass-panel p-6 space-y-6">
      {/* Viewport Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyber-border pb-4">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-brand-cyan animate-pulse" />
          <div>
            <h3 className="font-semibold text-slate-100">Urban Digital Twin Simulation</h3>
            <p className="text-xs text-cyber-textMuted font-mono">3D isometric dispersion vector micro-simulation</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded bg-slate-900 border border-cyber-border text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-mono font-bold flex items-center gap-1.5"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause Sim' : 'Play Sim'}</span>
          </button>
          
          <button
            onClick={() => setShowWireframe(!showWireframe)}
            className="p-1.5 rounded bg-slate-900 border border-cyber-border text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-mono font-bold flex items-center gap-1.5"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{showWireframe ? 'Shaded View' : 'Wireframe'}</span>
          </button>
        </div>
      </div>

      {/* Simulator Viewport Canvas */}
      <div className="relative border border-cyber-border rounded-lg overflow-hidden bg-[#05070f]">
        <canvas ref={canvasRef} className="block w-full h-[360px]" />
      </div>

      {/* Interactive Time Slider */}
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between text-cyber-textMuted font-bold">
          <span>Simulation Timeline Slider</span>
          <span className="text-brand-cyan">{timelineStep} Dispatch Stage</span>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          {(['8 AM', '10 AM', '2 PM', '6 PM'] as const).map((step) => {
            const isActive = timelineStep === step;
            return (
              <button
                key={step}
                onClick={() => setTimelineStep(step)}
                className={`py-2 border rounded font-bold text-center transition-all ${
                  isActive 
                    ? 'bg-brand-cyan/20 border-brand-cyan text-brand-cyan shadow-glow-blue' 
                    : 'bg-slate-900/60 border-cyber-border text-cyber-textMuted hover:text-slate-200 hover:border-cyber-borderHover'
                }`}
              >
                {step}
              </button>
            );
          })}
        </div>

        <div className="flex items-start gap-2 bg-slate-900/40 p-3 rounded border border-cyber-border leading-relaxed text-[10px] text-cyber-textMuted">
          <Info className="h-4 w-4 text-brand-cyan shrink-0" />
          <span>
            Notice: Diurnal boundary inversion profiles are simulated. Rush-hour intervals (8 AM / 6 PM) trap local combustion particulates close to grid levels, raising simulated cloud densities. Click 'Wireframe' to inspect building boundary-volume meshes.
          </span>
        </div>
      </div>
    </div>
  );
};
export default DigitalTwin;
