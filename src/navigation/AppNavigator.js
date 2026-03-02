import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import { WorkoutListScreen } from '../screens/WorkoutListScreen';
import { AddWorkoutScreen } from '../screens/AddWorkoutScreen';
import { WorkoutDetailScreen } from '../screens/WorkoutDetailScreen';
import { ProgressChartScreen } from '../screens/ProgressChartScreen';
import { BMICalculatorScreen } from '../screens/BMICalculatorScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { PrivacyPolicyScreen } from '../screens/PrivacyPolicyScreen';

const Tab = createBottomTabNavigator();
const WorkoutStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

const BG = '#121212';
const ACCENT = '#00C853';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';

function WorkoutStackNavigator() {
  return (
    <WorkoutStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: BG },
        headerTintColor: TEXT,
        headerTitleStyle: { fontWeight: '600', fontSize: 18 },
        contentStyle: { backgroundColor: BG },
      }}
    >
      <WorkoutStack.Screen
        name="WorkoutList"
        component={WorkoutListScreen}
        options={{ title: 'Workouts' }}
      />
      <WorkoutStack.Screen
        name="AddWorkout"
        component={AddWorkoutScreen}
        options={{ title: 'Add Workout' }}
      />
      <WorkoutStack.Screen
        name="WorkoutDetail"
        component={WorkoutDetailScreen}
        options={{ title: 'Workout Details' }}
      />
    </WorkoutStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: BG },
        headerTintColor: TEXT,
        headerTitleStyle: { fontWeight: '600', fontSize: 18 },
        contentStyle: { backgroundColor: BG },
      }}
    >
      <ProfileStack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
      <ProfileStack.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicyScreen}
        options={{ title: 'Privacy Policy' }}
      />
    </ProfileStack.Navigator>
  );
}


const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#020617',
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={AppTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1E1E1E',
            borderTopColor: '#333333',
          },
          tabBarActiveTintColor: ACCENT,
          tabBarInactiveTintColor: TEXT_MUTED,
          tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
        }}
      >
        <Tab.Screen
          name="WorkoutsTab"
          component={WorkoutStackNavigator}
          options={{
            tabBarLabel: 'Workouts',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ color, fontSize: size || 22 }}>🏋️</Text>
            ),
          }}
        />
        <Tab.Screen
          name="ProgressTab"
          component={ProgressChartScreen}
          options={{
            tabBarLabel: 'Progress',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ color, fontSize: size || 22 }}>📈</Text>
            ),
          }}
        />
        <Tab.Screen
          name="BMITab"
          component={BMICalculatorScreen}
          options={{
            tabBarLabel: 'BMI',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ color, fontSize: size || 22 }}>⚖️</Text>
            ),
          }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileStackNavigator}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ color, fontSize: size || 22 }}>👤</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
