import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import InitialScreen from './components/InitialScreen';
import SPIReport from './components/SPIReport';
import StrategyRoadmap from './components/StrategyRoadmap';
import CareerDashboard from './components/CareerDashboard';

export type Screen = 'initial' | 'spi' | 'roadmap' | 'dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('initial');
  const [transitionType, setTransitionType] = useState<'push' | 'none'>('none');

  const navigate = (screen: Screen, type: 'push' | 'none') => {
    setTransitionType(type);
    setCurrentScreen(screen);
  };

  const variants = {
    initial: (type: string) => ({
      opacity: type === 'push' ? 0 : 0,
      x: type === 'push' ? 20 : 0,
    }),
    animate: {
      opacity: 1,
      x: 0,
    },
    exit: (type: string) => ({
      opacity: type === 'push' ? 0 : 0,
      x: type === 'push' ? -20 : 0,
    }),
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface font-body-lg overflow-x-hidden relative flex flex-col">
      <AnimatePresence mode="wait" custom={transitionType}>
        <motion.div
          key={currentScreen}
          custom={transitionType}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col w-full h-full"
        >
          {currentScreen === 'initial' && <InitialScreen onNavigate={navigate} />}
          {currentScreen === 'spi' && <SPIReport onNavigate={navigate} />}
          {currentScreen === 'roadmap' && <StrategyRoadmap onNavigate={navigate} />}
          {currentScreen === 'dashboard' && <CareerDashboard onNavigate={navigate} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
