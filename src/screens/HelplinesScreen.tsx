// File: src/screens/HelplinesScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../context/AppContext';
import Header from '../components/Header';
import HelplineCard from '../components/HelplineCard';
import { helplines } from '../data/helplines';
import { deAddictionCenters } from '../data/deAddictionCenters';

export default function HelplinesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Header
        title="Helplines & Resources"
        subtitle="Help is always available \u2014 you\u2019re not alone."
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Helplines</Text>
        {helplines.map((h) => (
          <HelplineCard key={h.id} helpline={h} />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nearby Support Centers</Text>
        {deAddictionCenters.map((center) => (
          <View key={center.id} style={styles.centerCard}>
            <Text style={styles.centerName}>{center.name}</Text>
            <Text style={styles.centerAddress}>{center.address}</Text>
            <Text style={styles.centerContact}>{center.contact}</Text>
          </View>
        ))}
        <Text style={styles.centerDisclaimer}>
          Center listings are sample data for demonstration. Please verify
          local resources in your area.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  centerCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  centerName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  centerAddress: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  centerContact: {
    fontSize: 13,
    color: colors.textPrimary,
    marginTop: 4,
    fontWeight: '600',
  },
  centerDisclaimer: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 4,
    fontStyle: 'italic',
  },
});
