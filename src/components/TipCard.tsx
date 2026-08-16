// File: src/components/TipCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../context/AppContext';

interface TipCardProps {
  text: string;
}

export default function TipCard({ text }: TipCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.quoteMark}>\u201C</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 28,
    minHeight: 180,
    justifyContent: 'center',
  },
  quoteMark: {
    fontSize: 48,
    color: 'rgba(255,255,255,0.4)',
    fontWeight: '700',
    marginBottom: -10,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    lineHeight: 26,
  },
});
