
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Player, Category, Language } from './types';
import { PlayerCard } from './components/PlayerCard';
import { GameScreen } from './components/GameScreen';
import { verifyAnswer } from './services/geminiService';
import { CATEGORIES, KURDISH_ALPHABET, ENGLISH_ALPHABET, ARABIC_ALPHABET, TURN_DURATION, WINNING_SCORE } from './constants';
import { useLanguage } from './i18n';
import { LanguageSwitcher } from './components/LanguageSwitcher';

const App: React.FC = () => {
  const { language, t, dir } = useLanguage();

  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [players, setPlayers] = useState<[Player, Player]>([
    { id: 1, name: t('playerOne'), score: 0 },
    { id: 2, name: t('playerTwo'), score: 0 },
  ]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<0 | 1>(0);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [currentLetter, setCurrentLetter] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ message: string; correct: boolean } | null>(null);
  const [answer, setAnswer] = useState('');
  const [usedWords, setUsedWords] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState<number>(TURN_DURATION);
  const [winner, setWinner] = useState<Player | null>(null);
  const [correctAnswerImageUrl, setCorrectAnswerImageUrl] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  useEffect(() => {
    setPlayers(prev => [
      { ...prev[0], name: t('playerOne') },
      { ...prev[1], name: t('playerTwo') },
    ]);
  }, [t]);

  useEffect(() => {
    if (gameState !== GameState.PLAYER_TURN) {
      return;
    }

    if (timeLeft <= 0) {
      setGameState(GameState.SHOW_RESULT);
      setFeedback({ message: t('timeUp'), correct: false });
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [gameState, timeLeft, t]);

  const getTranslatedCategoryName = (category: Category) => {
    const key = `category${category}` as any;
    return t(key);
  };
  
  const resetGame = () => {
    setGameState(GameState.START);
    setPlayers([
      { id: 1, name: t('playerOne'), score: 0 },
      { id: 2, name: t('playerTwo'), score: 0 },
    ]);
    setCurrentPlayerIndex(0);
    setCurrentCategory(null);
    setCurrentLetter('');
    setUsedWords(new Set());
    setWinner(null);
    setFeedback(null);
    setAnswer('');
    setTimeLeft(TURN_DURATION);
    setCorrectAnswerImageUrl(null);
  };

  const getAlphabetForLanguage = (lang: Language) => {
    switch (lang) {
      case 'en': return ENGLISH_ALPHABET;
      case 'ar': return ARABIC_ALPHABET;
      case 'ku':
      default: return KURDISH_ALPHABET;
    }
  };

  const startNewTurn = useCallback(() => {
    setFeedback(null);
    setAnswer('');
    setTimeLeft(TURN_DURATION);
    setCorrectAnswerImageUrl(null);
    const nextPlayerIndex = (currentPlayerIndex + 1) % 2 as 0 | 1;
    setCurrentPlayerIndex(nextPlayerIndex);
    
    const randomCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const alphabet = getAlphabetForLanguage(language);
    const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
    
    setCurrentCategory(randomCategory);
    setCurrentLetter(randomLetter);
    setGameState(GameState.PLAYER_TURN);
  }, [currentPlayerIndex, language, getAlphabetForLanguage]);

  const handleStartGame = () => {
    const randomCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const alphabet = getAlphabetForLanguage(language);
    const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
    
    setCurrentCategory(randomCategory);
    setCurrentLetter(randomLetter);
    setCurrentPlayerIndex(0);
    setTimeLeft(TURN_DURATION);
    setGameState(GameState.PLAYER_TURN);
  };

  const handleSubmitAnswer = async () => {
    if (!answer.trim() || !currentCategory || !currentLetter) return;

    setIsLoading(true);
    setGameState(GameState.CHECKING);
    setFeedback(null);
    setCorrectAnswerImageUrl(null);
    
    const startsWithCorrectLetter = language === 'en'
      ? answer.trim().toUpperCase().startsWith(currentLetter)
      : answer.trim().startsWith(currentLetter);

    if (!startsWithCorrectLetter) {
        setIsLoading(false);
        setGameState(GameState.SHOW_RESULT);
        setFeedback({ message: t('wrongLetter', { letter: currentLetter }), correct: false });
        return;
    }

    if (usedWords.has(answer.trim().toLowerCase())) {
        setIsLoading(false);
        setGameState(GameState.SHOW_RESULT);
        setFeedback({ message: t('wordUsed'), correct: false });
        return;
    }
    
    try {
      const result = await verifyAnswer(answer, currentCategory, currentLetter, language, t('apiGeneralError'), t('apiKeyMissing'));
      if (result.isValid) {
        setUsedWords(prev => new Set(prev).add(answer.trim().toLowerCase()));
        const updatedPlayers = [...players] as [Player, Player];
        const newScore = updatedPlayers[currentPlayerIndex].score + 1;
        updatedPlayers[currentPlayerIndex].score = newScore;
        setPlayers(updatedPlayers);
        
        if (result.englishTranslation) {
            const imageUrl = `https://source.unsplash.com/400x300/?${encodeURIComponent(result.englishTranslation)}`;
            setCorrectAnswerImageUrl(imageUrl);
        }

        if (newScore >= WINNING_SCORE) {
            setWinner(updatedPlayers[currentPlayerIndex]);
            setGameState(GameState.GAME_OVER);
            setIsLoading(false);
            return;
        }

        setFeedback({ message: t('correctMessage'), correct: true });
      } else {
        setFeedback({ message: result.reason, correct: false });
      }
    } catch (error) {
      console.error("Error verifying answer:", error);
      setFeedback({ message: t('apiError'), correct: false });
    } 
    
    setIsLoading(false);
    setGameState(GameState.SHOW_RESULT);
  };

  const whatsappNumber = "9647508529446";
  const whatsappMessage = t('whatsappMessage');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col items-center p-4" dir={dir}>
      <header className="w-full max-w-4xl text-center my-8 shrink-0">
        <div className="mb-6">
          <LanguageSwitcher />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-sky-500">
          {t('gameTitle')}
        </h1>
        <p className="text-slate-400 mt-2 text-lg">{t('gameDescription')}</p>
        <p className="text-slate-500 mt-4 text-sm">
          {t('createdBy')} <span className="text-red-500 font-bold">{t('creatorName')}</span>
        </p>
      </header>
      
      <main className="w-full max-w-4xl my-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <PlayerCard player={players[0]} isCurrent={currentPlayerIndex === 0} yourTurnText={t('yourTurn')} scoreText={t('score')} />
          <PlayerCard player={players[1]} isCurrent={currentPlayerIndex === 1} yourTurnText={t('yourTurn')} scoreText={t('score')} />
        </div>

        <GameScreen
          gameState={gameState}
          currentPlayerName={players[currentPlayerIndex].name}
          currentLetter={currentLetter}
          currentCategoryTranslated={currentCategory ? getTranslatedCategoryName(currentCategory) : ''}
          isLoading={isLoading}
          feedback={feedback}
          answer={answer}
          timeLeft={timeLeft}
          winner={winner}
          correctAnswerImageUrl={correctAnswerImageUrl}
          setAnswer={setAnswer}
          onStartGame={handleStartGame}
          onSubmitAnswer={handleSubmitAnswer}
          onNextTurn={startNewTurn}
          onResetGame={resetGame}
          t={t}
          dir={dir}
        />
      </main>

      <footer className="w-full max-w-4xl text-center py-4 text-slate-500 text-sm shrink-0">
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400 transition-colors"
        >
          {t('feedbackLink')}
        </a>
      </footer>
    </div>
  );
};

export default App;
