// File: src/screens/SelfCheckScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { colors } from '../context/AppContext';
import Header from '../components/Header';
import Button from '../components/Button';
import { selfCheckQuestions } from '../data/selfCheckQuestions';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'SelfCheck'>;

export default function SelfCheckScreen({ navigation }: Props) {
  // Map of questionId -> selected score
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const allAnswered =
    Object.keys(answers).length === selfCheckQuestions.length;

  const handleSelect = (questionId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleSubmit = () => {
    const total = Object.values(answers).reduce((sum, s) => sum + s, 0);
    const maxPossible = selfCheckQuestions.length * 3;
    navigation.navigate('SelfCheckResult', { total, maxPossible });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Header
        title="Self-Check"
        subtitle="A quick, private reflection \u2014 not a medical test."
      />

      <View style={styles.disclaimerBox}>
        <Text style={styles.disclaimerText}>
          This self-check is for personal reflection only. It is not a
          medical diagnosis. Please consult a professional for advice.
        </Text>
      </View>

      <View style={styles.questionsWrap}>
        {selfCheckQuestions.map((q, index) => (
          <View key={q.id} style={styles.questionBlock}>
            <Text style={styles.questionText}>
              {index + 1}. {q.question}
            </Text>
            <View style={styles.optionsRow}>
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.score;
                return (
                  <Pressable
                    key={opt.label}
                    onPress={() => handleSelect(q.id, opt.score)}
                    style={[
                      styles.optionChip,
                      selected && styles.optionChipSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selected && styles.optionTextSelected,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </View>

      <Button
        title="See My Result"
        onPress={handleSubmit}
        disabled={!allAnswered}
        style={styles.submitButton}
      />
      {!allAnswered ? (
        <Text style={styles.hint}>
          Answer all questions to see your reflection result.
        </Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  disclaimerBox: {
    backgroundColor: '#FFF6E5',
    borderColor: colors.warning,
    borderWidth: 1,
    borderRadius: 12,
    marginHorizontal: 20,
    padding: 14,
    marginBottom: 16,
  },
  disclaimerText: {
    fontSize: 12.5,
    color: '#7A5900',
    lineHeight: 18,
  },
  questionsWrap: {
    paddingHorizontal: 20,
    gap: 20,
  },
  questionBlock: {
    marginBottom: 4,
  },
  questionText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 10,
    lineHeight: 21,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: colors.card,
  },
  optionChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 12.5,
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  submitButton: {
    marginHorizontal: 20,
    marginTop: 28,
  },
  hint: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 10,
  },
});
