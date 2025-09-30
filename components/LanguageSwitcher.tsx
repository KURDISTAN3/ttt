
import React from 'react';
import { useLanguage } from '../i18n';
import { Language } from '../types';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; name: string }[] = [
    { code: 'ku', name: 'کوردی' },
    { code: 'en', name: 'English' },
    { code: 'ar', name: 'العربية' },
  ];

  return (
    <div className="flex justify-center space-x-2 rtl:space-x-reverse">
      {languages.map(({ code, name }) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            language === code
              ? 'bg-cyan-500 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
};
