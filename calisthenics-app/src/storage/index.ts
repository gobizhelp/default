import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  UserProfile,
  AssessmentResult,
  WorkoutPlan,
  WorkoutLog,
  PersonalRecord,
} from '../types';

const KEYS = {
  USER_PROFILE: 'user_profile',
  ASSESSMENT_RESULT: 'assessment_result',
  WORKOUT_PLAN: 'workout_plan',
  WORKOUT_LOGS: 'workout_logs',
  PERSONAL_RECORDS: 'personal_records',
  EXERCISE_SEED_IMPORTED: 'exercise_seed_imported',
};

// User Profile
export async function saveUserProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
}

export async function getUserProfile(): Promise<UserProfile | null> {
  const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
  return data ? JSON.parse(data) : null;
}

// Assessment Result
export async function saveAssessmentResult(result: AssessmentResult): Promise<void> {
  await AsyncStorage.setItem(KEYS.ASSESSMENT_RESULT, JSON.stringify(result));
}

export async function getAssessmentResult(): Promise<AssessmentResult | null> {
  const data = await AsyncStorage.getItem(KEYS.ASSESSMENT_RESULT);
  return data ? JSON.parse(data) : null;
}

// Workout Plan
export async function saveWorkoutPlan(plan: WorkoutPlan): Promise<void> {
  await AsyncStorage.setItem(KEYS.WORKOUT_PLAN, JSON.stringify(plan));
}

export async function getWorkoutPlan(): Promise<WorkoutPlan | null> {
  const data = await AsyncStorage.getItem(KEYS.WORKOUT_PLAN);
  return data ? JSON.parse(data) : null;
}

// Workout Logs
export async function saveWorkoutLog(log: WorkoutLog): Promise<void> {
  const logs = await getWorkoutLogs();
  const existingIndex = logs.findIndex(l => l.id === log.id);

  if (existingIndex >= 0) {
    logs[existingIndex] = log;
  } else {
    logs.push(log);
  }

  await AsyncStorage.setItem(KEYS.WORKOUT_LOGS, JSON.stringify(logs));
}

export async function getWorkoutLogs(): Promise<WorkoutLog[]> {
  const data = await AsyncStorage.getItem(KEYS.WORKOUT_LOGS);
  return data ? JSON.parse(data) : [];
}

export async function getWorkoutLogsByDateRange(startDate: string, endDate: string): Promise<WorkoutLog[]> {
  const logs = await getWorkoutLogs();
  return logs.filter(log => log.date >= startDate && log.date <= endDate);
}

// Personal Records
export async function savePersonalRecords(records: PersonalRecord[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.PERSONAL_RECORDS, JSON.stringify(records));
}

export async function getPersonalRecords(): Promise<PersonalRecord[]> {
  const data = await AsyncStorage.getItem(KEYS.PERSONAL_RECORDS);
  return data ? JSON.parse(data) : [];
}

export async function updatePersonalRecord(record: PersonalRecord): Promise<void> {
  const records = await getPersonalRecords();
  const existingIndex = records.findIndex(
    r => r.exerciseId === record.exerciseId && r.type === record.type
  );

  if (existingIndex >= 0) {
    if (record.value > records[existingIndex].value) {
      records[existingIndex] = record;
    }
  } else {
    records.push(record);
  }

  await savePersonalRecords(records);
}

// Exercise Seed Import Flag
export async function setExerciseSeedImported(): Promise<void> {
  await AsyncStorage.setItem(KEYS.EXERCISE_SEED_IMPORTED, 'true');
}

export async function isExerciseSeedImported(): Promise<boolean> {
  const data = await AsyncStorage.getItem(KEYS.EXERCISE_SEED_IMPORTED);
  return data === 'true';
}

// Export all data
export async function exportAllData(): Promise<string> {
  const data = {
    userProfile: await getUserProfile(),
    assessmentResult: await getAssessmentResult(),
    workoutPlan: await getWorkoutPlan(),
    workoutLogs: await getWorkoutLogs(),
    personalRecords: await getPersonalRecords(),
  };
  return JSON.stringify(data, null, 2);
}

// Import all data
export async function importAllData(jsonData: string): Promise<void> {
  try {
    const data = JSON.parse(jsonData);

    if (data.userProfile) {
      await saveUserProfile(data.userProfile);
    }
    if (data.assessmentResult) {
      await saveAssessmentResult(data.assessmentResult);
    }
    if (data.workoutPlan) {
      await saveWorkoutPlan(data.workoutPlan);
    }
    if (data.workoutLogs && Array.isArray(data.workoutLogs)) {
      await AsyncStorage.setItem(KEYS.WORKOUT_LOGS, JSON.stringify(data.workoutLogs));
    }
    if (data.personalRecords && Array.isArray(data.personalRecords)) {
      await savePersonalRecords(data.personalRecords);
    }
  } catch (error) {
    throw new Error('Invalid import data format');
  }
}

// Clear all data
export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove([
    KEYS.USER_PROFILE,
    KEYS.ASSESSMENT_RESULT,
    KEYS.WORKOUT_PLAN,
    KEYS.WORKOUT_LOGS,
    KEYS.PERSONAL_RECORDS,
    KEYS.EXERCISE_SEED_IMPORTED,
  ]);
}
