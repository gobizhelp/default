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
import {
  calculateStreak,
  getTotalWorkouts,
  getRecentLogs,
  formatDate,
} from '../utils/progress';

export default function ProgressScreen() {
  const { workoutLogs, personalRecords } = useAppStore();

  const streak = calculateStreak(workoutLogs);
  const totalWorkouts = getTotalWorkouts(workoutLogs);
  const recentLogs = getRecentLogs(workoutLogs, 4);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
          <Text style={styles.subtitle}>Track your journey</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalWorkouts}</Text>
            <Text style={styles.statLabel}>Total Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{personalRecords.length}</Text>
            <Text style={styles.statLabel}>PRs</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Records</Text>
          {personalRecords.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                Complete workouts to set personal records
              </Text>
            </View>
          ) : (
            <View style={styles.card}>
              {personalRecords.slice(0, 10).map((pr, idx) => {
                const exercise = getExerciseById(pr.exerciseId);
                return (
                  <View key={idx} style={styles.prItem}>
                    <View>
                      <Text style={styles.prExercise}>{exercise?.name}</Text>
                      <Text style={styles.prDate}>{formatDate(pr.date)}</Text>
                    </View>
                    <Text style={styles.prValue}>
                      {pr.type === 'max-reps' ? `${pr.value} reps` : `${pr.value}s`}
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Workouts</Text>
          {recentLogs.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>No workouts logged yet</Text>
            </View>
          ) : (
            <View style={styles.card}>
              {recentLogs.map((log, idx) => (
                <View key={idx} style={styles.logItem}>
                  <View>
                    <Text style={styles.logTitle}>{log.dayTitle}</Text>
                    <Text style={styles.logDate}>{formatDate(log.date)}</Text>
                  </View>
                  <Text style={styles.logExercises}>
                    {log.entries.length} exercises
                  </Text>
                </View>
              ))}
            </View>
          )}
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  emptyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  prItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  prExercise: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  prDate: {
    fontSize: 12,
    color: '#666',
  },
  prValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  logDate: {
    fontSize: 12,
    color: '#666',
  },
  logExercises: {
    fontSize: 14,
    color: '#666',
  },
});
