
import React from 'react';
import { Player } from '../types';

interface PlayerCardProps {
  player: Player;
  isCurrent: boolean;
  yourTurnText: string;
  scoreText: string;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player, isCurrent, yourTurnText, scoreText }) => {
  return (
    <div 
      className={`p-6 rounded-xl shadow-lg transition-all duration-300 relative overflow-hidden ${isCurrent ? 'bg-slate-700/50 ring-2 ring-cyan-500' : 'bg-slate-800/80'}`}
    >
      {isCurrent && <div className="absolute -top-1 -left-1 w-1/2 h-1/2 bg-cyan-500/50 blur-3xl"></div>}
      <div className="flex justify-between items-center relative z-10">
        <h2 className="text-2xl font-bold">{player.name}</h2>
        {isCurrent && (
          <span className="bg-cyan-500 text-white text-sm font-bold px-3 py-1 rounded-full animate-fade-in">{yourTurnText}</span>
        )}
      </div>
      <div className="mt-4 text-left rtl:text-right relative z-10">
        <p className="text-lg text-slate-300">{scoreText}</p>
        <p className="text-5xl font-black text-white">{player.score}</p>
      </div>
    </div>
  );
};
