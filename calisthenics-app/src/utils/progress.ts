import { WorkoutLog, PersonalRecord } from '../types';

// Calculate current streak
export function calculateStreak(logs: WorkoutLog[]): number {
  if (logs.length === 0) return 0;

  const completedLogs = logs
    .filter(log => log.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (completedLogs.length === 0) return 0;

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const log of completedLogs) {
    const logDate = new Date(log.date);
    logDate.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor(
      (currentDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === streak || (streak === 0 && daysDiff <= 1)) {
      streak++;
      currentDate = logDate;
    } else {
      break;
    }
  }

  return streak;
}

// Get total workouts completed
export function getTotalWorkouts(logs: WorkoutLog[]): number {
  return logs.filter(log => log.completed).length;
}

// Get recent logs
export function getRecentLogs(logs: WorkoutLog[], count: number = 4): WorkoutLog[] {
  return logs
    .filter(log => log.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

// Get PR summary
export function getPRSummary(records: PersonalRecord[]): PersonalRecord[] {
  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Format date
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Get today's date string
export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

// Check if workout exists for today
export function hasWorkoutToday(logs: WorkoutLog[]): boolean {
  const today = getTodayDateString();
  return logs.some(log => log.date.startsWith(today));
}

// Get week start date
export function getWeekStartDate(): Date {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day;
  return new Date(now.setDate(diff));
}

// Get workouts this week
export function getWorkoutsThisWeek(logs: WorkoutLog[]): number {
  const weekStart = getWeekStartDate();
  return logs.filter(log => {
    const logDate = new Date(log.date);
    return logDate >= weekStart && log.completed;
  }).length;
}
