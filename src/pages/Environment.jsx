import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Leaf, Wind, Sun, AlertTriangle, Cpu, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const Environment = () => {
  const { stats, incidents } = useSystem();
  const [activeTab, setActiveTab] = useState('POLLUTION'); // WEATHER, POLLUTION, CLIMATE
  const [districtFilter, setDistrictFilter] = useState('Sector 4');

  const districtAqi = {
    'Sector 4': { aqi: 160, status: 'Unhealthy (PM2.5 spike)', temp: '26°C', humidity: '48%', carbon: '240 tons' },
    'Sector 7': { aqi: 44, status: 'Optimal', temp: '22°C', humidity: '55%', carbon: '88 tons' },
    'Sector 2': { aqi: 32, status: 'Optimal', temp: '21°C', humidity: '60%', carbon: '45 tons' },
    'Central Core': { aqi: 50, status: 'Optimal', temp: '23°C', humidity: '52%', carbon: '120 tons' }
  };

  const aqiTrend = [
    { name: '17:00', aqi: 40, threshold: 100 },
    { name: '18:00', aqi: 42, threshold: 100 },
    { name: '19:00', aqi: 41, threshold: 100 },
    { name: '20:00', aqi: 45, threshold: 100 },
    { name: '21:00', aqi: districtAqi[districtFilter]?.aqi || 44, threshold: 100 },
  ];

  const activeDistrict = districtAqi[districtFilter] || districtAqi['Sector 4'];
  const environmentAlerts = incidents.filter(i => i.category === 'environment' && i.status !== 'resolved');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">ENVIRONMENT MONITORING</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Atmospheric Sensors, Weather calibration, and Scrubbers control</p>
        </div>
        <div className="flex bg-[#0a0f24]/80 p-1 border border-white/5 rounded-lg">
          {['WEATHER', 'POLLUTION', 'CLIMATE'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 font-mono text-[9px] rounded transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* District Selectors */}
      <div className="flex gap-2 flex-wrap">
        {Object.keys(districtAqi).map((dist) => (
          <button
            key={dist}
            onClick={() => setDistrictFilter(dist)}
            className={`px-3 py-1.5 font-mono text-[9px] border rounded transition-all cursor-pointer ${
              districtFilter === dist
                ? 'bg-[#8b5cf6]/20 border-[#8b5cf6]/40 text-violet-300 font-bold'
                : 'bg-[#0a0f24]/50 border-white/5 text-slate-500 hover:text-slate-300'
            }`}
          >
            {dist}
          </button>
        ))}
      </div>

      {/* Dynamic Tabs view content */}
      {activeTab === 'POLLUTION' && (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
              <span className="text-slate-400 block mb-2">AIR QUALITY INDEX (AQI)</span>
              <span className={`text-2xl font-space font-extrabold ${activeDistrict.aqi > 100 ? 'text-amber-500' : 'text-emerald-400'}`}>
                {activeDistrict.aqi}
              </span>
              <p className="text-[9px] text-slate-500 mt-1">{activeDistrict.status}</p>
            </div>

            <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
              <span className="text-slate-400 block mb-2">CARBON EMISSIONS (HOURLY)</span>
              <span className="text-2xl font-space font-extrabold text-white">{activeDistrict.carbon}</span>
              <p className="text-[9px] text-slate-500 mt-1">Offset goal: 50 tons/hr</p>
            </div>

            <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
              <span className="text-slate-400 block mb-2">TEMPERATURE</span>
              <span className="text-2xl font-space font-extrabold text-white">{activeDistrict.temp}</span>
              <p className="text-[9px] text-slate-500 mt-1">Urban thermal dome index: 1.05</p>
            </div>

            <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
              <span className="text-slate-400 block mb-2">RELATIVE HUMIDITY</span>
              <span className="text-2xl font-space font-extrabold text-cyan-400">{activeDistrict.humidity}</span>
              <p className="text-[9px] text-slate-500 mt-1">Condensation models: Stable</p>
            </div>
          </div>

          {/* AQI Trend Chart + Scrubber Overrides */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Recharts Line Chart */}
            <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-80">
              <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">AQI 24-Hour Atmospheric Vector</span>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={aqiTrend}>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0f24', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                      labelStyle={{ color: '#00e5ff', fontSize: '9px', fontWeight: 'bold' }}
                      itemStyle={{ color: '#fff', fontSize: '10px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '9px' }} />
                    <Line type="monotone" name="AQI Level" dataKey="aqi" stroke="#8b5cf6" strokeWidth={2.5} activeDot={{ r: 6 }} />
                    <Line type="monotone" name="Safe Threshold Limit" dataKey="threshold" stroke="#ef4444" strokeWidth={1} strokeDasharray="5,5" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Atmosphere scrubber activation panel */}
            <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
              <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Scrubbers Dispatch Control</p>

              <div className="flex-1 space-y-4 justify-center flex flex-col">
                {environmentAlerts.length === 0 ? (
                  <div className="text-center text-slate-500 py-6">
                    <p>Scrubbers operating on default cycles. PM2.5 levels normal.</p>
                  </div>
                ) : (
                  environmentAlerts.map((alert) => (
                    <div key={alert.id} className="p-3 bg-white/3 border border-amber-500/20 rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white uppercase text-xs">{alert.title}</span>
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                      </div>
                      <p className="text-slate-400 leading-normal text-[9px]">{alert.description}</p>
                      <div className="flex justify-between mt-2 pt-1 border-t border-white/5 text-[9px]">
                        <span>Trigger Mode:</span>
                        <span className="text-[#8b5cf6] font-bold">DISPATCH OVERRIDE</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 bg-white/3 border border-white/5 rounded-lg flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400 shrink-0" />
                <p className="text-slate-400 text-[8px] leading-normal">
                  Hydro-scrubbing systems trigger dynamically when AQI thresholds surpass 100 to clear airborne particles.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'WEATHER' && (
        <div className="p-8 bg-[#0a0f24]/50 border border-white/5 rounded-xl text-center text-slate-400 font-mono">
          <Sun className="w-12 h-12 text-cyan-400 mx-auto mb-3 animate-pulse" />
          <p className="text-xs uppercase font-bold text-white tracking-wider mb-2">Atmospheric Thermal Grid</p>
          <p className="text-[10px] leading-relaxed max-w-md mx-auto">
            Satellite diagnostics reporting stable barometric pressure at 1014 hPa. Solar shielding array in Sector 12 positioned at 45° deflection.
          </p>
        </div>
      )}

      {activeTab === 'CLIMATE' && (
        <div className="p-8 bg-[#0a0f24]/50 border border-white/5 rounded-xl text-center text-slate-400 font-mono">
          <Droplets className="w-12 h-12 text-[#8b5cf6] mx-auto mb-3 animate-pulse" />
          <p className="text-xs uppercase font-bold text-white tracking-wider mb-2">Carbon Capture Offset Analytics</p>
          <p className="text-[10px] leading-relaxed max-w-md mx-auto">
            Aggregated capture offset for year 2148: <span className="text-emerald-400 font-bold">14,285 kilotons</span>. Current trajectory hits net-neutral urban requirements.
          </p>
        </div>
      )}
    </div>
  );
};

export default Environment;
