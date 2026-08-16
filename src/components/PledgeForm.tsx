// File: src/components/PledgeForm.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { colors } from '../context/AppContext';
import Button from './Button';

interface PledgeFormProps {
  onSubmit: (name: string) => Promise<void> | void;
  submitting?: boolean;
}

export default function PledgeForm({ onSubmit, submitting }: PledgeFormProps) {
  const [name, setName] = useState('');
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!checked) {
      setError('Please check the box to confirm your pledge.');
      return;
    }
    setError(null);
    await onSubmit(name.trim());
  };

  return (
    <View>
      <Text style={styles.label}>Your Name (optional)</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
      />

      <Pressable
        style={styles.checkboxRow}
        onPress={() => setChecked((prev) => !prev)}
      >
        <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
          {checked ? <Text style={styles.checkmark}>\u2713</Text> : null}
        </View>
        <Text style={styles.checkboxLabel}>
          I pledge to stay drug-free and make healthy choices for myself and
          my community.
        </Text>
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button
        title="Submit Pledge"
        onPress={handleSubmit}
        loading={!!submitting}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
    backgroundColor: colors.card,
    marginBottom: 20,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.primary,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
  },
  checkmark: {
    color: '#fff',
    fontWeight: '700',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    marginTop: 8,
  },
});
