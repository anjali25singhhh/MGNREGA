'use client';

import { useStore } from '@/lib/store';
import { translations } from '@/lib/translations';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Charts() {
  const { lang, districtRecords } = useStore();
  const t = translations[lang];

  if (!districtRecords.length) return null;

  // Reverse to show oldest to newest
  const data = [...districtRecords].reverse().map((r) => ({
    period: `${r.finYear} ${r.month}`,
    households: r.totalHouseholdsWorked || 0,
    individuals: r.totalIndividualsWorked || 0,
    wage: r.averageWageRatePerDayPerPerson || 0,
    expenditure: r.totalExp || 0,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 space-y-10">
      <div className="flex items-center gap-4 border-b-2 border-gray-200 pb-4">
        <span className="text-5xl">📈</span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">{t.trendOverTime}</h2>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md border border-blue-200">
        <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center gap-2">
          <span className="text-3xl">🏠</span>
          {t.totalHouseholdsWorked}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="households" stroke="#1e40af" strokeWidth={2} name={t.totalHouseholdsWorked} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 shadow-md border border-green-200">
        <h3 className="text-2xl font-bold mb-6 text-green-800 flex items-center gap-2">
          <span className="text-3xl">👷</span>
          {t.totalIndividualsWorked}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="individuals" stroke="#059669" strokeWidth={2} name={t.totalIndividualsWorked} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-6 shadow-md border border-yellow-200">
        <h3 className="text-2xl font-bold mb-6 text-yellow-800 flex items-center gap-2">
          <span className="text-3xl">💰</span>
          {t.averageWage}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="wage" stroke="#dc2626" strokeWidth={2} name={t.averageWage} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-6 shadow-md border border-orange-200">
        <h3 className="text-2xl font-bold mb-6 text-orange-800 flex items-center gap-2">
          <span className="text-3xl">💵</span>
          {t.totalExpenditure}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="expenditure" stroke="#f59e0b" strokeWidth={2} name={t.totalExpenditure} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
