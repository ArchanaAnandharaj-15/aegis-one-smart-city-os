import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Brain, Sparkles, AlertTriangle, ShieldCheck, Play, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const AIInsights = () => {
  const { stats, setStats, addNotification, addEthicalLog } = useSystem();
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [explainingRecommendation, setExplainingRecommendation] = useState(null);

  // Department risk levels radar chart data
  const riskMetrics = [
    { subject: 'Transit Grid', A: 45, B: 70, fullMark: 100 },
    { subject: 'Power Lines', A: 50, B: 85, fullMark: 100 },
    { subject: 'Cyber Shield', A: 85, B: 90, fullMark: 100 },
    { subject: 'Atmospheric Scrubber', A: 60, B: 55, fullMark: 100 },
    { subject: 'Emergency Speed', A: 75, B: 60, fullMark: 100 },
  ];

  const recommendations = [
    {
      id: 'rec-1',
      title: 'Decentralized Grid Nodal Rotation',
      confidence: 99.82,
      impact: 'High',
      department: 'Energy Distribution',
      reasoning: 'Sudden load fluctuations in Sector 9 require autonomous switching. Manual queue preemption resolves battery bank depletion by 34%.'
    },
    {
      id: 'rec-2',
      title: 'Logistics Freight Lane Restructure',
      confidence: 96.40,
      impact: 'Medium',
      department: 'Traffic Control',
      reasoning: 'Re-routing autonomous logistic trucks via Sub-Highway 4 prevents emergency ambulance routing delays and clears Sector 7 gridlock.'
    },
    {
      id: 'rec-3',
      title: 'Decentralized Substation Delta Quarantine',
      confidence: 98.45,
      impact: 'High',
      department: 'Cyber Security',
      reasoning: 'Active port-scanning signature identified. Isolating communications prevents malware injection to SCADA wind turbines.'
    }
  ];

  const handleSimulateScenario = (scenario) => {
    setSelectedScenario(scenario);

    let nextStats = { ...stats };
    let notifTitle = '';
    let notifMsg = '';
    let ethicalText = '';

    if (scenario === 'STORM_SURGE') {
      nextStats.cityHealthScore = 72.4;
      nextStats.airQualityIndex = 98;
      nextStats.gridStability = 82.5;
      nextStats.renewableEnergyPercent = 94.0; // high winds!
      notifTitle = 'WARNING: STORM SURGE SIMULATOR ENGAGED';
      notifMsg = 'Severe localized winds detected. Wind turbines output maximized. Nodal infrastructure integrity warnings registered.';
      ethicalText = 'Autonomous storm preemption protocols dispatched: activated secondary residential battery banks.';
    } else if (scenario === 'SOLAR_FLARE') {
      nextStats.cityHealthScore = 65.2;
      nextStats.gridStability = 78.4;
      nextStats.cyberThreatLevel = 'HIGH';
      notifTitle = 'CRITICAL ALERT: SOLAR FLARE SIMULATOR ENGAGED';
      notifMsg = 'Geomagnetic radiation surge detected. Smart grid relay failures. Telemetry telemetry latency spiked by 120ms.';
      ethicalText = 'Automated load shedding proposed: dimmed street lights by 15% to maintain healthcare services supply.';
    } else if (scenario === 'CYBER_WAR') {
      nextStats.cityHealthScore = 68.0;
      nextStats.cyberThreatLevel = 'CRITICAL';
      notifTitle = 'CRITICAL DANGER: CYBER ATTACK SURGE ENGAGED';
      notifMsg = 'Brute-force penetrations detected targeting municipal water networks. Switched relays to quarantine sandboxes.';
      ethicalText = 'Quarantined 4 primary substation routers to shield critical infrastructure from injection.';
    }

    setStats(nextStats);
    addNotification(notifTitle, notifMsg, 'danger');
    addEthicalLog(
      `Scenario Simulation: ${scenario}`,
      ethicalText,
      97.50,
      ['AI Decision Engine', 'Municipal Command'],
      'Operator Dispatched Simulation'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">AI COGNITION INSIGHTS</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Explainable AI decisions logs and future urban simulators</p>
        </div>
      </div>

      {/* Scenario Simulator Buttons */}
      <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 font-mono text-[10px]">
        <span className="font-space text-xs font-bold text-white tracking-wider uppercase block mb-3 font-bold">Crisis Sandbox Scenario Simulator</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            onClick={() => handleSimulateScenario('STORM_SURGE')}
            className={`p-3 border rounded-lg cursor-pointer transition-all flex items-center justify-between font-bold ${
              selectedScenario === 'STORM_SURGE'
                ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                : 'border-white/5 bg-white/3 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div>
              <p className="text-xs text-white uppercase text-left">Severe Storm Surge</p>
              <p className="text-[8px] text-slate-500 text-left mt-0.5">Heavy winds, wind grid overload</p>
            </div>
            <Play className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleSimulateScenario('SOLAR_FLARE')}
            className={`p-3 border rounded-lg cursor-pointer transition-all flex items-center justify-between font-bold ${
              selectedScenario === 'SOLAR_FLARE'
                ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                : 'border-white/5 bg-white/3 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div>
              <p className="text-xs text-white uppercase text-left">Solar Flare Peak</p>
              <p className="text-[8px] text-slate-500 text-left mt-0.5">Electrical spikes, sensor delays</p>
            </div>
            <Play className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleSimulateScenario('CYBER_WAR')}
            className={`p-3 border rounded-lg cursor-pointer transition-all flex items-center justify-between font-bold ${
              selectedScenario === 'CYBER_WAR'
                ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                : 'border-white/5 bg-white/3 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div>
              <p className="text-xs text-white uppercase text-left">Nodal Cyber Breach</p>
              <p className="text-[8px] text-slate-500 text-left mt-0.5">Municipal network attacks</p>
            </div>
            <Play className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid: Explainable recommendations and Radar risks */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Explainable AI list */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-[400px]">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Neural Net Recommendation Explainers</span>
          
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 scrollbar-thin">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                onClick={() => setExplainingRecommendation(rec)}
                className={`p-3 bg-white/3 border rounded-lg cursor-pointer transition-all hover:bg-white/5 flex justify-between items-start gap-4 ${
                  explainingRecommendation?.id === rec.id ? 'border-[#8b5cf6] bg-[#8b5cf6]/10' : 'border-white/5'
                }`}
              >
                <div className="space-y-1">
                  <p className="font-bold text-slate-200 text-xs">{rec.title}</p>
                  <p className="text-[9px] text-slate-500 font-mono">Department: {rec.department} // Impact: {rec.impact}</p>
                </div>
                <div className="font-mono text-right text-[10px]">
                  <span className="text-[#8b5cf6] font-bold block">{rec.confidence}% Conf</span>
                  <span className="text-[8px] text-slate-500 block">Click to expand</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explainable details / Radar */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Explainable Telemetry</p>

          <AnimatePresence mode="wait">
            {explainingRecommendation ? (
              <motion.div
                key={explainingRecommendation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex-1 flex flex-col justify-between py-2"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-1">
                    <Brain className="w-5 h-5 text-cyan-400" />
                    <div>
                      <p className="font-bold text-white text-xs">{explainingRecommendation.title}</p>
                      <p className="text-[9px] text-[#8b5cf6] font-bold">Confidence: {explainingRecommendation.confidence}%</p>
                    </div>
                  </div>

                  <p className="text-slate-400 leading-normal text-[9px]">
                    {explainingRecommendation.reasoning}
                  </p>

                  <div className="p-2.5 bg-cyan-500/5 border border-cyan-500/10 rounded flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white text-[8px]">AI FORECAST MODEL</p>
                      <p className="text-slate-400 text-[7px] leading-normal mt-0.5">
                        Resolving this decision triggers automated preemption lanes. 0% collateral logistics delays.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-slate-500 py-12 text-center">
                <Info className="w-10 h-10 text-slate-700 mb-2" />
                <p>Select a neural network recommendation from the list to view granular explainable reasoning diagnostics.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
