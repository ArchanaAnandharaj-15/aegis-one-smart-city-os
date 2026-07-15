import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Send, Battery, ShieldAlert, CheckCircle, Radio, Navigation, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const DroneFleet = () => {
  const { drones, setDrones, addNotification } = useSystem();
  const [selectedDrone, setSelectedDrone] = useState(null);

  // Group drones by status
  const activeCount = drones.filter((d) => d.status === 'ACTIVE').length;
  const chargingCount = drones.filter((d) => d.status === 'CHARGING').length;
  const maintenanceCount = drones.filter((d) => d.status === 'MAINTENANCE').length;

  const handleChargeDrone = (id) => {
    setDrones((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          return { ...d, status: 'CHARGING', task: 'Recharging (Operator Overridden)' };
        }
        return d;
      })
    );
    addNotification(`Drone ${id} Recalled`, `Drone recalled to base for recharge cycles.`, 'info');
    setSelectedDrone(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">DRONE FLEET MONITOR</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Autonomous Quadcopter Arrays and Environmental Patrol Telemetry</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-[#0a0f24] border border-white/10 px-3 py-1.5 rounded font-mono text-[10px] text-slate-400">
            TOTAL FLEET: <span className="text-cyan-400 font-bold">{drones.length}</span>
          </div>
        </div>
      </div>

      {/* Fleet KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">ACTIVE PATROLS</span>
          <span className="text-2xl font-space font-extrabold text-cyan-400">{activeCount} Units</span>
          <p className="text-[9px] text-slate-500 mt-1">Operational coverage: 94.8%</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">CHARGING HARVEST DOCKS</span>
          <span className="text-2xl font-space font-extrabold text-emerald-400">{chargingCount} Units</span>
          <p className="text-[9px] text-slate-500 mt-1">Average docking time: 14 min</p>
        </div>

        <div className="p-4 bg-[#0a0f24]/50 border border-white/5 rounded-xl font-mono text-xs">
          <span className="text-slate-400 block mb-2">MAINTENANCE HANGAR</span>
          <span className="text-2xl font-space font-extrabold text-amber-500">{maintenanceCount} Units</span>
          <p className="text-[9px] text-slate-500 mt-1">Calibrating infrared optical scrubbing</p>
        </div>
      </div>

      {/* Drones grid and Telemetry popup */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Fleet Grid */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-[400px]">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4 font-bold">Nodal Drone Grid Matrix</span>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 overflow-y-auto pr-1 scrollbar-thin flex-1">
            {drones.map((drone) => {
              const statusColor = 
                drone.status === 'ACTIVE' ? 'border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400' :
                drone.status === 'CHARGING' ? 'border-cyan-500/20 hover:border-cyan-500/40 text-cyan-400' :
                'border-amber-500/20 hover:border-amber-500/40 text-amber-400';

              return (
                <div
                  key={drone.id}
                  onClick={() => setSelectedDrone(drone)}
                  className={`p-3 bg-white/3 border rounded-lg cursor-pointer transition-all hover:bg-white/5 flex flex-col justify-between h-24 ${statusColor} ${
                    selectedDrone?.id === drone.id ? 'bg-[#00e5ff]/10 border-[#00e5ff]/30' : ''
                  }`}
                >
                  <div className="flex justify-between items-start font-mono text-[9px]">
                    <span className="font-bold text-white">{drone.name}</span>
                    <span className="text-slate-500">{drone.id}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs font-space font-bold text-white">
                    <Battery className="w-4.5 h-4.5 text-cyan-400" />
                    <span>{drone.battery}%</span>
                  </div>
                  <div className="flex justify-between font-mono text-[8px] text-slate-400 mt-2">
                    <span className="truncate max-w-[100px]">{drone.task}</span>
                    <span className="font-bold uppercase text-[9px]">{drone.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Telemetry diagnostics panel */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Active Flight Telemetry</p>

          <AnimatePresence mode="wait">
            {selectedDrone ? (
              <motion.div
                key={selectedDrone.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex-1 flex flex-col justify-between py-2"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                      <Send className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-xs">{selectedDrone.name}</p>
                      <p className="text-[9px] text-slate-500">{selectedDrone.id} // Vector diagnostics</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-y border-white/5 py-2.5 text-slate-400 text-[9px]">
                    <div className="flex justify-between">
                      <span>Task assignment:</span>
                      <span className="text-white font-bold">{selectedDrone.task}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Assigned Sector Route:</span>
                      <span className="text-slate-200">{selectedDrone.route}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Wind speed threshold:</span>
                      <span className="text-slate-200">55 km/h (Nominal)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Telemetry signal:</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Radio className="w-3 h-3 animate-pulse" />
                        EXCELLENT
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  {selectedDrone.status === 'ACTIVE' && (
                    <button
                      onClick={() => handleChargeDrone(selectedDrone.id)}
                      className="w-full py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all text-center text-[9px]"
                    >
                      RECALL TO CHARGING BAY
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-slate-500 py-12 text-center">
                <Navigation className="w-10 h-10 text-slate-700 mb-2" />
                <p>Select an active drone unit from the grid matrix to initiate hardware telemetry diagnostic diagnostics.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default DroneFleet;
