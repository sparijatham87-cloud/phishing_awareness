/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Medal, Award, CheckCircle2, QrCode } from 'lucide-react';
import { UserStats } from '../types';

interface CertificateViewProps {
  stats: UserStats;
  onClose: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ stats, onClose }) => {
  const date = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const getRank = (level: number) => {
    if (level < 2) return 'Junior Security Analyst';
    if (level < 4) return 'Threat Detection Associate';
    if (level < 6) return 'Phishing Defense Professional';
    if (level < 8) return 'Senior Threat Investigator';
    return 'Elite Cyber Defense Specialist';
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-xl"
    >
      <div className="max-w-4xl w-full relative">
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 text-slate-400 hover:text-white font-mono text-xs uppercase tracking-widest"
        >
          [ CLOSE_VIEW ]
        </button>

        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="bg-white p-16 rounded-[1rem] shadow-2xl relative overflow-hidden text-slate-900 certificate-bg"
        >
          {/* Borders */}
          <div className="absolute inset-4 border-4 border-slate-900 pointer-events-none" />
          <div className="absolute inset-6 border border-slate-200 pointer-events-none" />

          {/* Background Accents */}
          <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
             <Shield className="w-96 h-96 -mr-24 -mt-24 rotate-12" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="flex items-center gap-4 mb-8">
               <Shield className="w-12 h-12 text-slate-900" />
               <div className="w-px h-12 bg-slate-300 mx-2" />
               <div className="text-left">
                  <p className="font-serif italic text-sm text-slate-500 leading-none mb-1">Academy of Digital Defense</p>
                  <p className="font-bold uppercase tracking-[0.2em] text-xs leading-none">CyberGuard Simulation Labs</p>
               </div>
            </div>

            <h1 className="font-serif italic text-4xl mb-4 text-slate-800">Certificate of Completion</h1>
            <p className="font-sans uppercase tracking-[0.4em] text-[10px] font-black text-slate-400 mb-12">Level_{stats.level} Achievement Protocol</p>
            
            <p className="text-lg text-slate-600 mb-2">This is to certify that professional candidate</p>
            <h2 className="text-5xl font-serif font-black text-slate-900 mb-4 px-12 border-b-2 border-slate-900 pb-2 inline-block">Analyst_87</h2>
            
            <p className="max-w-2xl text-slate-600 leading-relaxed mt-8 mb-12 italic">
              Has successfully demonstrated proficiency in identifying, analyzing, and neutralizing advanced phishing campaigns, social engineering tactics, and digital impersonation threats with an overall detection accuracy of <span className="font-bold text-slate-900">{stats.accuracy}%</span>.
            </p>

            <div className="grid grid-cols-3 w-full gap-8 mb-16 px-12">
               <div className="flex flex-col items-center">
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Rank_Title</p>
                  <p className="font-bold text-slate-900">{getRank(stats.level)}</p>
               </div>
               <div className="flex flex-col items-center">
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Issue_Date</p>
                  <p className="font-bold text-slate-900">{date}</p>
               </div>
               <div className="flex flex-col items-center">
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Validation_ID</p>
                  <p className="font-mono font-bold text-slate-900">CG-{Math.random().toString(36).substring(7).toUpperCase()}</p>
               </div>
            </div>

            <div className="flex items-center justify-between w-full px-12">
               <div className="text-left">
                  <div className="w-48 h-0.5 bg-slate-900 mb-2" />
                  <p className="text-[10px] font-black uppercase text-slate-400">Chief_Threat_Officer</p>
                  <p className="font-serif italic text-slate-900">Marcus Sterling</p>
               </div>
               
               <QrCode className="w-16 h-16 text-slate-900 opacity-20" />

               <div className="text-right">
                  <div className="w-48 h-0.5 bg-slate-900 mb-2 ml-auto" />
                  <p className="text-[10px] font-black uppercase text-slate-400">Head_of_Simulation</p>
                  <p className="font-serif italic text-slate-900">Dr. Elena Vance</p>
               </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex justify-center gap-6">
           <button 
             onClick={() => window.print()}
             className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-all font-mono text-[10px] uppercase tracking-widest border border-white/10"
           >
              Download_PDF_Secure
           </button>
           <button 
             className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-xl transition-all font-mono text-[10px] uppercase tracking-widest shadow-xl shadow-cyan-900/20"
           >
              Share_on_Professional_Network
           </button>
        </div>
      </div>
    </motion.div>
  );
};
