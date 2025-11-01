'use client';

import { useStore } from '@/lib/store';
import { translations } from '@/lib/translations';
import MetricTile from './MetricTile';

export default function Dashboard() {
  const { lang, districtRecords } = useStore();
  const t = translations[lang];

  if (!districtRecords.length)
    return (
      <div className="bg-yellow-50 border-2 border-yellow-200 text-yellow-900 rounded-xl p-6 text-center">
        <div className="text-5xl mb-3">ℹ️</div>
        <div className="text-xl font-semibold">
          {t?.getStarted || 'Select a district and year to see data.'}
        </div>
        <div className="text-sm mt-2">{lang === 'hi' ? 'आपकी चयन के लिए डेटा उपलब्ध नहीं है। कोई अन्य जिला/वर्ष चुनें।' : 'No data available for your selection. Try another district/year.'}</div>
      </div>
    );

  // Use latest record
  const latest = districtRecords[0];

  const metrics = [
    { label: t.totalHouseholdsWorked, value: latest.totalHouseholdsWorked, explain: t.explainHouseholdsWorked, icon: '🏠' },
    { label: t.totalIndividualsWorked, value: latest.totalIndividualsWorked, explain: t.explainIndividualsWorked, icon: '👷' },
    { label: t.averageWage, value: latest.averageWageRatePerDayPerPerson?.toFixed(2), explain: t.explainAverageWage, icon: '💰' },
    { label: t.averageDays, value: latest.averageDaysOfEmploymentProvidedPerHousehold, explain: t.explainAverageDays, icon: '📅' },
    { label: t.activeJobCards, value: latest.totalNoOfActiveJobCards, explain: t.explainActiveJobCards, icon: '📇' },
    { label: t.activeWorkers, value: latest.totalNoOfActiveWorkers, explain: t.explainActiveWorkers, icon: '👥' },
    { label: t.completedWorks, value: latest.numberOfCompletedWorks, explain: t.explainCompletedWorks, icon: '✅' },
    { label: t.ongoingWorks, value: latest.numberOfOngoingWorks, explain: t.explainOngoingWorks, icon: '🚧' },
    { label: t.totalExpenditure, value: latest.totalExp?.toFixed(2), explain: t.explainTotalExpenditure, icon: '💵' },
    { label: t.womenPersondays, value: latest.womenPersondays, explain: t.explainWomenPersondays, icon: '👩' },
    { label: t.scPersondays, value: latest.scPersondays, explain: t.explainSCPersondays, icon: '📊' },
    { label: t.stPersondays, value: latest.stPersondays, explain: t.explainSTPersondays, icon: '📊' },
    { label: t.differentlyAbled, value: latest.differentlyAbledPersonsWorked, explain: t.explainDifferentlyAbled, icon: '♿' },
    { label: t.households100Days, value: latest.totalNoOfHHsCompleted100DaysOfWageEmployment, explain: t.explainHouseholds100Days, icon: '🎯' },
    { label: t.paymentsIn15Days, value: latest.percentagePaymentsGeneratedWithin15Days?.toFixed(2), explain: t.explainPaymentsIn15Days, icon: '⏱️' },
    { label: t.nrmExpenditure, value: latest.percentOfNRMExpenditure, explain: t.explainNRMExpenditure, icon: '🌲' },
    { label: t.agriExpenditure, value: latest.percentOfExpenditureOnAgricultureAlliedWorks, explain: t.explainAgriExpenditure, icon: '🌾' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-2">
              {latest.districtCode}
            </h2>
            <p className="text-xl font-medium text-blue-100">
              {latest.finYear} - {latest.month}
            </p>
            <p className="text-sm text-blue-200 mt-2">
              {lang === 'hi' ? 'अंतिम अपडेट: ' : 'Last Updated: '}
              {new Date(latest.updatedAt).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          <div className="text-6xl">📊</div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {metrics.map((m, idx) => (
          <MetricTile key={idx} {...m} />
        ))}
      </div>
    </div>
  );
}
