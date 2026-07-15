import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Zap, Sun, Battery, ShieldAlert, Cpu, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const Energy = () => {
  const { stats, gridConfig, setGridConfig, addNotification, addEthicalLog } = useSystem();
  const [batteryLoad, setBatteryLoad] = useState(88);

  const energyTrend = [
    { name: '16:00', generation: 1950, demand: 1800 },
    { name: '17:00', generation: 2020, demand: 1820 },
    { name: '18:00', generation: 1880, demand: 1840 },
    { name: '19:00', generation: 1720, demand: 1890 },
    { name: '20:00', generation: 1890, demand: 1842 },
    { name: '21:00', generation: stats.totalPowerProduction, demand: stats.totalPowerDemand },
  ];

  const toggleRenewableMode = () => {
    const nextMode = !gridConfig.renewableMode;
    setGridConfig(prev => ({
      ...prev,
      renewableMode: nextMode,
      reserveBatteriesCharge: nextMode ? 88 : 45
    }));

    addNotification(
      nextMode ? 'Renewable Grid Engaged' : 'Fossil Core Backups Engaged',
      nextMode ? 'Grid shifted to 100% solar, wind, and storage backups.' : 'Activated secondary micro-reactors to compensate load.',
      nextMode ? 'success' : 'warning'
    );

    addEthicalLog(
      'Energy Vector Recalibration',
      `Shifted grid power profiles to ${nextMode ? '100% Renewable' : 'Mixed Fuel Backups'} based on operator request.`,
      99.98,
      ['Energy Grid'],
      'Manual Override'
    );
  };

  const handleDischargeReserve = () => {
    setBatteryLoad(prev => Math.max(20, prev - 15));
    addNotification('Battery Reserves Deployed', 'Discharging 300MW from Sector 9 battery bank to stabilize grid.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">ENERGY GRID CONTROL</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Dynamic Grid Load Balancing and Renewable Distribution</p>
        </div>
        <div>
          <button
            onClick={toggleRenewableMode}
            className={`px-4 py-2 font-mono text-[10px] border rounded-lg cursor-pointer transition-all flex items-center gap-1.5 font-bold ${
              gridConfig.renewableMode
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-amber-500/20 border-amber-400 text-amber-300'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            GRID MODE: {gridConfig.renewableMode ? '100% RENEWABLE' : 'HYBRID CORES'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">GRID FREQUENCY</span>
          <span className="text-2xl font-space font-extrabold text-white">{stats.gridStability}%</span>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${stats.gridStability}%` }} />
          </div>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">GENERATION CAPACITY</span>
          <span className="text-2xl font-space font-extrabold text-white">{stats.totalPowerProduction} MW</span>
          <p className="text-[9px] mt-1 text-emerald-400 font-bold">Active Solar/Wind: {gridConfig.renewableMode ? '100%' : '65%'}</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">TOTAL DEMAND</span>
          <span className="text-2xl font-space font-extrabold text-[#8b5cf6]">{stats.totalPowerDemand} MW</span>
          <p className="text-[9px] text-slate-500 mt-1">Sectors online: 12/12</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">RESERVE CELLS STATE</span>
          <span className="text-2xl font-space font-extrabold text-white">{batteryLoad}%</span>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${batteryLoad}%` }} />
          </div>
        </div>
      </div>

      {/* Grid Forecast + Battery Control */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* supply vs demand graph */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-80">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Grid Load Forecasting (Supply vs Demand)</span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyTrend}>
                <defs>
                  <linearGradient id="genColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="demColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                  labelStyle={{ color: '#00e5ff', fontSize: '9px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '10px' }}
                />
                <Legend wrapperStyle={{ fontSize: '9px' }} />
                <Area type="monotone" name="Gen Cap (MW)" dataKey="generation" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#genColor)" />
                <Area type="monotone" name="Grid Load (MW)" dataKey="demand" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#demColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Battery reserves control hub */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Load Balancing Cell Matrix</p>
          
          <div className="space-y-4 flex-1 justify-center flex flex-col">
            <div className="flex gap-2 items-center justify-between">
              <span className="text-slate-400">Main Power Connector:</span>
              <span className="text-emerald-400 font-bold">ONLINE</span>
            </div>
            
            {/* Staged slots progress indicator */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((slot) => {
                const isCharged = batteryLoad >= slot * 25;
                return (
                  <div 
                    key={slot}
                    className={`h-12 border rounded flex flex-col justify-center items-center font-bold ${
                      isCharged
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-white/5 bg-white/3 text-slate-500'
                    }`}
                  >
                    <Battery className="w-4 h-4 mb-1" />
                    <span>C{slot}</span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleDischargeReserve}
              className="w-full py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 text-[9px]"
            >
              <Zap className="w-3.5 h-3.5 animate-pulse" />
              DISCHARGE BATTERY RESERVE
            </button>
          </div>

          <div className="p-3 bg-white/3 border border-white/5 rounded-lg flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400 shrink-0" />
            <p className="text-slate-400 text-[8px] leading-normal">
              AEGIS AI monitors grid imbalances en-route. Battery grids discharge automatically during generation dips.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Energy;
