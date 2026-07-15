import React, { useState, useEffect, useRef } from 'react';
import { useSystem } from '../context/SystemContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BrainCircuit, 
  X, 
  Sparkles, 
  Send, 
  ArrowRight, 
  ShieldAlert,
  Zap,
  Car,
  Activity
} from 'lucide-react';

const AIAssistantPanel = () => {
  const { stats, incidents, dispatchResponders, mitigateCyberAttack, executeTrafficReroute, addNotification } = useSystem();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'aegis',
      text: 'Greetings, Chief Operator Vance. I am monitoring 8,492,301 urban IoT telemetry streams. Sector health checks indicate minor warnings in grid stability and traffic flow.',
      timestamp: '21:15'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  
  const bottomRef = useRef(null);

  // Generate dynamic suggestions based on active incidents
  useEffect(() => {
    const list = [];
    const activeCyber = incidents.find(i => i.category === 'cyber' && i.status === 'active');
    const activeTraffic = incidents.find(i => i.category === 'traffic' && i.status === 'active');
    const activeEnergy = incidents.find(i => i.category === 'energy' && i.status === 'active');

    if (activeCyber) {
      list.push({
        id: 'sug-cyber',
        type: 'cyber',
        title: 'Cyber Attack Quarantine',
        description: 'Delta Substation telemetry firewall shield update.',
        incidentId: activeCyber.id,
        action: () => mitigateCyberAttack(activeCyber.id)
      });
    }

    if (activeTraffic) {
      list.push({
        id: 'sug-traffic',
        type: 'traffic',
        title: 'Sector 7 Transit Override',
        description: 'Optimize signals & reroute logistics flow.',
        incidentId: activeTraffic.id,
        action: () => executeTrafficReroute(activeTraffic.id)
      });
    }

    if (activeEnergy) {
      list.push({
        id: 'sug-energy',
        type: 'energy',
        title: 'Balance Energy Grid',
        description: 'Discharge Sector 9 storage reserves.',
        incidentId: activeEnergy.id,
        action: () => {
          // grid balancing actions
          addNotification('Energy Grid Balanced', 'Discharged battery storage banks. Frequency normalized.', 'success');
        }
      });
    }

    setSuggestions(list);
  }, [incidents]);

  // Scroll to bottom of chat
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setMessages(prev => [...prev, { sender: 'user', text: userText, timestamp: 'Now' }]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      let replyText = "Query processed. Seeking relevant smart grid nodes. No immediate failures identified beyond current dashboard list.";
      const query = userText.toLowerCase();

      if (query.includes('traffic') || query.includes('congest')) {
        replyText = `Analyzing transit logs... Sector 7 is showing ${stats.renewableEnergyPercent > 80 ? '72%' : '78%'} load levels. Recommendation: Divert logistical freight nodes via auxiliary corridors.`;
      } else if (query.includes('power') || query.includes('grid') || query.includes('energy')) {
        replyText = `Grid metrics evaluation: Capacity is stable at ${stats.totalPowerProduction} MW output against ${stats.totalPowerDemand} MW demand. Reserve storage is at 88% capacity.`;
      } else if (query.includes('cyber') || query.includes('attack') || query.includes('hack')) {
        replyText = `Active security shielding is processing ${stats.blockedAttacksCount} firewall blocks. Threat vectors targeting Substation Delta have been isolated.`;
      } else if (query.includes('drone') || query.includes('patrol')) {
        replyText = `Drone telemetry: 43 active units reporting nominal visual diagnostic feeds. Vector paths mapped for weather scrubber alerts.`;
      }

      setMessages(prev => [...prev, { sender: 'aegis', text: replyText, timestamp: 'Now' }]);
    }, 1000);
  };

  const handleExecuteSuggestion = (sug) => {
    sug.action();
    setMessages(prev => [
      ...prev,
      { 
        sender: 'aegis', 
        text: `Executing script override: [${sug.title}]. Deploying localized subsystem updates...`,
        timestamp: 'Now'
      }
    ]);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center cursor-pointer shadow-lg shadow-violet-500/30 border border-white/10 text-white"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <BrainCircuit className="w-6 h-6 animate-pulse" />}
      </motion.button>

      {/* Floating Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 md:w-96 bg-[#0a0f24]/95 border-l border-white/5 backdrop-blur-2xl z-40 flex flex-col p-6 shadow-2xl font-mono text-xs"
          >
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="font-space font-extrabold text-sm tracking-wide text-white">AEGIS COGNITION</span>
                  <p className="text-[9px] text-[#8b5cf6] font-bold">EXPLAINABLE AI ENGINE</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* AI Smart Advisory recommendations */}
            {suggestions.length > 0 && (
              <div className="mb-4 space-y-2">
                <div className="flex items-center gap-1.5 text-[9px] text-cyan-400 font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3 h-3" />
                  <span>RECOMMENDED DECISIONS</span>
                </div>

                {suggestions.map((sug) => {
                  const Icon = sug.type === 'cyber' ? ShieldAlert : sug.type === 'traffic' ? Car : Zap;
                  const border = sug.type === 'cyber' ? 'border-rose-500/20' : sug.type === 'traffic' ? 'border-violet-500/20' : 'border-amber-500/20';
                  return (
                    <div 
                      key={sug.id}
                      className={`p-3 bg-white/5 border ${border} rounded-lg flex justify-between items-start gap-2.5 transition-colors`}
                    >
                      <div className="flex gap-2">
                        <Icon className="w-4.5 h-4.5 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-200">{sug.title}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{sug.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleExecuteSuggestion(sug)}
                        className="p-1 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg cursor-pointer transition-all hover:translate-x-0.5 shrink-0"
                        title="Execute Recommendation"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Interactive Chat messages container */}
            <div className="flex-1 overflow-y-auto space-y-3.5 mb-4 pr-1 scrollbar-thin border-t border-white/5 pt-4">
              {messages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`p-3 rounded-lg max-w-[85%] leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-gradient-to-r from-violet-600/30 to-violet-500/10 border border-violet-500/20 text-white rounded-tr-none' 
                        : 'bg-white/5 border border-white/5 text-slate-300 rounded-tl-none'
                    }`}
                  >
                    <p className="text-[11px] font-sans">{msg.text}</p>
                    <span className="text-[8px] text-slate-500 block text-right mt-1.5">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick Queries Preset */}
            <div className="flex gap-1.5 flex-wrap mb-3">
              <button 
                onClick={() => setInputValue('Suggest grid balancing')}
                className="bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-[9px] text-slate-400 hover:text-white cursor-pointer"
              >
                Grid Balance
              </button>
              <button 
                onClick={() => setInputValue('Inspect drone fleets')}
                className="bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-[9px] text-slate-400 hover:text-white cursor-pointer"
              >
                Drones Status
              </button>
              <button 
                onClick={() => setInputValue('Suggest traffic diversion')}
                className="bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-[9px] text-slate-400 hover:text-white cursor-pointer"
              >
                Traffic Diversions
              </button>
            </div>

            {/* Prompt input field */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask AEGIS for analytics or execution..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-3 py-2 bg-[#0a0f24] border border-white/5 focus:border-[#00e5ff]/50 rounded-lg text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 bg-gradient-to-tr from-violet-600 to-cyan-500 text-white hover:brightness-110 cursor-pointer rounded-lg flex items-center justify-center transition-transform active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistantPanel;
