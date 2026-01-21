import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { OnboardingData, Goal, Level, Equipment } from '../types';

interface OnboardingScreenProps {
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<OnboardingData>>({
    equipment: [],
  });

  const updateData = (key: keyof OnboardingData, value: any) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const toggleEquipment = (eq: Equipment) => {
    const current = data.equipment || [];
    if (current.includes(eq)) {
      updateData('equipment', current.filter(e => e !== eq));
    } else {
      updateData('equipment', [...current, eq]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      if (
        data.goal &&
        data.selfReportedLevel &&
        data.daysPerWeek &&
        data.equipment &&
        data.sessionMinutes
      ) {
        onComplete(data as OnboardingData);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return !!data.goal;
      case 1:
        return !!data.selfReportedLevel;
      case 2:
        return !!data.daysPerWeek;
      case 3:
        return true; // Equipment is optional
      case 4:
        return !!data.sessionMinutes;
      default:
        return false;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Let's Get Started</Text>
          <Text style={styles.subtitle}>Step {step + 1} of 5</Text>
        </View>

        {step === 0 && (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>What's your primary goal?</Text>
            {(['strength', 'hypertrophy', 'skill', 'general'] as Goal[]).map(goal => (
              <TouchableOpacity
                key={goal}
                style={[
                  styles.option,
                  data.goal === goal && styles.optionSelected,
                ]}
                onPress={() => updateData('goal', goal)}
              >
                <Text
                  style={[
                    styles.optionText,
                    data.goal === goal && styles.optionTextSelected,
                  ]}
                >
                  {goal.charAt(0).toUpperCase() + goal.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>What's your experience level?</Text>
            {(['novice', 'beginner', 'intermediate', 'advanced', 'expert'] as Level[]).map(
              level => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.option,
                    data.selfReportedLevel === level && styles.optionSelected,
                  ]}
                  onPress={() => updateData('selfReportedLevel', level)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      data.selfReportedLevel === level && styles.optionTextSelected,
                    ]}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>How many days per week?</Text>
            {[3, 4, 5, 6].map(days => (
              <TouchableOpacity
                key={days}
                style={[
                  styles.option,
                  data.daysPerWeek === days && styles.optionSelected,
                ]}
                onPress={() => updateData('daysPerWeek', days)}
              >
                <Text
                  style={[
                    styles.optionText,
                    data.daysPerWeek === days && styles.optionTextSelected,
                  ]}
                >
                  {days} days
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>What equipment do you have?</Text>
            <Text style={styles.hint}>Select all that apply</Text>
            {(['none', 'pull-up-bar', 'rings', 'weights'] as Equipment[]).map(eq => (
              <TouchableOpacity
                key={eq}
                style={[
                  styles.option,
                  data.equipment?.includes(eq) && styles.optionSelected,
                ]}
                onPress={() => toggleEquipment(eq)}
              >
                <Text
                  style={[
                    styles.optionText,
                    data.equipment?.includes(eq) && styles.optionTextSelected,
                  ]}
                >
                  {eq
                    .split('-')
                    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {step === 4 && (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>Session duration?</Text>
            {[30, 45, 60].map(minutes => (
              <TouchableOpacity
                key={minutes}
                style={[
                  styles.option,
                  data.sessionMinutes === minutes && styles.optionSelected,
                ]}
                onPress={() => updateData('sessionMinutes', minutes)}
              >
                <Text
                  style={[
                    styles.optionText,
                    data.sessionMinutes === minutes && styles.optionTextSelected,
                  ]}
                >
                  {minutes} minutes
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.buttonContainer}>
          {step > 0 && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
            onPress={handleNext}
            disabled={!canProceed()}
          >
            <Text style={styles.nextButtonText}>
              {step === 4 ? 'Start Assessment' : 'Next'}
            </Text>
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
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  stepContainer: {
    flex: 1,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  hint: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  option: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  optionSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#e3f2fd',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  backButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    marginRight: 8,
  },
  backButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  nextButton: {
    flex: 2,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#007AFF',
  },
  nextButtonDisabled: {
    backgroundColor: '#ccc',
  },
  nextButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
