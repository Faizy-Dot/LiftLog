import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const BG = '#121212';
const TEXT = '#FFFFFF';
const TEXT_MUTED = '#B0B0B0';

export function PrivacyPolicyScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Privacy Policy</Text>
      <Text style={styles.updated}>Last updated: March 2025</Text>

      <Text style={styles.heading}>1. Data storage</Text>
      <Text style={styles.paragraph}>
        LiftLog stores all your workout data locally on your device. Your
        workouts, exercises, sets, reps, weight, and BMI results are saved
        only on your phone and are not transmitted to any external server.
      </Text>

      <Text style={styles.heading}>2. Personal data</Text>
      <Text style={styles.paragraph}>
        We do not collect, store, or share any personal data. The app does not
        require an account or any personal information to function. All data
        you enter remains under your control on your device.
      </Text>

      <Text style={styles.heading}>3. Third-party data collection</Text>
      <Text style={styles.paragraph}>
        LiftLog does not use third-party analytics, advertising, or tracking
        services. No data is sent to or shared with third parties.
      </Text>

      <Text style={styles.heading}>4. Contact</Text>
      <Text style={styles.paragraph}>
        If you have questions about this privacy policy or the app, you can
        contact us at: support@example.com
      </Text>

      <Text style={styles.footer}>
        By using LiftLog, you agree to this privacy policy. We may update this
        policy from time to time; continued use of the app after changes
        constitutes acceptance of the updated policy.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 8,
  },
  updated: {
    fontSize: 13,
    color: TEXT_MUTED,
    marginBottom: 24,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXT,
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 15,
    color: TEXT_MUTED,
    lineHeight: 24,
    marginBottom: 8,
  },
  footer: {
    fontSize: 14,
    color: TEXT_MUTED,
    lineHeight: 22,
    marginTop: 24,
    fontStyle: 'italic',
  },
});
