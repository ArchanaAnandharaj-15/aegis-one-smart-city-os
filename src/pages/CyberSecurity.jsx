import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Shield, ShieldAlert, Cpu, Lock, Crosshair, AlertOctagon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const CyberSecurity = () => {
  const { stats, incidents, mitigateCyberAttack } = useSystem();
  const [selectedAttack, setSelectedAttack] = useState(null);

  const cyberIncidents = incidents.filter(i => i.category === 'cyber' && i.status !== 'resolved');

  // Packets activity dataset
  const packetTraffic = [
    { time: '21:10', normal: 4200, threatsBlocked: 140 },
    { time: '21:11', normal: 4400, threatsBlocked: 160 },
    { time: '21:12', normal: 4050, threatsBlocked: 185 },
    { time: '21:13', normal: 4100, threatsBlocked: 220 },
    { time: '21:14', normal: 4300, threatsBlocked: 280 },
    { time: '21:15', normal: 4250, threatsBlocked: 310 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">CYBER SECURITY COMMAND</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Firewall logs, intrusion vector quarantine, and cryptographic shields</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-[#0a0f24] border border-white/10 px-3 py-1.5 rounded font-mono text-[10px] text-slate-400">
            THREAT INDEX: <span className="text-rose-500 font-bold">{stats.cyberThreatLevel}</span>
          </div>
        </div>
      </div>

      {/* Cyber KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">BLOCKED ATTACKS (GLOBAL)</span>
          <span className="text-2xl font-space font-extrabold text-white">{stats.blockedAttacksCount.toLocaleString()}</span>
          <p className="text-[9px] text-[#22c55e] mt-1 font-bold">+12 blocked this minute</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">SHIELD CAPACITY</span>
          <span className="text-2xl font-space font-extrabold text-cyan-400">99.98%</span>
          <p className="text-[9px] text-slate-500 mt-1">Decentralized nodal routing: ACTIVE</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">INFRASTRUCTURE INTEGRITY</span>
          <span className="text-2xl font-space font-extrabold text-white">98.5%</span>
          <p className="text-[9px] text-slate-500 mt-1">Minor sensor calibration alerts: Sector 4</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">ACTIVE THREAT VECTOR CORES</span>
          <span className="text-2xl font-space font-extrabold text-rose-400">{cyberIncidents.length}</span>
          <p className="text-[9px] text-slate-500 mt-1">Quarantine subnets: 0 active</p>
        </div>
      </div>

      {/* Main Firewall Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Packet Activity Chart */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-80">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Core Firewall Packet Scanning (Normal vs Suspicious)</span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={packetTraffic}>
                <defs>
                  <linearGradient id="normalColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="threatColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                  labelStyle={{ color: '#00e5ff', fontSize: '9px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '10px' }}
                />
                <Area type="monotone" name="Filtered Packets (/s)" dataKey="normal" stroke="#8b5cf6" fillOpacity={1} fill="url(#normalColor)" />
                <Area type="monotone" name="Threats Quarantined (/s)" dataKey="threatsBlocked" stroke="#ef4444" fillOpacity={1} fill="url(#threatColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Security Quarantine Controls */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Threat Vector Isolation</p>

          <div className="flex-1 space-y-4 justify-center flex flex-col">
            {cyberIncidents.length === 0 ? (
              <div className="text-center text-slate-500 py-6">
                <Shield className="w-10 h-10 text-emerald-500/20 mx-auto mb-2" />
                <p>Nodal boundaries operating with zero intrusion flags.</p>
              </div>
            ) : (
              cyberIncidents.map((inc) => (
                <div key={inc.id} className="p-3 bg-white/3 border border-rose-500/20 rounded-lg space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-white text-xs leading-none">{inc.title}</span>
                    <AlertOctagon className="w-4.5 h-4.5 text-rose-500 shrink-0" />
                  </div>
                  <p className="text-slate-400 text-[9px] leading-relaxed">{inc.description}</p>
                  <div className="flex justify-between font-bold text-slate-300">
                    <span>Intrusion Target:</span>
                    <span>{inc.location}</span>
                  </div>
                  <button
                    onClick={() => mitigateCyberAttack(inc.id)}
                    className="w-full py-1.5 bg-gradient-to-r from-rose-600 to-rose-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    DEACTIVATE NODE PORT / SYNC SHIELD
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-3 bg-white/3 border border-white/5 rounded-lg flex items-center gap-2">
            <Lock className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <p className="font-bold text-white uppercase text-[8px]">CRYPTO QUANTUM SHIELD</p>
              <p className="text-slate-400 text-[7px]">AES-4096 dynamic block rotations active across smart grid SCADA links.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CyberSecurity;
