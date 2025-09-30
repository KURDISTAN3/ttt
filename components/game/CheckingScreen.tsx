
import React from 'react';

export const CheckingScreen: React.FC<{ t: (key: string) => string }> = ({ t }) => (
  <div className="flex flex-col items-center justify-center space-y-4 text-center animate-fade-in">
     <div className="relative h-24 w-24">
        <div className="absolute inset-0 rounded-full border-4 border-cyan-400/30"></div>
        <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin"></div>
    </div>
    <p className="text-xl text-slate-300 font-semibold tracking-wide">{t('loading')}</p>
    <p className="text-slate-400">{t('checkingAnswer')}</p>
  </div>
);
