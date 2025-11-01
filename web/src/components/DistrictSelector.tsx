'use client';

import { useStore } from '@/lib/store';
import { translations } from '@/lib/translations';

interface Props {
  onUseLocation: () => void;
  detectingLocation: boolean;
}

export default function DistrictSelector({ onUseLocation, detectingLocation }: Props) {
  const {
    lang,
    states,
    selectedStateCode,
    setSelectedStateCode,
    districts,
    selectedDistrictCode,
    setSelectedDistrictCode,
    financialYears,
    selectedFinYear,
    setSelectedFinYear,
  } = useStore();
  const t = translations[lang];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl shadow-xl p-8 border border-blue-100 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          {t.selectDistrict}
        </h2>
        <p className="text-gray-600 text-lg">{t.chooseHow}</p>
      </div>

      {/* State and Year Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 border-2 border-purple-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-3xl">⚙️</span>
          {t.filters}
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {/* State Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.selectState}
            </label>
            <select
              value={selectedStateCode || ''}
              onChange={(e) => setSelectedStateCode(e.target.value || null)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-lg font-medium focus:ring-4 focus:ring-purple-200 focus:border-purple-500 focus:outline-none transition bg-white hover:border-purple-400 cursor-pointer"
            >
              <option value="">{t.chooseState}</option>
              {states.map((s) => (
                <option key={s.stateCode} value={s.stateCode}>
                  {s.stateName}
                </option>
              ))}
            </select>
          </div>

          {/* Financial Year Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.selectFinYear}
            </label>
            <select
              value={selectedFinYear || ''}
              onChange={(e) => setSelectedFinYear(e.target.value || null)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-lg font-medium focus:ring-4 focus:ring-purple-200 focus:border-purple-500 focus:outline-none transition bg-white hover:border-purple-400 cursor-pointer"
            >
              <option value="">{t.allYears}</option>
              {financialYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Two-option layout for district selection */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Option 1: Auto-detect Location */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200 hover:border-green-400 transition">
          <div className="text-center mb-4">
            <div className="text-5xl mb-3">📍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t.autoDetect}</h3>
            <p className="text-sm text-gray-600 mb-4">{t.autoDetectDesc}</p>
          </div>
          <button
            onClick={onUseLocation}
            disabled={detectingLocation}
            className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-bold text-lg hover:from-green-600 hover:to-green-700 transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {detectingLocation ? (
              <>
                <span className="animate-spin">⌛</span>
                <span>{t.detecting}</span>
              </>
            ) : (
              <>
                <span>🎯</span>
                <span>{t.useLocation}</span>
              </>
            )}
          </button>
        </div>

        {/* Option 2: Manual Selection */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200 hover:border-blue-400 transition">
          <div className="text-center mb-4">
            <div className="text-5xl mb-3">🗺️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t.manualSelect}</h3>
            <p className="text-sm text-gray-600 mb-4">{t.manualSelectDesc}</p>
          </div>
          <select
            value={selectedDistrictCode || ''}
            onChange={(e) => setSelectedDistrictCode(e.target.value || null)}
            className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg text-lg font-medium focus:ring-4 focus:ring-blue-200 focus:border-blue-500 focus:outline-none transition bg-white hover:border-blue-400 cursor-pointer"
          >
            <option value="" className="text-gray-500">{t.chooseDistrict}</option>
            {districts.map((d) => (
              <option key={d.id} value={d.districtCode} className="py-2">
                {d.districtName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Info Display */}
      {(selectedStateCode || selectedDistrictCode || selectedFinYear) && (
        <div className="bg-white rounded-xl shadow-md p-6 border-2 border-green-200">
          <h3 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
            <span className="text-2xl">✔️</span>
            {t.currentSelection}
          </h3>
          <div className="flex flex-wrap gap-3">
            {selectedStateCode && (
              <div className="bg-purple-100 border-2 border-purple-300 rounded-lg px-4 py-2">
                <span className="text-purple-700 font-semibold text-sm">{t.selectState}: </span>
                <span className="text-purple-900 font-bold">
                  {states.find(s => s.stateCode === selectedStateCode)?.stateName}
                </span>
              </div>
            )}
            {selectedDistrictCode && (
              <div className="bg-blue-100 border-2 border-blue-300 rounded-lg px-4 py-2">
                <span className="text-blue-700 font-semibold text-sm">{t.selectDistrict}: </span>
                <span className="text-blue-900 font-bold">
                  {districts.find(d => d.districtCode === selectedDistrictCode)?.districtName}
                </span>
              </div>
            )}
            {selectedFinYear && (
              <div className="bg-orange-100 border-2 border-orange-300 rounded-lg px-4 py-2">
                <span className="text-orange-700 font-semibold text-sm">{t.selectFinYear}: </span>
                <span className="text-orange-900 font-bold">
                  {selectedFinYear}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
