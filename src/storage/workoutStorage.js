import AsyncStorage from '@react-native-async-storage/async-storage';

const WORKOUTS_KEY = '@liftlog_workouts';
const BMI_KEY = '@liftlog_last_bmi';

/**
 * Get all workouts from storage
 */
export async function getWorkouts() {
  try {
    const raw = await AsyncStorage.getItem(WORKOUTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Save workouts array to storage
 */
export async function saveWorkouts(workouts) {
  try {
    await AsyncStorage.setItem(WORKOUTS_KEY, JSON.stringify(workouts));
    return true;
  } catch {
    return false;
  }
}

/**
 * Add a single workout and return updated list
 */
export async function addWorkout(workout) {
  const workouts = await getWorkouts();
  const newWorkout = {
    id: Date.now().toString(),
    name: workout.name || 'Workout',
    date: Date.now(),
    exercises: workout.exercises || [],
  };
  workouts.unshift(newWorkout);
  await saveWorkouts(workouts);
  return workouts;
}

/**
 * Get workout by id
 */
export async function getWorkoutById(id) {
  const workouts = await getWorkouts();
  return workouts.find((w) => w.id === id) || null;
}

/**
 * Get last saved BMI
 */
export async function getLastBMI() {
  try {
    const raw = await AsyncStorage.getItem(BMI_KEY);
    return raw != null ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Save last BMI result { bmi, category, date }
 */
export async function saveLastBMI(data) {
  try {
    await AsyncStorage.setItem(BMI_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
