import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppStore } from './src/state/store';
import AppNavigator from './src/navigation';
import OnboardingScreen from './src/screens/OnboardingScreen';
import AssessmentScreen from './src/screens/AssessmentScreen';
import { generateAssessmentItems } from './src/utils/assessment';
import { generateWorkoutPlan } from './src/utils/planGenerator';
import { OnboardingData, AssessmentResult } from './src/types';

export default function App() {
  const {
    initializeApp,
    isInitialized,
    isLoading,
    userProfile,
    assessmentResult,
    workoutPlan,
    saveOnboarding,
    saveAssessment,
    savePlan,
  } = useAppStore();

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentItems, setAssessmentItems] = useState<any[]>([]);

  useEffect(() => {
    initializeApp();
  }, []);

  useEffect(() => {
    if (isInitialized) {
      if (!userProfile) {
        setShowOnboarding(true);
      } else if (!assessmentResult || !workoutPlan) {
        handleStartAssessment();
      }
    }
  }, [isInitialized, userProfile, assessmentResult, workoutPlan]);

  const handleOnboardingComplete = async (data: OnboardingData) => {
    await saveOnboarding(data);
    setShowOnboarding(false);
    handleStartAssessment();
  };

  const handleStartAssessment = () => {
    if (!userProfile) return;

    const items = generateAssessmentItems(
      userProfile.selfReportedLevel,
      userProfile.equipment,
      userProfile.goal
    );
    setAssessmentItems(items);
    setShowAssessment(true);
  };

  const handleAssessmentComplete = async (result: AssessmentResult) => {
    await saveAssessment(result);
    setShowAssessment(false);

    if (userProfile) {
      const plan = generateWorkoutPlan({
        goal: userProfile.goal,
        daysPerWeek: userProfile.daysPerWeek,
        equipment: userProfile.equipment,
        sessionMinutes: userProfile.sessionMinutes,
        assessmentResult: result,
      });
      await savePlan(plan);
    }
  };

  if (!isInitialized || isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (showOnboarding) {
    return (
      <>
        <StatusBar style="auto" />
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </>
    );
  }

  if (showAssessment && assessmentItems.length > 0 && userProfile) {
    return (
      <>
        <StatusBar style="auto" />
        <AssessmentScreen
          assessmentItems={assessmentItems}
          selfReportedLevel={userProfile.selfReportedLevel}
          onComplete={handleAssessmentComplete}
        />
      </>
    );
  }

  return (
    <>
      <StatusBar style="auto" />
      <AppNavigator />
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
});
