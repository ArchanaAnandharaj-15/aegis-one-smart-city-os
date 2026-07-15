import React, { useState } from 'react';
import { useSystem } from '../context/SystemContext';
import { Scale, Check, X, ShieldAlert, FileText, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EthicalAILog = () => {
  const { ethicalLogs, approveEthicalProposal, rejectEthicalProposal } = useSystem();
  const [selectedLog, setSelectedLog] = useState(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-space font-extrabold tracking-wide text-white font-bold">ETHICAL AI AUDIT LEDGER</h2>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">Calibrated Transparency and Human-in-the-loop Governance Logs</p>
        </div>
      </div>

      {/* Audit Matrix Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Ledger logs queue */}
        <div className="xl:col-span-2 bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col h-[480px]">
          <span className="font-space text-xs font-bold text-white tracking-wider uppercase mb-4">Decisions Ledger</span>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
            {ethicalLogs.map((log) => {
              const border = 
                log.status === 'Pending' ? 'border-amber-500/20 hover:border-amber-500/40 text-amber-400' :
                log.status === 'Overridden' ? 'border-rose-500/20 hover:border-rose-500/40 text-rose-400' :
                'border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400';

              return (
                <div
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className={`p-3.5 bg-white/3 border rounded-lg cursor-pointer transition-all hover:bg-white/5 flex justify-between items-center ${border} ${
                    selectedLog?.id === log.id ? 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30' : ''
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-100 text-xs">{log.decision}</span>
                      <span className="text-[8px] font-mono text-slate-500">[{log.id}]</span>
                    </div>
                    <p className="text-[9px] text-slate-500 font-mono">
                      Affected: {log.affectedDepartments.join(', ')} // {log.timestamp}
                    </p>
                  </div>
                  <div className="font-mono text-right text-[10px] space-y-1">
                    <span className="font-bold block">{log.status.toUpperCase()}</span>
                    <span className="text-[8px] text-slate-500 block">Conf: {log.confidence}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Audit & Interactive Override options */}
        <div className="bg-[#0a0f24]/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] space-y-4">
          <p className="font-space text-xs font-bold text-white tracking-wider uppercase border-b border-white/5 pb-2">Governance Overseer</p>

          <AnimatePresence mode="wait">
            {selectedLog ? (
              <motion.div
                key={selectedLog.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex-1 flex flex-col justify-between py-2"
              >
                <div className="space-y-4">
                  <div>
                    <span className="text-[8px] text-cyan-400 uppercase tracking-widest block font-bold">DECISION IMPACT ANALYSIS</span>
                    <p className="font-bold text-white text-xs mt-0.5">{selectedLog.decision}</p>
                  </div>

                  <div className="space-y-2 text-slate-400 leading-normal text-[9px]">
                    <p><span className="text-slate-300 font-bold">Reasoning:</span> {selectedLog.reason}</p>
                    <p><span className="text-slate-300 font-bold">Operational Impact:</span> {selectedLog.impactAnalysis}</p>
                  </div>

                  <div className="space-y-1.5 border-t border-white/5 pt-3 text-slate-400">
                    <div className="flex justify-between">
                      <span>Approval Type:</span>
                      <span className="text-white">{selectedLog.humanApproval}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nodal Confidence:</span>
                      <span className="text-cyan-400 font-bold">{selectedLog.confidence}%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-6">
                  {selectedLog.status === 'Pending' ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          approveEthicalProposal(selectedLog.id);
                          setSelectedLog(null);
                        }}
                        className="flex-1 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
                      >
                        <Check className="w-3.5 h-3.5" />
                        APPROVE AI ACTION
                      </button>
                      <button
                        onClick={() => {
                          rejectEthicalProposal(selectedLog.id);
                          setSelectedLog(null);
                        }}
                        className="flex-1 py-2 bg-gradient-to-r from-rose-600 to-rose-500 hover:brightness-110 text-white rounded font-bold cursor-pointer transition-all flex items-center justify-center gap-1 text-[9px]"
                      >
                        <X className="w-3.5 h-3.5" />
                        OVERRIDE ACTION
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 bg-white/3 border border-white/5 rounded-lg flex items-center gap-2">
                      <Info className="w-5 h-5 text-cyan-400 shrink-0" />
                      <p className="text-slate-400 text-[8px] leading-normal">
                        This decision has been finalized and logged in the immutable blockchain audit repository.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-slate-500 py-12 text-center">
                <Scale className="w-10 h-10 text-slate-700 mb-2" />
                <p>Select a recorded AI decision from the ledger matrix to audit parameters and execute overrides.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default EthicalAILog;
