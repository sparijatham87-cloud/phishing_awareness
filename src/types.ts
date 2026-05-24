/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Category = 
  | 'Banking' 
  | 'Social Media' 
  | 'Delivery' 
  | 'Workplace' 
  | 'Crypto' 
  | 'Education' 
  | 'Smishing' 
  | 'QR Phishing'
  | 'Software';

export interface PhishingIndicator {
  id: string;
  type: 'email' | 'url' | 'sender' | 'attachment' | 'tone';
  description: string;
  location: string;
}

export interface Scenario {
  id: number;
  category: Category;
  sender: string;
  senderEmail: string;
  subject: string;
  body: string;
  timestamp: string;
  isPhishing: boolean;
  difficulty: Difficulty;
  hoverUrl?: string; 
  actualUrl?: string;
  attachment?: {
    name: string;
    type: 'pdf' | 'zip' | 'exe' | 'doc';
    isMalicious: boolean;
  };
  clues: string[];
  explanation: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  psychologyUsed?: string[]; 
  tacticsUsed?: string[]; 
  forensics?: {
    headers: string;
    senderIP: string;
    domainAge: string;
    sslStatus: 'Valid' | 'Expired' | 'None' | 'Self-Signed';
    returnPath: string;
  };
}

export interface UserStats {
  score: number;
  xp: number;
  completedIds: number[];
  accuracy: number;
  level: number;
  rank: string;
  totalMissions: number;
  streak: number;
  badges: string[];
  categoryPerformance: Record<string, number>; // Points per category
}
