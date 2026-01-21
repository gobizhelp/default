import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useAppStore } from '../state/store';
import { getExerciseById } from '../data/exercises';

export default function PlanScreen() {
  const { workoutPlan } = useAppStore();

  if (!workoutPlan || !workoutPlan.weeks[0]) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No workout plan available</Text>
        </View>
      </SafeAreaView>
    );
  }

  const week = workoutPlan.weeks[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Weekly Plan</Text>
          <Text style={styles.subtitle}>Your personalized program</Text>
        </View>

        {week.days.map((day, dayIndex) => (
          <View key={dayIndex} style={styles.dayCard}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayNumber}>Day {dayIndex + 1}</Text>
              <Text style={styles.dayTitle}>{day.title}</Text>
              <Text style={styles.dayFocus}>{day.focus}</Text>
            </View>

            <View style={styles.exerciseList}>
              {day.exercises.map((plannedEx, exIndex) => {
                const exercise = getExerciseById(plannedEx.exerciseId);
                return (
                  <View key={exIndex} style={styles.exerciseItem}>
                    <Text style={styles.exerciseName}>
                      {exIndex + 1}. {exercise?.name}
                    </Text>
                    <Text style={styles.exerciseDetails}>
                      {plannedEx.sets} sets ×{' '}
                      {plannedEx.repRange
                        ? `${plannedEx.repRange[0]}-${plannedEx.repRange[1]} reps`
                        : `${plannedEx.holdSecondsRange![0]}-${plannedEx.holdSecondsRange![1]}s`}
                    </Text>
                    <Text style={styles.exerciseRest}>
                      Rest: {plannedEx.restSeconds}s
                    </Text>
                    {plannedEx.notes && (
                      <Text style={styles.exerciseNotes}>{plannedEx.notes}</Text>
                    )}
                  </View>
                );
              })}
            </View>
          </View>
        ))}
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  dayCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  dayHeader: {
    marginBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
    paddingBottom: 12,
  },
  dayNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  dayTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  dayFocus: {
    fontSize: 14,
    color: '#666',
  },
  exerciseList: {
    gap: 12,
  },
  exerciseItem: {
    paddingVertical: 8,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  exerciseRest: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  exerciseNotes: {
    fontSize: 12,
    color: '#856404',
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
