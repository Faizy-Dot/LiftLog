import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { getWorkouts, getLastBMI } from '../storage/workoutStorage';

const BG = '#121212';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';
const ACCENT = '#00C853';

function getStats(workouts) {
  let totalExercises = 0;
  workouts.forEach((w) => {
    totalExercises += (w.exercises && w.exercises.length) || 0;
  });
  return {
    totalWorkouts: workouts.length,
    totalExercises,
  };
}

export function ProfileScreen({ navigation }) {
  const [stats, setStats] = useState({ totalWorkouts: 0, totalExercises: 0 });
  const [lastBMI, setLastBMI] = useState(null);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const workouts = await getWorkouts();
        const savedBMI = await getLastBMI();
        setStats(getStats(workouts));
        setLastBMI(savedBMI);
      };
      load();
    }, [])
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>L</Text>
        </View>
        <Text style={styles.title}>LiftLog</Text>
        <Text style={styles.subtitle}>Gym Workout Tracker</Text>
      </View>

      <Card>
        <Text style={styles.statLabel}>Total workouts</Text>
        <Text style={styles.statValue}>{stats.totalWorkouts}</Text>
      </Card>
      <Card>
        <Text style={styles.statLabel}>Total exercises</Text>
        <Text style={styles.statValue}>{stats.totalExercises}</Text>
      </Card>
      <Card>
        <Text style={styles.statLabel}>Last BMI result</Text>
        <Text style={styles.statValue}>
          {lastBMI ? lastBMI.bmi : '—'}
          {lastBMI && lastBMI.category ? (
            <Text style={styles.statCategory}> ({lastBMI.category})</Text>
          ) : null}
        </Text>
      </Card>

      <TouchableOpacity
        style={styles.privacyButton}
        onPress={() => navigation.navigate('PrivacyPolicy')}
        activeOpacity={0.8}
      >
        <Text style={styles.privacyButtonText}>Privacy Policy</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingVertical: 24,
    paddingBottom: 48,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: BG,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: TEXT_MUTED,
  },
  statLabel: {
    fontSize: 14,
    color: TEXT_MUTED,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '600',
    color: TEXT,
  },
  statCategory: {
    fontSize: 16,
    fontWeight: '400',
    color: TEXT_MUTED,
  },
  privacyButton: {
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: TEXT_MUTED,
  },
  privacyButtonText: {
    fontSize: 16,
    color: TEXT,
    fontWeight: '500',
  },
});
