# Calisthenics Workout App - MVP

A mobile-first React Native app for building, tracking, and progressing calisthenics workouts with automatic program calibration through assessment.

## Features

### Core Functionality
- **Onboarding Flow**: Captures user goals, experience level, training frequency, equipment, and session duration
- **Program Start Assessment**: Tests user on key movement patterns (push/pull/legs/core/skill) to calibrate exercise difficulty
- **Adaptive Exercise Selection**: Generates workout plans based on assessment results using progression chains
- **Workout Logging**: Track sets, reps, hold times, and RPE during workout sessions
- **Progress Tracking**: Streak counting, personal records (PRs), and workout history
- **Exercise Library**: Browse 40+ exercises organized by movement pattern with progression chains
- **Data Export/Import**: Save and restore all data via JSON

### Exercise Progression Chains
Each movement pattern includes multiple difficulty levels:
- **Push**: Wall push-up → Incline → Knee → Standard → Decline → Ring push-up
- **Pull**: Row variations → Pull-up progression (dead hang → scap pulls → negatives → full pull-ups → weighted)
- **Legs**: Assisted squat → Bodyweight → Tempo → Split squat → Shrimp/Pistol progressions
- **Core**: Dead bug → Hollow body tuck → Hollow hold → Hollow rocks
- **Skill**: Handstand progression, Muscle-up progression (if equipment available)

### Training Splits
- **3 days/week**: Full Body A/B/A
- **4 days/week**: Upper/Lower split
- **5-6 days/week**: Push/Pull/Legs split

## Tech Stack

- **Frontend**: React Native (Expo SDK 54)
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation 7 (Native Stack + Bottom Tabs)
- **State Management**: Zustand
- **Storage**: AsyncStorage (ready to swap for Firebase)
- **Forms**: React Hook Form + Zod (planned, currently manual validation)

## Project Structure

```
calisthenics-app/
├── App.tsx                  # Main app entry point, handles onboarding/assessment flow
├── src/
│   ├── components/          # Reusable UI components (empty for MVP)
│   ├── data/
│   │   └── exercises.ts     # Exercise seed data with 40+ exercises in progression chains
│   ├── navigation/
│   │   └── index.tsx        # React Navigation setup (Stack + Bottom Tabs)
│   ├── screens/
│   │   ├── OnboardingScreen.tsx          # Multi-step onboarding
│   │   ├── AssessmentScreen.tsx          # Program start assessment
│   │   ├── HomeScreen.tsx                # Today's workout + quick stats
│   │   ├── WorkoutSessionScreen.tsx      # Active workout logging with timer
│   │   ├── PlanScreen.tsx                # Weekly workout plan view
│   │   ├── ProgressScreen.tsx            # Streaks, PRs, recent workouts
│   │   ├── ExerciseLibraryScreen.tsx     # Browse exercises + progression chains
│   │   └── SettingsScreen.tsx            # Profile, export/import, reset data
│   ├── state/
│   │   └── store.ts         # Zustand store (global state management)
│   ├── storage/
│   │   └── index.ts         # AsyncStorage wrapper functions
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   └── utils/
│       ├── assessment.ts    # Assessment item generation, difficulty adjustment
│       ├── planGenerator.ts # Rules-based workout plan generator
│       └── progress.ts      # Streak calculation, PR tracking, date helpers
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- iOS Simulator (macOS) or Android Emulator
- Expo Go app (for physical device testing)

### Installation

1. Clone the repository:
```bash
cd calisthenics-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your platform:
```bash
npm run ios       # iOS Simulator (macOS only)
npm run android   # Android Emulator
npm run web       # Web browser (limited mobile features)
```

5. Or scan the QR code with Expo Go app on your physical device

## Usage Flow

### First Run
1. **Onboarding**: Choose goal, experience level, training days/week, equipment, session duration
2. **Assessment**: Perform 4-5 test exercises (one per movement pattern)
   - Rate each: "Too Easy" / "Just Right" / "Too Hard" / "Can't Do This"
   - App adjusts variation difficulty based on feedback
3. **Plan Generation**: App creates personalized workout plan using assessed difficulty levels
4. **Home Screen**: View today's workout and start training

### Daily Workout
1. Navigate to Home → "Start Workout"
2. Follow exercises in order
3. Log reps or hold time for each set
4. Rest timer counts down automatically
5. Complete workout → PRs are automatically tracked

### Tracking Progress
- **Home Screen**: Current streak, workouts this week
- **Progress Screen**: Total workouts, all PRs, recent workout history
- **Plan Screen**: View full weekly plan

### Exercise Library
- Browse all exercises by movement pattern
- Tap any exercise to view:
  - Form cues
  - Equipment needed
  - Full progression chain (easiest → hardest)

## Customization

### Modifying Assessment Rules
Edit `src/utils/assessment.ts`:

