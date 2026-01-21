export type Goal = 'strength' | 'hypertrophy' | 'skill' | 'general';
export type Level = 'novice' | 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type MovementPattern = 'push' | 'pull' | 'legs' | 'core' | 'skill';
export type ExerciseType = 'reps' | 'holds';
export type Equipment = 'none' | 'pull-up-bar' | 'rings' | 'weights';

export interface UserProfile {
  id: string;
  goal: Goal;
  selfReportedLevel: Level;
  daysPerWeek: number;
  equipment: Equipment[];
  sessionMinutes: number;
  createdAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  movementPattern: MovementPattern;
  equipment: Equipment[];
  type: ExerciseType;
  chainId: string;
  stepIndex: number;
  cues: string[];
  defaultRepRange?: [number, number];
  defaultHoldSeconds?: [number, number];
}

export interface AssessmentItem {
  id: string;
  movementPattern: MovementPattern;
  chainId: string;
  exerciseId: string;
  target: {
    sets: number;
    reps?: number;
    holdSeconds?: number;
  };
  restSeconds: number;
}

export interface AssessmentPatternResult {
  chainId: string;
  stepIndex: number;
  notes?: string;
}

export interface AssessmentResult {
  date: string;
  selfReportedLevel: Level;
  perPattern: {
    push: AssessmentPatternResult;
    pull: AssessmentPatternResult;
    legs: AssessmentPatternResult;
    core: AssessmentPatternResult;
    skill?: AssessmentPatternResult;
  };
}

export interface PlannedExercise {
  exerciseId: string;
  sets: number;
  repRange?: [number, number];
  holdSecondsRange?: [number, number];
  restSeconds: number;
  notes?: string;
}

export interface DayPlan {
  title: string;
  focus: string;
  exercises: PlannedExercise[];
}

export interface WeekPlan {
  days: DayPlan[];
}

export interface WorkoutPlan {
  weeks: WeekPlan[];
}

export interface SetLog {
  reps?: number;
  seconds?: number;
  rpe?: number;
  notes?: string;
}

export interface ExerciseLogEntry {
  exerciseId: string;
  sets: SetLog[];
}

export interface WorkoutLog {
  id: string;
  date: string;
  dayTitle: string;
  entries: ExerciseLogEntry[];
  completed: boolean;
}

export interface PersonalRecord {
  exerciseId: string;
  type: 'max-reps' | 'max-hold';
  value: number;
  date: string;
}

export type AssessmentFeedback = 'too-easy' | 'just-right' | 'too-hard' | 'cannot-do';

export interface OnboardingData {
  goal: Goal;
  selfReportedLevel: Level;
  daysPerWeek: number;
  equipment: Equipment[];
  sessionMinutes: number;
}
