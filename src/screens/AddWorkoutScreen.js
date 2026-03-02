import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { addWorkout } from '../storage/workoutStorage';

const BG = '#121212';
const CARD_BG = '#1E1E1E';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';
const ACCENT = '#00C853';
const BORDER = '#333333';

const emptyExercise = () => ({
  name: '',
  sets: '',
  reps: '',
  weight: '',
});

function validateNumber(value, allowEmpty) {
  if (allowEmpty && (value === '' || value == null)) return true;
  const n = parseFloat(value);
  return !isNaN(n) && n >= 0;
}

function validateExercise(ex) {
  const name = (ex.name || '').trim();
  if (!name) return 'Exercise name is required';
  if (!validateNumber(ex.sets, false)) return 'Sets must be a valid number';
  if (!validateNumber(ex.reps, false)) return 'Reps must be a valid number';
  if (!validateNumber(ex.weight, true)) return 'Weight must be a valid number';
  return null;
}

export function AddWorkoutScreen({ navigation }) {
  const [workoutName, setWorkoutName] = useState('');
  const [exercises, setExercises] = useState([emptyExercise()]);

  const updateExercise = (index, field, value) => {
    setExercises((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const addExercise = () => {
    setExercises((prev) => [...prev, emptyExercise()]);
  };

  const removeExercise = (index) => {
    if (exercises.length <= 1) return;
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    const name = (workoutName || '').trim();
    if (!name) {
      Alert.alert('Validation', 'Please enter a workout name.');
      return;
    }

    const validatedExercises = [];
    for (let i = 0; i < exercises.length; i++) {
      const err = validateExercise(exercises[i]);
      if (err) {
        Alert.alert('Validation', `Exercise ${i + 1}: ${err}`);
        return;
      }
      validatedExercises.push({
        name: exercises[i].name.trim(),
        sets: parseInt(exercises[i].sets, 10),
        reps: parseInt(exercises[i].reps, 10),
        weight:
          exercises[i].weight === ''
            ? null
            : parseFloat(exercises[i].weight),
      });
    }

    await addWorkout({
      name,
      exercises: validatedExercises,
    });
    navigation.goBack();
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
          <Text style={styles.label}>Workout name</Text>
          <TextInput
            style={styles.input}
            value={workoutName}
            onChangeText={setWorkoutName}
            placeholder="e.g. Push Day"
            placeholderTextColor={TEXT_MUTED}
            autoCapitalize="words"
          />
        </Card>

        <Text style={styles.sectionTitle}>Exercises</Text>
        {exercises.map((ex, index) => (
          <Card key={index} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <Text style={styles.exerciseLabel}>Exercise {index + 1}</Text>
              {exercises.length > 1 && (
                <TouchableOpacity
                  onPress={() => removeExercise(index)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              )}
            </View>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={ex.name}
              onChangeText={(v) => updateExercise(index, 'name', v)}
              placeholder="e.g. Bench Press"
              placeholderTextColor={TEXT_MUTED}
              autoCapitalize="words"
            />
            <View style={styles.row}>
              <View style={styles.half}>
                <Text style={styles.fieldLabel}>Sets</Text>
                <TextInput
                  style={styles.input}
                  value={ex.sets}
                  onChangeText={(v) => updateExercise(index, 'sets', v)}
                  placeholder="0"
                  placeholderTextColor={TEXT_MUTED}
                  keyboardType="number-pad"
                />
              </View>
              <View style={styles.half}>
                <Text style={styles.fieldLabel}>Reps</Text>
                <TextInput
                  style={styles.input}
                  value={ex.reps}
                  onChangeText={(v) => updateExercise(index, 'reps', v)}
                  placeholder="0"
                  placeholderTextColor={TEXT_MUTED}
                  keyboardType="number-pad"
                />
              </View>
            </View>
            <Text style={styles.fieldLabel}>Weight (kg)</Text>
            <TextInput
              style={styles.input}
              value={ex.weight}
              onChangeText={(v) => updateExercise(index, 'weight', v)}
              placeholder="Optional"
              placeholderTextColor={TEXT_MUTED}
              keyboardType="decimal-pad"
            />
          </Card>
        ))}

        <TouchableOpacity style={styles.addExerciseBtn} onPress={addExercise}>
          <Text style={styles.addExerciseText}>+ Add exercise</Text>
        </TouchableOpacity>

        <PrimaryButton
          title="Save workout"
          onPress={handleSave}
          style={styles.saveBtn}
        />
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXT,
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  exerciseCard: {
    marginTop: 0,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  exerciseLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT,
  },
  removeText: {
    fontSize: 14,
    color: '#E57373',
  },
  fieldLabel: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginBottom: 6,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
  addExerciseBtn: {
    marginHorizontal: 16,
    marginTop: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: ACCENT,
    borderRadius: 12,
    borderStyle: 'dashed',
  },
  addExerciseText: {
    fontSize: 16,
    color: ACCENT,
    fontWeight: '600',
  },
  saveBtn: {
    marginHorizontal: 16,
    marginTop: 24,
  },
});
