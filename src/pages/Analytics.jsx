import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { BarChart3, Download, Calendar, Cpu, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ResponsiveContainer, 
  AreaChart, Area, 
  BarChart, Bar, 
  LineChart, Line, 
  XAxis, YAxis, Tooltip, Legend 
} from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('24H'); // 1H, 6H, 24H, 7D
  const [isExporting, setIsExporting] = useState(false);
  const [exportFinished, setExportFinished] = useState(false);

  const hourlyData = [
    { name: '16:00', traffic: 60, energy: 78, air: 40 },
    { name: '17:00', traffic: 85, energy: 80, air: 44 },
    { name: '18:00', traffic: 90, energy: 75, air: 42 },
    { name: '19:00', traffic: 78, energy: 76, air: 160 },
    { name: '20:00', traffic: 72, energy: 78, air: 110 },
    { name: '21:00', traffic: 68, energy: 84, air: 44 },
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportFinished(true);
      setTimeout(() => setExportFinished(false), 3000);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">GRID PERFORMANCE ANALYTICS</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Multi-vector telemetry aggregation and diagnostic reporting</p>
        </div>
        
        <div className="flex gap-2">
          {/* Time range filters */}
          <div className="flex bg-[#0a0f24]/80 p-1 border border-white/5 rounded-lg">
            {['1H', '6H', '24H', '7D'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 font-mono text-[9px] rounded transition-all cursor-pointer ${
                  timeRange === range
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-2 bg-gradient-to-r from-violet-600 to-violet-500 hover:brightness-110 disabled:opacity-50 text-white rounded-lg font-bold cursor-pointer transition-all flex items-center gap-1.5 font-mono text-[9px]"
          >
            <Download className="w-3.5 h-3.5" />
            {isExporting ? 'EXPORTING...' : 'EXPORT LEDGER REPORT'}
          </button>
        </div>
      </div>

      {/* Export status notifier toast inside cockpit */}
      <AnimatePresence>
        {exportFinished && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-lg text-emerald-400 font-mono text-[10px] flex items-center gap-2"
          >
            <CheckCircle className="w-4.5 h-4.5" />
            <span>Cryptographically sealed compliance log exported successfully: <b>AEGIS_COMPLIANCE_2148.LOG</b></span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Charts aggregation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Traffic vs AQI Line Chart */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-80">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Traffic Load vs Air Quality Correlation</span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                  labelStyle={{ color: '#00e5ff', fontSize: '9px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '10px' }}
                />
                <Legend wrapperStyle={{ fontSize: '9px' }} />
                <Line type="monotone" name="Traffic Congestion %" dataKey="traffic" stroke="#8b5cf6" strokeWidth={2} />
                <Line type="monotone" name="PM2.5 AQI" dataKey="air" stroke="#00e5ff" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Energy capacity Area Chart */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-80">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Grid Generation Efficiency curve</span>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="energyCol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                  labelStyle={{ color: '#22c55e', fontSize: '9px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '10px' }}
                />
                <Area type="monotone" name="Renewable Index %" dataKey="energy" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#energyCol)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
