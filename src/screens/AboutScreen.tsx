// File: src/screens/AboutScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from 'react-native';
import { colors, useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import { openExternalLink } from '../utils/navigationHelpers';

const externalLinks = [
  { id: 'who', label: 'World Health Organization \u2013 Substance Use', url: 'https://www.who.int/health-topics/drugs-psychoactive' },
  { id: 'unodc', label: 'UN Office on Drugs and Crime', url: 'https://www.unodc.org' },
  { id: 'nida', label: 'National Institute on Drug Abuse', url: 'https://nida.nih.gov' },
];

export default function AboutScreen() {
  const { notificationsEnabled, setNotificationsEnabled } = useAppContext();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Header title="About & Settings" />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This App</Text>
        <Text style={styles.paragraph}>
          Drug-Free Life is an awareness app designed to help students and
          young adults understand the risks of drug misuse, build confidence
          to make healthy choices, and find support when they need it. All
          content here is for educational purposes and does not replace
          professional medical or legal advice.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Daily Reminder Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={(value) => setNotificationsEnabled(value)}
            trackColor={{ true: colors.primary, false: colors.border }}
          />
        </View>
        <Pressable style={styles.settingRow}>
          <Text style={styles.settingLabel}>Language</Text>
          <Text style={styles.settingValue}>English (default)</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>External Resources</Text>
        {externalLinks.map((link) => (
          <Pressable
            key={link.id}
            style={styles.linkRow}
            onPress={() => openExternalLink(link.url)}
          >
            <Text style={styles.linkText}>{link.label}</Text>
            <Text style={styles.linkArrow}>{'\u2197'}</Text>
          </Pressable>
        ))}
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
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 13.5,
    color: colors.textSecondary,
    lineHeight: 21,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
  },
  settingLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  settingValue: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  linkText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  linkArrow: {
    fontSize: 14,
    color: colors.secondary,
  },
});
