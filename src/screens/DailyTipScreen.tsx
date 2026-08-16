// File: src/screens/DailyTipScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../context/AppContext';
import Header from '../components/Header';
import TipCard from '../components/TipCard';
import Button from '../components/Button';
import { tipsAndQuotes } from '../data/tipsAndQuotes';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

export default function DailyTipScreen() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    (async () => {
      const savedIndex = await getItem<number>(STORAGE_KEYS.LAST_TIP_INDEX);
      if (savedIndex !== null && savedIndex < tipsAndQuotes.length) {
        setIndex(savedIndex);
      } else {
        setIndex(Math.floor(Math.random() * tipsAndQuotes.length));
      }
    })();
  }, []);

  const handleRefresh = async () => {
    let nextIndex = Math.floor(Math.random() * tipsAndQuotes.length);
    // Avoid repeating the same tip twice in a row when possible.
    if (tipsAndQuotes.length > 1 && nextIndex === index) {
      nextIndex = (nextIndex + 1) % tipsAndQuotes.length;
    }
    setIndex(nextIndex);
    await setItem(STORAGE_KEYS.LAST_TIP_INDEX, nextIndex);
  };

  const currentTip = tipsAndQuotes[index];

  return (
    <View style={styles.container}>
      <Header title="Daily Tip" subtitle="A little motivation for today." />
      <View style={styles.cardWrap}>
        {currentTip ? <TipCard text={currentTip.text} /> : null}
      </View>
      <Button
        title="Show Another Tip"
        onPress={handleRefresh}
        variant="secondary"
        style={styles.refreshButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  cardWrap: {
    marginTop: 16,
  },
  refreshButton: {
    marginTop: 24,
  },
});
