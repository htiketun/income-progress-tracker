import React from 'react';
import { EarningEntry, GoalData, Calculations } from '../utils/calculations';

interface ChartsProps {
  earnings: EarningEntry[];
  goal: GoalData;
  calculations: Calculations;
  progress: any;
}

export default function Charts({ earnings, goal, calculations, progress }: ChartsProps) {
  // Group earnings by month
  const monthlyData = Array.from({ length: goal.months }, (_, i) => {
    const monthStart = new Date(goal.startDate);
    monthStart.setMonth(monthStart.getMonth() + i);
    const monthEnd = new Date(monthStart);
    monthEnd.setMonth(monthEnd.getMonth() + 1);

    const monthEarnings = earnings.filter(e => {
      const date = new Date(e.date);
      return date >= monthStart && date < monthEnd;
    }).reduce((sum, e) => sum + e.amount, 0);

    return {
      month: monthStart.toLocaleDateString('en', { month: 'short' }),
      earned: monthEarnings,
      target: calculations.monthly
    };
  });

  const maxValue = Math.max(...monthlyData.map(m => Math.max(m.earned, m.target)));

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Monthly Progress</h3>
      <div className="space-y-4">
        {monthlyData.map((month, index) => {
          const earnedPercent = (month.earned / maxValue) * 100;
          const targetPercent = (month.target / maxValue) * 100;

          return (
            <div key={index}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">{month.month}</span>
                <span className="text-gray-600">
                  {month.earned.toLocaleString()} / {month.target.toLocaleString()}
                </span>
              </div>
              <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                <div
                  className="absolute h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg transition-all duration-500"
                  style={{ width: `${earnedPercent}%` }}
                />
                <div
                  className="absolute h-1 bg-red-400 top-1/2 transform -translate-y-1/2"
                  style={{ left: `${targetPercent}%`, width: '2px' }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded"></div>
          <span className="text-gray-600">Earned</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-red-400"></div>
          <span className="text-gray-600">Target</span>
        </div>
      </div>
    </div>
  );
}
