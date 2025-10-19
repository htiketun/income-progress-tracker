export interface GoalData {
  amount: number;
  months: number;
  daysPerWeek: number;
  hoursPerDay: number;
  currency: string;
  startDate: string;
}

export interface Calculations {
  monthly: number;
  daily: number;
  hourly: number;
  totalWorkingDays: number;
}

export interface EarningEntry {
  id: string;
  date: string;
  amount: number;
  notes?: string;
}

export function calculateTargets(goal: GoalData): Calculations {
  const monthly = goal.amount / goal.months;
  const weeksPerMonth = 4.33;
  const workingDaysPerMonth = goal.daysPerWeek * weeksPerMonth;
  const totalWorkingDays = workingDaysPerMonth * goal.months;
  const daily = goal.amount / totalWorkingDays;
  const hourly = daily / goal.hoursPerDay;

  return {
    monthly: Math.round(monthly),
    daily: Math.round(daily),
    hourly: Math.round(hourly),
    totalWorkingDays: Math.round(totalWorkingDays)
  };
}

export function calculateProgress(earnings: EarningEntry[], goal: GoalData) {
  const totalEarned = earnings.reduce((sum, e) => sum + e.amount, 0);
  const percentage = (totalEarned / goal.amount) * 100;
  const targets = calculateTargets(goal);
  
  const daysSinceStart = Math.floor(
    (new Date().getTime() - new Date(goal.startDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  
  const expectedEarnings = targets.daily * daysSinceStart;
  const daysAhead = Math.round((totalEarned - expectedEarnings) / targets.daily);

  return {
    totalEarned,
    percentage: Math.min(percentage, 100),
    remaining: goal.amount - totalEarned,
    daysAhead,
    expectedEarnings,
    projectedTotal: daysSinceStart > 0 ? (totalEarned / daysSinceStart) * targets.totalWorkingDays : 0
  };
}
