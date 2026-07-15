import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Car, AlertCircle, RefreshCw, Milestone, ToggleLeft, ToggleRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const Traffic = () => {
  const { incidents, executeTrafficReroute } = useSystem();
  const [selectedDistrict, setSelectedDistrict] = useState('Sector 7');
  const [autoSignalOverride, setAutoSignalOverride] = useState(true);

  // Mock datasets for different districts
  const districtData = {
    'Sector 7': {
      congestion: '78%',
      avgSpeed: '18 km/h',
      activeAlerts: 1,
      clearanceTime: '18 min',
      flowTrend: [
        { name: '17:00', load: 60, optimal: 50 },
        { name: '18:00', load: 85, optimal: 50 },
        { name: '19:00', load: 90, optimal: 50 },
        { name: '20:00', load: 78, optimal: 50 },
        { name: '21:00', load: 72, optimal: 50 },
      ]
    },
    'Sector 2': {
      congestion: '34%',
      avgSpeed: '52 km/h',
      activeAlerts: 0,
      clearanceTime: 'Nominal',
      flowTrend: [
        { name: '17:00', load: 45, optimal: 50 },
        { name: '18:00', load: 50, optimal: 50 },
        { name: '19:00', load: 40, optimal: 50 },
        { name: '20:00', load: 34, optimal: 50 },
        { name: '21:00', load: 30, optimal: 50 },
      ]
    },
    'Sector 4': {
      congestion: '56%',
      avgSpeed: '32 km/h',
      activeAlerts: 1,
      clearanceTime: '12 min',
      flowTrend: [
        { name: '17:00', load: 50, optimal: 50 },
        { name: '18:00', load: 65, optimal: 50 },
        { name: '19:00', load: 58, optimal: 50 },
        { name: '20:00', load: 56, optimal: 50 },
        { name: '21:00', load: 48, optimal: 50 },
      ]
    },
    'Central Core': {
      congestion: '42%',
      avgSpeed: '45 km/h',
      activeAlerts: 0,
      clearanceTime: 'Nominal',
      flowTrend: [
        { name: '17:00', load: 60, optimal: 50 },
        { name: '18:00', load: 62, optimal: 50 },
        { name: '19:00', load: 55, optimal: 50 },
        { name: '20:00', load: 42, optimal: 50 },
        { name: '21:00', load: 38, optimal: 50 },
      ]
    }
  };

  const activeData = districtData[selectedDistrict] || districtData['Sector 7'];
  const activeTrafficIncidents = incidents.filter(inc => inc.category === 'traffic' && inc.status !== 'resolved');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">TRAFFIC INTELLIGENCE</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Autonomous Transit Grid and Signal Optimization Controls</p>
        </div>
        <div className="flex gap-2">
          {Object.keys(districtData).map((dist) => (
            <button
              key={dist}
              onClick={() => setSelectedDistrict(dist)}
              className={`px-3 py-1.5 font-mono text-[10px] border rounded transition-all cursor-pointer ${
                selectedDistrict === dist
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                  : 'bg-[#0a0f24]/50 border-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {dist}
            </button>
          ))}
        </div>
      </div>

      {/* Traffic KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <div className="flex justify-between text-slate-400 mb-2">
            <span>DISTRICT LOAD</span>
            <Car className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-2xl font-space font-extrabold text-white">{activeData.congestion}</span>
          <p className="text-[9px] text-slate-500 mt-1">Grid saturation limit: 90%</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <div className="flex justify-between text-slate-400 mb-2">
            <span>AVG CORRIDOR SPEED</span>
            <Milestone className="w-4 h-4 text-[#8b5cf6]" />
          </div>
          <span className="text-2xl font-space font-extrabold text-white">{activeData.avgSpeed}</span>
          <p className="text-[9px] text-slate-500 mt-1">Optimal speed benchmark: 50 km/h</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <div className="flex justify-between text-slate-400 mb-2">
            <span>CLEARANCE TIME</span>
            <RefreshCw className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-space font-extrabold text-white">{activeData.clearanceTime}</span>
          <p className="text-[9px] text-slate-500 mt-1">Average logistics queue resolution</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs flex justify-between items-center">
          <div>
            <span className="text-slate-400 block mb-1">AI ROUTE AUTONOMY</span>
            <span className="text-sm font-bold text-white">{autoSignalOverride ? 'AUTO-PILOT ACTIVE' : 'SEMI-MANUAL'}</span>
          </div>
          <button
            onClick={() => setAutoSignalOverride(!autoSignalOverride)}
            className="text-cyan-400 cursor-pointer"
          >
            {autoSignalOverride ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-slate-500" />}
          </button>
        </div>
      </div>

      {/* Rerouting Matrix + Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recharts Traffic Load Graph */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-80">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Congestion Saturation Index</span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeData.flowTrend}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                  labelStyle={{ color: '#00e5ff', fontSize: '9px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '10px' }}
                />
                <Legend wrapperStyle={{ fontSize: '9px' }} />
                <Bar dataKey="load" name="Current Load %" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="optimal" name="Baseline Optimal %" fill="rgba(0, 229, 255, 0.2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations and overrides */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">AI Dispatch Rerouting</p>

          <div className="flex-1 space-y-4 justify-center flex flex-col">
            {activeTrafficIncidents.length === 0 ? (
              <div className="text-center text-slate-500 py-6">
                <p>All corridor queues operating at optimized levels.</p>
              </div>
            ) : (
              activeTrafficIncidents.map((inc) => (
                <div key={inc.id} className="p-3 bg-white/3 border border-violet-500/20 rounded-lg space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-white text-xs leading-none">{inc.title}</span>
                    <span className="px-1.5 py-0.5 bg-violet-600/10 border border-violet-500/20 text-cyan-400 rounded text-[8px] font-bold">INCIDENT</span>
                  </div>
                  <p className="text-slate-400 text-[9px] leading-relaxed">{inc.description}</p>
                  <div className="flex justify-between font-bold">
                    <span>AI Recommendation:</span>
                    <span className="text-[#8b5cf6]">{inc.aiRerouteOption}</span>
                  </div>
                  <button
                    onClick={() => executeTrafficReroute(inc.id)}
                    className="w-full py-1.5 bg-gradient-to-r from-violet-600 to-violet-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
                  >
                    DEPLOY REROUTING SCRIPT
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-3 bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0" />
            <p className="text-slate-400 text-[8px] leading-normal">
              AEGIS preemption algorithms automatically coordinate traffic signals during emergency ambulance dispatches.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Traffic;
