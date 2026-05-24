/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Sparkles, AlertCircle, Info, ChevronRight, MessageSquare } from 'lucide-react';
import { Scenario } from '../types';
import { cn } from '../lib/utils';

interface SentinelAIProps {
  scenario: Scenario;
  isTimerActive: boolean;
}

export const SentinelAI: React.FC<SentinelAIProps> = ({ scenario, isTimerActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  // Show notification when a new scenario starts
  useEffect(() => {
    setShowNotification(true);
    const timer = setTimeout(() => setShowNotification(false), 5000);
    return () => clearTimeout(timer);
  }, [scenario.id]);

  const getAdvice = () => {
    const advices = [
      `Analyst, inspect the sender domain. Look closely at "${scenario.senderEmail}". Does it match official records?`,
      `The psychological payload here is ${scenario.psychologyUsed?.[0] || 'Social Engineering'}. They want you to act without thinking.`,
      `Hover over the link or check the source. Phishers often hide the actual destination.`,
      `Think: Why are they asking for this now? Legitimate services usually provide internal notifications.`
    ];
    return advices[hintIndex % advices.length];
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            className="absolute bottom-20 right-0 w-80 glass rounded-3xl border-cyan-500/30 overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.2)]"
          >
            <div className="bg-cyan-500/10 border-b border-cyan-500/20 p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-slate-950">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white text-xs font-black uppercase tracking-widest">SENTINEL_AI_v4</h4>
                <p className="text-[8px] text-cyan-400 font-mono font-bold">ANALYSIS_ADVISOR // ACTIVE</p>
              </div>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5 relative">
                <div className="absolute top-0 right-0 p-2">
                   <Sparkles className="w-3 h-3 text-cyan-400/30" />
                </div>
                <p className="text-slate-300 text-xs leading-relaxed font-medium">
                  {getAdvice()}
                </p>
              </div>
              
              <button 
                onClick={() => setHintIndex(prev => prev + 1)}
                className="w-full flex items-center justify-between px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-lg transition-all group"
              >
                <span className="text-[9px] font-black text-cyan-400 uppercase tracking-widest">Request_Next_Hint</span>
                <ChevronRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
            
            <div className="px-5 py-3 bg-slate-950/40 border-t border-white/5 flex items-center gap-4">
               <div className="flex items-center gap-1.5 shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] text-slate-500 font-mono uppercase tracking-widest">Core_Online</span>
               </div>
               <div className="h-3 w-px bg-white/5" />
               <p className="text-[8px] text-slate-600 font-mono uppercase tracking-widest truncate">Threat_Scan: Negative</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <AnimatePresence>
          {showNotification && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-16 top-0 bg-cyan-500 text-slate-950 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap shadow-xl"
            >
              Tactical_Advice_Available
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-2xl active:scale-95 group",
            isOpen 
              ? "bg-slate-950 border border-cyan-500/30 text-cyan-400" 
              : "bg-cyan-500 text-slate-950 hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
          )}
        >
          {isOpen ? <MessageSquare className="w-6 h-6" /> : <Bot className="w-7 h-7" />}
          
          {/* Animated rings around the button */}
          {!isOpen && (
             <span className="absolute inset-0 rounded-2xl border-2 border-cyan-500/30 animate-ping" />
          )}
        </button>
      </div>
    </div>
  );
};
