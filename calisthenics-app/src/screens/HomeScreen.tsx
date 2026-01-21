import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useAppStore } from '../state/store';
import { getExerciseById } from '../data/exercises';
import { getTodayDateString, getWorkoutsThisWeek, calculateStreak } from '../utils/progress';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  WorkoutSession: { dayIndex: number };
  Plan: undefined;
  Progress: undefined;
  ExerciseLibrary: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { workoutPlan, workoutLogs, userProfile } = useAppStore();

  const todayIndex = new Date().getDay();
  const todayPlan = workoutPlan?.weeks[0]?.days[todayIndex % (workoutPlan?.weeks[0]?.days.length || 1)];

  const workoutsThisWeek = getWorkoutsThisWeek(workoutLogs);
  const currentStreak = calculateStreak(workoutLogs);

  const handleStartWorkout = () => {
    if (todayPlan) {
      navigation.navigate('WorkoutSession', { dayIndex: todayIndex });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Today's Workout</Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{workoutsThisWeek}</Text>
            <Text style={styles.statLabel}>This Week</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {userProfile?.daysPerWeek || 0}
            </Text>
            <Text style={styles.statLabel}>Goal/Week</Text>
          </View>
        </View>

        {todayPlan ? (
          <View style={styles.workoutCard}>
            <View style={styles.workoutHeader}>
              <Text style={styles.workoutTitle}>{todayPlan.title}</Text>
              <Text style={styles.workoutFocus}>{todayPlan.focus}</Text>
            </View>

            <View style={styles.exerciseList}>
              <Text style={styles.exerciseListTitle}>Exercises:</Text>
              {todayPlan.exercises.map((plannedEx, idx) => {
                const exercise = getExerciseById(plannedEx.exerciseId);
                return (
                  <View key={idx} style={styles.exerciseItem}>
                    <Text style={styles.exerciseName}>{exercise?.name}</Text>
                    <Text style={styles.exerciseDetails}>
                      {plannedEx.sets} sets ×{' '}
                      {plannedEx.repRange
                        ? `${plannedEx.repRange[0]}-${plannedEx.repRange[1]} reps`
                        : `${plannedEx.holdSecondsRange![0]}-${plannedEx.holdSecondsRange![1]}s`}
                    </Text>
                  </View>
                );
              })}
            </View>

            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartWorkout}
            >
              <Text style={styles.startButtonText}>Start Workout</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.noWorkoutCard}>
            <Text style={styles.noWorkoutText}>
              No workout plan found. Complete the assessment to generate your plan.
            </Text>
          </View>
        )}

        <View style={styles.quickLinks}>
          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate('Plan')}
          >
            <Text style={styles.linkButtonText}>View Weekly Plan</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate('Progress')}
          >
            <Text style={styles.linkButtonText}>Track Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate('ExerciseLibrary')}
          >
            <Text style={styles.linkButtonText}>Exercise Library</Text>
          </TouchableOpacity>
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
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#666',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  workoutCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  workoutHeader: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 12,
  },
  workoutTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  workoutFocus: {
    fontSize: 14,
    color: '#666',
  },
  exerciseList: {
    marginBottom: 20,
  },
  exerciseListTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  exerciseItem: {
    paddingVertical: 8,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#666',
  },
  startButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  noWorkoutCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 30,
    marginBottom: 20,
    alignItems: 'center',
  },
  noWorkoutText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  quickLinks: {
    gap: 12,
  },
  linkButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  linkButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#007AFF',
  },
});
