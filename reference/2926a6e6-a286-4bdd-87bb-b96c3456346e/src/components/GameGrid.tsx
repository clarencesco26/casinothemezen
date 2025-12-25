import React from 'react';
import { GameCard } from './GameCard';
const GAMES = [{
  id: 1,
  title: 'Zen Slots',
  category: 'Slots',
  color: 'bg-emerald-200'
}, {
  id: 2,
  title: 'Roulette',
  category: 'Table',
  color: 'bg-stone-300'
}, {
  id: 3,
  title: 'Blackjack',
  category: 'Cards',
  color: 'bg-teal-200'
}, {
  id: 4,
  title: 'Poker',
  category: 'Cards',
  color: 'bg-orange-100'
}, {
  id: 5,
  title: 'Baccarat',
  category: 'Cards',
  color: 'bg-rose-100'
}, {
  id: 6,
  title: 'Dice',
  category: 'Table',
  color: 'bg-indigo-100'
}, {
  id: 7,
  title: 'Keno',
  category: 'Lottery',
  color: 'bg-yellow-100'
}, {
  id: 8,
  title: 'Mines',
  category: 'Arcade',
  color: 'bg-slate-200'
}];
interface GameGridProps {
  isFocusMode: boolean;
}
export function GameGrid({
  isFocusMode
}: GameGridProps) {
  return <div className={`grid grid-cols-2 gap-4 p-6 ${isFocusMode ? 'pt-12' : ''} transition-all duration-500`}>
      {/* Section Title - Only visible when NOT in focus mode */}
      {!isFocusMode && <div className="col-span-2 mb-2 animate-fade-in">
          <h2 className="text-xl font-semibold text-stone-800">
            Popular Games
          </h2>
          <p className="text-stone-500 text-sm">Relax and play responsibly</p>
        </div>}

      {GAMES.map((game, index) => <GameCard key={game.id} index={index} title={game.title} category={game.category} color={game.color} />)}

      {/* Spacer for bottom nav */}
      <div className="col-span-2 h-20" />
    </div>;
}