// File: src/components/TopicCard.tsx
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../context/AppContext';
import { Topic } from '../data/topics';

interface TopicCardProps {
  topic: Topic;
  onPress: () => void;
}

export default function TopicCard({ topic, onPress }: TopicCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <Text style={styles.title}>{topic.title}</Text>
      <Text style={styles.summary} numberOfLines={2}>
        {topic.summary}
      </Text>
      <Text style={styles.arrow}>Read more \u2192</Text>
    </Pressable>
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
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  summary: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  arrow: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});
