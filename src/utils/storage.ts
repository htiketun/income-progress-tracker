import { GoalData, EarningEntry } from './calculations';

const GOAL_KEY = 'incomeGoal';
const EARNINGS_KEY = 'earnings';

export function saveGoal(goal: GoalData): void {
  localStorage.setItem(GOAL_KEY, JSON.stringify(goal));
}

export function loadGoal(): GoalData | null {
  const data = localStorage.getItem(GOAL_KEY);
  return data ? JSON.parse(data) : null;
}

export function saveEarnings(earnings: EarningEntry[]): void {
  localStorage.setItem(EARNINGS_KEY, JSON.stringify(earnings));
}

export function loadEarnings(): EarningEntry[] {
  const data = localStorage.getItem(EARNINGS_KEY);
  return data ? JSON.parse(data) : [];
}

export function exportData() {
  const goal = loadGoal();
  const earnings = loadEarnings();
  const data = { goal, earnings };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `income-tracker-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importData(file: File, callback: () => void) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target?.result as string);
      if (data.goal) saveGoal(data.goal);
      if (data.earnings) saveEarnings(data.earnings);
      callback();
    } catch (error) {
      alert('Invalid file format');
    }
  };
  reader.readAsText(file);
}
