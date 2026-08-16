// File: src/components/AwarenessCard.tsx
import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { colors } from '../context/AppContext';

interface AwarenessCardProps {
  title: string;
  description?: string;
  emoji?: string;
  onPress: () => void;
  backgroundColor?: string;
}

export default function AwarenessCard({
  title,
  description,
  emoji,
  onPress,
  backgroundColor,
}: AwarenessCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: backgroundColor ?? colors.card },
        pressed && { opacity: 0.85 },
      ]}
    >
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    flexBasis: '47%',
    minHeight: 110,
    justifyContent: 'space-between',
    boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.05)',
  },
  emoji: {
    fontSize: 26,
  },
  textWrap: {
    marginTop: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
