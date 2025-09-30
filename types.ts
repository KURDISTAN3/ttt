
export interface Player {
  id: number;
  name: string;
  score: number;
}

export enum GameState {
  START,
  PLAYER_TURN,
  CHECKING,
  SHOW_RESULT,
  GAME_OVER,
}

export type Category = 'City' | 'Food' | 'Car' | 'Animal' | 'Country' | 'FamousPerson';

export interface VerificationResult {
  isValid: boolean;
  reason: string;
  englishTranslation?: string;
}

export type Language = 'ku' | 'en' | 'ar';
