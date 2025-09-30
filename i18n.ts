
import React, { createContext, useState, useContext, FC, ReactNode } from 'react';
import { Language } from './types';

// The translations
const translations = {
  ku: {
    gameTitle: 'یاری وشەکان',
    gameDescription: 'زیرەکی خۆت تاقی بکەرەوە',
    createdBy: 'ئەم یاریە دروست کراوە لەلایەن',
    creatorName: 'ئەندازیار بیلال عەدنان',
    feedbackLink: 'ناردنی تێبینی یان پێشنیار',
    playerOne: 'یاریزانی یەکەم',
    playerTwo: 'یاریزانی دووەم',
    yourTurn: 'نۆرەی تۆیە',
    score: 'خاڵ',
    areYouReady: 'ئامادەیت بۆ یارییەکە؟',
    startGame: 'دەستپێکردنی یاری',
    yourTurnIs: '، نۆرەی تۆیە',
    instruction: "ناوی {category}ێک بڵێ کە بە پیتی '{letter}' دەست پێبکات",
    placeholder: 'وه‌ڵامه‌كه‌ت لێره‌ بنووسه‌',
    submit: 'بنێرە',
    loading: '...چاوەڕێبە',
    nextTurn: 'نۆرەی دواتر',
    gameOver: 'یارییەکە کۆتایی هات!',
    winnerIs: 'براوە',
    congrats: 'پیرۆزە!',
    playAgain: 'یارییەکی نوێ',
    timeUp: 'کاتت تەواو بوو!',
    wordUsed: 'ئەم وشەیە پێشتر بەکارهاتووە.',
    wrongLetter: "وشەکەت بە پیتی '{letter}' دەست پێنکات.",
    apiError: 'هەڵەیەک ڕوویدا لەکاتی پشتڕاستکردنەوە. تکایە دووبارە هەوڵبدەرەوە.',
    apiGeneralError: 'نەتوانرا وەڵامەکەت پشتڕاست بکرێتەوە. تکایە دڵنیابە لە پەیوەندی ئینتەرنێتەکەت.',
    apiKeyMissing: 'کلیلی API دانەنراوە. تکایە پەیوەندی بە گەشەپێدەرەوە بکە.',
    correctMessage: 'وه‌ڵامه‌كه‌ت ڕاسته‌! نایابه‌',
    categoryCity: 'شار',
    categoryFood: 'خواردن',
    categoryCar: 'سەیارە',
    categoryAnimal: 'ئاژەڵ',
    categoryCountry: 'وڵات',
    categoryFamousPerson: 'کەسایەتی بەناوبانگ',
    whatsappMessage: 'سڵاو، تێبینی/پێشنیارم هەیە سەبارەت بە یاری وشەکان.',
    checkingAnswer: 'پشتڕاستکردنەوەی وەڵامەکەت...',
  },
  en: {
    gameTitle: 'Word Game',
    gameDescription: 'Test your intelligence',
    createdBy: 'This game was created by',
    creatorName: 'Engineer Bilal Adnan',
    feedbackLink: 'Send feedback or suggestions',
    playerOne: 'Player One',
    playerTwo: 'Player Two',
    yourTurn: 'Your Turn',
    score: 'Score',
    areYouReady: 'Are you ready for the game?',
    startGame: 'Start Game',
    yourTurnIs: ", it's your turn",
    instruction: "Name a {category} that starts with the letter '{letter}'",
    placeholder: 'Type your answer here',
    submit: 'Submit',
    loading: 'Loading...',
    nextTurn: 'Next Turn',
    gameOver: 'Game Over!',
    winnerIs: 'Winner',
    congrats: 'Congratulations!',
    playAgain: 'New Game',
    timeUp: 'Time is up!',
    wordUsed: 'This word has been used before.',
    wrongLetter: "Your word must start with the letter '{letter}'.",
    apiError: 'An error occurred during verification. Please try again.',
    apiGeneralError: 'Could not verify your answer. Please check your internet connection.',
    apiKeyMissing: 'API key is not configured. Please contact the developer.',
    correctMessage: 'Your answer is correct! Excellent',
    categoryCity: 'City',
    categoryFood: 'Food',
    categoryCar: 'Car',
    categoryAnimal: 'Animal',
    categoryCountry: 'Country',
    categoryFamousPerson: 'Famous Person',
    whatsappMessage: 'Hello, I have feedback/suggestions about the Word Game.',
    checkingAnswer: 'Checking your answer...',
  },
  ar: {
    gameTitle: 'لعبة الكلمات',
    gameDescription: 'اختبر ذكائك',
    createdBy: 'تم إنشاء هذه اللعبة بواسطة',
    creatorName: 'المهندس بلال عدنان',
    feedbackLink: 'إرسال ملاحظات أو اقتراحات',
    playerOne: 'اللاعب الأول',
    playerTwo: 'اللاعب الثاني',
    yourTurn: 'دورك',
    score: 'النقاط',
    areYouReady: 'هل أنت مستعد للعبة؟',
    startGame: 'بدء اللعبة',
    yourTurnIs: '، حان دورك',
    instruction: "اذكر اسم {category} يبدأ بالحرف '{letter}'",
    placeholder: 'اكتب إجابتك هنا',
    submit: 'إرسال',
    loading: '...جار التحميل',
    nextTurn: 'الدور التالي',
    gameOver: '!انتهت اللعبة',
    winnerIs: 'الفائز',
    congrats: '!تهانينا',
    playAgain: 'لعبة جديدة',
    timeUp: '!انتهى الوقت',
    wordUsed: 'تم استخدام هذه الكلمة من قبل.',
    wrongLetter: "يجب أن تبدأ كلمتك بالحرف '{letter}'.",
    apiError: 'حدث خطأ أثناء التحقق. الرجاء معاودة المحاولة.',
    apiGeneralError: 'لم نتمكن من التحقق من إجابتك. يرجى التحقق من اتصالك بالإنترنت.',
    apiKeyMissing: 'مفتاح API غير مهيأ. يرجى الاتصال بالمطور.',
    correctMessage: 'إجابتك صحيحة! ممتاز',
    categoryCity: 'مدينة',
    categoryFood: 'طعام',
    categoryCar: 'سيارة',
    categoryAnimal: 'حيوان',
    categoryCountry: 'دولة',
    categoryFamousPerson: 'شخصية مشهورة',
    whatsappMessage: 'مرحباً، لدي ملاحظات/اقتراحات بخصوص لعبة الكلمات.',
    checkingAnswer: '...يتم التحقق من إجابتك',
  },
};

type TranslationKeys = keyof typeof translations.en;

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKeys, replacements?: Record<string, string>) => string;
  dir: 'rtl' | 'ltr';
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ku');

  const t = (key: TranslationKeys, replacements: Record<string, string> = {}) => {
    let translation = (translations[language] && translations[language][key]) || translations.en[key] || key;
    Object.keys(replacements).forEach(placeholder => {
        const regex = new RegExp(`{${placeholder}}`, 'g');
        translation = translation.replace(regex, replacements[placeholder]);
    });
    return translation;
  };
  
  const dir = (language === 'en' ? 'ltr' : 'rtl') as 'rtl' | 'ltr';

  // FIX: Replaced JSX with React.createElement to prevent parsing errors in a .ts file.
  // The errors reported by the user indicate that the JSX syntax was being misinterpreted
  // by the TypeScript compiler, which is expected when JSX is in a file with a .ts extension.
  return React.createElement(
    LanguageContext.Provider,
    { value: { language, setLanguage, t, dir } },
    children
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
