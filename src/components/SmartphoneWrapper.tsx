/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Battery, Wifi, Signal, ChevronLeft, Info, MoreVertical, Paperclip, Send } from 'lucide-react';
import { cn } from '../lib/utils';

interface SmartphoneWrapperProps {
  children: React.ReactNode;
  sender: string;
  timestamp: string;
}

export const SmartphoneWrapper: React.FC<SmartphoneWrapperProps> = ({ children, sender, timestamp }) => {
  return (
    <div className="flex justify-center py-4">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative w-[320px] h-[640px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden ring-1 ring-white/10"
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-50 flex justify-center items-center">
           <div className="w-10 h-1 bg-slate-700 rounded-full mb-1" />
        </div>

        {/* Status Bar */}
        <div className="pt-8 px-8 pb-2 flex justify-between items-center text-[10px] font-black text-white/60 tracking-wider">
           <span>9:41</span>
           <div className="flex items-center gap-1.5">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3 h-3 rotate-90" />
           </div>
        </div>

        {/* Messaging Interface Header */}
        <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between bg-slate-900/50 backdrop-blur-sm">
           <div className="flex items-center gap-3">
              <ChevronLeft className="w-5 h-5 text-cyan-400" />
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold border border-white/5 text-xs">
                 {sender.charAt(0)}
              </div>
              <div>
                 <h4 className="text-white text-[11px] font-bold leading-tight">{sender}</h4>
                 <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[8px] text-slate-500 uppercase tracking-widest font-black">Online</span>
                 </div>
              </div>
           </div>
           <MoreVertical className="w-4 h-4 text-slate-500" />
        </div>

        {/* Message Bubble Container */}
        <div className="p-4 h-[440px] overflow-y-auto bg-slate-950/20 cyber-grid bg-[length:20px_20px]">
           <div className="flex flex-col gap-4">
              <div className="self-center">
                 <span className="text-[9px] text-slate-600 uppercase font-black tracking-tighter bg-slate-900/40 px-3 py-1 rounded-full">
                    {timestamp}
                 </span>
              </div>
              
              <div className="flex flex-col gap-1 max-w-[85%]">
                 <div className="bg-slate-800 text-white p-4 rounded-2xl rounded-tl-none border border-white/5 text-xs leading-relaxed shadow-lg">
                    {children}
                 </div>
                 <span className="text-[8px] text-slate-600 font-bold ml-1 uppercase">Received</span>
              </div>
           </div>
        </div>

        {/* Keyboard Input Mockup */}
        <div className="absolute bottom-6 left-0 right-0 p-3 bg-slate-900/90 backdrop-blur-md border-t border-white/5">
           <div className="flex items-center gap-3">
              <div className="flex-1 bg-slate-950/50 rounded-full px-4 py-2 flex items-center justify-between border border-white/5">
                 <span className="text-[10px] text-slate-500 font-medium">Text Message</span>
                 <Paperclip className="w-4 h-4 text-slate-500" />
              </div>
              <div className="w-9 h-9 rounded-full bg-cyan-500 flex items-center justify-center text-slate-950">
                 <Send className="w-4 h-4" />
              </div>
           </div>
        </div>
        
        {/* Navigation Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full" />
      </motion.div>
    </div>
  );
};
