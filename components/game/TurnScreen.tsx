
import React from 'react';

interface TurnScreenProps {
  currentPlayerName: string;
  currentLetter: string;
  currentCategoryTranslated: string;
  answer: string;
  setAnswer: (value: string) => void;
  onSubmitAnswer: () => void;
  t: (key: any, replacements?: Record<string, string>) => string;
  dir: 'rtl' | 'ltr';
}

export const TurnScreen: React.FC<TurnScreenProps> = ({
  currentPlayerName,
  currentLetter,
  currentCategoryTranslated,
  answer,
  setAnswer,
  onSubmitAnswer,
  t,
  dir,
}) => {
  return (
    <div className="text-center animate-fade-in w-full">
      <h3 className="text-2xl font-bold mb-2">
        <span className="text-cyan-400">{currentPlayerName}</span>{t('yourTurnIs')}
      </h3>
      <p className="text-xl text-slate-300 mb-6">
        {t('instruction', { category: currentCategoryTranslated, letter: currentLetter })}
      </p>
      <form onSubmit={(e) => { e.preventDefault(); onSubmitAnswer(); }} className="w-full max-w-md mx-auto">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full bg-slate-800 border-2 border-slate-700 rounded-lg p-4 text-xl text-center text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 shadow-inner"
          placeholder={t('placeholder')}
          dir={dir}
          autoFocus
          aria-label={t('placeholder')}
        />
        <button
          type="submit"
          className="mt-6 w-full sm:w-auto bg-cyan-500 text-white font-bold py-3 px-12 rounded-lg text-xl transition-all transform hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-cyan-500 disabled:hover:shadow-none"
          disabled={!answer.trim()}
        >
          {t('submit')}
        </button>
      </form>
    </div>
  );
};
