import {
  Goal,
  Equipment,
  AssessmentResult,
  WorkoutPlan,
  WeekPlan,
  DayPlan,
  PlannedExercise,
  MovementPattern,
} from '../types';
import { getExerciseByChainStep, getExercisesByPattern } from '../data/exercises';

interface PlanGeneratorInput {
  goal: Goal;
  daysPerWeek: number;
  equipment: Equipment[];
  sessionMinutes: number;
  assessmentResult: AssessmentResult;
}

interface RepScheme {
  sets: number;
  repRange?: [number, number];
  holdSecondsRange?: [number, number];
  restSeconds: number;
}

// Get rep scheme based on goal
function getRepScheme(goal: Goal, isSkill: boolean = false): RepScheme {
  if (isSkill) {
    return {
      sets: 3,
      holdSecondsRange: [10, 30],
      restSeconds: 120,
    };
  }

  switch (goal) {
    case 'strength':
      return {
        sets: 4,
        repRange: [3, 6],
        restSeconds: 180,
      };
    case 'hypertrophy':
      return {
        sets: 3,
        repRange: [6, 12],
        restSeconds: 90,
      };
    case 'skill':
      return {
        sets: 3,
        repRange: [3, 6],
        restSeconds: 120,
      };
    case 'general':
    default:
      return {
        sets: 3,
        repRange: [8, 15],
        restSeconds: 60,
      };
  }
}

// Generate exercise based on assessment result
function generateExercise(
  pattern: MovementPattern,
  assessmentResult: AssessmentResult,
  goal: Goal,
  variation: number = 0
): PlannedExercise | null {
  const patternResult = assessmentResult.perPattern[pattern];
  if (!patternResult) return null;

  const adjustedStep = Math.max(0, patternResult.stepIndex + variation);
  const exercise = getExerciseByChainStep(patternResult.chainId, adjustedStep);
  if (!exercise) return null;

  const scheme = getRepScheme(goal, pattern === 'skill');

  return {
    exerciseId: exercise.id,
    sets: scheme.sets,
    repRange: exercise.type === 'reps' ? scheme.repRange : undefined,
    holdSecondsRange: exercise.type === 'holds' ? scheme.holdSecondsRange : undefined,
    restSeconds: scheme.restSeconds,
    notes: 'Increase reps/time when you can complete all sets with good form',
  };
}

// Generate 3-day split (Full Body A/B/A)
function generate3DaySplit(input: PlanGeneratorInput): DayPlan[] {
  const { goal, assessmentResult } = input;
  const days: DayPlan[] = [];

  // Day 1: Full Body A
  const day1Exercises: PlannedExercise[] = [];
  const push1 = generateExercise('push', assessmentResult, goal);
  const pull1 = generateExercise('pull', assessmentResult, goal);
  const legs1 = generateExercise('legs', assessmentResult, goal);
  const core1 = generateExercise('core', assessmentResult, goal);

  if (push1) day1Exercises.push(push1);
  if (pull1) day1Exercises.push(pull1);
  if (legs1) day1Exercises.push(legs1);
  if (core1) day1Exercises.push(core1);

  days.push({
    title: 'Full Body A',
    focus: 'Total body strength',
    exercises: day1Exercises,
  });

  // Day 2: Full Body B (use variations)
  const day2Exercises: PlannedExercise[] = [];
  const push2 = generateExercise('push', assessmentResult, goal, -1);
  const pull2 = generateExercise('pull', assessmentResult, goal, -1);
  const legs2 = generateExercise('legs', assessmentResult, goal, 1);
  const core2 = generateExercise('core', assessmentResult, goal);

  if (push2) day2Exercises.push(push2);
  if (pull2) day2Exercises.push(pull2);
  if (legs2) day2Exercises.push(legs2);
  if (core2) day2Exercises.push(core2);

  days.push({
    title: 'Full Body B',
    focus: 'Total body strength',
    exercises: day2Exercises,
  });

  // Day 3: Repeat Day 1
  days.push({
    title: 'Full Body A',
    focus: 'Total body strength',
    exercises: day1Exercises,
  });

  return days;
}

