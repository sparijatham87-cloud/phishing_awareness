/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Target, Activity, ShieldCheck, Trophy, Award, BarChart, History, Zap, ShieldAlert, Cpu, Terminal, Globe, Search, Database } from 'lucide-react';
import { StatsCard, ProgressBar } from '../components/Common';
import { ThreatRadarChart } from '../components/ThreatRadarChart';
import { ThreatMap } from '../components/ThreatMap';
import { UserStats } from '../types';
import { scenarios } from '../data/scenarios';
import { getRankByLevel } from '../lib/rankings';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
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

  const [logs, setLogs] = useState<string[]>([
    "INITIALIZING_THREAT_DATABASE...",
    "SYNCING_LIVE_NODES...",
    "ENCRYPTING_TRAFFIC_TUNNELS...",
    "IDENTIFIED: SUSPICIOUS_DOMAIN_A8Z3.net",
    "PROTECTION_LEVEL_SET: OPTIMUM"
  ]);

  useEffect(() => {
    const saved = localStorage.getItem('phishing_sim_stats');
    if (saved) {
      setStats(JSON.parse(saved));
    }

    const interval = setInterval(() => {
      const mockLogs = [
        "DETECTED: Inbound spear-phishing attempt from [Redacted]",
        "SCANNING: Corporate_Payroll_Update.exe identified as MALWARE",
        "BLOCKING: Unverified SSL handshake from chase-secure-alerts.com",
        "ALERT: Social engineering trend detected in Category: BANKING",
        "MONITORING: Active campaign 'OPERATION_SILENT_STRIKE' monitored",
        "REPORT: 452 malicious links neutralized in last 24h",
        "SYSTEM: Real-time awareness levels fluctuating",
        "QUERY: Fetching latest threat intelligence from global feed..."
      ];
      setLogs(prev => [mockLogs[Math.floor(Math.random() * mockLogs.length)], ...prev.slice(0, 4)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const completionRate = Math.round((stats.completedIds.length / scenarios.length) * 100);
  
  const radarData = [
    { category: 'Banking', points: stats.categoryPerformance['Banking'] || 0, full: 100 },
    { category: 'Workplace', points: stats.categoryPerformance['Workplace'] || 0, full: 100 },
    { category: 'Social', points: stats.categoryPerformance['Social Media'] || 0, full: 100 },
    { category: 'Crypto', points: stats.categoryPerformance['Crypto'] || 0, full: 100 },
    { category: 'Smishing', points: stats.categoryPerformance['Smishing'] || 0, full: 100 },
    { category: 'QR', points: stats.categoryPerformance['QR Phishing'] || 0, full: 100 },
  ];


  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-slate-950 cyber-grid bg-fixed overflow-x-hidden">
      <div className="max-w-[1700px] mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
             <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 flex items-center justify-center neon-border">
                <LayoutDashboard className="text-cyan-400 w-6 h-6 sm:w-8 sm:h-8" />
             </div>
             <div>
                <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tighter uppercase leading-none mb-1 sm:mb-2 text-wrap md:text-nowrap">
                  SOC_OPS<span className="text-cyan-400">_COMMAND</span>
                </h1>
                <div className="flex items-center gap-2 sm:gap-3">
                   <div className="flex items-center gap-1.5 sm:gap-2 px-1.5 sm:px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-[8px] sm:text-[9px] font-mono text-emerald-500 font-bold uppercase tracking-widest">
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
                   </div>
                   <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      Clearance: {getRankByLevel(stats.level)}
                   </span>
                </div>
             </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="glass px-4 sm:px-6 py-2 sm:py-3 rounded-2xl flex flex-col items-end border border-white/5">
               <span className="text-[8px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest">XP</span>
               <span className="text-lg sm:text-2xl font-black text-white leading-none mt-0.5 sm:mt-1">{stats.xp || 0} <span className="text-cyan-400 text-[10px]">XP</span></span>
            </div>
            <Link 
              to="/simulation" 
              className="group bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-6 sm:px-10 py-3 sm:py-4 rounded-2xl transition-all shadow-xl shadow-cyan-500/20 flex items-center gap-2 sm:gap-3 active:scale-95 text-xs sm:text-base whitespace-nowrap"
            >
              <Cpu className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
              DEPLOY
            </Link>
          </div>
        </header>

        {/* Global Threat Map - Large Feature */}
        <section className="mb-10 grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
           <div className="lg:col-span-3 h-[300px] md:h-[450px]">
              <ThreatMap />
           </div>
           <div className="lg:col-span-1 glass rounded-3xl p-6 border-white/5 flex flex-col justify-between bg-slate-950/30">
              <div>
                <div className="flex items-center gap-2 mb-6">
                   <Terminal className="w-5 h-5 text-cyan-400" />
                   <h3 className="text-xs font-black text-white uppercase tracking-widest">Intelligence_Feed</h3>
                </div>
                <div className="space-y-4">
                   {logs.map((log, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1 - (i * 0.2), x: 0 }}
                        key={i} 
                        className="text-[9px] font-mono text-cyan-500/80 leading-relaxed truncate"
                      >
                         <span className="text-slate-600 mr-2">[{new Date().toLocaleTimeString()}]</span>
                         &gt; {log}
                      </motion.div>
                   ))}
                </div>
              </div>
              <div className="pt-6 border-t border-white/5">
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">System_Health</span>
                    <span className="text-[10px] font-mono text-emerald-500 font-bold">100%</span>
                 </div>
                 <ProgressBar current={100} total={100} />
              </div>
           </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatsCard title="AWARENESS SCORE" value={stats.score} icon={Trophy} color="cyan" description="Investigation accuracy metric" delay={0.1} />
          <StatsCard title="ACCURACY RATING" value={`${stats.accuracy}%`} icon={Target} color="emerald" description="Precision of threat detection" delay={0.2} />
          <StatsCard title="CONSECUTIVE CHAIN" value={stats.streak || 0} icon={Zap} color="amber" description="Active awareness streak" delay={0.3} />
          <StatsCard title="CLEARANCE LEVEL" value={stats.level} icon={ShieldCheck} color="cyan" description="Security operations tier" delay={0.4} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="glass rounded-[2rem] p-8 radar-sweep relative overflow-hidden bg-slate-900/40">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-display font-black text-white flex items-center gap-3">
                      <ShieldAlert className="text-red-500 w-6 h-6" />
                      THREAT_VECTOR_ANALYSIS
                    </h2>
                    <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-[0.2em]">Cross-Category Resilience Matrix</p>
                  </div>
                  <div className="text-right">
                     <span className="text-cyan-400 font-mono font-bold text-3xl">{completionRate}%</span>
                     <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Coverage_Metric</p>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row items-center gap-12">
                   <div className="w-full md:w-1/2">
                      <ThreatRadarChart data={radarData} />
                   </div>
                   <div className="w-full md:w-1/2 space-y-8">
                      <div>
                        <div className="flex justify-between text-[10px] mb-2 uppercase font-black tracking-widest">
                           <span className="text-slate-500">Mission_Progression_Status</span>
                           <span className="text-cyan-400">{stats.completedIds.length} / {scenarios.length}</span>
                        </div>
                        <ProgressBar current={stats.completedIds.length} total={scenarios.length} />
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4">
                         <div className="bg-slate-950/60 p-5 rounded-2xl border border-white/5 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                               <Globe className="w-5 h-5 text-cyan-400" />
                            </div>
                            <div>
                               <p className="text-[10px] text-slate-500 uppercase font-black mb-0.5 tracking-widest">Active Intelligence</p>
                               <p className="text-white font-bold text-sm">Monitoring Global Phishing Trends</p>
                            </div>
                         </div>
                         <div className="bg-slate-950/60 p-5 rounded-2xl border border-white/5 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                               <Search className="w-5 h-5 text-amber-400" />
                            </div>
                            <div>
                               <p className="text-[10px] text-slate-500 uppercase font-black mb-0.5 tracking-widest">Vulnerability Scan</p>
                               <p className="text-white font-bold text-sm">Scanning Categories: {scenarios.map(s => s.category).length} Vectors</p>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-[2rem] p-8 border-white/5 bg-slate-950/20">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-display font-black text-white flex items-center gap-3">
                  <Award className="text-amber-400 w-6 h-6" />
                  ACHIEVED_COMMENDATIONS
                </h2>
                <div className="px-3 py-1 bg-slate-900 border border-white/10 rounded flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                   <span className="text-[9px] font-mono text-slate-500 tracking-widest">SYSTEM_VERSION: 1.0.4</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-8">
                 {[
                   { name: 'Rookie Guard', earned: stats.completedIds.length >= 1, icon: ShieldCheck, color: 'text-cyan-400' },
                   { name: 'Sharp Eye', earned: stats.accuracy > 80 && stats.completedIds.length > 3, icon: Target, color: 'text-emerald-400' },
                   { name: 'Elite Hunter', earned: stats.level >= 5, icon: Trophy, color: 'text-purple-400' },
                   { name: 'Veteran', earned: stats.completedIds.length >= 8, icon: History, color: 'text-blue-400' },
                   { name: 'Untouchable', earned: (stats.streak || 0) >= 5, icon: Zap, color: 'text-amber-400' }
                 ].map((badge, i) => (
                   <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    className="flex flex-col items-center text-center cursor-default group"
                   >
                     <div className={cn(
                       "w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all relative",
                       badge.earned 
                        ? cn("bg-slate-900 border-2 shadow-[0_0_30px_rgba(34,211,238,0.2)]", badge.color.replace('text', 'border')) 
                        : "bg-slate-800/50 border-2 border-dashed border-slate-700 grayscale opacity-40"
                     )}>
                       <badge.icon className={cn("w-10 h-10", badge.earned ? badge.color : "text-slate-600")} />
                       {badge.earned && (
                         <div className="absolute inset-0 rounded-2xl bg-white/5 animate-pulse" />
                       )}
                     </div>
                     <span className={cn("text-[11px] font-black uppercase tracking-tight transition-colors", badge.earned ? "text-white" : "text-slate-600")}>{badge.name}</span>
                   </motion.div>
                 ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="glass rounded-[2rem] p-8 border-cyan-500/20 bg-slate-950/40 relative overflow-hidden h-fit">
               <div className="flex items-center gap-5 mb-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-2xl flex items-center justify-center text-slate-950 text-3xl font-black shadow-2xl shadow-cyan-500/20 active-glow">
                    AN
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight uppercase leading-none mb-2">Analyst_87</h3>
                    <div className="flex items-center gap-2">
                       <span className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded text-[9px] font-mono text-cyan-400 font-bold">LEVEL_{stats.level}</span>
                       <span className="text-[9px] font-mono text-slate-600">{stats.xp} TOTAL_XP</span>
                    </div>
                  </div>
               </div>
               
               <div className="space-y-6">
                  <div className="bg-slate-950/80 p-6 rounded-2xl border border-white/5">
                     <div className="flex justify-between items-center mb-3">
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Experience_Progress</p>
                        <p className="text-[10px] text-cyan-400 font-mono">{(stats.xp % 100)} / 100</p>
                     </div>
                     <ProgressBar current={stats.xp % 100} total={100} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-slate-950/80 p-4 rounded-2xl border border-white/5">
                        <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Missions</p>
                        <p className="text-white font-black text-lg">{stats.completedIds.length}</p>
                     </div>
                     <div className="bg-slate-950/80 p-4 rounded-2xl border border-white/5">
                        <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Badges</p>
                        <p className="text-white font-black text-lg">{stats.badges.length}</p>
                     </div>
                  </div>

                  <button 
                    onClick={() => {
                       if(confirm('SECURITY WARNING: Are you sure you want to initialize database wipe? This action is irreversible.')) {
                         localStorage.clear();
                         window.location.reload();
                       }
                    }}
                    className="w-full flex items-center justify-center gap-3 p-4 bg-red-500/5 hover:bg-red-500/10 rounded-2xl border border-red-500/10 transition-all font-bold text-red-500 text-[10px] tracking-widest uppercase"
                  >
                    WIPE_MISSION_DATA
                  </button>
               </div>
            </div>
            
            <div className="relative group">
               <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-indigo-600 rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
               <div className="relative glass rounded-[2rem] p-8 overflow-hidden bg-slate-950/80">
                  <div className="flex items-center gap-3 mb-4">
                     <Database className="w-5 h-5 text-red-500" />
                     <h3 className="text-2xl font-display font-black text-white tracking-tight">THREAT_INTEL_HQ</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed font-mono opacity-80">
                    &gt; [SYSTEM] Critical spear-phishing vulnerability identified in Finance HQ. Deployed simulation environment for analysis.
                  </p>
                  <Link to="/simulation" className="w-full block text-center bg-white text-slate-950 font-black py-4 rounded-2xl hover:bg-cyan-50 font-display tracking-[0.2em] uppercase text-xs">
                    INITIALIZE_RESPONSE
                  </Link>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
