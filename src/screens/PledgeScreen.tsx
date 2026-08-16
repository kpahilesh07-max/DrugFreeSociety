// File: src/screens/PledgeScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors, useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import PledgeForm from '../components/PledgeForm';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Pledge'>;

export default function PledgeScreen({ navigation }: Props) {
  const { setPledge } = useAppContext();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (name: string) => {
    setSubmitting(true);
    try {
      const pledgeData = {
        name: name || 'Anonymous',
        pledgedAt: new Date().toISOString(),
      };
      await setPledge(pledgeData);
      navigation.navigate('PledgeConfirm');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Header
        title="Take the Pledge"
        subtitle="A small commitment can make a big difference."
      />
      <View style={{ marginTop: 12 }}>
        <PledgeForm onSubmit={handleSubmit} submitting={submitting} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
