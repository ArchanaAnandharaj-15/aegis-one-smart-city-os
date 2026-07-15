import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Settings as SettingsIcon, Shield, Sliders, Volume2, Save, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = () => {
  const [operatorName, setOperatorName] = useState('Alexander Vance');
  const [clearanceLevel, setClearanceLevel] = useState('Level 9 (Admin Override)');
  const [aiAutonomy, setAiAutonomy] = useState(65); // 0 (Manual) to 100 (Full Auto)
  const [notifyVolume, setNotifyVolume] = useState(80);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">SYSTEM SETTINGS</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Configure AEGIS operational parameters and security access</p>
        </div>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 xl:grid-cols-3 gap-6 font-mono text-[10px]">
        {/* Left column: Profile details */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <User className="w-4 h-4 text-cyan-400" />
              <span className="font-space text-xs font-bold text-white tracking-wider uppercase">Operator Credentials</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-400 block font-bold">OPERATOR NAME:</label>
                <input
                  type="text"
                  value={operatorName}
                  onChange={(e) => setOperatorName(e.target.value)}
                  className="w-full bg-[#050816] border border-white/5 focus:border-[#00e5ff]/50 px-3 py-2 rounded-lg text-white font-sans text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 block font-bold">SECURITY CLEARANCE:</label>
                <select
                  value={clearanceLevel}
                  onChange={(e) => setClearanceLevel(e.target.value)}
                  className="w-full bg-[#050816] border border-white/5 focus:border-[#00e5ff]/50 px-3 py-2 rounded-lg text-white font-sans text-xs focus:outline-none"
                >
                  <option>Level 9 (Admin Override)</option>
                  <option>Level 7 (Sub-Station Commander)</option>
                  <option>Level 5 (Sector Supervisor)</option>
                </select>
              </div>
            </div>
          </div>

          {/* AI Autonomy & Diagnostics sliders */}
          <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Sliders className="w-4 h-4 text-[#8b5cf6]" />
              <span className="font-space text-xs font-bold text-white tracking-wider uppercase">AI Autonomy Level</span>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-slate-400 font-bold uppercase">Decisional Autonomy Limit ({aiAutonomy}%)</label>
                  <span className="text-[#8b5cf6] font-bold">
                    {aiAutonomy < 30 ? 'SEMI-MANUAL' : aiAutonomy < 75 ? 'SEMI-AUTONOMOUS' : 'FULL COGNITION'}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={aiAutonomy}
                  onChange={(e) => setAiAutonomy(e.target.value)}
                  className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#8b5cf6]"
                />
                <p className="text-[8px] text-slate-500 mt-1">
                  Adjusting beyond 75% permits autonomous dispatch overrides without operator confirmation.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-slate-400 font-bold uppercase">Auditory Telemetry Feedback Volume ({notifyVolume}%)</label>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={notifyVolume}
                  onChange={(e) => setNotifyVolume(e.target.value)}
                  className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Action panel & System summaries */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between h-72">
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-white/5 mb-4">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="font-space text-xs font-bold text-white tracking-wider uppercase">System Parameters</span>
            </div>

            <div className="space-y-3.5 text-[9px] text-slate-400">
              <div className="flex justify-between">
                <span>Core Framework:</span>
                <span className="text-white font-bold">React 19 / Vite</span>
              </div>
              <div className="flex justify-between">
                <span>Diagnostics Mode:</span>
                <span className="text-emerald-400 font-bold">SECURE [SYS_OK]</span>
              </div>
              <div className="flex justify-between">
                <span>Database Sync status:</span>
                <span className="text-slate-200">Localhost Simulated</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {saveSuccess && (
              <p className="text-[#22c55e] font-bold text-[8px] text-center mb-1 animate-pulse">
                SETTINGS DEPLOYED TO LOCAL NODE SECURELY
              </p>
            )}
            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-violet-600 to-violet-500 hover:brightness-110 text-white rounded-lg font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
            >
              <Save className="w-3.5 h-3.5" />
              SAVE & APPLY CONFIG
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;
