'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { translations } from '@/lib/translations';
import { fetchStates, fetchDistricts, fetchFinancialYears, fetchDistrictData, reverseGeocode } from '@/lib/api';
import { registerServiceWorker } from '@/lib/registerSW';
import Header from '@/components/Header';
import DistrictSelector from '@/components/DistrictSelector';
import Dashboard from '@/components/Dashboard';
import Charts from '@/components/Charts';
import OnboardingModal from '@/components/OnboardingModal';

export default function Home() {
  const {
    lang,
    states,
    setStates,
    selectedStateCode,
    setSelectedStateCode,
    districts,
    setDistricts,
    selectedDistrictCode,
    setSelectedDistrictCode,
    financialYears,
    setFinancialYears,
    selectedFinYear,
    setSelectedFinYear,
    setDistrictRecords,
  } = useStore();
  const t = translations[lang];
  const [loading, setLoading] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);

  // Register service worker
  useEffect(() => {
    registerServiceWorker();
  }, []);

  // Fetch states and financial years on mount
  useEffect(() => {
    (async () => {
      try {
        const [statesData, yearsData] = await Promise.all([
          fetchStates(),
          fetchFinancialYears(),
        ]);
        setStates(statesData);
        setFinancialYears(yearsData);
        // Auto-select Madhya Pradesh if available
        const mpState = statesData.find((s: any) => s.stateName === 'MADHYA PRADESH');
        if (mpState) {
          setSelectedStateCode(mpState.stateCode);
        }
      } catch (error) {
        console.error('Failed to fetch initial data:', error);
      }
    })();
  }, [setStates, setFinancialYears, setSelectedStateCode]);

  // Fetch districts when state changes
  useEffect(() => {
    if (!selectedStateCode) {
      setDistricts([]);
      return;
    }
    (async () => {
      try {
        const data = await fetchDistricts(selectedStateCode);
        setDistricts(data);
        // Auto-select first district if none selected
        if (!selectedDistrictCode && data.length > 0) {
          setSelectedDistrictCode(data[0].districtCode);
        }
      } catch (error) {
        console.error('Failed to fetch districts:', error);
      }
    })();
  }, [selectedStateCode, setDistricts, selectedDistrictCode, setSelectedDistrictCode]);

  // Fetch district data when selected or year changes
  useEffect(() => {
    if (!selectedDistrictCode) {
      setDistrictRecords([]);
      return;
    }
    (async () => {
      setLoading(true);
      try {
        const data = await fetchDistrictData(selectedDistrictCode, selectedFinYear || undefined);
        setDistrictRecords(data);
      } catch (error) {
        console.error('Failed to fetch district data:', error);
      } finally {
        setLoading(false);
      }
    })();
  }, [selectedDistrictCode, selectedFinYear, setDistrictRecords]);

  const handleUseLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported');
      return;
    }
    setDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const result = await reverseGeocode(latitude, longitude);
          if (result.district) {
            // Try to find matching district
            const match = districts.find(
              (d) => d.districtName.toLowerCase() === result.district.toLowerCase()
            );
            if (match) {
              setSelectedDistrictCode(match.districtCode);
            } else {
              alert(`District detected: ${result.district}. Please select manually.`);
            }
          } else {
            alert('Unable to detect district. Please select manually.');
          }
        } catch (error) {
          console.error('Geocode error:', error);
          alert('Failed to detect location. Please select manually.');
        } finally {
          setDetectingLocation(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert('Failed to get location. Please select manually.');
        setDetectingLocation(false);
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <OnboardingModal />
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        <DistrictSelector
          onUseLocation={handleUseLocation}
          detectingLocation={detectingLocation}
        />
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin text-6xl mb-4">⌛</div>
            <div className="text-gray-700 text-2xl font-semibold">{t.detecting}</div>
          </div>
        )}
        {selectedDistrictCode && !loading && (
          <div className="space-y-10 animate-fade-in">
            <Dashboard />
            <Charts />
          </div>
        )}
        {!selectedDistrictCode && !loading && (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">📍</div>
            <h3 className="text-3xl font-bold text-gray-700 mb-3">{t.welcomeMessage}</h3>
            <p className="text-xl text-gray-600">{t.getStarted}</p>
          </div>
        )}
      </main>
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg font-medium mb-2">{t.appTitle}</p>
          <p className="text-gray-400">{t.footerText}</p>
        </div>
      </footer>
    </div>
  );
}
