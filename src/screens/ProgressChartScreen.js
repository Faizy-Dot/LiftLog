import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LineChart } from 'react-native-chart-kit';
import { Card } from '../components/Card';
import { getWorkouts } from '../storage/workoutStorage';
import { getStartOfWeek } from '../utils/dateUtils';

const BG = '#121212';
const CARD_BG = '#1E1E1E';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';
const ACCENT = '#00C853';

const chartConfig = {
  backgroundColor: CARD_BG,
  backgroundGradientFrom: CARD_BG,
  backgroundGradientTo: CARD_BG,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 200, 83, ${opacity})`,
  labelColor: () => TEXT_MUTED,
  style: {
    borderRadius: 16,
    padding: 16,
  },
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: ACCENT,
  },
};

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getWeekData(workouts) {
  const now = new Date();
  const start = getStartOfWeek(now);
  const dayMs = 24 * 60 * 60 * 1000;
  const counts = [0, 0, 0, 0, 0, 0, 0];

  workouts.forEach((w) => {
    const d = new Date(w.date);
    const dayIndex = d.getDay();
    const dayStart = start + dayIndex * dayMs;
    const dayEnd = dayStart + dayMs - 1;
    if (w.date >= dayStart && w.date <= dayEnd) {
      counts[dayIndex] += 1;
    }
  });

  return {
    labels: DAY_LABELS,
    datasets: [{ data: counts }],
  };
}

export function ProgressChartScreen() {
  const [workouts, setWorkouts] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const list = await getWorkouts();
        setWorkouts(list);
      };
      load();
    }, [])
  );

  const weekData = getWeekData(workouts);
  const totalThisWeek = weekData.datasets[0].data.reduce((a, b) => a + b, 0);
  const screenWidth = Dimensions.get('window').width - 48;

  return (
    <View style={styles.container}>
      <Card style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Workouts this week</Text>
        <Text style={styles.summaryValue}>{totalThisWeek}</Text>
      </Card>
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>Weekly activity</Text>
        <LineChart
          data={weekData}
          width={screenWidth}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          withInnerLines={false}
          withOuterLines={true}
          fromZero
          yAxisSuffix=""
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingVertical: 16,
  },
  summaryCard: {
    marginBottom: 16,
  },
  summaryLabel: {
    fontSize: 14,
    color: TEXT_MUTED,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: '700',
    color: ACCENT,
  },
  chartCard: {
    marginBottom: 0,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT,
    marginBottom: 12,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});
