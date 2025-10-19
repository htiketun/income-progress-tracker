import React from 'react';

interface InsightsPanelProps {
  daysAhead: number;
  projectedTotal: number;
  goalAmount: number;
  dailyTarget: number;
  currency: string;
  totalEarned: number;
  daysElapsed: number;
}

export default function InsightsPanel({
  daysAhead,
  projectedTotal,
  goalAmount,
  dailyTarget,
  currency,
  totalEarned,
  daysElapsed
}: InsightsPanelProps) {
  const avgDaily = daysElapsed > 0 ? totalEarned / daysElapsed : 0;
  const requiredDaily = (goalAmount - totalEarned) / Math.max(1, 180 - daysElapsed);

  const insights = [
    {
      icon: '📊',
      title: 'Progress Status',
      value: daysAhead >= 0 ? `${Math.abs(daysAhead)} days ahead` : `${Math.abs(daysAhead)} days behind`,
      color: daysAhead >= 0 ? 'text-green-600' : 'text-red-600'
    },
    {
      icon: '🎯',
      title: 'Projected Total',
      value: `${projectedTotal.toLocaleString()} ${currency}`,
      color: projectedTotal >= goalAmount ? 'text-green-600' : 'text-amber-600'
    },
    {
      icon: '📈',
      title: 'Average Daily',
      value: `${Math.round(avgDaily).toLocaleString()} ${currency}`,
      color: avgDaily >= dailyTarget ? 'text-green-600' : 'text-amber-600'
    },
    {
      icon: '⚡',
      title: 'Required Daily',
      value: `${Math.round(requiredDaily).toLocaleString()} ${currency}`,
      color: 'text-blue-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Insights</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{insight.icon}</span>
              <div>
                <p className="text-sm text-gray-600">{insight.title}</p>
                <p className={`text-lg font-bold ${insight.color}`}>{insight.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
