import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Car,
  Zap,
  Cloud,
  Flame,
  Shield,
  Send,
  Brain,
  Scale,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

const Sidebar = ({ collapsed, toggleCollapsed }) => {
  const menuItems = [
    { path: '/', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/traffic', name: 'Traffic Intelligence', icon: Car },
    { path: '/energy', name: 'Energy Grid', icon: Zap },
    { path: '/environment', name: 'Environment', icon: Cloud },
    { path: '/emergency', name: 'Emergency Response', icon: Flame },
    { path: '/cyber', name: 'Cyber Security', icon: Shield },
    { path: '/drones', name: 'Drone Fleet', icon: Send },
    { path: '/insights', name: 'AI Insights', icon: Brain },
    { path: '/ethical-log', name: 'Ethical AI Log', icon: Scale },
    { path: '/analytics', name: 'Analytics', icon: BarChart3 },
    { path: '/settings', name: 'Settings', icon: Settings },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? '80px' : '260px' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:flex flex-col h-screen fixed left-0 top-0 bg-[#0a0f24]/90 border-r border-white/5 backdrop-blur-xl z-30 select-none overflow-hidden"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-6 border-b border-white/5 h-20">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-space font-extrabold text-sm tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                AEGIS ONE
              </span>
              <p className="text-[9px] text-cyan-400 tracking-[0.2em] uppercase font-mono font-bold leading-none">
                Sentinel OS
              </p>
            </div>
          </motion.div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center mx-auto shadow-lg">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5 scrollbar-thin">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600/20 to-cyan-500/10 text-cyan-300 border-l-2 border-cyan-400 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 duration-200 ${isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="font-medium tracking-wide text-xs truncate"
                    >
                      {item.name}
                    </motion.span>
                  )}
                  {collapsed && (
                    <div className="absolute left-20 bg-slate-900 border border-white/10 text-white text-xs px-2.5 py-1.5 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 shadow-xl">
                      {item.name}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Collapse Toggle Switch */}
      <div className="p-4 border-t border-white/5 flex items-center justify-center">
        <button
          onClick={toggleCollapsed}
          className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-white/5"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
