import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { Card } from '../components/Card';
import { getWorkoutById } from '../storage/workoutStorage';
import { formatDate } from '../utils/dateUtils';

const BG = '#121212';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';
const ACCENT = '#00C853';

export function WorkoutDetailScreen() {
  const route = useRoute();
  const { workoutId } = route.params || {};
  const [workout, setWorkout] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;
      const load = async () => {
        const w = await getWorkoutById(workoutId);
        if (mounted) setWorkout(w);
      };
      load();
      return () => {
        mounted = false;
      };
    }, [workoutId])
  );

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholder}>Loading...</Text>
      </View>
    );
  }

  const exercises = workout.exercises || [];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card>
          <Text style={styles.workoutName}>{workout.name}</Text>
          <Text style={styles.workoutDate}>{formatDate(workout.date)}</Text>
          <Text style={styles.exerciseCount}>
            {exercises.length} exercise{exercises.length !== 1 ? 's' : ''}
          </Text>
        </Card>
        {exercises.map((ex, index) => (
          <Card key={`${ex.name}-${index}`} style={styles.exerciseCard}>
            <Text style={styles.exerciseName}>{ex.name || 'Exercise'}</Text>
            <Text style={styles.exerciseDetail}>
              Sets: {ex.sets} × Reps: {ex.reps}
              {ex.weight != null && ex.weight !== ''
                ? ` • ${ex.weight} kg`
                : ''}
            </Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 32,
  },
  placeholder: {
    color: TEXT_MUTED,
    textAlign: 'center',
    marginTop: 24,
  },
  workoutName: {
    fontSize: 20,
    fontWeight: '600',
    color: TEXT,
    marginBottom: 4,
  },
  workoutDate: {
    fontSize: 14,
    color: TEXT_MUTED,
    marginBottom: 2,
  },
  exerciseCount: {
    fontSize: 14,
    color: ACCENT,
  },
  exerciseCard: {
    marginTop: 0,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT,
    marginBottom: 4,
  },
  exerciseDetail: {
    fontSize: 14,
    color: TEXT_MUTED,
  },
});
