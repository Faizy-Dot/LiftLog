import React from 'react';
import { View, StyleSheet } from 'react-native';

const BACKGROUND = '#1E1E1E';
const BORDER_RADIUS = 12;

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: BACKGROUND,
    borderRadius: BORDER_RADIUS,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
});
