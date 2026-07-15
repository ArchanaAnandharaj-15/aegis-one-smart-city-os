import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  Flame, 
  Activity, 
  Zap, 
  Car, 
  MapPin, 
  Wind, 
  Crosshair,
  Sparkles,
  Play
} from 'lucide-react';

const SmartCityMap = () => {
  const { incidents, stats, drones, dispatchResponders, mitigateCyberAttack } = useSystem();
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeLayer, setActiveLayer] = useState('ALL'); // ALL, TRAFFIC, SECURITY, ENERGY, DRONES

  // Stylized districts for SVG overlay
  const districts = [
    { id: 'sec-core', name: 'Central Core', path: 'M 180,100 L 260,100 L 300,160 L 240,240 L 160,200 Z', color: 'rgba(139, 92, 246, 0.15)', stroke: 'rgba(139, 92, 246, 0.4)' },
    { id: 'sec-2', name: 'Sector 2 (Medical Hub)', path: 'M 60,80 L 180,100 L 160,200 L 80,180 Z', color: 'rgba(34, 197, 94, 0.08)', stroke: 'rgba(34, 197, 94, 0.3)' },
    { id: 'sec-7', name: 'Sector 7 (South Corridor)', path: 'M 160,200 L 240,240 L 210,320 L 100,280 Z', color: 'rgba(245, 158, 11, 0.08)', stroke: 'rgba(245, 158, 11, 0.3)' },
    { id: 'sec-9', name: 'Sector 9 (Wind Grid)', path: 'M 240,240 L 300,160 L 380,220 L 320,300 Z', color: 'rgba(0, 229, 255, 0.08)', stroke: 'rgba(0, 229, 255, 0.3)' },
    { id: 'sec-4', name: 'Sector 4 (Industrial Corridor)', path: 'M 300,60 L 390,80 L 380,220 L 300,160 Z', color: 'rgba(239, 68, 68, 0.08)', stroke: 'rgba(239, 68, 68, 0.3)' }
  ];

  // Specific coordinates and statistics for interactive map nodes
  const mapNodes = [
    {
      id: 'node-traffic',
      x: 170,
      y: 230,
      category: 'TRAFFIC',
      title: 'Sector 7 Intersection Log',
      type: 'CONGESTION',
      value: '78% Congestion',
      details: 'Collision blocking double logistics lanes. Estimated clearance: 18 min.',
      status: incidents.find(i => i.id === 'INC-2048-A')?.status || 'resolved',
      incidentId: 'INC-2048-A',
      icon: Car,
      color: 'text-amber-400 border-amber-500/50'
    },
    {
      id: 'node-cyber',
      x: 230,
      y: 120,
      category: 'SECURITY',
      title: 'Sub-Station Delta Core',
      type: 'CYBER ATTACK',
      value: 'Critical Port Scan DDoS',
      details: 'Sync anomalies detected targeting security router. Safeguards holding.',
      status: incidents.find(i => i.id === 'INC-2048-B')?.status || 'resolved',
      incidentId: 'INC-2048-B',
      icon: ShieldAlert,
      color: 'text-rose-500 border-rose-500/50'
    },
    {
      id: 'node-energy',
      x: 320,
      y: 260,
      category: 'ENERGY',
      title: 'Sector 9 Battery Bank B',
      type: 'BATTERY CELL',
      value: 'Stabilizing - Output 400MW',
      details: 'Assigned load shed override. Stored reserve capacity: 88%.',
      status: 'active',
      icon: Zap,
      color: 'text-cyan-400 border-cyan-400/50'
    },
    {
      id: 'node-hospital',
      x: 110,
      y: 130,
      category: 'ALL',
      title: 'St. Jude Medical Hub',
      type: 'EMERGENCY RECEPTOR',
      value: '92% Capacity',
      details: 'Trauma bays active. Direct drone shuttle docking port clear.',
      status: 'active',
      icon: Activity,
      color: 'text-emerald-400 border-emerald-500/50'
    },
    {
      id: 'node-environment',
      x: 340,
      y: 120,
      category: 'ENVIRONMENT',
      title: 'Scrubber Station 4-Alpha',
      type: 'SCRUBBER SENSOR',
      value: 'AQI: 160 (Spike)',
      details: 'Hydro-cyclonic filtration working on secondary loop. Scrubber speed 95%.',
      status: incidents.find(i => i.id === 'INC-2048-D')?.status || 'resolved',
      incidentId: 'INC-2048-D',
      icon: Wind,
      color: 'text-amber-500 border-amber-500/50'
    }
  ];

  // Filters nodes depending on which layer is active
  const filteredNodes = mapNodes.filter(
    (n) => activeLayer === 'ALL' || n.category === activeLayer || n.category === 'ALL'
  );

  return (
    <div className="relative w-full h-[500px] border border-white/5 bg-[#0a0f24]/50 rounded-xl overflow-hidden glass-panel">
      {/* Tactical grid background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.02),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 hud-grid-overlay pointer-events-none" />

      {/* Header bar and layer filters */}
      <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
        {['ALL', 'TRAFFIC', 'SECURITY', 'ENERGY', 'ENVIRONMENT'].map((layer) => (
          <button
            key={layer}
            onClick={() => {
              setActiveLayer(layer);
              setSelectedNode(null);
            }}
            className={`px-3 py-1 text-[9px] font-mono border rounded-full transition-colors cursor-pointer ${
              activeLayer === layer
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-slate-200'
            }`}
          >
            {layer}
          </button>
        ))}
      </div>

      {/* Map coordinate status flag */}
      <div className="absolute top-4 right-4 z-10 font-mono text-[9px] text-slate-500 hidden sm:block">
        GRID RE-REF: 34.908 // RADAR ACTIVE [360]
      </div>

      {/* Interactive Vector Canvas */}
      <svg
        viewBox="0 0 460 380"
        className="w-full h-full text-slate-600 select-none"
        style={{ background: 'transparent' }}
      >
        {/* Radar concentric circular rings */}
        <circle cx="230" cy="190" r="170" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
        <circle cx="230" cy="190" r="110" fill="none" stroke="rgba(255,255,255,0.015)" strokeWidth="1" />
        <circle cx="230" cy="190" r="50" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="1" />

        {/* Vector coordinate axes */}
        <line x1="230" y1="10" x2="230" y2="370" stroke="rgba(255,255,255,0.02)" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="10" y1="190" x2="450" y2="190" stroke="rgba(255,255,255,0.02)" strokeWidth="1" strokeDasharray="3,3" />

        {/* Dynamic Sector Poly outlines */}
        {districts.map((district) => (
          <path
            key={district.id}
            d={district.path}
            fill={district.color}
            stroke={district.stroke}
            strokeWidth="1.5"
            strokeDasharray="4,2"
            className="transition-all hover:fill-white/5 duration-350 cursor-pointer"
          />
        ))}

        {/* Drone trajectory path drawing */}
        {activeLayer === 'ALL' || activeLayer === 'DRONES' ? (
          <>
            <path
              d="M 110,130 Q 170,180 230,120 T 340,120"
              fill="none"
              stroke="rgba(0, 229, 255, 0.2)"
              strokeWidth="1.5"
              strokeDasharray="5,5"
            />
            {/* Blinking drone dots */}
            <circle cx="160" cy="150" r="4.5" fill="#00e5ff" className="radar-ping">
              <animate attributeName="cx" values="110;230;340;110" dur="20s" repeatCount="indefinite" />
              <animate attributeName="cy" values="130;120;120;130" dur="20s" repeatCount="indefinite" />
            </circle>
          </>
        ) : null}

        {/* Live coordinate sweeps radar line */}
        <line
          x1="230"
          y1="190"
          x2="400"
          y2="360"
          stroke="rgba(139, 92, 246, 0.12)"
          strokeWidth="2.5"
          className="origin-center"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 230 190"
            to="360 230 190"
            dur="6s"
            repeatCount="indefinite"
          />
        </line>
      </svg>

      {/* Nodes overlays rendered as HTML elements on top of SVG for responsive sizing & better interactivity */}
      <div className="absolute inset-0 pointer-events-none">
        {filteredNodes.map((node) => {
          const NodeIcon = node.icon;
          const isResolved = node.status === 'resolved';
          if (isResolved) return null;

          return (
            <div
              key={node.id}
              className="absolute pointer-events-auto"
              style={{
                left: `${(node.x / 460) * 100}%`,
                top: `${(node.y / 380) * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <button
                onClick={() => setSelectedNode(node)}
                className={`radar-ping flex items-center justify-center w-8 h-8 rounded-full bg-[#0a0f24] border-2 cursor-pointer transition-all hover:scale-115 ${node.color}`}
              >
                <NodeIcon className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Marker details pop-up modal inside map */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 bg-[#0a0f24]/95 border border-white/10 p-4 rounded-xl z-20 font-mono text-[10px]"
          >
            <div className="flex justify-between items-start pb-2 border-b border-white/5 mb-2.5">
              <div>
                <p className="text-white font-bold text-xs uppercase">{selectedNode.title}</p>
                <p className="text-cyan-400 text-[8px] uppercase tracking-wider">{selectedNode.type}</p>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5 text-slate-300 mb-3">
              <div className="flex justify-between">
                <span>SECTOR TELEMETRY:</span>
                <span className="text-white font-bold">{selectedNode.value}</span>
              </div>
              <p className="text-slate-400 leading-normal text-[9px]">{selectedNode.details}</p>
            </div>

            {/* If node is an active incident, provide interactive resolution triggers */}
            {selectedNode.incidentId && (
              <div className="flex gap-2">
                {selectedNode.category === 'TRAFFIC' && (
                  <button
                    onClick={() => {
                      dispatchResponders(selectedNode.incidentId);
                      setSelectedNode(null);
                    }}
                    className="w-full py-1.5 bg-gradient-to-r from-violet-600 to-violet-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
                  >
                    <Play className="w-3 h-3" />
                    DISPATCH COYOTE UNIT
                  </button>
                )}
                {selectedNode.category === 'SECURITY' && (
                  <button
                    onClick={() => {
                      mitigateCyberAttack(selectedNode.incidentId);
                      setSelectedNode(null);
                    }}
                    className="w-full py-1.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    TRIGGER CORE FIREWALL
                  </button>
                )}
                {selectedNode.category === 'ENVIRONMENT' && (
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="w-full py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 rounded cursor-pointer transition-all text-center text-[9px]"
                  >
                    TRACK PARTICLES
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SmartCityMap;
