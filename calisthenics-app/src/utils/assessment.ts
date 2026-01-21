import {
  Level,
  AssessmentItem,
  Equipment,
  Goal,
  AssessmentFeedback,
  MovementPattern,
} from '../types';
import { EXERCISES, getExerciseByChainStep } from '../data/exercises';

interface LevelPreset {
  startStepIndex: number;
  sets: number;
  reps?: [number, number];
  holdSeconds?: [number, number];
  restSeconds: number;
}

const LEVEL_PRESETS: Record<Level, LevelPreset> = {
  novice: {
    startStepIndex: 0,
    sets: 2,
    reps: [6, 10],
    holdSeconds: [10, 15],
    restSeconds: 60,
  },
  beginner: {
    startStepIndex: 1,
    sets: 2,
    reps: [6, 12],
    holdSeconds: [15, 20],
    restSeconds: 90,
  },
  intermediate: {
    startStepIndex: 2,
    sets: 3,
    reps: [6, 10],
    holdSeconds: [20, 30],
    restSeconds: 90,
  },
  advanced: {
    startStepIndex: 3,
    sets: 3,
    reps: [4, 8],
    holdSeconds: [30, 45],
    restSeconds: 120,
  },
  expert: {
    startStepIndex: 4,
    sets: 4,
    reps: [3, 8],
    holdSeconds: [45, 60],
    restSeconds: 120,
  },
};

// Get the primary chain ID for each movement pattern based on equipment
function getPrimaryChainId(
  pattern: MovementPattern,
  equipment: Equipment[]
): string {
  const hasBar = equipment.includes('pull-up-bar');
  const hasRings = equipment.includes('rings');

  switch (pattern) {
    case 'push':
      return 'pushup';
    case 'pull':
      return hasBar || hasRings ? 'pullup' : 'row';
    case 'legs':
      return 'squat';
    case 'core':
      return 'hollow';
    case 'skill':
      return hasBar || hasRings ? 'handstand' : 'handstand';
    default:
      return 'pushup';
  }
}

// Generate assessment items based on user profile
export function generateAssessmentItems(
  level: Level,
  equipment: Equipment[],
  goal: Goal
): AssessmentItem[] {
  const preset = LEVEL_PRESETS[level];
  const patterns: MovementPattern[] = ['push', 'pull', 'legs', 'core'];

  if (goal === 'skill') {
    patterns.push('skill');
  }

  const items: AssessmentItem[] = [];

  for (const pattern of patterns) {
    const chainId = getPrimaryChainId(pattern, equipment);
    const exercise = getExerciseByChainStep(chainId, preset.startStepIndex);

    if (exercise) {
      items.push({
        id: `assess-${pattern}`,
        movementPattern: pattern,
        chainId,
        exerciseId: exercise.id,
        target: {
          sets: preset.sets,
          reps: exercise.type === 'reps' ? preset.reps![1] : undefined,
          holdSeconds: exercise.type === 'holds' ? preset.holdSeconds![1] : undefined,
        },
        restSeconds: preset.restSeconds,
      });
    }
  }

  return items;
}

// Adjust step index based on feedback
export function adjustStepIndex(
  currentStepIndex: number,
  feedback: AssessmentFeedback,
  chainId: string
): number {
  const chainExercises = EXERCISES.filter(ex => ex.chainId === chainId);
  const maxStepIndex = Math.max(...chainExercises.map(ex => ex.stepIndex));

  let newStepIndex = currentStepIndex;

  switch (feedback) {
    case 'too-easy':
      newStepIndex = Math.min(currentStepIndex + 1, maxStepIndex);
      break;
    case 'too-hard':
    case 'cannot-do':
      newStepIndex = Math.max(currentStepIndex - 1, 0);
      break;
    case 'just-right':
      newStepIndex = currentStepIndex;
      break;
  }

  return newStepIndex;
}

// Get next assessment exercise based on adjusted step
export function getNextAssessmentExercise(
  chainId: string,
  newStepIndex: number
): string | null {
  const exercise = getExerciseByChainStep(chainId, newStepIndex);
  return exercise?.id || null;
}
