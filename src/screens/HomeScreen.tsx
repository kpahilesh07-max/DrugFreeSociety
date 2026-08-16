// File: src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../context/AppContext';
import Header from '../components/Header';
import AwarenessCard from '../components/AwarenessCard';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { MainTabParamList, RootStackParamList } from '../navigation/AppNavigator';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      <Header title="Drug-Free Life" subtitle="Awareness, support, and a healthier tomorrow." />

      <View style={styles.banner}>
        <Text style={styles.bannerStat}>90%</Text>
        <Text style={styles.bannerText}>
          of young people who avoid substances in their teens report better
          long-term physical and mental health.
        </Text>
      </View>

      <View style={styles.grid}>
        <AwarenessCard
          title="Learn"
          description="Facts & guidance"
          emoji="📚"
          onPress={() => navigation.navigate('LearnList')}
        />
        <AwarenessCard
          title="Self-Check"
          description="Reflect on habits"
          emoji="🧭"
          onPress={() => navigation.navigate('SelfCheck')}
        />
        <AwarenessCard
          title="Helplines"
          description="Get support now"
          emoji="📞"
          onPress={() => navigation.navigate('Helplines')}
        />
        <AwarenessCard
          title="Take Pledge"
          description="Commit to yourself"
          emoji="✏️"
          onPress={() => navigation.navigate('Pledge')}
        />
        <AwarenessCard
          title="Daily Tip"
          description="Get inspired"
          emoji="🌟"
          onPress={() => navigation.navigate('DailyTip')}
          backgroundColor={colors.secondary}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  banner: {
    backgroundColor: colors.primary,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bannerStat: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
  },
  bannerText: {
    flex: 1,
    color: '#fff',
    fontSize: 13,
    lineHeight: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    rowGap: 12,
  },
});
