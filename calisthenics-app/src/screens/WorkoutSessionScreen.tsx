import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { useAppStore } from '../state/store';
import { getExerciseById } from '../data/exercises';
import { WorkoutLog, ExerciseLogEntry, SetLog } from '../types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

type RootStackParamList = {
  Home: undefined;
  WorkoutSession: { dayIndex: number };
};

type WorkoutSessionNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'WorkoutSession'
>;
type WorkoutSessionRouteProp = RouteProp<RootStackParamList, 'WorkoutSession'>;

interface WorkoutSessionScreenProps {
  navigation: WorkoutSessionNavigationProp;
  route: WorkoutSessionRouteProp;
}

export default function WorkoutSessionScreen({
  navigation,
  route,
}: WorkoutSessionScreenProps) {
  const { dayIndex } = route.params;
  const { workoutPlan, saveLog } = useAppStore();

  const dayPlan = workoutPlan?.weeks[0]?.days[dayIndex % (workoutPlan?.weeks[0]?.days.length || 1)];

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(0);
  const [logEntries, setLogEntries] = useState<ExerciseLogEntry[]>([]);
  const [repsInput, setRepsInput] = useState('');
  const [secondsInput, setSecondsInput] = useState('');
  const [timer, setTimer] = useState(0);
  const [isResting, setIsResting] = useState(false);

  useEffect(() => {
    if (!dayPlan) return;

    const initialEntries: ExerciseLogEntry[] = dayPlan.exercises.map(ex => ({
      exerciseId: ex.exerciseId,
      sets: [],
    }));
    setLogEntries(initialEntries);
  }, [dayPlan]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, timer]);

  if (!dayPlan) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>No workout plan found</Text>
      </SafeAreaView>
    );
  }

  const currentPlannedEx = dayPlan.exercises[currentExerciseIndex];
  const currentExercise = getExerciseById(currentPlannedEx?.exerciseId);
  const totalSets = currentPlannedEx?.sets || 0;

  const handleLogSet = () => {
    if (!currentExercise || !currentPlannedEx) return;

    const setLog: SetLog = {};

    if (currentExercise.type === 'reps') {
      const reps = parseInt(repsInput);
      if (!reps || reps <= 0) {
        Alert.alert('Invalid Input', 'Please enter valid reps');
        return;
      }
      setLog.reps = reps;
    } else {
      const seconds = parseInt(secondsInput);
      if (!seconds || seconds <= 0) {
        Alert.alert('Invalid Input', 'Please enter valid seconds');
        return;
      }
      setLog.seconds = seconds;
    }

    const updatedEntries = [...logEntries];
    updatedEntries[currentExerciseIndex].sets.push(setLog);
    setLogEntries(updatedEntries);

    setRepsInput('');
    setSecondsInput('');

    if (currentSet + 1 < totalSets) {
      setCurrentSet(currentSet + 1);
      setTimer(currentPlannedEx.restSeconds);
      setIsResting(true);
    } else {
      if (currentExerciseIndex + 1 < dayPlan.exercises.length) {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setCurrentSet(0);
        setIsResting(false);
        setTimer(0);
      } else {
        handleFinishWorkout();
      }
    }
  };

  const handleSkipSet = () => {
    if (currentSet + 1 < totalSets) {
      setCurrentSet(currentSet + 1);
    } else if (currentExerciseIndex + 1 < dayPlan.exercises.length) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(0);
    } else {
      handleFinishWorkout();
    }
  };

  const handleFinishWorkout = async () => {
    const log: WorkoutLog = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      dayTitle: dayPlan.title,
      entries: logEntries,
      completed: true,
    };

    await saveLog(log);
    Alert.alert('Workout Complete!', 'Great job!', [
      { text: 'OK', onPress: () => navigation.navigate('Home') },
    ]);
  };

  const progress = ((currentExerciseIndex + 1) / dayPlan.exercises.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>{dayPlan.title}</Text>
          <Text style={styles.subtitle}>
            Exercise {currentExerciseIndex + 1} of {dayPlan.exercises.length}
          </Text>
        </View>

        <View style={styles.exerciseCard}>
          <Text style={styles.exerciseName}>{currentExercise?.name}</Text>
          <Text style={styles.setInfo}>
            Set {currentSet + 1} of {totalSets}
          </Text>

          {currentPlannedEx && (
            <View style={styles.targetContainer}>
              <Text style={styles.targetLabel}>Target:</Text>
              <Text style={styles.targetValue}>
                {currentPlannedEx.repRange
                  ? `${currentPlannedEx.repRange[0]}-${currentPlannedEx.repRange[1]} reps`
                  : `${currentPlannedEx.holdSecondsRange![0]}-${currentPlannedEx.holdSecondsRange![1]}s`}
              </Text>
            </View>
          )}

          {currentExercise?.cues && (
            <View style={styles.cuesContainer}>
              <Text style={styles.cuesLabel}>Form Cues:</Text>
              {currentExercise.cues.slice(0, 2).map((cue, idx) => (
                <Text key={idx} style={styles.cue}>
                  • {cue}
                </Text>
              ))}
            </View>
          )}
        </View>

        {isResting && timer > 0 ? (
          <View style={styles.restCard}>
            <Text style={styles.restLabel}>Rest Time</Text>
            <Text style={styles.restTimer}>{timer}s</Text>
            <TouchableOpacity
              style={styles.skipRestButton}
              onPress={() => {
                setIsResting(false);
                setTimer(0);
              }}
            >
              <Text style={styles.skipRestButtonText}>Skip Rest</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>
              {currentExercise?.type === 'reps' ? 'Reps Completed' : 'Seconds Held'}
            </Text>
            <TextInput
              style={styles.input}
              value={currentExercise?.type === 'reps' ? repsInput : secondsInput}
              onChangeText={currentExercise?.type === 'reps' ? setRepsInput : setSecondsInput}
              keyboardType="numeric"
              placeholder="0"
            />

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.skipButton} onPress={handleSkipSet}>
                <Text style={styles.skipButtonText}>Skip Set</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.logButton} onPress={handleLogSet}>
                <Text style={styles.logButtonText}>Log Set</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Current Workout Summary</Text>
          {logEntries.map((entry, idx) => {
            const ex = getExerciseById(entry.exerciseId);
            return (
              <View key={idx} style={styles.summaryItem}>
                <Text style={styles.summaryExercise}>{ex?.name}</Text>
                <Text style={styles.summarySets}>
                  {entry.sets.length} sets logged
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  exerciseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  setInfo: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 12,
  },
  targetContainer: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  targetLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  targetValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  cuesContainer: {
    marginTop: 8,
  },
  cuesLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  cue: {
    fontSize: 13,
    color: '#333',
    marginBottom: 2,
  },
  restCard: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    marginBottom: 16,
  },
  restLabel: {
    fontSize: 16,
    color: '#856404',
    marginBottom: 8,
  },
  restTimer: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 16,
  },
  skipRestButton: {
    padding: 12,
    paddingHorizontal: 24,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  skipRestButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  skipButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  logButton: {
    flex: 2,
    padding: 16,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  logButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  summaryItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  summaryExercise: {
    fontSize: 14,
    fontWeight: '500',
  },
  summarySets: {
    fontSize: 12,
    color: '#666',
  },
});
