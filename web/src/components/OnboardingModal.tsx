'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { translations } from '@/lib/translations';

export default function OnboardingModal() {
  const { lang } = useStore();
  const t = translations[lang];
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if user has seen onboarding
    const hasSeenOnboarding = localStorage.getItem('mgnrega_onboarding_seen');
    if (!hasSeenOnboarding) {
      setShow(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('mgnrega_onboarding_seen', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-6">
          <div className="text-7xl mb-4">👋</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
            {lang === 'hi' ? 'स्वागत है!' : 'Welcome!'}
          </h2>
          <p className="text-xl text-gray-600">
            {lang === 'hi' 
              ? 'मनरेगा जिला जानकारी में आपका स्वागत है' 
              : 'Welcome to MGNREGA District Insights'}
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
            <div className="flex items-start gap-4">
              <div className="text-4xl">📍</div>
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {lang === 'hi' ? 'अपना जिला चुनें' : 'Select Your District'}
                </h3>
                <p className="text-gray-700">
                  {lang === 'hi'
                    ? 'अपने स्थान का उपयोग करके या सूची से मैन्युअल रूप से अपना जिला चुनें'
                    : 'Choose your district using your location or manually from the list'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-start gap-4">
              <div className="text-4xl">📊</div>
              <div>
                <h3 className="text-xl font-bold text-green-900 mb-2">
                  {lang === 'hi' ? 'डेटा देखें' : 'View Data'}
                </h3>
                <p className="text-gray-700">
                  {lang === 'hi'
                    ? 'अपने जिले के मनरेगा प्रदर्शन की जानकारी देखें - रोजगार, मजदूरी, खर्च और अधिक'
                    : 'See your district\'s MGNREGA performance - employment, wages, expenditure and more'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🔊</div>
              <div>
                <h3 className="text-xl font-bold text-purple-900 mb-2">
                  {lang === 'hi' ? 'सुनें' : 'Listen'}
                </h3>
                <p className="text-gray-700">
                  {lang === 'hi'
                    ? 'किसी भी मीट्रिक पर स्पीकर आइकन दबाएं और जानकारी सुनें'
                    : 'Press the speaker icon on any metric to hear the information'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
            <div className="flex items-start gap-4">
              <div className="text-4xl">ℹ️</div>
              <div>
                <h3 className="text-xl font-bold text-yellow-900 mb-2">
                  {lang === 'hi' ? 'विवरण जानें' : 'Learn Details'}
                </h3>
                <p className="text-gray-700">
                  {lang === 'hi'
                    ? 'किसी भी मीट्रिक पर जानकारी आइकन दबाएं और सरल भाषा में समझाया जाएगा'
                    : 'Press the info icon on any metric for a simple explanation'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleClose}
          className="w-full mt-8 px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-bold text-xl hover:from-blue-700 hover:to-green-700 transition shadow-lg"
        >
          {lang === 'hi' ? 'समझ गया, शुरू करें!' : 'Got It, Let\'s Start!'}
        </button>
      </div>
    </div>
  );
}
