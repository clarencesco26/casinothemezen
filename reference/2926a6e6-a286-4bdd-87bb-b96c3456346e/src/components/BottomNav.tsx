import React from 'react';
import { Gamepad2, Wallet, User } from 'lucide-react';
import { motion } from 'framer-motion';
interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
export function BottomNav({
  activeTab,
  setActiveTab
}: BottomNavProps) {
  const tabs = [{
    id: 'games',
    label: 'Games',
    icon: Gamepad2
  }, {
    id: 'wallet',
    label: 'Wallet',
    icon: Wallet
  }, {
    id: 'profile',
    label: 'Profile',
    icon: User
  }];
  return <motion.nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-stone-100 pb-safe" initial={{
    y: 0,
    opacity: 1
  }} animate={{
    y: 0,
    opacity: 1
  }} exit={{
    y: 100,
    opacity: 0
  }} transition={{
    duration: 0.4,
    ease: 'easeInOut'
  }}>
      <div className="flex justify-around items-center max-w-md mx-auto h-16 px-2">
        {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return <button key={tab.id} onClick={() => setActiveTab(tab.id)} className="relative flex flex-col items-center justify-center w-full h-full gap-1">
              {isActive && <motion.div layoutId="activeTabIndicator" className="absolute -top-[1px] w-12 h-1 bg-[#8B9D83] rounded-b-full" transition={{
            type: 'spring',
            stiffness: 500,
            damping: 30
          }} />}

              <Icon size={24} className={`transition-colors duration-300 ${isActive ? 'text-[#8B9D83]' : 'text-stone-400'}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] font-medium transition-colors duration-300 ${isActive ? 'text-[#8B9D83]' : 'text-stone-400'}`}>
                {tab.label}
              </span>
            </button>;
      })}
      </div>
    </motion.nav>;
}