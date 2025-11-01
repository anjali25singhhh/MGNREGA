'use client';

import { useStore } from '@/lib/store';
import { translations } from '@/lib/translations';

export default function Header() {
  const { lang, setLang } = useStore();
  const t = translations[lang];

  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white py-8 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <span className="text-5xl">✊</span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.appTitle}</h1>
            </div>
            <p className="text-xl md:text-2xl font-medium text-blue-100">{t.subtitle}</p>
            <p className="text-sm text-blue-200 mt-1">Madhya Pradesh</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setLang('en')}
              className={`px-6 py-3 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg ${
                lang === 'en'
                  ? 'bg-white text-blue-700 ring-4 ring-blue-300'
                  : 'bg-blue-800 hover:bg-blue-700 text-white'
              }`}
            >
              {t.english}
            </button>
            <button
              onClick={() => setLang('hi')}
              className={`px-6 py-3 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg ${
                lang === 'hi'
                  ? 'bg-white text-blue-700 ring-4 ring-blue-300'
                  : 'bg-blue-800 hover:bg-blue-700 text-white'
              }`}
            >
              {t.hindi}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
