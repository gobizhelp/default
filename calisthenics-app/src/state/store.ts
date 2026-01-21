import { create } from 'zustand';
import {
  UserProfile,
  AssessmentResult,
  WorkoutPlan,
  WorkoutLog,
  PersonalRecord,
  OnboardingData,
} from '../types';
import { EXERCISES } from '../data/exercises';
import * as storage from '../storage';

interface AppState {
  // Data
  userProfile: UserProfile | null;
  assessmentResult: AssessmentResult | null;
  workoutPlan: WorkoutPlan | null;
  workoutLogs: WorkoutLog[];
  personalRecords: PersonalRecord[];
  exercises: typeof EXERCISES;

  // Loading states
  isLoading: boolean;
  isInitialized: boolean;

  // Actions
  initializeApp: () => Promise<void>;
  saveOnboarding: (data: OnboardingData) => Promise<void>;
  saveAssessment: (result: AssessmentResult) => Promise<void>;
  savePlan: (plan: WorkoutPlan) => Promise<void>;
  saveLog: (log: WorkoutLog) => Promise<void>;
  updatePRs: (log: WorkoutLog) => Promise<void>;
  loadLogs: () => Promise<void>;
  loadPRs: () => Promise<void>;
  exportData: () => Promise<string>;
  importData: (jsonData: string) => Promise<void>;
  resetData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  userProfile: null,
  assessmentResult: null,
  workoutPlan: null,
  workoutLogs: [],
  personalRecords: [],
  exercises: EXERCISES,
  isLoading: false,
  isInitialized: false,

  // Initialize app - load all data from storage
  initializeApp: async () => {
    set({ isLoading: true });
    try {
      const [userProfile, assessmentResult, workoutPlan, workoutLogs, personalRecords] =
        await Promise.all([
          storage.getUserProfile(),
          storage.getAssessmentResult(),
          storage.getWorkoutPlan(),
          storage.getWorkoutLogs(),
          storage.getPersonalRecords(),
        ]);

      set({
        userProfile,
        assessmentResult,
        workoutPlan,
        workoutLogs,
        personalRecords,
        isInitialized: true,
        isLoading: false,
      });

      // Mark exercises as imported
      await storage.setExerciseSeedImported();
    } catch (error) {
      console.error('Failed to initialize app:', error);
      set({ isLoading: false, isInitialized: true });
    }
  },

  // Save onboarding data
  saveOnboarding: async (data: OnboardingData) => {
    const profile: UserProfile = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
    };

    await storage.saveUserProfile(profile);
    set({ userProfile: profile });
  },

  // Save assessment result
  saveAssessment: async (result: AssessmentResult) => {
    await storage.saveAssessmentResult(result);
    set({ assessmentResult: result });
  },

  // Save workout plan
  savePlan: async (plan: WorkoutPlan) => {
    await storage.saveWorkoutPlan(plan);
    set({ workoutPlan: plan });
  },

  // Save workout log
  saveLog: async (log: WorkoutLog) => {
    await storage.saveWorkoutLog(log);
    const workoutLogs = await storage.getWorkoutLogs();
    set({ workoutLogs });

    // Update PRs
    await get().updatePRs(log);
  },

  // Update personal records based on workout log
  updatePRs: async (log: WorkoutLog) => {
    const newRecords: PersonalRecord[] = [];

    for (const entry of log.entries) {
      const exercise = EXERCISES.find(ex => ex.id === entry.exerciseId);
      if (!exercise) continue;

      if (exercise.type === 'reps') {
        const maxReps = Math.max(...entry.sets.map(s => s.reps || 0));
        if (maxReps > 0) {
          newRecords.push({
            exerciseId: exercise.id,
            type: 'max-reps',
            value: maxReps,
            date: log.date,
          });
        }
      } else if (exercise.type === 'holds') {
        const maxHold = Math.max(...entry.sets.map(s => s.seconds || 0));
        if (maxHold > 0) {
          newRecords.push({
            exerciseId: exercise.id,
            type: 'max-hold',
            value: maxHold,
            date: log.date,
          });
        }
      }
    }

    for (const record of newRecords) {
      await storage.updatePersonalRecord(record);
    }

    const personalRecords = await storage.getPersonalRecords();
    set({ personalRecords });
  },

  // Load workout logs
  loadLogs: async () => {
    const workoutLogs = await storage.getWorkoutLogs();
    set({ workoutLogs });
  },

  // Load personal records
  loadPRs: async () => {
    const personalRecords = await storage.getPersonalRecords();
    set({ personalRecords });
  },

  // Export all data
  exportData: async () => {
    return await storage.exportAllData();
  },

  // Import all data
  importData: async (jsonData: string) => {
    await storage.importAllData(jsonData);
    await get().initializeApp();
  },

  // Reset all data
  resetData: async () => {
    await storage.clearAllData();
    set({
      userProfile: null,
      assessmentResult: null,
      workoutPlan: null,
      workoutLogs: [],
      personalRecords: [],
    });
  },
}));
