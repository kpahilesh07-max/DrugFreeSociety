// File: src/components/HelplineCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../context/AppContext';
import { Helpline } from '../data/helplines';
import Button from './Button';
import { callNumber } from '../utils/navigationHelpers';

interface HelplineCardProps {
  helpline: Helpline;
}

export default function HelplineCard({ helpline }: HelplineCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{helpline.name}</Text>
        <Text style={styles.description}>{helpline.description}</Text>
        <Text style={styles.availability}>{helpline.availability}</Text>
        <Text style={styles.number}>{helpline.number}</Text>
      </View>
      <Button
        title="Call"
        variant="primary"
        onPress={() => callNumber(helpline.number)}
        style={styles.callButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
    paddingRight: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  availability: {
    fontSize: 11,
    color: colors.secondary,
    marginTop: 4,
    fontWeight: '600',
  },
  number: {
    fontSize: 14,
    color: colors.textPrimary,
    marginTop: 4,
    fontWeight: '600',
  },
  callButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
});
