import React, { createContext, useContext, useState, useEffect } from 'react';

const SystemContext = createContext();

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error('useSystem must be used within a SystemProvider');
  }
  return context;
};

export const SystemProvider = ({ children }) => {
  // Global System Stats
  const [stats, setStats] = useState({
    cityHealthScore: 84.5,
    criticalIncidentsCount: 6,
    citizensProtected: 8492301,
    renewableEnergyPercent: 78.4,
    gridStability: 94.2,
    emergencyResponseTime: 8.2, // in minutes
    airQualityIndex: 44, // 0-500 scale
    cyberThreatLevel: 'MEDIUM', // LOW, MEDIUM, HIGH, CRITICAL
    aiConfidenceScore: 99.82,
    dronesActive: 43,
    dronesCharging: 5,
    dronesMaintenance: 2,
    blockedAttacksCount: 14285,
    totalPowerDemand: 1842, // MW
    totalPowerProduction: 1890, // MW
  });

  // Active City Incidents
  const [incidents, setIncidents] = useState([
    {
      id: 'INC-2048-A',
      title: 'Sector 7 Intersection Blockage',
      category: 'traffic',
      severity: 'warning',
      location: 'Sector 7 (South Corridor)',
      status: 'active', // active, dispatched, resolving, resolved
      description: 'Autonomous logistics carrier collision blocking double lanes, impeding emergency routes.',
      timestamp: '21:04',
      affectedDistricts: ['Sector 7', 'District 3'],
      impactLevel: 'Medium',
      eta: '18 min',
      aiRerouteOption: 'Reroute via Sub-Highway 4'
    },
    {
      id: 'INC-2048-B',
      title: 'Mainframe DDoS Sync Attack',
      category: 'cyber',
      severity: 'danger',
      location: 'Sub-Station Delta Core',
      status: 'active',
      description: 'Suspicious botnet spike targeting smart city communications relay nodes.',
      timestamp: '21:11',
      affectedDistricts: ['Central Core', 'All Sectors'],
      impactLevel: 'High',
      eta: 'Immediate mitigation required',
      threatVector: 'DDoS / Port Scan'
    },
    {
      id: 'INC-2048-C',
      title: 'Power Grid Unbalance - Sector 9',
      category: 'energy',
      severity: 'warning',
      location: 'Sector 9 Grid Hub',
      status: 'active',
      description: 'Wind turbine output drop due to sudden micro-burst; demand outstripping generation.',
      timestamp: '20:58',
      affectedDistricts: ['Sector 9', 'Industrial Zone B'],
      impactLevel: 'Medium',
      eta: '12 min (predicted brownout)',
      batteryReserve: '42%'
    },
    {
      id: 'INC-2048-D',
      title: 'Microparticle Air Quality Spike',
      category: 'environment',
      severity: 'warning',
      location: 'Sector 4 (Chemical Plant Corridor)',
      status: 'active',
      description: 'Particulate matter (PM2.5) spiked to 160. Secondary scrubber failure detected.',
      timestamp: '20:45',
      affectedDistricts: ['Sector 4'],
      impactLevel: 'Medium',
      eta: 'Ongoing tracking',
      aqiValue: 160
    },
    {
      id: 'INC-2048-E',
      title: 'Medical Evacuation Dispatch Delay',
      category: 'emergency',
      severity: 'danger',
      location: 'St. Jude Medical Hub (Sector 2)',
      status: 'active',
      description: 'Trauma dispatch delayed due to local traffic gridlock. Ambulance route blocked.',
      timestamp: '21:14',
      affectedDistricts: ['Sector 2', 'Sector 7'],
      impactLevel: 'High',
      eta: '4.5 min delay',
      requiredResource: 'Air Drone Ambulance / Lane Override'
    },
    {
      id: 'INC-2048-F',
      title: 'Water Filtration Pressure Drop',
      category: 'infrastructure',
      severity: 'info',
      location: 'District 5 Purification Station',
      status: 'active',
      description: 'Minor hydraulic pressure drop in tertiary carbon filters.',
      timestamp: '20:30',
      affectedDistricts: ['District 5'],
      impactLevel: 'Low',
      eta: 'Non-critical',
      pressureVal: '84%'
    }
  ]);

  // Notifications Feed
  const [notifications, setNotifications] = useState([
    {
      id: 'nt-1',
      title: 'CRITICAL CYBER THREAT',
      message: 'Brute-force breach attempt on Sector 11 water treatment facility blocked by AEGIS shield.',
      type: 'danger',
      timestamp: '2 mins ago',
      read: false,
    },
    {
      id: 'nt-2',
      title: 'Traffic Re-Routed',
      message: 'Autonomous traffic routing completed around Sector 7 collision. Travel times reduced by 14%.',
      type: 'success',
      timestamp: '5 mins ago',
      read: false,
    },
    {
      id: 'nt-3',
      title: 'Grid Stability Alert',
      message: 'Sector 9 batteries activated to discharge 400MW to prevent grid frequency collapse.',
      type: 'warning',
      timestamp: '12 mins ago',
      read: true,
    },
    {
      id: 'nt-4',
      title: 'Air Purifiers Online',
      message: 'District 4 secondary scrubbers initiated. Target PM2.5 reduction in progress.',
      type: 'success',
      timestamp: '20 mins ago',
      read: true,
    }
  ]);

  // Ethical Decision Log
  const [ethicalLogs, setEthicalLogs] = useState([
    {
      id: 'ETH-1102',
      decision: 'Emergency Vehicle Lane Preemption',
      reason: 'Prioritized Sector 2 ambulance route over commercial delivery fleet schedules. Delayed 18 autonomous logistics trucks.',
      confidence: 99.88,
      affectedDepartments: ['Traffic Control', 'Emergency Services'],
      humanApproval: 'Auto-Approved (Level 1 Override)',
      impactAnalysis: 'Ambulance travel time reduced by 6.2 minutes. Delayed deliveries rescheduled with 0% penalty.',
      timestamp: '21:12',
      status: 'Completed'
    },
    {
      id: 'ETH-1101',
      decision: 'Cyber Attack Quarantine',
      reason: 'Quarantined sub-station communication nodes under attack. Switched telemetry channels to backup high-latency satellite systems.',
      confidence: 98.45,
      affectedDepartments: ['Cyber Security', 'Grid Operations'],
      humanApproval: 'Auto-Approved (Security Protocol 8)',
      impactAnalysis: 'Prevented system-wide SCADA penetration. Temporary 40ms telemetry latency spike.',
      timestamp: '21:11',
      status: 'Completed'
    },
    {
      id: 'ETH-1100',
      decision: 'Energy Re-Route to Residential Zone',
      reason: 'Rerouted 200MW from Industrial Zone B automation lines to ensure Sector 9 hospitals maintained critical life support during wind shear fluctuations.',
      confidence: 99.95,
      affectedDepartments: ['Energy Distribution', 'Health Services'],
      humanApproval: 'Required - Operator Approved',
      impactAnalysis: 'Hospitals protected. Industrial lines resumed operation within 8 minutes.',
      timestamp: '20:59',
      status: 'Approved'
    },
    {
      id: 'ETH-1099',
      decision: 'Drone Fleet Relocation',
      reason: 'Dispatched 5 thermal scanning drones to patrol District 4 forest borders following anomalous heat readings indicating high wildfire risk.',
      confidence: 94.20,
      affectedDepartments: ['Drone Operations', 'Emergency Services'],
      humanApproval: 'Auto-Approved',
      impactAnalysis: 'Identified and extinguished campfire breach. Wildfire risk negated.',
      timestamp: '20:15',
      status: 'Completed'
    },
    {
      id: 'ETH-1098',
      decision: 'Autonomous Grid Shedding Proposal',
      reason: 'Deploy solar-thermal storage discharge and temporarily dim street lights by 15% in low-pedestrian sectors to stabilize grid overload.',
      confidence: 97.50,
      affectedDepartments: ['Energy Grid', 'Infrastructure'],
      humanApproval: 'PENDING OPERATOR INPUT',
      impactAnalysis: 'Restores frequency balance to 99.9% but reduces visibility in non-busy zones.',
      timestamp: '21:15',
      status: 'Pending'
    }
  ]);

  // Drone Fleet status
  const [drones, setDrones] = useState([
    { id: 'DRN-101', name: 'Sentinel Alpha', status: 'ACTIVE', battery: 84, speed: 45, altitude: 120, route: 'Patrolling Sector 7 Hub', task: 'Traffic Inspection' },
    { id: 'DRN-102', name: 'Sentinel Beta', status: 'ACTIVE', battery: 67, speed: 50, altitude: 150, route: 'Sector 4 Industrial', task: 'Pollution Monitoring' },
    { id: 'DRN-103', name: 'Sentinel Gamma', status: 'CHARGING', battery: 12, speed: 0, altitude: 0, route: 'Docking Station 4', task: 'Recharging' },
    { id: 'DRN-104', name: 'Sentinel Delta', status: 'ACTIVE', battery: 92, speed: 60, altitude: 200, route: 'Sector 2 Hospital Route', task: 'Emergency Escort' },
    { id: 'DRN-105', name: 'Sentinel Epsilon', status: 'MAINTENANCE', battery: 100, speed: 0, altitude: 0, route: 'Hangar Bay 1', task: 'Sensory Calibration' },
    { id: 'DRN-106', name: 'Sentinel Zeta', status: 'ACTIVE', battery: 52, speed: 40, altitude: 110, route: 'Sector 9 Wind Grid', task: 'Turbine Inspection' },
    { id: 'DRN-107', name: 'Sentinel Theta', status: 'ACTIVE', battery: 78, speed: 55, altitude: 140, route: 'District 5 Water Plant', task: 'Structural Scanning' }
  ]);

  // Active Reroute or Grid Stability Configurations
  const [gridConfig, setGridConfig] = useState({
    renewableMode: true,
    smartThrottling: true,
    loadSheddingActive: false,
    reserveBatteriesCharge: 88,
  });

  const [trafficConfig, setTrafficConfig] = useState({
    currentSignalStrategy: 'DYNAMIC_AI', // MANUAL, STATIC, DYNAMIC_AI
    congestionLimit: 60, // speed limits or threshold
  });

  const [threatMitigationHistory, setThreatMitigationHistory] = useState([]);

  // System Simulator Timer - triggers every 3.5 seconds to simulate data streaming
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time adjustments (small oscillations in parameters to make graphs and values dance)
      setStats((prev) => {
        const energyFluctuation = (Math.random() - 0.5) * 0.4;
        const stabilityFluctuation = (Math.random() - 0.5) * 0.2;
        const powerDemandFluctuation = Math.floor((Math.random() - 0.5) * 15);
        const powerProductionFluctuation = Math.floor((Math.random() - 0.5) * 10);
        
        return {
          ...prev,
          citizensProtected: prev.citizensProtected + Math.floor(Math.random() * 5),
          renewableEnergyPercent: Math.min(100, Math.max(0, parseFloat((prev.renewableEnergyPercent + energyFluctuation).toFixed(2)))),
          gridStability: Math.min(100, Math.max(80, parseFloat((prev.gridStability + stabilityFluctuation).toFixed(2)))),
          airQualityIndex: Math.max(25, Math.min(220, prev.airQualityIndex + Math.floor((Math.random() - 0.5) * 2))),
          totalPowerDemand: prev.totalPowerDemand + powerDemandFluctuation,
          totalPowerProduction: prev.totalPowerProduction + powerProductionFluctuation,
          blockedAttacksCount: prev.blockedAttacksCount + Math.floor(Math.random() * 2),
        };
      });

      // Fluctuate active drones battery levels slightly
      setDrones((prevDrones) =>
        prevDrones.map((drone) => {
          if (drone.status === 'ACTIVE') {
            const nextBat = Math.max(5, drone.battery - (Math.random() > 0.8 ? 1 : 0));
            return { ...drone, battery: nextBat, status: nextBat <= 5 ? 'CHARGING' : 'ACTIVE' };
          } else if (drone.status === 'CHARGING') {
            const nextBat = Math.min(100, drone.battery + (Math.random() > 0.5 ? 2 : 1));
            return { ...drone, battery: nextBat, status: nextBat === 100 ? 'ACTIVE' : 'CHARGING' };
          }
          return drone;
        })
      );
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // System Dispatch Trigger - human operator handles an emergency incident
  const dispatchResponders = (incidentId) => {
    setIncidents((prevIncidents) =>
      prevIncidents.map((inc) => {
        if (inc.id === incidentId) {
          return { ...inc, status: 'dispatched', eta: '5-8 min (Units en route)' };
        }
        return inc;
      })
    );

    // Dynamic state feedback loops
    setStats((prev) => ({
      ...prev,
      emergencyResponseTime: parseFloat(Math.max(4.0, prev.emergencyResponseTime - 0.3).toFixed(2)),
      cityHealthScore: parseFloat(Math.min(100, prev.cityHealthScore + 0.8).toFixed(2)),
    }));

    // Add alert notification
    const dispatchedIncident = incidents.find(i => i.id === incidentId);
    const title = dispatchedIncident ? dispatchedIncident.title : 'Incident';
    addNotification(`Emergency Units Dispatched`, `Emergency response units routed to ${dispatchedIncident?.location || 'site'}.`, 'success');

    // Add Ethical AI Log entry
    addEthicalLog(
      'Human Dispatch Override',
      `Manual dispatcher priority deployed to resolve: "${title}". Preempted automatic queue guidelines.`,
      99.90,
      ['Emergency Services', 'Traffic Command'],
      'Approved (Operator Dispatched)'
    );
  };

  // Resolve incident
  const resolveIncident = (incidentId) => {
    const inc = incidents.find((i) => i.id === incidentId);
    if (!inc) return;

    setIncidents((prevIncidents) =>
      prevIncidents.map((i) => {
        if (i.id === incidentId) {
          return { ...i, status: 'resolved', eta: 'Completed' };
        }
        return i;
      })
    );

    // Boost metrics
    setStats((prev) => ({
      ...prev,
      criticalIncidentsCount: Math.max(0, prev.criticalIncidentsCount - 1),
      cityHealthScore: parseFloat(Math.min(100, prev.cityHealthScore + 1.5).toFixed(2)),
    }));

    addNotification(`Incident Resolved`, `System clear at ${inc.location}. Operational levels returned to normal.`, 'success');

    // Update corresponding Ethical Log
    addEthicalLog(
      'Incident Closure Action',
      `Resolved and logged action details for incident ${incidentId} at ${inc.location}.`,
      98.90,
      [inc.category.charAt(0).toUpperCase() + inc.category.slice(1)],
      'Completed'
    );
  };

  // Mitigate Cyber Threat
  const mitigateCyberAttack = (incidentId) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === incidentId) {
          return { ...inc, status: 'resolved', description: 'Attack mitigated. Traffic filtered through decentralized quarantine protocols.' };
        }
        return inc;
      })
    );

    setStats((prev) => ({
      ...prev,
      criticalIncidentsCount: Math.max(0, prev.criticalIncidentsCount - 1),
      cyberThreatLevel: 'LOW',
      cityHealthScore: parseFloat(Math.min(100, prev.cityHealthScore + 2.0).toFixed(2)),
    }));

    addNotification('Cyber Threat Mitigated', 'System quarantine active on Sector Core Delta network nodes. Attack neutralized.', 'success');

    addEthicalLog(
      'Cyber Sandbox Mitigation',
      'Quarantined sub-station communications. Restored primary telemetry channels with 100% filter checks.',
      99.75,
      ['Cyber Security'],
      'Operator Confirmed'
    );
  };

  // Dynamic traffic reroute
  const executeTrafficReroute = (incidentId) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === incidentId) {
          return { ...inc, status: 'resolving', description: 'Rerouting active. Signal intervals optimized on auxiliary corridors.' };
        }
        return inc;
      })
    );

    setStats((prev) => ({
      ...prev,
      cityHealthScore: parseFloat(Math.min(100, prev.cityHealthScore + 1.2).toFixed(2)),
    }));

    addNotification('Traffic Rerouted', 'Autonomous signals shifted. Core corridors optimized to clear congestion.', 'success');

    addEthicalLog(
      'Dynamic Lane Recalibration',
      'Traffic signals recalibrated across Sector 7. Congestion metrics reduced by 22%.',
      99.10,
      ['Traffic Control'],
      'Auto-Approved'
    );
  };

  // Add Notification manually
  const addNotification = (title, message, type = 'info') => {
    const newNt = {
      id: `nt-${Date.now()}`,
      title,
      message,
      type,
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNt, ...prev]);
  };

  // Add Ethical Log
  const addEthicalLog = (decision, reason, confidence, affectedDepartments, humanApproval) => {
    const newLog = {
      id: `ETH-${Math.floor(1000 + Math.random() * 9000)}`,
      decision,
      reason,
      confidence,
      affectedDepartments,
      humanApproval,
      impactAnalysis: 'Dynamic simulation: optimized resource allocation to maintain city health standard > 85%.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: humanApproval.toLowerCase().includes('pending') ? 'Pending' : 'Completed'
    };
    setEthicalLogs((prev) => [newLog, ...prev]);
  };

  // Approve a pending Ethical AI proposal
  const approveEthicalProposal = (id) => {
    setEthicalLogs((prev) =>
      prev.map((log) => {
        if (log.id === id) {
          return { ...log, status: 'Approved', humanApproval: 'Approved by Operator' };
        }
        return log;
      })
    );

    // Trigger state changes depending on which ethical action it was
    if (id === 'ETH-1098') {
      // Automatic grid shedding proposal
      setGridConfig((prev) => ({ ...prev, loadSheddingActive: true }));
      setStats((prev) => ({
        ...prev,
        gridStability: 99.8,
        cityHealthScore: parseFloat(Math.min(100, prev.cityHealthScore + 1.0).toFixed(2)),
      }));
      addNotification('Grid Load Shedding Active', 'Auxiliary sector street lights adjusted by 15% to maintain critical grid load.', 'warning');
    } else {
      addNotification('Proposal Approved', `Action approved. Initiating AI pipeline execution.`, 'success');
    }
  };

  // Reject/Override a pending Ethical AI proposal
  const rejectEthicalProposal = (id) => {
    setEthicalLogs((prev) =>
      prev.map((log) => {
        if (log.id === id) {
          return { ...log, status: 'Overridden', humanApproval: 'Rejected by Operator' };
        }
        return log;
      })
    );
    addNotification('AI Action Overridden', 'Autonomous proposal rejected. System reverted to default parameters.', 'danger');
  };

  // Global search implementation
  const searchDistricts = (query) => {
    if (!query) return [];
    return incidents.filter(
      (inc) =>
        inc.title.toLowerCase().includes(query.toLowerCase()) ||
        inc.location.toLowerCase().includes(query.toLowerCase()) ||
        inc.description.toLowerCase().includes(query.toLowerCase())
    );
  };

  // Trigger global system configurations from Settings page
  const updateSystemSettings = (key, value) => {
    if (key === 'theme') {
      // Settings theme logic
    }
    // general system preferences
  };

  return (
    <SystemContext.Provider
      value={{
        stats,
        incidents,
        notifications,
        ethicalLogs,
        drones,
        gridConfig,
        trafficConfig,
        setStats,
        setDrones,
        setGridConfig,
        setTrafficConfig,
        dispatchResponders,
        resolveIncident,
        mitigateCyberAttack,
        executeTrafficReroute,
        addNotification,
        addEthicalLog,
        approveEthicalProposal,
        rejectEthicalProposal,
        searchDistricts,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};
