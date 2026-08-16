// File: src/utils/storage.ts
// Thin wrapper around AsyncStorage so screens/context never call the
// AsyncStorage API directly. Makes it easy to swap storage backends later.

import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  ONBOARDING_COMPLETE: '@adaa/onboarding_complete',
  PLEDGE: '@adaa/pledge',
  LAST_TIP_INDEX: '@adaa/last_tip_index',
  NOTIFICATIONS_ENABLED: '@adaa/notifications_enabled',
} as const;

export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`storage.getItem failed for key "${key}"`, error);
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`storage.setItem failed for key "${key}"`, error);
    return false;
  }
}

export async function removeItem(key: string): Promise<boolean> {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`storage.removeItem failed for key "${key}"`, error);
    return false;
  }
}
