import { Exercise, MovementPattern } from '../types';

export const EXERCISES: Exercise[] = [
  // PUSH CHAIN: Push-ups
  {
    id: 'pushup-1',
    name: 'Wall Push-up',
    movementPattern: 'push',
    equipment: ['none'],
    type: 'reps',
    chainId: 'pushup',
    stepIndex: 0,
    cues: [
      'Stand arm\'s length from wall',
      'Place hands shoulder-width apart',
      'Keep body straight',
      'Lower chest to wall, then push back'
    ],
    defaultRepRange: [8, 15]
  },
  {
    id: 'pushup-2',
    name: 'Incline Push-up',
    movementPattern: 'push',
    equipment: ['none'],
    type: 'reps',
    chainId: 'pushup',
    stepIndex: 1,
    cues: [
      'Hands on elevated surface (bench, table)',
      'Body straight from head to heels',
      'Lower chest to surface',
      'Push back up with control'
    ],
    defaultRepRange: [6, 12]
  },
  {
    id: 'pushup-3',
    name: 'Knee Push-up',
    movementPattern: 'push',
    equipment: ['none'],
    type: 'reps',
    chainId: 'pushup',
    stepIndex: 2,
    cues: [
      'Start on knees, hands shoulder-width',
      'Body straight from knees to head',
      'Lower chest to ground',
      'Push back up'
    ],
    defaultRepRange: [6, 12]
  },
  {
    id: 'pushup-4',
    name: 'Standard Push-up',
    movementPattern: 'push',
    equipment: ['none'],
    type: 'reps',
    chainId: 'pushup',
    stepIndex: 3,
    cues: [
      'Plank position, hands shoulder-width',
      'Core tight, body straight',
      'Lower until chest nearly touches ground',
      'Push back to start'
    ],
    defaultRepRange: [5, 10]
  },
  {
    id: 'pushup-5',
    name: 'Decline Push-up',
    movementPattern: 'push',
    equipment: ['none'],
    type: 'reps',
    chainId: 'pushup',
    stepIndex: 4,
    cues: [
      'Feet elevated on surface',
      'Hands on ground, shoulder-width',
      'Lower chest to ground',
      'Maintain straight body line'
    ],
    defaultRepRange: [4, 8]
  },
  {
    id: 'pushup-6',
    name: 'Ring Push-up',
    movementPattern: 'push',
    equipment: ['rings'],
    type: 'reps',
    chainId: 'pushup',
    stepIndex: 5,
    cues: [
      'Hands in rings at chest height',
      'Control the instability',
      'Lower with rings turning out slightly',
      'Press back up'
    ],
    defaultRepRange: [3, 8]
  },

  // PUSH CHAIN: Dips
  {
    id: 'dip-1',
    name: 'Bench Dip',
    movementPattern: 'push',
    equipment: ['none'],
    type: 'reps',
    chainId: 'dip',
    stepIndex: 0,
    cues: [
      'Hands on bench behind you',
      'Feet on ground, legs extended',
      'Lower until upper arms parallel to ground',
      'Push back up'
    ],
    defaultRepRange: [6, 12]
  },
  {
    id: 'dip-2',
    name: 'Parallel Bar Dip',
    movementPattern: 'push',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'dip',
    stepIndex: 1,
    cues: [
      'Support yourself on parallel bars',
      'Lean slightly forward',
      'Lower until upper arms parallel',
      'Press back up'
    ],
    defaultRepRange: [4, 8]
  },
  {
    id: 'dip-3',
    name: 'Ring Dip',
    movementPattern: 'push',
    equipment: ['rings'],
    type: 'reps',
    chainId: 'dip',
    stepIndex: 2,
    cues: [
      'Support in rings, arms locked',
      'Control the instability',
      'Lower with control',
      'Press back up, turn rings out at top'
    ],
    defaultRepRange: [3, 6]
  },

  // PULL CHAIN: Rows
  {
    id: 'row-1',
    name: 'Towel Row',
    movementPattern: 'pull',
    equipment: ['none'],
    type: 'reps',
    chainId: 'row',
    stepIndex: 0,
    cues: [
      'Loop towel around sturdy post',
      'Lean back, arms extended',
      'Pull chest to hands',
      'Control the descent'
    ],
    defaultRepRange: [8, 15]
  },
  {
    id: 'row-2',
    name: 'Table Row',
    movementPattern: 'pull',
    equipment: ['none'],
    type: 'reps',
    chainId: 'row',
    stepIndex: 1,
    cues: [
      'Under sturdy table, hands gripping edge',
      'Body straight, heels on ground',
      'Pull chest to table',
      'Lower with control'
    ],
    defaultRepRange: [6, 12]
  },
  {
    id: 'row-3',
    name: 'Ring Row',
    movementPattern: 'pull',
    equipment: ['rings'],
    type: 'reps',
    chainId: 'row',
    stepIndex: 2,
    cues: [
      'Rings at chest height',
      'Lean back, body straight',
      'Pull chest to rings',
      'Squeeze shoulder blades together'
    ],
    defaultRepRange: [5, 10]
  },
  {
    id: 'row-4',
    name: 'Pull-up Regression',
    movementPattern: 'pull',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'row',
    stepIndex: 3,
    cues: [
      'Jump to top of pull-up position',
      'Lower slowly (5+ seconds)',
      'Focus on control',
      'Reset and repeat'
    ],
    defaultRepRange: [3, 6]
  },

  // PULL CHAIN: Pull-ups
  {
    id: 'pullup-1',
    name: 'Dead Hang',
    movementPattern: 'pull',
    equipment: ['pull-up-bar'],
    type: 'holds',
    chainId: 'pullup',
    stepIndex: 0,
    cues: [
      'Hang from bar, arms fully extended',
      'Shoulders engaged, not shrugged',
      'Hold position',
      'Build grip strength'
    ],
    defaultHoldSeconds: [10, 30]
  },
  {
    id: 'pullup-2',
    name: 'Scapular Pull',
    movementPattern: 'pull',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'pullup',
    stepIndex: 1,
    cues: [
      'Hang from bar',
      'Pull shoulder blades down and together',
      'No arm bend, just shoulders',
      'Control back down'
    ],
    defaultRepRange: [6, 12]
  },
  {
    id: 'pullup-3',
    name: 'Negative Pull-up',
    movementPattern: 'pull',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'pullup',
    stepIndex: 2,
    cues: [
      'Jump or step to chin over bar',
      'Lower slowly (5+ seconds)',
      'Control entire descent',
      'Full arm extension at bottom'
    ],
    defaultRepRange: [3, 6]
  },
  {
    id: 'pullup-4',
    name: 'Pull-up',
    movementPattern: 'pull',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'pullup',
    stepIndex: 3,
    cues: [
      'Hang from bar, hands shoulder-width',
      'Pull until chin over bar',
      'Keep core tight',
      'Lower with control'
    ],
    defaultRepRange: [3, 8]
  },
  {
    id: 'pullup-5',
    name: 'Weighted Pull-up',
    movementPattern: 'pull',
    equipment: ['pull-up-bar', 'weights'],
    type: 'reps',
    chainId: 'pullup',
    stepIndex: 4,
    cues: [
      'Add weight via belt or vest',
      'Pull until chin over bar',
      'Maintain form',
      'Control the descent'
    ],
    defaultRepRange: [3, 6]
  },

  // LEGS CHAIN: Squats
  {
    id: 'squat-1',
    name: 'Assisted Squat',
    movementPattern: 'legs',
    equipment: ['none'],
    type: 'reps',
    chainId: 'squat',
    stepIndex: 0,
    cues: [
      'Hold onto sturdy object for support',
      'Feet shoulder-width apart',
      'Lower until thighs parallel',
      'Stand back up'
    ],
    defaultRepRange: [10, 15]
  },
  {
    id: 'squat-2',
    name: 'Bodyweight Squat',
    movementPattern: 'legs',
    equipment: ['none'],
    type: 'reps',
    chainId: 'squat',
    stepIndex: 1,
    cues: [
      'Feet shoulder-width, toes slightly out',
      'Lower hips back and down',
      'Knees track over toes',
      'Stand back up, squeeze glutes'
    ],
    defaultRepRange: [10, 20]
  },
  {
    id: 'squat-3',
    name: 'Tempo Squat',
    movementPattern: 'legs',
    equipment: ['none'],
    type: 'reps',
    chainId: 'squat',
    stepIndex: 2,
    cues: [
      '3 second descent',
      '1 second pause at bottom',
      '1 second up',
      'Focus on control'
    ],
    defaultRepRange: [8, 12]
  },
  {
    id: 'squat-4',
    name: 'Split Squat',
    movementPattern: 'legs',
    equipment: ['none'],
    type: 'reps',
    chainId: 'squat',
    stepIndex: 3,
    cues: [
      'One foot forward, one back',
      'Lower back knee toward ground',
      'Front knee stays over ankle',
      'Push through front heel'
    ],
    defaultRepRange: [8, 12]
  },
  {
    id: 'squat-5',
    name: 'Shrimp Squat Progression',
    movementPattern: 'legs',
    equipment: ['none'],
    type: 'reps',
    chainId: 'squat',
    stepIndex: 4,
    cues: [
      'One leg, hold rear foot behind',
      'Lower rear knee toward ground',
      'Keep torso upright',
      'Drive through front heel'
    ],
    defaultRepRange: [5, 10]
  },
  {
    id: 'squat-6',
    name: 'Pistol Squat Progression',
    movementPattern: 'legs',
    equipment: ['none'],
    type: 'reps',
    chainId: 'squat',
    stepIndex: 5,
    cues: [
      'Balance on one leg',
      'Extend other leg forward',
      'Lower until full depth',
      'Stand back up with control'
    ],
    defaultRepRange: [3, 8]
  },

  // CORE CHAIN: Hollow Body
  {
    id: 'core-1',
    name: 'Dead Bug',
    movementPattern: 'core',
    equipment: ['none'],
    type: 'reps',
    chainId: 'hollow',
    stepIndex: 0,
    cues: [
      'Lie on back, arms up, knees bent',
      'Press low back to floor',
      'Extend opposite arm and leg',
      'Alternate sides'
    ],
    defaultRepRange: [10, 20]
  },
  {
    id: 'core-2',
    name: 'Hollow Body Tuck',
    movementPattern: 'core',
    equipment: ['none'],
    type: 'holds',
    chainId: 'hollow',
    stepIndex: 1,
    cues: [
      'Lie on back, knees tucked',
      'Lift shoulders and feet off ground',
      'Press low back into floor',
      'Hold position'
    ],
    defaultHoldSeconds: [10, 20]
  },
  {
    id: 'core-3',
    name: 'Hollow Body Hold',
    movementPattern: 'core',
    equipment: ['none'],
    type: 'holds',
    chainId: 'hollow',
    stepIndex: 2,
    cues: [
      'Lie on back, legs extended',
      'Lift shoulders and legs slightly',
      'Arms overhead or by sides',
      'Press low back down, hold'
    ],
    defaultHoldSeconds: [15, 30]
  },
  {
    id: 'core-4',
    name: 'Hollow Body Rocks',
    movementPattern: 'core',
    equipment: ['none'],
    type: 'reps',
    chainId: 'hollow',
    stepIndex: 3,
    cues: [
      'Start in hollow body position',
      'Rock forward and back',
      'Maintain hollow shape',
      'Control the movement'
    ],
    defaultRepRange: [10, 20]
  },

  // SKILL CHAIN: Handstand
  {
    id: 'handstand-1',
    name: 'Wall Plank',
    movementPattern: 'skill',
    equipment: ['none'],
    type: 'holds',
    chainId: 'handstand',
    stepIndex: 0,
    cues: [
      'Hands on ground, feet on wall',
      'Walk feet up wall',
      'Keep arms straight',
      'Hold plank position'
    ],
    defaultHoldSeconds: [15, 30]
  },
  {
    id: 'handstand-2',
    name: 'Wall Handstand Hold',
    movementPattern: 'skill',
    equipment: ['none'],
    type: 'holds',
    chainId: 'handstand',
    stepIndex: 1,
    cues: [
      'Kick up to wall handstand',
      'Hands shoulder-width',
      'Body straight against wall',
      'Push through shoulders'
    ],
    defaultHoldSeconds: [20, 45]
  },
  {
    id: 'handstand-3',
    name: 'Freestanding Handstand Attempts',
    movementPattern: 'skill',
    equipment: ['none'],
    type: 'holds',
    chainId: 'handstand',
    stepIndex: 2,
    cues: [
      'Practice kick-ups away from wall',
      'Focus on balance',
      'Finger pressure to balance',
      'Bail safely if needed'
    ],
    defaultHoldSeconds: [5, 15]
  },

  // SKILL CHAIN: Muscle-up
  {
    id: 'muscleup-1',
    name: 'Muscle-up Transition Drills',
    movementPattern: 'skill',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'muscleup',
    stepIndex: 0,
    cues: [
      'Practice transition from pull to dip',
      'Jump to top position',
      'Work on getting elbows over bar',
      'Practice dip from top'
    ],
    defaultRepRange: [3, 6]
  },
  {
    id: 'muscleup-2',
    name: 'Band Assisted Muscle-up',
    movementPattern: 'skill',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'muscleup',
    stepIndex: 1,
    cues: [
      'Use resistance band for assistance',
      'Pull high and lean forward',
      'Transition elbows over bar',
      'Press to lockout'
    ],
    defaultRepRange: [2, 5]
  },
  {
    id: 'muscleup-3',
    name: 'Strict Muscle-up',
    movementPattern: 'skill',
    equipment: ['pull-up-bar'],
    type: 'reps',
    chainId: 'muscleup',
    stepIndex: 2,
    cues: [
      'Dead hang start',
      'Pull high and lean forward',
      'Transition smoothly over bar',
      'Press to full lockout'
    ],
    defaultRepRange: [1, 3]
  },

  // SKILL CHAIN: Muscle-up on Rings
  {
    id: 'ring-muscleup-1',
    name: 'Ring Transition Drills',
    movementPattern: 'skill',
    equipment: ['rings'],
    type: 'reps',
    chainId: 'ring-muscleup',
    stepIndex: 0,
    cues: [
      'Practice false grip hang',
      'Jump to support position',
      'Work on transition control',
      'Practice ring dip'
    ],
    defaultRepRange: [3, 6]
  },
  {
    id: 'ring-muscleup-2',
    name: 'Band Assisted Ring Muscle-up',
    movementPattern: 'skill',
    equipment: ['rings'],
    type: 'reps',
    chainId: 'ring-muscleup',
    stepIndex: 1,
    cues: [
      'False grip, resistance band assist',
      'Pull high, bring rings to chest',
      'Transition to support',
      'Turn rings out at top'
    ],
    defaultRepRange: [1, 4]
  },
  {
    id: 'ring-muscleup-3',
    name: 'Strict Ring Muscle-up',
    movementPattern: 'skill',
    equipment: ['rings'],
    type: 'reps',
    chainId: 'ring-muscleup',
    stepIndex: 2,
    cues: [
      'False grip dead hang',
      'Pull rings to chest',
      'Transition smoothly to support',
      'Full lockout, turn rings out'
    ],
    defaultRepRange: [1, 3]
  }
];

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find(ex => ex.id === id);
}

export function getExercisesByChain(chainId: string): Exercise[] {
  return EXERCISES
    .filter(ex => ex.chainId === chainId)
    .sort((a, b) => a.stepIndex - b.stepIndex);
}

export function getExerciseByChainStep(chainId: string, stepIndex: number): Exercise | undefined {
  return EXERCISES.find(ex => ex.chainId === chainId && ex.stepIndex === stepIndex);
}

export function getExercisesByPattern(pattern: MovementPattern): Exercise[] {
  return EXERCISES.filter(ex => ex.movementPattern === pattern);
}
