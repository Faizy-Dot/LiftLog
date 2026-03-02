import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Card } from '../components/Card';
import { getWorkouts } from '../storage/workoutStorage';
import { formatDate } from '../utils/dateUtils';

const BG = '#121212';
const ACCENT = '#00C853';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';

export function WorkoutListScreen({ navigation }) {
  const [workouts, setWorkouts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadWorkouts = useCallback(async () => {
    const list = await getWorkouts();
    setWorkouts(list);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadWorkouts();
    }, [loadWorkouts])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadWorkouts();
    setRefreshing(false);
  }, [loadWorkouts]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate('WorkoutDetail', { workoutId: item.id })
      }
    >
      <Card>
        <Text style={styles.workoutName}>{item.name}</Text>
        <Text style={styles.workoutDate}>{formatDate(item.date)}</Text>
        <Text style={styles.exerciseCount}>
          {item.exercises ? item.exercises.length : 0} exercises
        </Text>
      </Card>
    </TouchableOpacity>
  );

  const emptyComponent = (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No workouts yet</Text>
      <Text style={styles.emptyText}>
        Tap the + button to add your first workout
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={
          workouts.length === 0 ? styles.emptyList : styles.listContent
        }
        ListEmptyComponent={emptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={ACCENT}
          />
        }
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddWorkout')}
        activeOpacity={0.9}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  listContent: {
    paddingVertical: 16,
    paddingBottom: 88,
  },
  emptyList: {
    flexGrow: 1,
    paddingBottom: 88,
  },
  workoutName: {
    fontSize: 18,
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
    fontSize: 13,
    color: ACCENT,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: TEXT,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: TEXT_MUTED,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabText: {
    fontSize: 28,
    color: BG,
    fontWeight: '300',
    lineHeight: 32,
  },
});
