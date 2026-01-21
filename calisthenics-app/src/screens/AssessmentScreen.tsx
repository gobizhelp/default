import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import {
  AssessmentItem,
  AssessmentResult,
  AssessmentFeedback,
  AssessmentPatternResult,
  MovementPattern,
} from '../types';
import { getExerciseById } from '../data/exercises';
import { adjustStepIndex, getNextAssessmentExercise } from '../utils/assessment';

interface AssessmentScreenProps {
  assessmentItems: AssessmentItem[];
  selfReportedLevel: string;
  onComplete: (result: AssessmentResult) => void;
}

export default function AssessmentScreen({
  assessmentItems,
  selfReportedLevel,
  onComplete,
}: AssessmentScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<Record<MovementPattern, AssessmentPatternResult>>({} as any);
  const [currentItem, setCurrentItem] = useState(assessmentItems[0]);

  const handleFeedback = (feedback: AssessmentFeedback) => {
    const item = currentItem;
    const currentExercise = getExerciseById(item.exerciseId);
    if (!currentExercise) return;

    const newStepIndex = adjustStepIndex(
      currentExercise.stepIndex,
      feedback,
      item.chainId
    );

    const finalResult: AssessmentPatternResult = {
      chainId: item.chainId,
      stepIndex: newStepIndex,
      notes: feedback === 'cannot-do' ? 'Could not perform this variation' : undefined,
    };

    setResults(prev => ({
      ...prev,
      [item.movementPattern]: finalResult,
    }));

    if (currentIndex < assessmentItems.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setCurrentItem(assessmentItems[nextIndex]);
    } else {
      const assessmentResult: AssessmentResult = {
        date: new Date().toISOString(),
        selfReportedLevel: selfReportedLevel as any,
        perPattern: results as any,
      };

      assessmentResult.perPattern[item.movementPattern] = finalResult;
      onComplete(assessmentResult);
    }
  };

  const exercise = getExerciseById(currentItem.exerciseId);
  const progress = ((currentIndex + 1) / assessmentItems.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Assessment</Text>
          <Text style={styles.subtitle}>
            Exercise {currentIndex + 1} of {assessmentItems.length}
          </Text>
        </View>

        <View style={styles.exerciseCard}>
          <Text style={styles.pattern}>
            {currentItem.movementPattern.toUpperCase()}
          </Text>
          <Text style={styles.exerciseName}>{exercise?.name}</Text>

          <View style={styles.targetContainer}>
            <Text style={styles.targetLabel}>Target:</Text>
            <Text style={styles.targetValue}>
              {currentItem.target.sets} sets ×{' '}
              {currentItem.target.reps
                ? `${currentItem.target.reps} reps`
                : `${currentItem.target.holdSeconds}s hold`}
            </Text>
            <Text style={styles.restValue}>
              Rest: {currentItem.restSeconds}s
            </Text>
          </View>

          {exercise?.cues && (
            <View style={styles.cuesContainer}>
              <Text style={styles.cuesLabel}>Form Cues:</Text>
              {exercise.cues.map((cue, idx) => (
                <Text key={idx} style={styles.cue}>
                  • {cue}
                </Text>
              ))}
            </View>
          )}
        </View>

        <View style={styles.instructionBox}>
          <Text style={styles.instructionText}>
            Perform the exercise and rate the difficulty
          </Text>
        </View>

        <View style={styles.feedbackContainer}>
          <TouchableOpacity
            style={[styles.feedbackButton, styles.feedbackEasy]}
            onPress={() => handleFeedback('too-easy')}
          >
            <Text style={styles.feedbackButtonText}>Too Easy</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.feedbackButton, styles.feedbackJustRight]}
            onPress={() => handleFeedback('just-right')}
          >
            <Text style={styles.feedbackButtonText}>Just Right</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.feedbackButton, styles.feedbackHard]}
            onPress={() => handleFeedback('too-hard')}
          >
            <Text style={styles.feedbackButtonText}>Too Hard</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.feedbackButton, styles.feedbackCannot]}
            onPress={() => handleFeedback('cannot-do')}
          >
            <Text style={styles.feedbackButtonText}>Can't Do This</Text>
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
    marginBottom: 20,
  },
  pattern: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  targetContainer: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  targetLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
  },
  targetValue: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  restValue: {
    fontSize: 14,
    color: '#666',
  },
  cuesContainer: {
    marginTop: 8,
  },
  cuesLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  cue: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
    lineHeight: 20,
  },
  instructionBox: {
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  instructionText: {
    fontSize: 14,
    color: '#856404',
    textAlign: 'center',
  },
  feedbackContainer: {
    gap: 12,
  },
  feedbackButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  feedbackEasy: {
    backgroundColor: '#4caf50',
  },
  feedbackJustRight: {
    backgroundColor: '#007AFF',
  },
  feedbackHard: {
    backgroundColor: '#ff9800',
  },
  feedbackCannot: {
    backgroundColor: '#f44336',
  },
  feedbackButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
