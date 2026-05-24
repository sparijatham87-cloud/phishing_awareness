/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LucideIcon, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'cyan' | 'emerald' | 'amber' | 'crimson';
  description?: string;
  delay?: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color, description, delay = 0 }) => {
  const colors = {
    cyan: "text-cyan-400 border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]",
    emerald: "text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(52,211,153,0.1)]",
    amber: "text-amber-400 border-amber-500/20 shadow-[0_0_15px_rgba(251,191,36,0.1)]",
    crimson: "text-red-400 border-red-500/20 shadow-[0_0_15px_rgba(248,113,113,0.1)]"
  };

  const iconBgs = {
    cyan: "bg-cyan-500/10",
    emerald: "bg-emerald-500/10",
    amber: "bg-amber-500/10",
    crimson: "bg-red-500/10"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={cn("glass p-6 rounded-[2rem] border transition-all hover:scale-[1.02] group", colors[color])}
    >
      <div className="flex items-start gap-4">
        <div className={cn("p-3 rounded-xl transition-transform group-hover:scale-110", iconBgs[color])}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-black mb-1">{title}</p>
          <h3 className="text-3xl font-display font-black text-white tracking-tighter">{value}</h3>
          {description && <p className="text-[10px] mt-2 text-slate-500 font-mono tracking-tighter uppercase">{description}</p>}
        </div>
      </div>
    </motion.div>
  );
};

export const ProgressBar: React.FC<{ current: number, total: number }> = ({ current, total }) => {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100));
  return (
    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-emerald-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]"
      />
    </div>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-white/5 py-16 px-6 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center border border-cyan-500/30">
               <ShieldCheck className="text-cyan-400 w-6 h-6" />
             </div>
             <span className="font-display font-black text-xl text-white tracking-tight uppercase">CyberGuard_OS</span>
          </div>
          <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
            Advanced phishing simulation environment designed for next-gen cybersecurity awareness. Training the human firewall against social engineering.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-16">
           <div className="space-y-4">
             <h4 className="text-white font-black text-xs uppercase tracking-[0.2em]">OPERATIONS</h4>
             <ul className="text-slate-500 text-xs space-y-3 font-mono">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">&gt; THREAT_REPORTS</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">&gt; SECURITY_FEED</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">&gt; PRIVACY_NODE</a></li>
             </ul>
           </div>
           <div className="space-y-4">
             <h4 className="text-white font-black text-xs uppercase tracking-[0.2em]">CONNECTION</h4>
             <ul className="text-slate-500 text-xs space-y-3 font-mono">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">&gt; SOURCE_CODE</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">&gt; ANALYST_PORTAL</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">&gt; SYSTEM_LOGS</a></li>
             </ul>
           </div>
        </div>
      </div>
      <div className="mt-16 text-center text-slate-600 text-[10px] font-mono tracking-widest uppercase">
        &copy; 2026 CYBERGUARD // SIMULATION_ENVIRONMENT_7A // NO_DATA_COLLECTED
      </div>
    </footer>
  );
};
