/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Activity, Shield, Hash, Globe, Lock, Mail, Server } from 'lucide-react';
import { Scenario } from '../types';
import { cn } from '../lib/utils';

interface ForensicsPanelProps {
  scenario: Scenario;
}

export const ForensicsPanel: React.FC<ForensicsPanelProps> = ({ scenario }) => {
  const forensics = scenario.forensics || {
    headers: "Headers not available for this legacy simulation packet.",
    senderIP: "Unknown",
    domainAge: "N/A",
    sslStatus: "None",
    returnPath: "N/A"
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <Activity className="text-cyan-400 w-5 h-5" />
        <h3 className="text-white font-display font-bold uppercase tracking-widest text-sm">Forensic_Investigation_Report</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ForensicCard 
          label="SENDER_IP" 
          val={forensics.senderIP} 
          icon={Server} 
          status={scenario.isPhishing ? 'danger' : 'safe'}
        />
        <ForensicCard 
          label="DOMAIN_AGE" 
          val={forensics.domainAge} 
          icon={Globe} 
          status={scenario.isPhishing ? 'warning' : 'safe'}
        />
        <ForensicCard 
          label="SSL_STATUS" 
          val={forensics.sslStatus} 
          icon={Lock} 
          status={forensics.sslStatus === 'Valid' ? 'safe' : 'danger'}
        />
        <ForensicCard 
          label="RETURN_PATH" 
          val={forensics.returnPath} 
          icon={Mail} 
          status={scenario.isPhishing ? 'danger' : 'safe'}
        />
      </div>

      <div className="glass rounded-xl p-4 border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">RAW_EMAIL_HEADERS</span>
          <Hash className="w-3 h-3 text-slate-600" />
        </div>
        <pre className="text-[10px] bg-slate-950 p-4 rounded-lg text-cyan-500/80 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed border border-white/5 max-h-48">
          {forensics.headers}
        </pre>
      </div>

      <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
         <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-white uppercase tracking-tight">Threat Intelligence Summary</span>
         </div>
         <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
           &gt; {scenario.isPhishing ? "Warning: Signatures match known credential harvesting campaigns. Metadata inconsistency detected in sender domain SPF alignment." : "Clear: No known malicious signatures found in headers or link behavior. Sender reputation validated."}
         </p>
      </div>
    </div>
  );
};

const ForensicCard = ({ label, val, icon: Icon, status }: { label: string, val: string, icon: any, status: 'safe' | 'warning' | 'danger' }) => (
  <div className="glass p-4 rounded-xl border border-white/5 flex items-center gap-3">
    <div className={cn(
      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border",
      status === 'safe' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
      status === 'warning' ? "bg-amber-500/10 border-amber-500/20 text-amber-400" :
      "bg-red-500/10 border-red-500/20 text-red-500"
    )}>
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-0.5">{label}</p>
      <p className="text-xs text-white font-mono font-bold">{val}</p>
    </div>
  </div>
);
