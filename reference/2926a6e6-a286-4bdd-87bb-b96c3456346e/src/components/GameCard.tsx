import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
interface GameCardProps {
  title: string;
  category: string;
  color: string;
  index: number;
}
export function GameCard({
  title,
  category,
  color,
  index
}: GameCardProps) {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    delay: index * 0.05,
    duration: 0.5
  }} className="group relative aspect-square rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      {/* Background with soft gradient */}
      <div className={`absolute inset-0 opacity-20 ${color}`} />

      {/* Content */}
      <div className="absolute inset-0 p-4 flex flex-col justify-between">
        <div className="flex justify-end">
          <div className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play size={14} className="text-stone-700 ml-0.5" fill="currentColor" />
          </div>
        </div>

        <div>
          <span className="text-[10px] uppercase tracking-wider text-stone-500 font-medium">
            {category}
          </span>
          <h3 className="text-stone-800 font-semibold text-lg leading-tight mt-0.5">
            {title}
          </h3>
        </div>
      </div>

      {/* Decorative Circle */}
      <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full ${color} opacity-10 blur-xl group-hover:scale-150 transition-transform duration-700`} />
    </motion.div>;
}