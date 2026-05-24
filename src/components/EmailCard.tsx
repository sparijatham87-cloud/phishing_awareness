/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Clock, ShieldAlert, AlertTriangle, CheckCircle2, Info, User, AtSign, Search, Eye, FileText } from 'lucide-react';
import { Scenario } from '../types';
import { cn } from '../lib/utils';
import { ForensicsPanel } from './ForensicsPanel';
import { SmartphoneWrapper } from './SmartphoneWrapper';

// Simple typing effect component
const TypedText: React.FC<{ text: string; speed?: number }> = ({ text, speed = 10 }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  
  return <>{displayedText}</>;
};

interface EmailCardProps {
  scenario: Scenario;
  onAnswer: (isPhishing: boolean) => void;
  showFeedback: boolean;
  userAnsweredCorrect?: boolean;
}

export const EmailCard: React.FC<EmailCardProps> = ({ 
  scenario, 
  onAnswer, 
  showFeedback,
  userAnsweredCorrect 
}) => {
  const [isHoveringLink, setIsHoveringLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'forensics'>('content');
  const [isGlitching, setIsGlitching] = useState(false);

  const handleAction = (choice: boolean) => {
    if (choice === false && scenario.isPhishing) {
      // User said it's safe but it's phishing
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 2000);
    }
    onAnswer(choice);
  };

  if (scenario.category === "Smishing") {
    return (
      <SmartphoneWrapper sender={scenario.sender} timestamp={scenario.timestamp}>
        <div className="space-y-4">
          <TypedText text={scenario.body} speed={15} />
          {scenario.hoverUrl && (
            <div className="pt-2">
              <span className="text-cyan-400 underline break-all">{scenario.hoverUrl}</span>
            </div>
          )}
          {!showFeedback && (
            <div className="pt-6 grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleAction(true)}
                className="bg-red-500/20 border border-red-500/40 text-red-500 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest"
              >
                Phish
              </button>
              <button 
                onClick={() => handleAction(false)}
                className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-500 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest"
              >
                Safe
              </button>
            </div>
          )}
        </div>
      </SmartphoneWrapper>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.div 
        animate={isGlitching ? {
          x: [0, -10, 10, -5, 5, 0],
          y: [0, 5, -5, 2, -2, 0],
          filter: ["blur(0px)", "blur(2px)", "blur(0px)", "blur(4px)", "blur(0px)"],
        } : {}}
        transition={{ duration: 0.5, repeat: isGlitching ? Infinity : 0 }}
        className={cn(
          "glass rounded-[2rem] overflow-hidden border-white/5 shadow-2xl relative transition-all duration-500",
          isGlitching && "bg-red-500/20 border-red-500/50"
        )}
      >
        {isGlitching && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-red-950/80 backdrop-blur-md">
             <div className="text-center p-8">
                <AlertTriangle className="w-20 h-20 text-red-500 mx-auto mb-6 animate-ping" />
                <h2 className="text-4xl font-display font-black text-white mb-4 glitch-text">SYSTEM_BREACH_DETECTED</h2>
                <p className="text-red-400 font-mono text-xs uppercase tracking-widest">CRITICAL_FAILURE: CREDENTIALS_HARVESTED</p>
             </div>
          </div>
        )}

        {/* Tab Selection */}
        <div className="flex bg-slate-950/50 border-b border-white/5">
           <button 
             onClick={() => setActiveTab('content')}
             className={cn(
               "flex-1 py-4 flex items-center justify-center gap-2 transition-all font-mono text-[10px] uppercase tracking-widest font-black",
               activeTab === 'content' ? "text-cyan-400 bg-cyan-500/5 border-b-2 border-cyan-500" : "text-slate-500 hover:text-white"
             )}
           >
             <Eye className="w-4 h-4" /> Message_Content
           </button>
           <button 
             onClick={() => setActiveTab('forensics')}
             className={cn(
               "flex-1 py-4 flex items-center justify-center gap-2 transition-all font-mono text-[10px] uppercase tracking-widest font-black",
               activeTab === 'forensics' ? "text-cyan-400 bg-cyan-500/5 border-b-2 border-cyan-500" : "text-slate-500 hover:text-white"
             )}
           >
             <Search className="w-4 h-4" /> Forensics_Investigation
           </button>
        </div>

        <div className="relative">
          <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
             <Mail className="w-24 h-24" />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'content' ? (
              <motion.div
                key="content"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Email Header */}
                <div className="p-6 sm:p-8 border-b border-white/5 relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4 sm:gap-5">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-950 rounded-2xl flex items-center justify-center text-cyan-400 border border-cyan-500/20 shrink-0">
                        <User className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-white font-display font-black text-lg sm:text-xl tracking-tight leading-none mb-2 truncate">{scenario.subject}</h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] sm:text-xs font-mono">
                          <span className="text-cyan-400 font-bold uppercase tracking-widest truncate">{scenario.sender}</span>
                          <span className="text-slate-500 flex items-center gap-1 truncate">
                            <AtSign className="w-3 h-3" />
                            {scenario.senderEmail}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase bg-slate-950/50 px-3 py-1.5 rounded-lg border border-white/5 self-start md:self-auto">
                      <Clock className="w-3 h-3" />
                      <span>{scenario.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Email Body */}
                <div className="p-6 sm:p-10 bg-slate-950/20 min-h-[250px] md:min-h-[300px] relative z-10 overflow-x-hidden">
                  <div className="text-slate-300 leading-relaxed font-sans text-base sm:text-lg whitespace-pre-line max-w-2xl break-words">
                    <TypedText text={scenario.body} speed={5} />
                  </div>

                  {(scenario.hoverUrl || !scenario.isPhishing) && (
                    <div className="mt-12">
                      <button 
                        onMouseEnter={() => setIsHoveringLink(true)}
                        onMouseLeave={() => setIsHoveringLink(false)}
                        className="group relative bg-cyan-600 hover:bg-cyan-500 text-slate-950 px-8 py-3.5 rounded-2xl font-black transition-all shadow-xl shadow-cyan-900/20 uppercase tracking-widest text-sm"
                      >
                        {scenario.isPhishing ? "VERIFY_IDENTITY" : "TRACK_SHIPMENT"}
                      </button>
                    </div>
                  )}

                  {/* Attachment Simulation */}
                  {scenario.attachment && (
                    <div className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4 max-w-sm">
                       <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20">
                          <FileText className="w-5 h-5" />
                       </div>
                       <div>
                          <p className="text-xs text-white font-bold">{scenario.attachment.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono uppercase">{scenario.attachment.type} // {scenario.attachment.size || "1.2 MB"}</p>
                       </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="forensics"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-10"
              >
                <ForensicsPanel scenario={scenario} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Browser Status Simulation */}
        <AnimatePresence>
          {isHoveringLink && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed bottom-4 left-4 right-4 sm:bottom-10 sm:left-10 sm:right-auto bg-slate-950 border border-cyan-500/30 px-5 py-2.5 rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.2)] z-50 flex items-center gap-3 pointer-events-none"
            >
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest whitespace-nowrap">browser: </span>
              <span className="text-[10px] sm:text-xs font-mono text-cyan-400 font-bold truncate">{scenario.hoverUrl || scenario.actualUrl}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interaction Bar */}
        <div className="p-6 sm:p-8 bg-white/5 border-t border-white/5 relative z-10">
          {!showFeedback ? (
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-4 sm:gap-6">
              <button 
                onClick={() => handleAction(true)}
                className="flex items-center justify-center gap-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 px-6 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-black transition-all tracking-widest uppercase text-xs sm:text-sm"
              >
                <ShieldAlert className="w-5 h-5" />
                IDENTIFY_PHISHING
              </button>
              <button 
                onClick={() => handleAction(false)}
                className="flex items-center justify-center gap-3 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-6 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-black transition-all tracking-widest uppercase text-xs sm:text-sm"
              >
                <CheckCircle2 className="w-5 h-5" />
                VERIFY_SAFE
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-8 rounded-[2rem] border relative overflow-hidden",
                userAnsweredCorrect 
                  ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400" 
                  : "bg-red-500/5 border-red-500/30 text-red-400"
              )}
            >
              <div className="flex items-start gap-6 relative z-10">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border",
                  userAnsweredCorrect ? "bg-emerald-500/10 border-emerald-500/30" : "bg-red-500/10 border-red-500/30"
                )}>
                  {userAnsweredCorrect ? <CheckCircle2 className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
                </div>
                <div>
                  <h4 className="text-2xl font-display font-black tracking-tight mb-2 uppercase">
                    {userAnsweredCorrect ? "DIAGNOSIS_CONFIRMED" : "SECURITY_BREACH_DETECTED"}
                  </h4>
                  <p className="text-slate-300 font-medium leading-relaxed max-w-3xl">
                    {userAnsweredCorrect 
                      ? "Excellent analysis. You correctly identified the threat markers and potential impact vector of this message." 
                      : "Critical failure in threat detection. This message contains significant indicators of social engineering that were bypassed. System compromised."}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
