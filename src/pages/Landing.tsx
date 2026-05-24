/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, ArrowRight, Zap, Target, Cpu, Terminal, ShieldAlert, Globe, Search, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { ThreatMap } from '../components/ThreatMap';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen pt-20 relative overflow-hidden bg-slate-950">
      {/* Cinematic Cyber Background */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none" />
      
      {/* Floating Particles/Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ y: ['0%', '100%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="w-full h-px bg-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.5)] z-10"
        />
      </div>

      {/* Hero Section */}
      <section className="relative px-6 py-20 lg:py-32 z-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold mb-12 tracking-widest uppercase"
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            System Status: Interactive
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-6xl lg:text-8xl font-display font-black text-white tracking-tighter leading-[0.9] mb-8"
          >
            BECOME THE <br />
            <span className="glitch-text text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-emerald-400">ULTIMATE SHIELD.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-slate-400 text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-light px-4"
          >
            Elite phishing simulations designed to sharpen your instincts. 
            Identify the hook, analyze the threat, and neutralize the attack.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-6"
          >
            <Link 
              to="/simulation"
              className="w-full sm:w-auto group relative px-8 sm:px-10 py-4 sm:py-5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-2xl transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-105 text-center"
            >
              <Terminal className="w-5 h-5 flex-shrink-0" />
              <span className="whitespace-nowrap">START CYBER TRAINING</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </Link>
            <Link 
              to="/dashboard"
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 glass border-white/10 hover:border-cyan-500/50 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 text-center"
            >
              <Cpu className="w-5 h-5 opacity-70 flex-shrink-0" />
              <span className="whitespace-nowrap">SOC DASHBOARD</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Analysis Grid */}
      <section className="px-6 py-32 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-display font-bold text-white leading-tight">
                90% of breaches start <br /> with <span className="text-red-500 underline decoration-red-500/30">Phishing.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Traditional security software isn't enough. The human element is the weakest link—and the strongest defense. Our simulator trains your brain to spot what algorithms miss.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: ShieldAlert, label: "Live Lab", value: "Real Scenarios" },
                  { icon: Target, label: "Forensics", value: "Deep Analysis" },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/5">
                    <item.icon className="w-5 h-5 text-cyan-400 mb-2" />
                    <p className="text-[10px] text-slate-500 uppercase font-black">{item.label}</p>
                    <p className="text-white font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-1 rounded-3xl bg-gradient-to-br from-cyan-500/30 to-emerald-500/30"
            >
              <div className="glass rounded-[1.4rem] p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-xs font-mono text-cyan-400">SCANNING_IN_PROGRESS...</span>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                  ))}
                </div>
                
                <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-center">
                  <p className="text-xs font-mono text-cyan-400 font-bold">THREAT_DETECTED: SOCIAL_ENGINEERING</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Threat Intel Preview - Visual Section */}
      <section className="px-6 py-20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-[3rem] border-white/5 overflow-hidden p-1 relative group">
             <div className="absolute inset-0 bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-colors pointer-events-none" />
             <div className="relative h-[400px] md:h-[600px] rounded-[2.8rem] overflow-hidden">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />
                <ThreatMap />
                
                <div className="absolute bottom-10 left-10 right-10 z-20 flex flex-col md:flex-row items-end justify-between gap-6 pointer-events-none">
                   <div className="max-w-md">
                      <div className="flex items-center gap-2 mb-4">
                         <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                         <span className="text-[10px] font-mono font-black text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">Live_Threat_Activity</span>
                      </div>
                      <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tighter uppercase leading-none mb-4">
                         MONITORING_GLOBAL <br />
                         <span className="text-cyan-400">PHISHING_NODES</span>
                      </h2>
                      <p className="text-slate-400 text-sm font-medium leading-relaxed opacity-80">
                         Real-time visualization of simulated attack vectors, domain origin clusters, and tactical campaign distributions across the secure network.
                      </p>
                   </div>
                   
                   <div className="flex gap-4 pointer-events-auto">
                      <div className="glass px-6 py-4 rounded-2xl border-white/10 flex flex-col items-center">
                         <Globe className="w-5 h-5 text-cyan-400 mb-2" />
                         <span className="text-[9px] font-mono text-slate-500">Live_Nodes</span>
                         <span className="text-xl font-black text-white">1,402</span>
                      </div>
                      <div className="glass px-6 py-4 rounded-2xl border-white/10 flex flex-col items-center">
                         <Activity className="w-5 h-5 text-emerald-400 mb-2" />
                         <span className="text-[9px] font-mono text-slate-500">Active_Campaigns</span>
                         <span className="text-xl font-black text-white">48</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Psychological Training", desc: "Learn how hackers use urgency, fear, and authority to manipulate targets.", icon: Shield },
             { title: "Advanced Forensics", desc: "Inspect headers, analyze hidden URLs, and reveal deceptive domains.", icon: Lock },
             { title: "Career Ready", desc: "Built for cybersecurity internships to demonstrate professional awareness skills.", icon: Zap }
           ].map((item, i) => (
             <motion.div 
               key={i}
               whileHover={{ y: -10 }}
               className="p-8 rounded-2xl glass border-white/5 group hover:border-cyan-500/30 transition-all"
             >
                <item.icon className="w-8 h-8 text-cyan-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>
    </div>
  );
};
