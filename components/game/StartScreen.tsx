
import React from 'react';

interface StartScreenProps {
  onStartGame: () => void;
  t: (key: string) => string;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStartGame, t }) => {
  return (
    <div className="text-center animate-fade-in">
      <h2 className="text-3xl mb-2 font-bold text-slate-200">{t('areYouReady')}</h2>
      <p className="text-slate-400 mb-8">{t('gameDescription')}</p>
      <button
        onClick={onStartGame}
        className="bg-cyan-500 text-white font-bold py-3 px-12 rounded-lg text-xl transition-all transform hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
      >
        {t('startGame')}
      </button>
    </div>
  );
};
