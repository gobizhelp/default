import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { EXERCISES, getExercisesByChain } from '../data/exercises';
import { Exercise, MovementPattern } from '../types';

export default function ExerciseLibraryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPattern, setSelectedPattern] = useState<MovementPattern | 'all'>('all');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = EXERCISES.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPattern = selectedPattern === 'all' || ex.movementPattern === selectedPattern;
    return matchesSearch && matchesPattern;
  });

  if (selectedExercise) {
    const chain = getExercisesByChain(selectedExercise.chainId);

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedExercise(null)}
          >
            <Text style={styles.backButtonText}>← Back to Library</Text>
          </TouchableOpacity>

          <View style={styles.detailCard}>
            <Text style={styles.detailPattern}>
              {selectedExercise.movementPattern.toUpperCase()}
            </Text>
            <Text style={styles.detailName}>{selectedExercise.name}</Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Type:</Text>
              <Text style={styles.detailValue}>
                {selectedExercise.type === 'reps' ? 'Repetitions' : 'Holds'}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Equipment:</Text>
              <Text style={styles.detailValue}>
                {selectedExercise.equipment.join(', ') || 'None'}
              </Text>
            </View>

            {selectedExercise.cues && selectedExercise.cues.length > 0 && (
              <View style={styles.cuesSection}>
                <Text style={styles.cuesTitle}>Form Cues:</Text>
                {selectedExercise.cues.map((cue, idx) => (
                  <Text key={idx} style={styles.cue}>
                    • {cue}
                  </Text>
                ))}
              </View>
            )}

            <View style={styles.progressionSection}>
              <Text style={styles.progressionTitle}>Progression Chain</Text>
              <Text style={styles.progressionSubtitle}>
                Exercises from easiest to hardest
              </Text>
              {chain.map((ex, idx) => (
                <View
                  key={ex.id}
                  style={[
                    styles.progressionItem,
                    ex.id === selectedExercise.id && styles.progressionItemActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.progressionNumber,
                      ex.id === selectedExercise.id && styles.progressionTextActive,
                    ]}
                  >
                    {idx + 1}
                  </Text>
                  <Text
                    style={[
                      styles.progressionName,
                      ex.id === selectedExercise.id && styles.progressionTextActive,
                    ]}
                  >
                    {ex.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search exercises..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContainer}
      >
        <TouchableOpacity
          style={[styles.filterButton, selectedPattern === 'all' && styles.filterButtonActive]}
          onPress={() => setSelectedPattern('all')}
        >
          <Text
            style={[
              styles.filterButtonText,
              selectedPattern === 'all' && styles.filterButtonTextActive,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        {(['push', 'pull', 'legs', 'core', 'skill'] as MovementPattern[]).map(pattern => (
          <TouchableOpacity
            key={pattern}
            style={[
              styles.filterButton,
              selectedPattern === pattern && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedPattern(pattern)}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedPattern === pattern && styles.filterButtonTextActive,
              ]}
            >
              {pattern.charAt(0).toUpperCase() + pattern.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {filteredExercises.map(ex => (
          <TouchableOpacity
            key={ex.id}
            style={styles.exerciseCard}
            onPress={() => setSelectedExercise(ex)}
          >
            <View>
              <Text style={styles.exercisePattern}>
                {ex.movementPattern.toUpperCase()}
              </Text>
              <Text style={styles.exerciseName}>{ex.name}</Text>
              <Text style={styles.exerciseType}>
                {ex.type === 'reps' ? 'Repetitions' : 'Holds'}
              </Text>
            </View>
            <Text style={styles.exerciseArrow}>›</Text>
          </TouchableOpacity>
        ))}

        {filteredExercises.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No exercises found</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  filterScroll: {
    maxHeight: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  exerciseCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exercisePattern: {
    fontSize: 11,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  exerciseType: {
    fontSize: 13,
    color: '#666',
  },
  exerciseArrow: {
    fontSize: 24,
    color: '#ccc',
  },
  backButton: {
    padding: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    margin: 16,
  },
  detailPattern: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  detailName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
    width: 80,
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  cuesSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  cuesTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  cue: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
    lineHeight: 20,
  },
  progressionSection: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  progressionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  progressionSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
  },
  progressionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 8,
  },
  progressionItemActive: {
    backgroundColor: '#007AFF',
  },
  progressionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    width: 30,
    color: '#666',
  },
  progressionName: {
    fontSize: 15,
    flex: 1,
    color: '#333',
  },
  progressionTextActive: {
    color: '#fff',
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});
