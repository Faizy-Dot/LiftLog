import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import {
  calculateBMI,
  getBMICategory,
  formatBMI,
} from '../utils/bmiUtils';
import { getLastBMI, saveLastBMI } from '../storage/workoutStorage';

const BG = '#121212';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';
const ACCENT = '#00C853';
const BORDER = '#333333';

export function BMICalculatorScreen() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);
  const [lastSaved, setLastSaved] = useState(null);

  React.useEffect(() => {
    const load = async () => {
      const saved = await getLastBMI();
      setLastSaved(saved);
    };
    load();
  }, []);

  const handleCalculate = async () => {
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (!height || !weight) {
      Alert.alert('Validation', 'Please enter both height and weight.');
      return;
    }
    if (isNaN(heightNum) || heightNum <= 0 || heightNum > 300) {
      Alert.alert('Validation', 'Please enter a valid height (1–300 cm).');
      return;
    }
    if (isNaN(weightNum) || weightNum <= 0 || weightNum > 500) {
      Alert.alert('Validation', 'Please enter a valid weight (1–500 kg).');
      return;
    }

    const bmi = calculateBMI(heightNum, weightNum);
    const category = getBMICategory(bmi);
    const formatted = formatBMI(bmi);
    setResult({ bmi: formatted, category });

    await saveLastBMI({
      bmi: formatted,
      category,
      date: Date.now(),
    });
    setLastSaved({ bmi: formatted, category });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Card>
          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            value={height}
            onChangeText={setHeight}
            placeholder="e.g. 175"
            placeholderTextColor={TEXT_MUTED}
            keyboardType="decimal-pad"
          />
          <Text style={[styles.label, styles.labelTop]}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            placeholder="e.g. 70"
            placeholderTextColor={TEXT_MUTED}
            keyboardType="decimal-pad"
          />
          <PrimaryButton
            title="Calculate BMI"
            onPress={handleCalculate}
            style={styles.calcBtn}
          />
        </Card>

        {result && (
          <Card style={styles.resultCard}>
            <Text style={styles.resultLabel}>Your BMI</Text>
            <Text style={styles.resultValue}>{result.bmi}</Text>
            <Text style={styles.resultCategory}>{result.category}</Text>
          </Card>
        )}

        {lastSaved && (
          <Card style={styles.lastCard}>
            <Text style={styles.lastLabel}>Last saved result</Text>
            <Text style={styles.lastValue}>{lastSaved.bmi}</Text>
            <Text style={styles.lastCategory}>{lastSaved.category}</Text>
          </Card>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    color: TEXT_MUTED,
    marginBottom: 8,
  },
  labelTop: {
    marginTop: 16,
  },
  input: {
    backgroundColor: BG,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: TEXT,
  },
  calcBtn: {
    marginTop: 24,
  },
  resultCard: {
    marginTop: 16,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 14,
    color: TEXT_MUTED,
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 36,
    fontWeight: '700',
    color: ACCENT,
    marginBottom: 4,
  },
  resultCategory: {
    fontSize: 18,
    color: TEXT,
    fontWeight: '500',
  },
  lastCard: {
    marginTop: 16,
    alignItems: 'center',
  },
  lastLabel: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginBottom: 4,
  },
  lastValue: {
    fontSize: 24,
    fontWeight: '600',
    color: TEXT,
  },
  lastCategory: {
    fontSize: 14,
    color: TEXT_MUTED,
  },
});
