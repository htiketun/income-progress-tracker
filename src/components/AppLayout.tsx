import React, { useState, useEffect } from 'react';
import {
    GoalData,
    EarningEntry,
    calculateTargets,
    calculateProgress,
} from '../utils/calculations';
import {
    saveGoal,
    loadGoal,
    saveEarnings,
    loadEarnings,
    exportData,
} from '../utils/storage';
import GoalSetup from './GoalSetup';
import ProgressRing from './ProgressRing';
import StatCard from './StatCard';
import DailyLogger from './DailyLogger';
import InsightsPanel from './InsightsPanel';
import HistoryTable from './HistoryTable';
import Charts from './Charts';

export default function AppLayout() {
    const [goal, setGoal] = useState<GoalData | null>(null);
    const [earnings, setEarnings] = useState<EarningEntry[]>([]);
    const [showSetup, setShowSetup] = useState(false);

    useEffect(() => {
        const savedGoal = loadGoal();
        const savedEarnings = loadEarnings();
        setGoal(savedGoal);
        setEarnings(savedEarnings);
    }, []);

    const handleSaveGoal = (newGoal: GoalData) => {
        setGoal(newGoal);
        saveGoal(newGoal);
        setShowSetup(false);
    };

    const handleAddEarning = (entry: Omit<EarningEntry, 'id'>) => {
        const newEntry = { ...entry, id: Date.now().toString() };
        const updated = [...earnings, newEntry];
        setEarnings(updated);
        saveEarnings(updated);
    };

    const handleDeleteEarning = (id: string) => {
        const updated = earnings.filter((e) => e.id !== id);
        setEarnings(updated);
        saveEarnings(updated);
    };

    const handleEditEarning = (id: string, amount: number, notes: string) => {
        const updated = earnings.map((e) =>
            e.id === id ? { ...e, amount, notes } : e,
        );
        setEarnings(updated);
        saveEarnings(updated);
    };

    if (!goal || showSetup) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4">
                <GoalSetup onSave={handleSaveGoal} initialData={goal} />
            </div>
        );
    }

    const calculations = calculateTargets(goal);
    const progress = calculateProgress(earnings, goal);
    const daysElapsed = Math.floor(
        (Date.now() - new Date(goal.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            {/* Hero Section */}
            <div
                className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 px-4 overflow-visible"
                style={{
                    backgroundImage:
                        'url(https://d64gsuwffb70l.cloudfront.net/68f4a093bd4065eb3e99b708_1760862398597_000e1224.webp)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-purple-900/90"></div>
                <div className="relative max-w-7xl mx-auto">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-2">
                                Income Goal Tracker
                            </h1>
                            <p className="text-indigo-200">
                                Track your progress to financial success
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setShowSetup(true)}
                                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                            >
                                ⚙️ Settings
                            </button>
                            <button
                                onClick={exportData}
                                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                            >
                                📥 Export
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                        <ProgressRing
                            percentage={progress.percentage}
                            size={220}
                            strokeWidth={16}
                        />
                        <div className="text-center md:text-left">
                            <p className="text-5xl font-bold mb-2">
                                {progress.totalEarned.toLocaleString()}{' '}
                                {goal.currency}
                            </p>
                            <p className="text-xl text-indigo-200 mb-4">
                                of {goal.amount.toLocaleString()}{' '}
                                {goal.currency}
                            </p>
                            <p className="text-lg">
                                {progress.remaining > 0
                                    ? `${progress.remaining.toLocaleString()} ${
                                          goal.currency
                                      } remaining`
                                    : '🎉 Goal achieved!'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="relative max-w-7xl mx-auto px-4 -mt-16 mb-8 overflow-visible">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Monthly Target"
                        value={`${calculations.monthly.toLocaleString()} ${
                            goal.currency
                        }`}
                        icon="📅"
                        color="indigo"
                    />
                    <StatCard
                        title="Daily Target"
                        value={`${calculations.daily.toLocaleString()} ${
                            goal.currency
                        }`}
                        icon="📆"
                        color="blue"
                    />
                    <StatCard
                        title="Hourly Target"
                        value={`${calculations.hourly.toLocaleString()} ${
                            goal.currency
                        }`}
                        icon="⏰"
                        color="amber"
                    />
                    <StatCard
                        title="Days Elapsed"
                        value={daysElapsed}
                        subtitle={`of ${calculations.totalWorkingDays} working days`}
                        icon="📊"
                        color="green"
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 pb-24 space-y-8">
                <InsightsPanel
                    daysAhead={progress.daysAhead}
                    projectedTotal={progress.projectedTotal}
                    goalAmount={goal.amount}
                    dailyTarget={calculations.daily}
                    currency={goal.currency}
                    totalEarned={progress.totalEarned}
                    daysElapsed={daysElapsed}
                />

                <Charts
                    earnings={earnings}
                    goal={goal}
                    calculations={calculations}
                    progress={progress}
                />

                <HistoryTable
                    earnings={earnings}
                    currency={goal.currency}
                    onDelete={handleDeleteEarning}
                    onEdit={handleEditEarning}
                />
            </div>

            <DailyLogger onAdd={handleAddEarning} currency={goal.currency} />
        </div>
    );
}
