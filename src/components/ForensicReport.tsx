/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, AlertTriangle, Fingerprint, Search, Info, ShieldAlert, Cpu, Terminal, CheckCircle2, XCircle } from 'lucide-react';
import { Scenario } from '../types';
import { cn } from '../lib/utils';

interface ForensicReportProps {
  scenario: Scenario;
  isCorrect: boolean;
}

export const ForensicReport: React.FC<ForensicReportProps> = ({ scenario, isCorrect }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-[2rem] border-white/10 p-8 sm:p-10 bg-slate-950/60 relative overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none cyber-grid" />
      
      <div className="relative z-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
           <div className="flex items-center gap-4">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg",
                isCorrect ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-500"
              )}>
                 {isCorrect ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
              </div>
              <div>
                 <h2 className="text-2xl font-display font-black text-white tracking-tight uppercase leading-none mb-2">
                   Forensic_Analysis_Report
                 </h2>
                 <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                   Status: {isCorrect ? "Threat_Neutralized" : "Breach_Detected"} // ID_{scenario.id}
                 </p>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="px-4 py-2 bg-slate-900 border border-white/5 rounded-xl">
                 <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Risk_Exposure</p>
                 <p className={cn("font-mono font-bold text-xs uppercase", 
                    scenario.riskLevel === 'Critical' ? 'text-red-600' : 
                    scenario.riskLevel === 'High' ? 'text-red-400' : 'text-amber-400'
                 )}>
                    {scenario.riskLevel}
                 </p>
              </div>
              <div className="px-4 py-2 bg-slate-900 border border-white/5 rounded-xl">
                 <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Vector_Type</p>
                 <p className="font-mono font-bold text-xs uppercase text-cyan-400">
                    {scenario.category}
                 </p>
              </div>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
           {/* Summary Section */}
           <div className="lg:col-span-7 space-y-8">
              <section>
                 <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-xs font-black text-white uppercase tracking-widest">Incident_Summary</h3>
                 </div>
                 <div className="p-6 bg-slate-950/80 border border-white/5 rounded-2xl">
                    <p className="text-slate-300 leading-relaxed text-sm italic">
                       &gt; {scenario.explanation}
                    </p>
                 </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <section>
                    <div className="flex items-center gap-2 mb-4">
                       <Fingerprint className="w-4 h-4 text-purple-400" />
                       <h3 className="text-xs font-black text-white uppercase tracking-widest">Psychological_Payload</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {scenario.psychologyUsed?.map((p, i) => (
                          <span key={i} className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase rounded-lg">
                             {p}
                          </span>
                       ))}
                    </div>
                 </section>
                 <section>
                    <div className="flex items-center gap-2 mb-4">
                       <ShieldAlert className="w-4 h-4 text-amber-400" />
                       <h3 className="text-xs font-black text-white uppercase tracking-widest">Offensive_Tactics</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {scenario.tacticsUsed?.map((t, i) => (
                          <span key={i} className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase rounded-lg">
                             {t}
                          </span>
                       ))}
                    </div>
                 </section>
              </div>
           </div>

           {/* Clues/Findings Section */}
           <div className="lg:col-span-5">
              <div className="glass bg-slate-950/40 p-6 rounded-3xl border-white/5 h-full">
                 <div className="flex items-center gap-2 mb-6">
                    <Search className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-xs font-black text-white uppercase tracking-widest">Investigation_Clues</h3>
                 </div>
                 <div className="space-y-4">
                    {scenario.clues.map((clue, i) => (
                       <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="flex gap-4 p-4 border border-cyan-500/10 bg-cyan-500/5 rounded-xl"
                       >
                          <div className="shrink-0 w-5 h-5 bg-cyan-500/20 rounded-md flex items-center justify-center text-cyan-400 text-[10px] font-black">
                             {i + 1}
                          </div>
                          <p className="text-[11px] text-slate-300 leading-tight">{clue}</p>
                       </motion.div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Technical Data Dump */}
        {scenario.forensics && (
           <div className="mt-10 pt-10 border-t border-white/5">
              <div className="flex items-center gap-2 mb-4">
                 <Cpu className="w-4 h-4 text-slate-500" />
                 <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Technical_Data_Dump</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
                    <p className="text-[8px] text-slate-600 uppercase font-black mb-1">Sender_Origin_IP</p>
                    <p className="text-[10px] font-mono text-cyan-500/80">{scenario.forensics.senderIP}</p>
                 </div>
                 <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
                    <p className="text-[8px] text-slate-600 uppercase font-black mb-1">Domain_Lifecycle</p>
                    <p className="text-[10px] font-mono text-cyan-500/80">{scenario.forensics.domainAge}</p>
                 </div>
                 <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
                    <p className="text-[8px] text-slate-600 uppercase font-black mb-1">TLS_Encryption</p>
                    <p className="text-[10px] font-mono text-cyan-500/80">{scenario.forensics.sslStatus}</p>
                 </div>
                 <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
                    <p className="text-[8px] text-slate-600 uppercase font-black mb-1">Return_Path</p>
                    <p className="text-[10px] font-mono text-cyan-500/80 truncate">{scenario.forensics.returnPath}</p>
                 </div>
              </div>
           </div>
        )}
      </div>
    </motion.div>
  );
};
