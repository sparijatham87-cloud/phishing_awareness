/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ShieldAlert, Cpu, Terminal, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const LiveAttackOverlay: React.FC = () => {
  const [activeAttack, setActiveAttack] = useState<{
    id: string;
    type: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    target: string;
  } | null>(null);

  useEffect(() => {
    const triggerAttack = () => {
      const types = [
        "CREDENTIAL_HARVESTING_ATTEMPT",
        "CEO_IMPERSONATION_WAVE",
        "FAKE_PAYROLL_INJECTION",
        "CLOUD_STORAGE_BREACH_PROTOCOL",
        "ZERO_DAY_PHISHING_SIM",
        "MALICIOUS_ATTACHMENT_FLOOD"
      ];
      
      const severities: ('LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL')[] = ['MEDIUM', 'HIGH', 'CRITICAL'];
      const targets = ["HQ_FINANCE_NODE", "CORE_AUTH_SERVER", "EXECUTIVE_MAIL_POOL", "HR_DATABASE_V4"];

      setActiveAttack({
        id: Math.random().toString(36).substr(2, 6).toUpperCase(),
        type: types[Math.floor(Math.random() * types.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        target: targets[Math.floor(Math.random() * targets.length)]
      });

      // Auto clear after 6 seconds
      setTimeout(() => setActiveAttack(null), 6000);
    };

    // Random initial delay then random intervals
    const timer = setTimeout(() => {
       triggerAttack();
       const interval = setInterval(triggerAttack, 45000); // Every 45 seconds
       return () => clearInterval(interval);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {activeAttack && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          className="fixed top-24 right-4 sm:right-10 z-[100] w-[320px] pointer-events-none"
        >
          <div className={cn(
            "p-1 rounded-2xl overflow-hidden shadow-2xl relative",
            activeAttack.severity === 'CRITICAL' ? "bg-red-500 animate-pulse" : "bg-amber-500"
          )}>
            <div className="bg-slate-950/95 backdrop-blur-md rounded-xl p-5 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className={cn(
                  "p-2 rounded-lg",
                  activeAttack.severity === 'CRITICAL' ? "bg-red-500/20 text-red-500" : "bg-amber-500/20 text-amber-500"
                )}>
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white text-[11px] font-black uppercase tracking-[0.2em] leading-none mb-1">Live_Attack_Detected</h4>
                  <p className={cn("text-[9px] font-mono font-bold", 
                    activeAttack.severity === 'CRITICAL' ? "text-red-500" : "text-amber-500"
                  )}>
                    SEVERITY: {activeAttack.severity} // TRACE: {activeAttack.id}
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                 <div className="bg-slate-900/50 p-3 rounded-lg border border-white/5 font-mono text-[10px] text-slate-300">
                    <p className="text-slate-500 mb-1 uppercase font-black tracking-widest text-[8px]">Event_Type</p>
                    <p className="whitespace-nowrap truncate">{activeAttack.type}</p>
                 </div>
                 <div className="bg-slate-900/50 p-3 rounded-lg border border-white/5 font-mono text-[10px] text-slate-300">
                    <p className="text-slate-500 mb-1 uppercase font-black tracking-widest text-[8px]">Target_Vector</p>
                    <p className="whitespace-nowrap truncate">{activeAttack.target}</p>
                 </div>
              </div>

              <div className="flex items-center gap-2">
                 <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 6, ease: "linear" }}
                      className={cn("h-full", activeAttack.severity === 'CRITICAL' ? "bg-red-500" : "bg-amber-500")}
                    />
                 </div>
                 <span className="text-[8px] font-mono text-slate-500 whitespace-nowrap">ANALYZING...</span>
              </div>
            </div>
          </div>
          
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            className="mt-2 bg-slate-950/40 border border-white/5 backdrop-blur-sm rounded-xl p-3"
          >
             <p className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Terminal className="w-3 h-3" /> System Recommendation: Deploy Counter-Phishing_Lab Session immediately.
             </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
