import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const ACCENT = '#00C853';
const BG = '#121212';

export function PrimaryButton({ title, onPress, style, textStyle }) {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: ACCENT,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: BG,
    fontSize: 16,
    fontWeight: '600',
  },
});
