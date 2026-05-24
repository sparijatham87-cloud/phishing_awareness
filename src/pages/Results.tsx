/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Trophy, RotateCcw, Share2, Download, ShieldCheck, Target, AlertTriangle, FileText, LayoutDashboard, Award } from 'lucide-react';
import { UserStats } from '../types';
import { CertificateView } from '../components/CertificateView';
import { getRankByLevel } from '../lib/rankings';
import { cn } from '../lib/utils';

export const Results: React.FC = () => {
  const navigate = useNavigate();
  const [showCert, setShowCert] = useState(false);
  const [stats, setStats] = useState<UserStats>({
    score: 0,
    xp: 0,
    completedIds: [],
    accuracy: 0,
    level: 1,
    streak: 0,
    badges: [],
    categoryPerformance: {}
  });

  useEffect(() => {
    const saved = localStorage.getItem('phishing_sim_stats');
    if (saved) {
      setStats(JSON.parse(saved));
    }
  }, []);

  const getPerformanceMessage = () => {
    if (stats.accuracy >= 90) return { title: 'ELITE_DEFENDER_CORE', desc: 'Exceptional pattern recognition. Your ability to neutralize social engineering threats is within the 99th percentile of simulated analysts.' };
    if (stats.accuracy >= 70) return { title: 'SECURE_ANALYST_STATUS', desc: 'Solid defensive instincts. Most common phishing vectors are being successfully identified, but advanced spear-phishing requires more focus.' };
    return { title: 'REMEDIATION_REQUIRED', desc: 'Critical vulnerabilities detected in threat detection protocols. Continued training in the virtual lab is highly recommended to improve resilience.' };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 bg-slate-950 cyber-grid bg-fixed">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[2.5rem] overflow-hidden border-white/5 relative bg-slate-950/40"
        >
          {/* Decorative Header */}
          <div className="bg-gradient-to-r from-cyan-500/10 via-slate-950 to-emerald-500/10 p-12 text-center border-b border-white/5">
             <motion.div
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ type: 'spring', damping: 12 }}
               className="w-24 h-24 bg-slate-950 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-cyan-500/30 neon-border-cyan"
             >
                <Award className="w-12 h-12 text-cyan-400" />
             </motion.div>
             <h1 className="text-4xl font-display font-black text-white mb-2 tracking-tighter uppercase">MISSION_DEBRIEFING</h1>
             <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.4em]">ASSESSMENT_PROTOCOL_COMPLETE_VER: 4.2.0</p>
          </div>

          <div className="p-12 space-y-12">
            {/* Core Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
               {[
                 { label: 'Detection Accuracy', value: `${stats.accuracy}%`, icon: Target, color: 'text-emerald-400' },
                 { label: 'Cumulative XP', value: stats.xp || 0, icon: Trophy, color: 'text-cyan-400' },
                 { label: 'Assigned Rank', value: getRankByLevel(stats.level), icon: ShieldCheck, color: 'text-purple-400' }
               ].map((m, i) => (
                 <div key={i} className={cn(
                    "text-center p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-950 border border-white/5 shadow-inner transition-all",
                    i === 2 && "col-span-2 md:col-span-1"
                 )}>
                    <m.icon className={cn("w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-3 sm:mb-4", m.color)} />
                    <p className="text-white text-xl sm:text-3xl font-black mb-1">{m.value}</p>
                    <p className="text-[8px] sm:text-[9px] text-slate-500 uppercase tracking-widest font-bold font-mono">{m.label}</p>
                 </div>
               ))}
            </div>

            {/* Analysis Summary */}
            <div className="p-6 sm:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] bg-slate-950 border border-cyan-500/20 relative overflow-hidden ring-1 ring-cyan-500/5">
               <div className="absolute top-0 right-0 p-4 sm:p-6 pointer-events-none">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <ShieldCheck className="w-12 h-12 sm:w-20 sm:h-20 text-cyan-500/5" />
                  </motion.div>
               </div>
               <h3 className="text-cyan-400 font-mono font-bold text-[8px] sm:text-[10px] mb-4 sm:mb-6 tracking-[0.3em] uppercase flex items-center gap-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                  {performance.title}
               </h3>
               <p className="text-lg sm:text-2xl text-slate-200 font-display font-medium leading-relaxed tracking-tight break-words">
                 {performance.desc}
               </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
               <button 
                 onClick={() => navigate('/dashboard')}
                 className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 bg-white text-slate-950 font-black px-10 py-5 rounded-2xl hover:scale-[1.02] transition-all tracking-widest uppercase text-xs"
               >
                 <LayoutDashboard className="w-5 h-5" />
                 RETURN_TO_SOC
               </button>
               <button 
                 onClick={() => navigate('/simulation')}
                 className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 bg-slate-900 border border-white/10 text-white font-black px-10 py-5 rounded-2xl hover:bg-slate-800 transition-all tracking-widest uppercase text-xs"
               >
                 <RotateCcw className="w-5 h-5" />
                 RENEW_TRAINING
               </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 pt-10 border-t border-white/5">
               <button 
                 onClick={() => setShowCert(true)}
                 className="flex items-center gap-3 text-[10px] font-mono text-slate-500 hover:text-cyan-400 transition-all uppercase tracking-widest group"
               >
                  <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" /> 
                  Generate_Certificate
               </button>
               <button className="flex items-center gap-3 text-[10px] font-mono text-slate-500 hover:text-cyan-400 transition-all uppercase tracking-widest group">
                  <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" /> 
                  Broadcast_Credentials
               </button>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showCert && (
          <CertificateView 
            stats={stats} 
            onClose={() => setShowCert(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