```typescript
const LEVEL_PRESETS: Record<Level, LevelPreset> = {
  novice: {
    startStepIndex: 0,        // Starting difficulty (0-5)
    sets: 2,
    reps: [6, 10],            // Rep range for rep-based exercises
    holdSeconds: [10, 15],    // Hold time for static exercises
    restSeconds: 60,
  },
  // ... edit other levels
};
```

### Modifying Plan Generator
Edit `src/utils/planGenerator.ts`:

**Rep Schemes** (line ~20):
```typescript
function getRepScheme(goal: Goal, isSkill: boolean = false): RepScheme {
  switch (goal) {
    case 'strength':
      return { sets: 4, repRange: [3, 6], restSeconds: 180 };
    case 'hypertrophy':
      return { sets: 3, repRange: [6, 12], restSeconds: 90 };
    // ... modify sets, reps, rest times
  }
}
```

**Split Templates** (line ~50+):
- `generate3DaySplit()`: Full body A/B/A
- `generate4DaySplit()`: Upper/Lower
- `generate5to6DaySplit()`: Push/Pull/Legs

### Adding Exercises
Edit `src/data/exercises.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Exercise Name',
  movementPattern: 'push' | 'pull' | 'legs' | 'core' | 'skill',
  equipment: ['none', 'pull-up-bar', 'rings', 'weights'],
  type: 'reps' | 'holds',
  chainId: 'pushup',           // Links exercises in same progression
  stepIndex: 3,                // 0 = easiest, higher = harder
  cues: ['Cue 1', 'Cue 2'],
  defaultRepRange: [6, 12],    // For reps-based exercises
  defaultHoldSeconds: [20, 30] // For hold-based exercises
}
```

## What's Working

✅ Complete onboarding flow
✅ Program start assessment with difficulty adjustment
✅ Workout plan generation (3-6 day splits)
✅ Workout session logging with rest timer
✅ Progress tracking (streaks, PRs, history)
✅ Exercise library with progression chains
✅ Data export/import (JSON via Share)
✅ 40+ exercises across 5 movement patterns

## What's Stubbed / MVP Limitations

⚠️ **No charts/graphs** - Progress screen shows numbers only
⚠️ **No progressive overload automation** - Users must manually increase difficulty
⚠️ **No workout editing** - Can't modify generated plans
⚠️ **No exercise videos/images** - Text cues only
⚠️ **No social features** - Single-user app
⚠️ **No cloud sync** - Data stored locally only
⚠️ **No notifications/reminders**
⚠️ **No rest day recommendations**
⚠️ **No deload weeks**

## TODO: Next Iterations

### Immediate Enhancements
- [ ] Add form validation with Zod + React Hook Form
- [ ] Implement exercise images/videos
- [ ] Add workout editing (swap exercises, adjust sets/reps)
- [ ] Add rest day scheduler
- [ ] Implement progressive overload suggestions

### Backend Integration
- [ ] Firebase Authentication
- [ ] Firestore for workout data
- [ ] Cloud sync across devices
- [ ] Real-time backup

### Advanced Features
- [ ] Weekly/monthly progress charts (react-native-svg-charts)
- [ ] Custom workout builder
- [ ] Workout templates marketplace
- [ ] Social features (share PRs, compete with friends)
- [ ] Integration with Apple Health / Google Fit
- [ ] Wearable device support (heart rate, calories)
- [ ] AI coaching suggestions
- [ ] Subscription model for premium features

### UX Improvements
- [ ] Onboarding tutorial
- [ ] Exercise form videos
- [ ] Workout preview before starting
- [ ] Mid-workout exercise substitution
- [ ] Dark mode
- [ ] Accessibility improvements
- [ ] Offline mode indicator

## Data Model

All data is stored in AsyncStorage with the following keys:

- `user_profile`: UserProfile object
- `assessment_result`: AssessmentResult object
- `workout_plan`: WorkoutPlan object
- `workout_logs`: Array of WorkoutLog objects
- `personal_records`: Array of PersonalRecord objects
- `exercise_seed_imported`: Boolean flag

See `src/types/index.ts` for complete TypeScript definitions.

## Troubleshooting

**App crashes on startup:**
- Clear AsyncStorage: Go to Settings → Reset All Data
- Reinstall: `npm install` and restart

**Assessment not generating plan:**
- Ensure all movement patterns are assessed
- Check console for errors
- Reset data and restart onboarding

**Exercises not showing:**
- Verify `src/data/exercises.ts` is properly imported
- Check exercise filters in library

**TypeScript errors:**
- Run `npx tsc --noEmit` to check for type errors
- Ensure all dependencies are installed

## Contributing

This is an MVP. To extend:

1. Add new exercises to `src/data/exercises.ts`
2. Modify assessment logic in `src/utils/assessment.ts`
3. Adjust plan generation in `src/utils/planGenerator.ts`
4. Create new screens in `src/screens/`
5. Update navigation in `src/navigation/index.tsx`

## License

MIT

## Credits

Built with React Native + Expo for rapid mobile development.
