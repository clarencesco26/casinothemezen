import React from 'react';
import { Eye, EyeOff, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
interface HeaderProps {
  balance: number;
  isFocusMode: boolean;
  toggleFocusMode: () => void;
}
export function Header({
  balance,
  isFocusMode,
  toggleFocusMode
}: HeaderProps) {
  return <motion.header className="sticky top-0 z-50 px-6 py-4 bg-white/80 backdrop-blur-md border-b border-stone-100" initial={{
    y: 0,
    opacity: 1
  }} animate={{
    y: 0,
    opacity: 1
  }} exit={{
    y: -100,
    opacity: 0
  }} transition={{
    duration: 0.4,
    ease: 'easeInOut'
  }}>
      <div className="flex items-center justify-between max-w-md mx-auto">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#8B9D83] rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">Z</span>
          </div>
          <span className="font-semibold text-stone-700 tracking-tight">
            ZenCasino
          </span>
        </div>

        {/* Balance Display */}
        <div className="bg-stone-100 px-4 py-1.5 rounded-full">
          <span className="text-sm font-medium text-stone-600">
            $
            {balance.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
          </span>
        </div>

        {/* Focus Mode Toggle */}
        <button onClick={toggleFocusMode} className="p-2 text-stone-500 hover:text-[#8B9D83] transition-colors rounded-full hover:bg-stone-50 active:scale-95" aria-label={isFocusMode ? 'Exit Focus Mode' : 'Enter Focus Mode'}>
          {isFocusMode ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </motion.header>;
}