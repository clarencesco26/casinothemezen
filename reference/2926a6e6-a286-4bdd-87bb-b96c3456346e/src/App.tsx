import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { GameGrid } from './components/GameGrid';
import { EyeOff } from 'lucide-react';
export function App() {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [activeTab, setActiveTab] = useState('games');
  const [balance, setBalance] = useState(1234.56);
  const toggleFocusMode = () => {
    setIsFocusMode(!isFocusMode);
  };
  return <div className="min-h-screen bg-[#F5F7F5] font-sans text-stone-800 selection:bg-[#8B9D83] selection:text-white">
      <div className="mx-auto max-w-md min-h-screen bg-white shadow-2xl relative overflow-hidden">
        {/* Header */}
        <AnimatePresence>
          {!isFocusMode && <Header balance={balance} isFocusMode={isFocusMode} toggleFocusMode={toggleFocusMode} />}
        </AnimatePresence>

        {/* Focus Mode Exit Button (Floating) */}
        <AnimatePresence>
          {isFocusMode && <motion.button initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} exit={{
          opacity: 0,
          scale: 0.8
        }} onClick={toggleFocusMode} className="fixed top-6 right-6 z-50 bg-white/90 backdrop-blur shadow-lg p-3 rounded-full text-stone-500 hover:text-[#8B9D83] transition-colors" aria-label="Exit Focus Mode">
              <EyeOff size={20} />
            </motion.button>}
        </AnimatePresence>

        {/* Main Content */}
        <main className="relative z-0">
          <GameGrid isFocusMode={isFocusMode} />
        </main>

        {/* Bottom Navigation */}
        <AnimatePresence>
          {!isFocusMode && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />}
        </AnimatePresence>

        {/* Focus Mode Overlay Effect */}
        <AnimatePresence>
          {isFocusMode && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="pointer-events-none fixed inset-0 z-40 bg-[#F5F7F5]/50 mix-blend-multiply" />}
        </AnimatePresence>
      </div>
    </div>;
}