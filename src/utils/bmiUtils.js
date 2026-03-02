/**
 * Calculate BMI: weight (kg) / (height (m))^2
 */
export function calculateBMI(heightCm, weightKg) {
  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    return null;
  }
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

/**
 * Get BMI category label
 */
export function getBMICategory(bmi) {
  if (bmi == null || bmi <= 0) return null;
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

/**
 * Format BMI to 2 decimal places
 */
export function formatBMI(bmi) {
  if (bmi == null || isNaN(bmi)) return null;
  return Number(bmi).toFixed(2);
}
