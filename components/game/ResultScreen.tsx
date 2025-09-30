
import React, { useState } from 'react';

interface ResultScreenProps {
  feedback: { message: string; correct: boolean };
  correctAnswerImageUrl: string | null;
  answer: string;
  onNextTurn: () => void;
  t: (key: string) => string;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const ResultScreen: React.FC<ResultScreenProps> = ({
  feedback,
  correctAnswerImageUrl,
  answer,
  onNextTurn,
  t,
}) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <div className="text-center space-y-6 w-full animate-fade-in">
        <div 
            className={`p-4 rounded-lg text-center flex items-center justify-center gap-4 ${feedback.correct ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}
            role="status"
            aria-live="polite"
        >
            {feedback.correct ? <CheckIcon /> : <XIcon />}
            <p className="font-bold text-lg">{feedback.message}</p>
        </div>

        {feedback.correct && correctAnswerImageUrl && (
            <div className="flex justify-center">
                <div className={`relative w-64 h-48 rounded-lg shadow-lg overflow-hidden ${!isImageLoaded ? 'shimmer' : ''}`}>
                    <img 
                        src={correctAnswerImageUrl} 
                        alt={answer} 
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
                        onLoad={() => setIsImageLoaded(true)}
                        onError={() => setIsImageLoaded(false)}
                    />
                </div>
            </div>
        )}
        <button
            onClick={onNextTurn}
            className="w-full sm:w-auto bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 px-12 rounded-lg text-xl transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-500/50"
        >
            {t('nextTurn')}
        </button>
    </div>
  );
};
