/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Common';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Simulation } from './pages/Simulation';
import { Results } from './pages/Results';
import { MatrixBackground } from './components/MatrixBackground';
import { LiveAttackOverlay } from './components/LiveAttackOverlay';
import { motion } from 'motion/react';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Landing /></motion.div>} />
        <Route path="/dashboard" element={<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Dashboard /></motion.div>} />
        <Route path="/simulation" element={<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Simulation /></motion.div>} />
        <Route path="/results" element={<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Results /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-slate-950 relative overflow-hidden">
        <MatrixBackground />
        <LiveAttackOverlay />
        <Navbar />
        <main className="flex-grow relative z-10">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
