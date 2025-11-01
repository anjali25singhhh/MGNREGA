'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';

interface Props {
  label: string;
  value: number | string | undefined;
  explain: string;
  icon: string;
}

export default function MetricTile({ label, value, explain, icon }: Props) {
  const { lang } = useStore();
  const [showTooltip, setShowTooltip] = useState(false);

  const handleSpeak = () => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(`${label}: ${value}. ${explain}`);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-blue-100 hover:border-blue-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="text-5xl mb-3 drop-shadow-md">{icon}</div>
          <div className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">{label}</div>
          <div className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            {value ?? '—'}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={handleSpeak}
            className="text-2xl hover:scale-125 transition-transform bg-green-100 hover:bg-green-200 p-2 rounded-lg shadow-md"
            title="Play"
            aria-label="Listen to metric"
          >
            🔊
          </button>
          <button
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={() => setShowTooltip(!showTooltip)}
            className="text-2xl hover:scale-125 transition-transform bg-blue-100 hover:bg-blue-200 p-2 rounded-lg shadow-md"
            title="Info"
            aria-label="More information"
          >
            ℹ️
          </button>
        </div>
      </div>
      {showTooltip && (
        <div className="absolute z-20 top-full mt-3 left-0 right-0 bg-gradient-to-br from-gray-900 to-gray-800 text-white text-base p-4 rounded-xl shadow-2xl border-2 border-gray-700 animate-fade-in">
          <div className="font-medium leading-relaxed">{explain}</div>
          <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 transform rotate-45 border-l-2 border-t-2 border-gray-700"></div>
        </div>
      )}
    </div>
  );
}
