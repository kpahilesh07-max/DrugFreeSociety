// File: src/screens/SelfCheckResultScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../context/AppContext';
import Button from '../components/Button';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'SelfCheckResult'>;

function getRiskBand(total: number, maxPossible: number) {
  const ratio = total / maxPossible;
  if (ratio < 0.34) {
    return {
      label: 'Low Reflection Score',
      color: colors.success,
      message:
        'Your answers suggest you\u2019re generally confident and informed about staying safe. Keep it up, and remember support is always available if things ever change.',
    };
  }
  if (ratio < 0.67) {
    return {
      label: 'Moderate Reflection Score',
      color: colors.warning,
      message:
        'Your answers suggest there may be some situations or pressures worth thinking through further. Consider exploring the Learn section or talking to someone you trust.',
    };
  }
  return {
    label: 'High Reflection Score',
    color: colors.danger,
    message:
      'Your answers suggest it could really help to talk to someone \u2014 a counselor, trusted adult, or helpline. Reaching out is a strong, positive step.',
  };
}

export default function SelfCheckResultScreen({ route, navigation }: Props) {
  const { total, maxPossible } = route.params;
  const band = getRiskBand(total, maxPossible);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View style={[styles.resultCard, { borderColor: band.color }]}>
        <Text style={[styles.resultLabel, { color: band.color }]}>
          {band.label}
        </Text>
        <Text style={styles.resultMessage}>{band.message}</Text>
      </View>

      <View style={styles.disclaimerBox}>
        <Text style={styles.disclaimerText}>
          This is not a medical diagnosis. Please consult a professional for
          advice tailored to your situation.
        </Text>
      </View>

      <Button
        title="View Helplines & Resources"
        onPress={() => navigation.navigate('Helplines')}
        style={{ marginTop: 8 }}
      />
      <Button
        title="Back to Home"
        variant="outline"
        onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
        style={{ marginTop: 12 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  resultCard: {
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 20,
    backgroundColor: colors.card,
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },
  resultMessage: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 21,
  },
  disclaimerBox: {
    backgroundColor: '#FFF6E5',
    borderColor: colors.warning,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  disclaimerText: {
    fontSize: 12.5,
    color: '#7A5900',
    lineHeight: 18,
  },
});