// Generate 4-day split (Upper/Lower)
function generate4DaySplit(input: PlanGeneratorInput): DayPlan[] {
  const { goal, assessmentResult } = input;
  const days: DayPlan[] = [];

  // Day 1: Upper A
  const upper1Exercises: PlannedExercise[] = [];
  const push1 = generateExercise('push', assessmentResult, goal);
  const pull1 = generateExercise('pull', assessmentResult, goal);
  const core1 = generateExercise('core', assessmentResult, goal);

  if (push1) upper1Exercises.push(push1);
  if (pull1) upper1Exercises.push(pull1);
  if (core1) upper1Exercises.push(core1);

  days.push({
    title: 'Upper Body A',
    focus: 'Push and Pull',
    exercises: upper1Exercises,
  });

  // Day 2: Lower A
  const lower1Exercises: PlannedExercise[] = [];
  const legs1 = generateExercise('legs', assessmentResult, goal);
  const legs1b = generateExercise('legs', assessmentResult, goal, -1);

  if (legs1) lower1Exercises.push(legs1);
  if (legs1b) lower1Exercises.push(legs1b);

  days.push({
    title: 'Lower Body A',
    focus: 'Legs and core',
    exercises: lower1Exercises,
  });

  // Day 3: Upper B
  const upper2Exercises: PlannedExercise[] = [];
  const push2 = generateExercise('push', assessmentResult, goal, -1);
  const pull2 = generateExercise('pull', assessmentResult, goal, 1);

  if (push2) upper2Exercises.push(push2);
  if (pull2) upper2Exercises.push(pull2);

  days.push({
    title: 'Upper Body B',
    focus: 'Push and Pull variation',
    exercises: upper2Exercises,
  });

  // Day 4: Lower B
  const lower2Exercises: PlannedExercise[] = [];
  const legs2 = generateExercise('legs', assessmentResult, goal, 1);
  const core2 = generateExercise('core', assessmentResult, goal);

  if (legs2) lower2Exercises.push(legs2);
  if (core2) lower2Exercises.push(core2);

  days.push({
    title: 'Lower Body B',
    focus: 'Legs and core',
    exercises: lower2Exercises,
  });

  return days;
}

// Generate 5-6 day split (Push/Pull/Legs)
function generate5to6DaySplit(input: PlanGeneratorInput): DayPlan[] {
  const { goal, assessmentResult, daysPerWeek } = input;
  const days: DayPlan[] = [];

  // Add skill block if goal is skill
  if (goal === 'skill' && assessmentResult.perPattern.skill) {
    const skillExercises: PlannedExercise[] = [];
    const skill1 = generateExercise('skill', assessmentResult, goal);
    if (skill1) skillExercises.push(skill1);

    days.push({
      title: 'Skill Focus',
      focus: 'Handstand and advanced skills',
      exercises: skillExercises,
    });
  }

  // Push Day
  const pushExercises: PlannedExercise[] = [];
  const push1 = generateExercise('push', assessmentResult, goal);
  const push2 = generateExercise('push', assessmentResult, goal, -1);
  const core1 = generateExercise('core', assessmentResult, goal);

  if (push1) pushExercises.push(push1);
  if (push2) pushExercises.push(push2);
  if (core1) pushExercises.push(core1);

  days.push({
    title: 'Push Day',
    focus: 'Push strength',
    exercises: pushExercises,
  });

  // Pull Day
  const pullExercises: PlannedExercise[] = [];
  const pull1 = generateExercise('pull', assessmentResult, goal);
  const pull2 = generateExercise('pull', assessmentResult, goal, 1);

  if (pull1) pullExercises.push(pull1);
  if (pull2) pullExercises.push(pull2);

  days.push({
    title: 'Pull Day',
    focus: 'Pull strength',
    exercises: pullExercises,
  });

  // Legs Day
  const legsExercises: PlannedExercise[] = [];
  const legs1 = generateExercise('legs', assessmentResult, goal);
  const legs2 = generateExercise('legs', assessmentResult, goal, -1);
  const core2 = generateExercise('core', assessmentResult, goal);

  if (legs1) legsExercises.push(legs1);
  if (legs2) legsExercises.push(legs2);
  if (core2) legsExercises.push(core2);

  days.push({
    title: 'Legs Day',
    focus: 'Lower body strength',
    exercises: legsExercises,
  });

  // If 6 days, repeat the cycle
  if (daysPerWeek === 6) {
    days.push(...days.slice(0, 3));
  }

  return days;
}

// Main plan generator
export function generateWorkoutPlan(input: PlanGeneratorInput): WorkoutPlan {
  const { daysPerWeek } = input;

  let days: DayPlan[];

  if (daysPerWeek === 3) {
    days = generate3DaySplit(input);
  } else if (daysPerWeek === 4) {
    days = generate4DaySplit(input);
  } else {
    days = generate5to6DaySplit(input);
  }

  return {
    weeks: [{ days }],
  };
}
