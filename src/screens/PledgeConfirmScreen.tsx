// File: src/screens/PledgeConfirmScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, Share } from 'react-native';
import { colors, useAppContext } from '../context/AppContext';
import Button from '../components/Button';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'PledgeConfirm'>;

export default function PledgeConfirmScreen({ navigation }: Props) {
  const { pledge } = useAppContext();

  const shareMessage = `I just pledged to stay drug-free! Join me in making healthy choices for a brighter future. \u{1F331}`;

  const handleShare = async () => {
    try {
      await Share.share({ message: shareMessage });
    } catch (error) {
      // Sharing may be cancelled by the user; nothing to handle.
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{'\u{1F389}'}</Text>
      <Text style={styles.title}>Thank You{pledge?.name && pledge.name !== 'Anonymous' ? `, ${pledge.name}` : ''}!</Text>
      <Text style={styles.subtitle}>
        Your pledge to stay drug-free has been saved on this device.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>{shareMessage}</Text>
      </View>

      <Button title="Share My Pledge" onPress={handleShare} style={{ width: '100%', marginTop: 24 }} />
      <Button
        title="Back to Home"
        variant="outline"
        onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
        style={{ width: '100%', marginTop: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    width: '100%',
  },
  cardText: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 21,
    textAlign: 'center',
  },
});
