/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, LayoutDashboard, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-2xl border border-white/5 py-2 sm:py-3 px-4 sm:px-6 flex items-center justify-between shadow-[0_0_20px_rgba(34,211,238,0.05)]">
          <NavLink to="/" className="flex items-center gap-2 sm:gap-3 group text-decoration-none shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-cyan-500/10 rounded-xl flex items-center justify-center border border-cyan-500/30 transition-all">
              <Shield className="text-cyan-400 w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
            </div>
            <span className="font-display font-black text-lg sm:text-xl text-white tracking-tighter uppercase whitespace-nowrap">
              CyberGuard<span className="text-cyan-400 font-mono">_X</span>
            </span>
          </NavLink>

          <div className="flex items-center gap-1 sm:gap-4 font-mono text-[9px] sm:text-xs font-black tracking-widest leading-none">
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => cn(
                "flex items-center gap-2 px-2.5 sm:px-4 py-2 rounded-xl transition-all uppercase text-decoration-none",
                isActive ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20" : "text-slate-400 hover:text-white"
              )}
            >
              <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:block">SOC</span>
            </NavLink>
            <NavLink 
              to="/simulation" 
              className={({ isActive }) => cn(
                "flex items-center gap-2 px-2.5 sm:px-4 py-2 rounded-xl transition-all uppercase text-decoration-none",
                isActive ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20" : "text-slate-400 hover:text-white"
              )}
            >
              <Terminal className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:block">LAB</span>
            </NavLink>
          </div>

          <div className="hidden md:flex items-center gap-6 border-l border-white/10 pl-6 ml-2">
             <div className="flex flex-col items-end">
                <span className="text-[8px] text-slate-500 uppercase tracking-widest font-black">Firewall_Status</span>
                <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1.5 leading-none">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   ENCRYPTED
                </span>
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
