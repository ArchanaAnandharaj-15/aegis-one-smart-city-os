import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import SmartCityMap from '../components/SmartCityMap';
import { 
  Heart, 
  AlertOctagon, 
  Users, 
  Zap, 
  Clock, 
  Leaf, 
  ShieldAlert, 
  Cpu,
  ArrowRight,
  TrendingUp,
  Flame,
  ArrowDownRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const Dashboard = () => {
  const { stats, incidents, dispatchResponders, resolveIncident } = useSystem();
  const [selectedIncident, setSelectedIncident] = useState(null);

  // Mock data for mini trend chart
  const trendData = [
    { name: '20:00', health: 81 },
    { name: '20:15', health: 82 },
    { name: '20:30', health: 80 },
    { name: '20:45', health: 83 },
    { name: '21:00', health: 84 },
    { name: '21:15', health: stats.cityHealthScore },
  ];

  const activeIncidents = incidents.filter(inc => inc.status !== 'resolved');

  // KPI metadata
  const cards = [
    {
      title: 'City Health Index',
      value: `${stats.cityHealthScore}%`,
      sub: 'AI Stability Metric',
      icon: Heart,
      color: 'text-violet-400',
      bg: 'rgba(139, 92, 246, 0.05)',
      border: 'border-violet-500/20'
    },
    {
      title: 'Critical Incidents',
      value: activeIncidents.length,
      sub: 'Action required',
      icon: AlertOctagon,
      color: activeIncidents.length > 3 ? 'text-rose-500 animate-pulse' : 'text-amber-500',
      bg: 'rgba(239, 68, 68, 0.05)',
      border: 'border-rose-500/20'
    },
    {
      title: 'Protected Citizens',
      value: stats.citizensProtected.toLocaleString(),
      sub: 'IoT active coverage',
      icon: Users,
      color: 'text-cyan-400',
      bg: 'rgba(0, 229, 255, 0.05)',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Renewable Power %',
      value: `${stats.renewableEnergyPercent}%`,
      sub: 'Grid distribution',
      icon: Zap,
      color: 'text-emerald-400',
      bg: 'rgba(34, 197, 94, 0.05)',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Emergency Response',
      value: `${stats.emergencyResponseTime}m`,
      sub: 'Average response time',
      icon: Clock,
      color: 'text-violet-400',
      bg: 'rgba(139, 92, 246, 0.05)',
      border: 'border-violet-500/20'
    },
    {
      title: 'Air Quality Index',
      value: stats.airQualityIndex,
      sub: 'PM2.5 Sensor average',
      icon: Leaf,
      color: stats.airQualityIndex < 50 ? 'text-emerald-400' : 'text-amber-500',
      bg: 'rgba(34, 197, 94, 0.05)',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Cyber Threat Level',
      value: stats.cyberThreatLevel,
      sub: `${stats.blockedAttacksCount} blocks/m`,
      icon: ShieldAlert,
      color: stats.cyberThreatLevel === 'CRITICAL' ? 'text-rose-500' : 'text-cyan-400',
      bg: 'rgba(0, 229, 255, 0.05)',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Decision Engine Trust',
      value: `${stats.aiConfidenceScore}%`,
      sub: 'Calibrated Confidence',
      icon: Cpu,
      color: 'text-violet-400',
      bg: 'rgba(139, 92, 246, 0.05)',
      border: 'border-violet-500/20'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome header & tagline */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white">COCKPIT SUMMARY</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">AEGIS ONE CONTROL INTERFACE // MISSION SENTINEL</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-[#0a0f24] border border-white/10 px-3 py-1.5 rounded font-mono text-[10px] text-slate-400">
            SYSTEM LOAD: <span className="text-cyan-400 font-bold">42.8%</span>
          </div>
          <div className="bg-[#0a0f24] border border-white/10 px-3 py-1.5 rounded font-mono text-[10px] text-slate-400">
            NODE COUNT: <span className="text-[#8b5cf6] font-bold">8,492,301</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`p-4 border rounded-xl bg-[#0a0f24]/50 backdrop-blur-md relative overflow-hidden transition-all hover:scale-102 flex flex-col justify-between h-28 ${card.border}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">{card.title}</span>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
              <div className="mt-2">
                <span className="text-xl md:text-2xl font-space font-extrabold tracking-tight text-white">
                  {card.value}
                </span>
                <p className="text-[9px] text-slate-500 mt-0.5 font-mono">{card.sub}</p>
              </div>
              <div className="absolute right-0 bottom-0 w-24 h-16 opacity-10 pointer-events-none bg-gradient-to-br from-transparent to-white/40 rounded-tl-full" />
            </motion.div>
          );
        })}
      </div>

      {/* Main Map + Side Alerts Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Map Panel */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex justify-between items-center bg-[#0a0f24]/50 border border-white/5 px-4 py-3 rounded-t-xl">
            <span className="font-space text-xs font-bold text-white tracking-wider uppercase">Live Tactical Urban Radar</span>
            <span className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              INTELLIGENT SECTOR SCANS
            </span>
          </div>
          <SmartCityMap />
        </div>

        {/* Incidents Command Queue */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-[560px] glass-panel">
          <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4 shrink-0">
            <h3 className="font-space text-xs font-bold text-white tracking-wider uppercase">Active Emergencies</h3>
            <span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 font-mono text-[8px] rounded uppercase font-bold tracking-wider">
              {activeIncidents.length} Critical
            </span>
          </div>

          {/* List scroll container */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
            {activeIncidents.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 font-mono py-8">
                <Leaf className="w-10 h-10 text-emerald-500/20 mb-2" />
                <p className="text-xs">No active threats. AEGIS OS operational standards met.</p>
              </div>
            ) : (
              activeIncidents.map((inc) => {
                const categoryColor = 
                  inc.category === 'cyber' ? 'border-rose-500/20 hover:border-rose-500/40 text-rose-400' :
                  inc.category === 'traffic' ? 'border-violet-500/20 hover:border-violet-500/40 text-violet-400' :
                  'border-amber-500/20 hover:border-amber-500/40 text-amber-400';

                return (
                  <div
                    key={inc.id}
                    onClick={() => setSelectedIncident(inc)}
                    className={`p-3 bg-white/3 border rounded-lg cursor-pointer transition-all hover:bg-white/5 flex justify-between items-start gap-2 ${categoryColor} ${
                      selectedIncident?.id === inc.id ? 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-slate-100">
                        <span>{inc.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-tight font-mono">{inc.location}</p>
                      <span className="inline-block text-[8px] font-bold font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded text-slate-400 mt-1">
                        {inc.category} // {inc.timestamp}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold font-mono">{inc.status.toUpperCase()}</span>
                  </div>
                );
              })
            )}
          </div>

          {/* Interactive Mitigation Panel Drawer */}
          <AnimatePresence>
            {selectedIncident && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-white/5 pt-4 mt-4 shrink-0 font-mono text-[10px]"
              >
                <div className="p-3 bg-white/3 border border-white/5 rounded-lg space-y-3.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-white uppercase">{selectedIncident.title}</span>
                    <button 
                      onClick={() => setSelectedIncident(null)} 
                      className="text-slate-500 hover:text-white cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <p className="text-slate-400 text-[9px] leading-relaxed">
                    {selectedIncident.description}
                  </p>

                  <div className="space-y-1 text-slate-400 border-t border-white/5 pt-2">
                    <div className="flex justify-between">
                      <span>Impact Area:</span>
                      <span className="text-slate-200 font-bold">{selectedIncident.affectedDistricts.join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Critical Delay:</span>
                      <span className="text-rose-400 font-bold">{selectedIncident.eta}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        dispatchResponders(selectedIncident.id);
                        setSelectedIncident(null);
                      }}
                      className="flex-1 py-2 bg-gradient-to-r from-violet-600 to-violet-500 hover:brightness-110 text-white rounded font-bold cursor-pointer text-center text-[9px] transition-all flex items-center justify-center gap-1"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      DEPLOY DEFENSE UNIT
                    </button>
                    <button
                      onClick={() => {
                        resolveIncident(selectedIncident.id);
                        setSelectedIncident(null);
                      }}
                      className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded cursor-pointer text-[9px]"
                      title="Mark Handled"
                    >
                      ✕ CLOSE
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Historical analytical performance chart summary */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-72">
          <div className="flex justify-between items-center pb-2 mb-4">
            <span className="font-space text-xs font-bold text-white tracking-wider uppercase">City Core Health Trend</span>
            <span className="flex items-center gap-1 font-mono text-[10px] text-cyan-400 font-bold">
              <TrendingUp className="w-3.5 h-3.5" />
              +2.1% Over Time
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis domain={[75, 95]} stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                  labelStyle={{ color: '#8b5cf6', fontSize: '9px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="health" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorHealth)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Real-time system performance statistics */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Diagnostic Outputs</p>
          
          <div className="space-y-3.5 flex-1 justify-center flex flex-col">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Total Core Telemetry Feed:</span>
              <span className="text-cyan-400 font-bold">Stable (10Gbps)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Governance Ethics Flag:</span>
              <span className="text-emerald-400 font-bold">100% Calibrated</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Grid Battery Reserves:</span>
              <span className="text-cyan-400 font-bold">88% Capacity</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Active Drone Escort Paths:</span>
              <span className="text-slate-200">7 Missions</span>
            </div>
          </div>

          <div className="p-3 bg-white/3 border border-white/5 rounded-lg flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <div>
              <p className="font-bold text-white uppercase text-[9px]">Decision Pipeline</p>
              <p className="text-slate-400 text-[8px]">AI autonomy level is set to Semi-Autonomous.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
