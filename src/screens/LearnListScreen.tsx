// File: src/screens/LearnListScreen.tsx
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { colors } from '../context/AppContext';
import Header from '../components/Header';
import TopicCard from '../components/TopicCard';
import { topics } from '../data/topics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'LearnList'>;

export default function LearnListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <Header
            title="Learn"
            subtitle="Clear, simple facts to help you stay informed."
          />
        }
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TopicCard
            topic={item}
            onPress={() =>
              navigation.navigate('LearnDetail', { topicId: item.id })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
});
