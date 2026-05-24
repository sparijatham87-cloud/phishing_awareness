/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Mail, Shield, AlertCircle, CheckCircle2, Star, Flag } from 'lucide-react';
import { Scenario } from '../types';
import { cn } from '../lib/utils';

interface InboxProps {
  scenarios: Scenario[];
  currentIndex: number;
  onSelect: (index: number) => void;
  completedIds: number[];
  showFeedback: boolean;
}

export const Inbox: React.FC<InboxProps> = ({ 
  scenarios, 
  currentIndex, 
  onSelect, 
  completedIds,
  showFeedback
}) => {
  return (
    <div className="h-full flex flex-col lg:flex-col glass rounded-[2rem] border-white/5 overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-slate-950/20">
        <h3 className="text-white font-display font-black uppercase tracking-widest text-xs sm:text-sm">SECURE_INBOX</h3>
        <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded font-mono">
          {completedIds.length}/{scenarios.length}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto lg:overflow-y-auto custom-scrollbar flex lg:flex-col overflow-x-auto lg:overflow-x-hidden">
        {scenarios.map((s, idx) => {
          const isSelected = idx === currentIndex;
          const isCompleted = completedIds.includes(s.id);
          
          return (
            <button
              key={s.id}
              onClick={() => !showFeedback && onSelect(idx)}
              disabled={showFeedback}
              className={cn(
                "min-w-[240px] sm:min-w-[280px] lg:min-w-0 w-full p-4 border-r lg:border-r-0 lg:border-b border-white/5 text-left transition-all hover:bg-white/5 relative group shrink-0",
                isSelected && "bg-cyan-500/10 border-l-4 border-l-cyan-500",
                showFeedback && !isSelected && "opacity-50 grayscale pointer-events-none"
              )}
            >
              <div className="flex items-center gap-3 mb-1">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  isCompleted ? "bg-emerald-500" : "bg-cyan-500 animate-pulse"
                )} />
                <span className="text-[10px] text-slate-500 font-mono flex-1">{s.timestamp}</span>
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
              </div>
              
              <h4 className={cn(
                "text-sm font-bold truncate transition-colors",
                isSelected ? "text-cyan-400" : "text-white"
              )}>
                {s.subject}
              </h4>
              
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-slate-400 truncate w-40">{s.sender}</p>
                <div className="flex gap-1">
                   {s.difficulty === 'Advanced' && <Shield className="w-3 h-3 text-red-500/50" />}
                   <Star className={cn("w-3 h-3", isSelected ? "text-amber-400" : "text-slate-700")} />
                </div>
              </div>

              {isSelected && (
                <motion.div 
                  layoutId="inbox-active"
                  className="absolute inset-0 bg-cyan-500/5 pointer-events-none"
                />
              )}
            </button>
          );
        })}
      </div>
      
      <div className="p-4 bg-slate-950/50 border-t border-white/5">
        <div className="flex items-center gap-3 text-[9px] text-slate-500 font-mono tracking-tighter">
           <Flag className="w-3 h-3" />
           <span>SYSTEM_SCANNING_FOR_MALWARE</span>
        </div>
      </div>
    </div>
  );
};
