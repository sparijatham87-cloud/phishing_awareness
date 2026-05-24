/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Terminal, ArrowRight, Shield } from 'lucide-react';
import { scenarios } from '../data/scenarios';
import { EmailCard } from '../components/EmailCard';
import { Inbox } from '../components/Inbox';
import { ForensicReport } from '../components/ForensicReport';
import { SentinelAI } from '../components/SentinelAI';
import { ProgressBar } from '../components/Common';
import { UserStats } from '../types';
import { cn } from '../lib/utils';

export const Simulation: React.FC = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [userAnsweredCorrect, setUserAnsweredCorrect] = useState<boolean | undefined>();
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

  const scenario = scenarios[currentIndex];

  useEffect(() => {
    let timer: any;
    if (timerActive && timeLeft > 0 && !showFeedback) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showFeedback) {
      handleAnswer(!scenario.isPhishing); // Force incorrect answer if time runs out
    }
    return () => clearInterval(timer);
  }, [timeLeft, timerActive, showFeedback]);

  useEffect(() => {
    const saved = localStorage.getItem('phishing_sim_stats');
    if (saved) {
      setStats(JSON.parse(saved));
    }
  }, []);

  const handleAnswer = (choiceIsPhishing: boolean) => {
    const isCorrect = choiceIsPhishing === scenario.isPhishing;
    setUserAnsweredCorrect(isCorrect);
    setShowFeedback(true);
    setTimerActive(false);

    const newCompletedIds = Array.from(new Set([...stats.completedIds, scenario.id]));
    const correctCount = (stats.completedIds.length * (stats.accuracy / 100)) + (isCorrect ? 1 : 0);
    const newAccuracy = Math.round((correctCount / (stats.completedIds.length + 1)) * 100);
    
    // XP and Category Performance
    let xpGain = isCorrect ? (scenario.difficulty === 'Advanced' ? 50 : scenario.difficulty === 'Intermediate' ? 30 : 20) : 0;
    
    // Time bonus
    if (isCorrect && timerActive) {
      xpGain += Math.floor(timeLeft / 2);
    }

    const newXp = (stats.xp || 0) + xpGain;
    const newScore = isCorrect ? stats.score + 50 : Math.max(0, stats.score - 20);
    const newStreak = isCorrect ? (stats.streak || 0) + 1 : 0;
    
    const newCategoryPerformance = { ...stats.categoryPerformance };
    if (isCorrect) {
      newCategoryPerformance[scenario.category] = Math.min(100, (newCategoryPerformance[scenario.category] || 0) + 20);
    }

    const newStats: UserStats = {
      ...stats,
      score: newScore,
      xp: newXp,
      level: Math.floor(newXp / 100) + 1,
      accuracy: newAccuracy,
      completedIds: newCompletedIds,
      streak: newStreak,
      categoryPerformance: newCategoryPerformance
    };

    setStats(newStats);
    localStorage.setItem('phishing_sim_stats', JSON.stringify(newStats));
  };

  const handleNext = () => {
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowFeedback(false);
      setUserAnsweredCorrect(undefined);
      setTimeLeft(30);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/results');
    }
  };

  const toggleTimer = () => {
    setTimerActive(!timerActive);
    if (!timerActive) setTimeLeft(30);
  };

  function isXpGain() {
    return scenario.difficulty === 'Advanced' ? 50 : scenario.difficulty === 'Intermediate' ? 30 : 20;
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 bg-slate-950 cyber-grid bg-fixed">
      <div className="max-w-[1700px] mx-auto">
        <header className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div>
              <div className="flex items-center gap-3 mb-1">
                 <Shield className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
                 <h1 className="text-2xl md:text-3xl font-display font-black text-white tracking-tighter uppercase">
                   Phishing_Lab <span className="text-cyan-400">v2.0</span>
                 </h1>
              </div>
              <p className="text-slate-500 font-mono text-[9px] md:text-[10px] uppercase tracking-widest flex items-center gap-2">
                 <Terminal className="w-3.5 h-3.5 md:w-4 md:h-4" /> ACTIVE_SESSION: INVESTIGATION_MODE // {stats.level}
              </p>
           </div>
           
           <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-4 sm:gap-8 glass px-4 sm:px-6 py-2.5 rounded-xl">
                 {timerActive && (
                    <>
                      <div className="text-right">
                        <p className="text-[8px] sm:text-[9px] text-slate-500 uppercase font-black tracking-widest mb-0.5">Time Remaining</p>
                        <p className={cn("font-mono font-bold text-sm sm:text-base", timeLeft < 10 ? "text-red-500 animate-pulse" : "text-amber-400")}>
                           00:{timeLeft.toString().padStart(2, '0')}
                        </p>
                      </div>
                      <div className="w-px h-8 bg-white/10" />
                    </>
                 )}
                 <div className="text-right">
                    <p className="text-[8px] sm:text-[9px] text-slate-500 uppercase font-black tracking-widest mb-0.5">XP Points</p>
                    <p className="text-cyan-400 font-mono font-bold text-sm sm:text-base">+{isXpGain()} <span className="text-[8px] sm:text-[9px]">POTENTIAL</span></p>
                 </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={toggleTimer}
                  className={cn(
                    "px-3 sm:px-4 py-2.5 rounded-xl text-[8px] sm:text-[9px] font-black uppercase tracking-widest transition-all border",
                    timerActive ? "bg-amber-500 border-amber-600 text-slate-950" : "bg-slate-900 border-white/5 text-slate-400 hover:text-white"
                  )}
                >
                   {timerActive ? "TIMER: ON" : "TIMER: OFF"}
                </button>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="px-3 sm:px-4 py-2.5 bg-slate-900 border border-white/5 hover:bg-slate-800 rounded-xl text-[8px] sm:text-[9px] font-black text-slate-400 hover:text-white uppercase tracking-widest transition-all"
                >
                  QUIT
                </button>
              </div>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inbox Sidebar - Collapsible or scrollable on mobile */}
          <aside className="lg:col-span-3 h-auto lg:h-[750px] lg:sticky lg:top-24 order-2 lg:order-1">
            <div className="mb-4 lg:hidden">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 px-2">Investigation_Queue</h3>
            </div>
            <div className="max-h-[300px] lg:max-h-full overflow-y-auto lg:overflow-visible">
              <Inbox 
                scenarios={scenarios}
                currentIndex={currentIndex}
                onSelect={setCurrentIndex}
                completedIds={stats.completedIds}
                showFeedback={showFeedback}
              />
            </div>
          </aside>

          {/* Main Simulation View */}
          <main className="lg:col-span-9 space-y-4 md:space-y-6 order-1 lg:order-2">
            <div className="glass rounded-2xl border-white/5 p-3 sm:p-4 flex flex-wrap items-center gap-3 sm:gap-4 bg-slate-950/40">
               <div className="px-2.5 py-1.5 bg-slate-800 rounded-lg text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  {scenario.category}
               </div>
               <div className="px-2.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <span className="text-[8px] md:text-[9px] font-black text-cyan-400 uppercase tracking-widest">{scenario.difficulty}</span>
               </div>
               <div className="ml-auto flex items-center gap-4">
                  <div className="hidden md:block w-32 xl:w-48">
                     <p className="text-[8px] text-slate-600 uppercase font-black tracking-widest mb-1 text-right">Lvl {stats.level} Progress</p>
                     <ProgressBar current={stats.xp % 100} total={100} />
                  </div>
                  <div className="px-2.5 py-1.5 bg-red-500/10 border border-red-500/30 rounded-lg">
                     <span className="text-[8px] md:text-[9px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1.5">
                        <ShieldAlert className="w-3 h-3 md:w-3.5 md:h-3.5" /> Risk: {scenario.riskLevel}
                     </span>
                  </div>
               </div>
            </div>

            <AnimatePresence mode="wait">
              {!showFeedback ? (
                <motion.div
                  key="email-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <EmailCard 
                    scenario={scenario}
                    onAnswer={handleAnswer}
                    showFeedback={showFeedback}
                    userAnsweredCorrect={userAnsweredCorrect}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="forensic-report"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                >
                  <ForensicReport 
                    scenario={scenario} 
                    isCorrect={userAnsweredCorrect || false} 
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showFeedback && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex justify-center pt-8"
                >
                  <button 
                    onClick={handleNext}
                    className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 md:px-12 py-4 md:py-5 rounded-2xl font-black transition-all shadow-[0_0_40px_rgba(34,211,238,0.3)] uppercase tracking-widest active:scale-95 text-xs md:text-sm"
                  >
                    {currentIndex < scenarios.length - 1 ? 'NEXT_PHASE' : 'FINALIZE_INVESTIGATION'}
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
      
      <SentinelAI scenario={scenario} isTimerActive={timerActive} />
    </div>
  );
};
