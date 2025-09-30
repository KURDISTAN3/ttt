
import React from 'react';
import { GameState, Player } from '../types';
import { StartScreen } from './game/StartScreen';
import { TurnScreen } from './game/TurnScreen';
import { CheckingScreen } from './game/CheckingScreen';
import { ResultScreen } from './game/ResultScreen';
import { GameOverScreen } from './game/GameOverScreen';
import { Timer } from './game/Timer';

interface GameScreenProps {
  gameState: GameState;
  currentPlayerName: string;
  currentLetter: string;
  currentCategoryTranslated: string;
  isLoading: boolean;
  feedback: { message: string; correct: boolean } | null;
  answer: string;
  timeLeft: number;
  winner: Player | null;
  correctAnswerImageUrl: string | null;
  setAnswer: (value: string) => void;
  onStartGame: () => void;
  onSubmitAnswer: () => void;
  onNextTurn: () => void;
  onResetGame: () => void;
  t: (key: any, replacements?: Record<string, string>) => string;
  dir: 'rtl' | 'ltr';
}

export const GameScreen: React.FC<GameScreenProps> = (props) => {
  const renderContent = () => {
    switch (props.gameState) {
      case GameState.START:
        return <StartScreen onStartGame={props.onStartGame} t={props.t} />;
      
      case GameState.PLAYER_TURN:
        return <TurnScreen 
            currentPlayerName={props.currentPlayerName}
            currentLetter={props.currentLetter}
            currentCategoryTranslated={props.currentCategoryTranslated}
            answer={props.answer}
            setAnswer={props.setAnswer}
            onSubmitAnswer={props.onSubmitAnswer}
            t={props.t}
            dir={props.dir}
        />;
        
      case GameState.CHECKING:
        return <CheckingScreen t={props.t} />;
        
      case GameState.SHOW_RESULT:
        return props.feedback && <ResultScreen 
            feedback={props.feedback}
            correctAnswerImageUrl={props.correctAnswerImageUrl}
            answer={props.answer}
            onNextTurn={props.onNextTurn}
            t={props.t}
        />;
      
      case GameState.GAME_OVER:
        return <GameOverScreen 
            winner={props.winner}
            correctAnswerImageUrl={props.correctAnswerImageUrl}
            answer={props.answer}
            onResetGame={props.onResetGame}
            t={props.t}
        />;
        
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl shadow-2xl min-h-[350px] w-full flex items-center justify-center border border-slate-700 relative transition-all duration-300">
      {props.gameState === GameState.PLAYER_TURN && (
          <div className={`absolute top-4 ${props.dir === 'ltr' ? 'right-4' : 'left-4'}`}>
              <Timer timeLeft={props.timeLeft} />
          </div>
      )}
      {renderContent()}
    </div>
  );
};
