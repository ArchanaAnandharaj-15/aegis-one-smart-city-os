import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Flame, Heart, HeartPulse, UserPlus, Crosshair, ChevronRight, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

const Emergency = () => {
  const { incidents, dispatchResponders, resolveIncident } = useSystem();
  const [selectedCase, setSelectedCase] = useState(null);

  // Filter out resolved or other categories
  const emergencyCases = incidents.filter(
    (inc) => (inc.category === 'emergency' || inc.category === 'traffic' || inc.category === 'energy') && inc.status !== 'resolved'
  );

  const responseHistory = [
    { time: '20:30', speed: 8.8 },
    { time: '20:45', speed: 8.6 },
    { time: '21:00', speed: 8.4 },
    { time: '21:15', speed: 8.2 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">EMERGENCY RESPONSE</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Responder Units Dispatch, Route overrides, and Trauma Center logs</p>
        </div>
        <div className="bg-[#0a0f24] border border-white/10 px-3 py-1.5 rounded font-mono text-[10px] text-slate-400">
          AVERAGE RESPONSE: <span className="text-[#00e5ff] font-bold">8.2m</span>
        </div>
      </div>

      {/* Grid: Cases and Response Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Active Emergency Queue */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-[480px]">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Command Queue</span>
          
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
            {emergencyCases.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 font-mono text-center">
                <Heart className="w-12 h-12 text-[#8b5cf6]/20 mb-2" />
                <p>No ongoing dispatches required.</p>
              </div>
            ) : (
              emergencyCases.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCase(c)}
                  className={`p-3 bg-white/3 border rounded-lg cursor-pointer transition-all hover:bg-white/5 flex justify-between items-center ${
                    selectedCase?.id === c.id ? 'border-[#8b5cf6] bg-[#8b5cf6]/10' : 'border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg">
                      <Flame className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-200 text-xs">{c.title}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{c.location} // Severity: {c.impactLevel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px]">
                    <span className={`px-2 py-0.5 rounded font-bold ${c.status === 'active' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'}`}>
                      {c.status.toUpperCase()}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Detailed Dispatch controls / Simulator */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px]">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Unit Dispatch Panel</p>

          <AnimatePresence mode="wait">
            {selectedCase ? (
              <motion.div
                key={selectedCase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex-1 flex flex-col justify-between py-4"
              >
                <div className="space-y-3.5">
                  <div>
                    <span className="text-[8px] text-cyan-400 uppercase tracking-widest block font-bold">ONGOING SCENE LOG</span>
                    <p className="font-bold text-white text-xs mt-0.5">{selectedCase.title}</p>
                  </div>

                  <p className="text-slate-400 leading-normal text-[9px]">
                    {selectedCase.description}
                  </p>

                  <div className="space-y-1.5 border-y border-white/5 py-2.5 text-slate-400">
                    <div className="flex justify-between">
                      <span>Assigned Sector:</span>
                      <span className="text-slate-200">{selectedCase.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Required resource:</span>
                      <span className="text-cyan-400 font-bold">{selectedCase.requiredResource || 'Sentinel Ambulance Drone'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Operational Delay:</span>
                      <span className="text-rose-400">{selectedCase.eta}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  {selectedCase.status === 'active' ? (
                    <button
                      onClick={() => {
                        dispatchResponders(selectedCase.id);
                        setSelectedCase(prev => ({ ...prev, status: 'dispatched', eta: 'Units en route' }));
                      }}
                      className="w-full py-2 bg-gradient-to-r from-violet-600 to-violet-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 text-[9px]"
                    >
                      <Crosshair className="w-3.5 h-3.5" />
                      EXECUTE EMERGENCY DISPATCH
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        resolveIncident(selectedCase.id);
                        setSelectedCase(null);
                      }}
                      className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 text-[9px]"
                    >
                      <HeartPulse className="w-3.5 h-3.5" />
                      MARK INCIDENT CLEAR
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-slate-500 py-12 text-center">
                <Activity className="w-10 h-10 text-slate-700 mb-2" />
                <p>Select an active emergency case from the queue to initialize dispatch calibration protocols.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Dispatch Response Time Graph */}
      <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-60">
        <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Response Time Analysis (Minutes)</span>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={responseHistory}>
              <XAxis dataKey="time" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                labelStyle={{ color: '#00e5ff', fontSize: '9px', fontWeight: 'bold' }}
                itemStyle={{ color: '#fff', fontSize: '10px' }}
              />
              <Line type="monotone" name="Dispatch Speed (Min)" dataKey="speed" stroke="#00e5ff" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
