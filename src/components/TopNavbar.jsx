import React, { useState, useEffect, useRef } from 'react';
import { useSystem } from '../context/SystemContext';
import { 
  Bell, 
  Search, 
  Cpu, 
  Globe, 
  User, 
  AlertTriangle, 
  ShieldCheck, 
  Info, 
  Check, 
  Clock, 
  Volume2, 
  VolumeX,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TopNavbar = ({ sidebarCollapsed, toggleMobileMenu }) => {
  const { stats, notifications, incidents } = useSystem();
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [soundActive, setSoundActive] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  const notifRef = useRef(null);

  // Time ticking simulation for Year 2148
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time details to 2148
  const formatTime = (date) => {
    const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const options = { month: 'short', day: 'numeric' };
    const dateStr = date.toLocaleDateString('en-US', options);
    return `${dateStr}, 2148 | ${timeStr}`;
  };

  // Close notifications if clicked outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Handle Search Queries
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const matches = incidents.filter(inc => 
      inc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(matches);
  }, [searchQuery, incidents]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header 
      className="h-20 border-b border-white/5 bg-[#050816]/70 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40 select-none w-full"
    >
      {/* Mobile Menu Trigger & System Name */}
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleMobileMenu} 
          className="md:hidden p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 md:hidden">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
            <Cpu className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-space font-extrabold text-sm tracking-wider">AEGIS ONE</span>
        </div>

        {/* Tactical status flag - Desktop */}
        <div className="hidden md:flex items-center gap-2 bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 px-3 py-1 rounded font-mono text-[10px] text-cyan-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>AEGIS STABLE CORE V21.48</span>
        </div>
      </div>

      {/* Global Command Search bar */}
      <div className="relative max-w-md w-full mx-6 hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search districts, grid nodes, ongoing incidents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-[#0a0f24]/80 border border-white/5 rounded-lg text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors text-white font-mono"
          />
        </div>

        {/* Global Search Results Overlay */}
        <AnimatePresence>
          {searchResults.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-10 left-0 w-full bg-[#0a0f24]/95 border border-white/10 rounded-lg p-3 shadow-2xl z-50 text-xs font-mono max-h-60 overflow-y-auto scrollbar-thin"
            >
              <p className="text-[10px] text-cyan-400 mb-2 border-b border-white/5 pb-1 uppercase font-bold tracking-wider">COMMAND MATRIX MATCHES</p>
              <div className="space-y-2">
                {searchResults.map((res) => (
                  <div key={res.id} className="p-2 bg-white/5 hover:bg-white/10 rounded border border-white/5 transition-colors">
                    <div className="flex justify-between font-bold text-white mb-0.5">
                      <span>{res.title}</span>
                      <span className={`text-[10px] ${res.severity === 'danger' ? 'text-rose-400' : 'text-amber-400'}`}>{res.severity.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 text-[10px]">
                      <span>{res.location}</span>
                      <span>Status: {res.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Utilities: Date-Time, Sound, Notification Hub, Operator profile */}
      <div className="flex items-center gap-4.5">
        {/* Time-clock display */}
        <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-slate-400 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>{formatTime(currentTime)}</span>
        </div>

        {/* Audio telemetry toggle */}
        <button
          onClick={() => setSoundActive(!soundActive)}
          className="p-2 bg-[#0a0f24] hover:bg-white/5 border border-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
          title={soundActive ? 'Disable Audio Feedback' : 'Enable Audio Feedback'}
        >
          {soundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Live Notification Bell with slide-out tray */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={`p-2 bg-[#0a0f24] hover:bg-white/5 border rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer relative ${
              unreadCount > 0 ? 'border-violet-500/50 text-violet-300' : 'border-white/5'
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-violet-600 text-white font-space font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-[#050816] animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-11 w-80 bg-[#0a0f24]/95 border border-white/10 rounded-xl p-4 shadow-2xl z-50 text-xs font-mono"
              >
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/5">
                  <span className="font-space font-bold text-sm tracking-wide text-white">System Feed</span>
                  <span className="text-[10px] text-slate-400">{unreadCount} Pending Alerts</span>
                </div>

                <div className="space-y-3 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                  {notifications.length === 0 ? (
                    <p className="text-slate-500 text-center py-4">No active system events.</p>
                  ) : (
                    notifications.map((nt) => {
                      const TypeIcon = nt.type === 'danger' ? AlertTriangle : nt.type === 'warning' ? AlertTriangle : nt.type === 'success' ? ShieldCheck : Info;
                      const iconColor = nt.type === 'danger' ? 'text-rose-500' : nt.type === 'warning' ? 'text-amber-500' : nt.type === 'success' ? 'text-emerald-500' : 'text-cyan-400';
                      return (
                        <div key={nt.id} className={`p-2.5 rounded border border-white/5 hover:border-white/10 transition-colors ${!nt.read ? 'bg-white/5' : 'bg-transparent'}`}>
                          <div className="flex gap-2.5">
                            <TypeIcon className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${iconColor}`} />
                            <div className="flex-1">
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-slate-200">{nt.title}</span>
                                <span className="text-[8px] text-slate-500">{nt.timestamp}</span>
                              </div>
                              <p className="text-[10px] text-slate-400 leading-normal">{nt.message}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-white/5 text-center">
                  <button 
                    onClick={() => setNotifOpen(false)}
                    className="text-[10px] text-cyan-400 hover:text-white transition-colors cursor-pointer w-full"
                  >
                    Close Control Panel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User profile identifier */}
        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-[#00e5ff]/20 flex items-center justify-center text-[#00e5ff] relative">
            <User className="w-4.5 h-4.5" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#050816]" />
          </div>
          <div className="text-left hidden xl:block leading-tight">
            <div className="font-medium text-xs text-slate-200">A. Vance</div>
            <div className="text-[9px] text-slate-500 font-mono">Chief Ops Officer</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
