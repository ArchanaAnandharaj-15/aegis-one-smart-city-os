import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SystemProvider } from './context/SystemContext';
import CinematicLoader from './components/CinematicLoader';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import AIAssistantPanel from './components/AIAssistantPanel';

// Pages
import Dashboard from './pages/Dashboard';
import Traffic from './pages/Traffic';
import Energy from './pages/Energy';
import Environment from './pages/Environment';
import Emergency from './pages/Emergency';
import CyberSecurity from './pages/CyberSecurity';
import DroneFleet from './pages/DroneFleet';
import AIInsights from './pages/AIInsights';
import EthicalAILog from './pages/EthicalAILog';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

// Mobile menu overlay for responsive layouts
import { X, ShieldAlert } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const AnimatedRoutes = ({ sidebarCollapsed, setMobileMenuOpen }) => {
  const location = useLocation();

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.25 } }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        className="flex-1 p-6 md:p-8"
      >
        <Routes location={location}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/traffic" element={<Traffic />} />
          <Route path="/energy" element={<Energy />} />
          <Route path="/environment" element={<Environment />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/cyber" element={<CyberSecurity />} />
          <Route path="/drones" element={<DroneFleet />} />
          <Route path="/insights" element={<AIInsights />} />
          <Route path="/ethical-log" element={<EthicalAILog />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const AppContent = () => {
  const [booting, setBooting] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { path: '/', name: 'Dashboard' },
    { path: '/traffic', name: 'Traffic Intelligence' },
    { path: '/energy', name: 'Energy Grid' },
    { path: '/environment', name: 'Environment' },
    { path: '/emergency', name: 'Emergency Response' },
    { path: '/cyber', name: 'Cyber Security' },
    { path: '/drones', name: 'Drone Fleet' },
    { path: '/insights', name: 'AI Insights' },
    { path: '/ethical-log', name: 'Ethical AI Log' },
    { path: '/analytics', name: 'Analytics' },
    { path: '/settings', name: 'Settings' },
  ];

  if (booting) {
    return <CinematicLoader onComplete={() => setBooting(false)} />;
  }

  return (
    <div className="flex min-h-screen bg-aegis-bg text-slate-100 overflow-x-hidden font-sans relative">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.03),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-repeat bg-[size:40px_40px] bg-[linear-gradient(to_right,rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.003)_1px,transparent_1px)] pointer-events-none" />

      {/* Sidebar - Desktop only */}
      <Sidebar collapsed={sidebarCollapsed} toggleCollapsed={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#050816]/90 backdrop-blur-xl z-50 flex flex-col p-6 font-mono text-xs md:hidden"
          >
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5 text-white" />
                </div>
                <span className="font-space font-extrabold text-sm tracking-wider">AEGIS ONE</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1 hover:bg-white/5 rounded-lg text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block p-3 rounded-lg border text-left ${
                      isActive
                        ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 font-bold'
                        : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Screen layout block */}
      <div 
        className="flex-1 flex flex-col min-h-screen transition-all duration-300"
        style={{ paddingLeft: sidebarCollapsed ? '80px' : '260px' }}
        id="main-viewport"
      >
        <TopNavbar sidebarCollapsed={sidebarCollapsed} toggleMobileMenu={() => setMobileMenuOpen(true)} />
        <AnimatedRoutes sidebarCollapsed={sidebarCollapsed} setMobileMenuOpen={setMobileMenuOpen} />
      </div>

      {/* Floating AI assistant */}
      <AIAssistantPanel />
      
      {/* Global CSS adjustments for mobile responsive layouts */}
      <style>{`
        @media (max-width: 768px) {
          #main-viewport {
            padding-left: 0px !important;
          }
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <SystemProvider>
      <Router>
        <AppContent />
      </Router>
    </SystemProvider>
  );
}

export default App;
