
import React from 'react';
import { Player } from '../../types';

interface GameOverScreenProps {
  winner: Player | null;
  correctAnswerImageUrl: string | null;
  answer: string;
  onResetGame: () => void;
  t: (key: any, replacements?: Record<string, string>) => string;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  winner,
  correctAnswerImageUrl,
  answer,
  onResetGame,
  t,
}) => {
  return (
    <div className="text-center space-y-6 animate-fade-in">
        <h2 className="text-5xl font-extrabold text-yellow-300 animate-pulse drop-shadow-[0_0_10px_rgba(252,211,77,0.7)]">{t('gameOver')}</h2>
        
        {correctAnswerImageUrl && (
          <div className="flex justify-center">
              <img 
                  src={correctAnswerImageUrl} 
                  alt={answer} 
                  className="rounded-lg shadow-lg object-cover w-64 h-48 bg-slate-700 border-2 border-yellow-300"
              />
          </div>
        )}

        <p className="text-2xl text-slate-200">
            {t('winnerIs')} <span className="font-bold text-cyan-400 text-3xl">{winner?.name}</span>
        </p>

        <p className="text-slate-300 text-lg">{t('congrats')}</p>

        <button
            onClick={onResetGame}
            className="bg-cyan-500 text-white font-bold py-3 px-12 rounded-lg text-xl transition-all transform hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
        >
            {t('playAgain')}
        </button>
    </div>
  );
};
