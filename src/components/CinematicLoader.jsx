import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Radio, ShieldAlert, Sparkles, Terminal, Activity } from 'lucide-react';

const CinematicLoader = ({ onComplete }) => {
  const [bootStep, setBootStep] = useState(0);
  const [percent, setPercent] = useState(0);

  const steps = [
    { text: 'INITIALIZING AEGIS ONE...', icon: Cpu, color: 'text-violet-400' },
    { text: 'Connecting Smart Cities...', icon: Radio, color: 'text-cyan-400' },
    { text: 'Connecting 8,492,301 IoT Sensors...', icon: Activity, color: 'text-emerald-400' },
    { text: 'Loading AI Decision Engine...', icon: Sparkles, color: 'text-amber-400' },
    { text: 'Calibrating Ethical Governance...', icon: ShieldAlert, color: 'text-violet-400' },
    { text: 'Synchronizing Infrastructure...', icon: Terminal, color: 'text-cyan-400' },
    { text: 'SYSTEM ONLINE', icon: Cpu, color: 'text-emerald-400' },
  ];

  // Percentage counter animation
  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const step = Math.floor(Math.random() * 5) + 3;
        return Math.min(100, prev + step);
      });
    }, 150);
    return () => clearInterval(timer);
  }, []);

  // Update boot step text based on percentage
  useEffect(() => {
    const stepCount = steps.length;
    const currentStep = Math.min(
      stepCount - 1,
      Math.floor((percent / 100) * stepCount)
    );
    setBootStep(currentStep);

    if (percent === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [percent]);

  const IconComponent = steps[bootStep]?.icon || Cpu;

  return (
    <div className="fixed inset-0 bg-[#050816] flex flex-col items-center justify-center z-50 overflow-hidden scanline-effect">
      {/* Animated Glowing Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15),transparent_70%)]" />
      
      {/* HUD framing lines */}
      <div className="absolute top-10 left-10 w-24 h-24 border-t border-l border-violet-500/30 rounded-tl-lg" />
      <div className="absolute top-10 right-10 w-24 h-24 border-t border-r border-violet-500/30 rounded-tr-lg" />
      <div className="absolute bottom-10 left-10 w-24 h-24 border-b border-l border-violet-500/30 rounded-bl-lg" />
      <div className="absolute bottom-10 right-10 w-24 h-24 border-b border-r border-violet-500/30 rounded-br-lg" />

      {/* Futuristic Radar Overlay */}
      <div className="absolute w-[600px] h-[600px] border border-violet-500/10 rounded-full animate-pulse flex items-center justify-center pointer-events-none">
        <div className="w-[400px] h-[400px] border border-cyan-500/5 rounded-full flex items-center justify-center">
          <div className="w-[200px] h-[200px] border border-violet-500/5 rounded-full" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-xl px-6 flex flex-col items-center text-center">
        {/* Logo and Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="text-[10px] tracking-[0.4em] text-cyan-400 mb-2 font-mono">AUTONOMOUS URBAN NETWORKS</div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-[0.2em] font-space text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-indigo-500 select-none">
            AEGIS ONE
          </h1>
          <div className="text-xs tracking-[0.6em] text-violet-400 mt-2 select-none uppercase">PROJECT SENTINEL</div>
        </motion.div>

        {/* Cinematic Console Status */}
        <div className="w-full bg-[#0a0f24]/80 backdrop-blur-md border border-white/5 rounded-lg p-6 mb-8 text-left font-mono relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400" />
          
          <div className="flex justify-between items-center mb-4 text-xs text-slate-500 pb-2 border-b border-white/5">
            <span>OPERATIONAL TELEMETRY</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              LIVE DATA LINK
            </span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-300">
            {steps.slice(0, bootStep + 1).map((step, index) => {
              const StepIcon = step.icon;
              const isCurrent = index === bootStep;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <StepIcon className={`w-4 h-4 ${step.color} ${isCurrent && index !== steps.length - 1 ? 'animate-spin' : ''}`} />
                    <span className={isCurrent ? 'text-white font-medium' : 'text-slate-400'}>
                      {step.text}
                    </span>
                  </div>
                  <span className={`text-[10px] font-bold ${step.color}`}>
                    {index < bootStep ? 'OK' : index === bootStep && percent < 100 ? 'CONNECTING...' : 'ONLINE'}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Main Progress Indicator */}
        <div className="w-full mb-4">
          <div className="flex justify-between text-xs text-cyan-400 font-mono mb-2">
            <span>CORE RE-GRID SYNCING</span>
            <span className="font-space font-bold text-sm">{percent}%</span>
          </div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 rounded-full"
              style={{ width: `${percent}%` }}
              layoutId="bootBar"
            />
          </div>
        </div>

        {/* Interactive skip bypass */}
        <button
          onClick={onComplete}
          className="text-[10px] tracking-[0.2em] font-mono text-slate-500 hover:text-cyan-400 transition-colors uppercase border border-slate-800 hover:border-cyan-500/30 px-3 py-1 rounded cursor-pointer mt-4"
        >
          Bypass System Diagnostics (Skip)
        </button>
      </div>

      {/* Running binary streams code simulation */}
      <div className="absolute right-4 bottom-4 text-slate-700/20 font-mono text-[8px] leading-relaxed text-right select-none pointer-events-none hidden md:block">
        AEGIS SECURE NET SHELL v21.48.9-SENTINEL<br />
        SECURE LINK: STABLE [SYS_OK]<br />
        DECRYPTING DEEP ENGINE COGNITION...<br />
        VECTORS: SECTOR_7: OK | SUB_STATION_D: SYNCING | AIR_QUAL: AQI_44
      </div>
    </div>
  );
};

export default CinematicLoader;
