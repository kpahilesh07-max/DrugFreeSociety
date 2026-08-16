// File: src/context/AppContext.tsx
// Lightweight global state using Context API (no heavy backend needed).
// Holds: onboarding status, pledge data, notification preference.

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

export interface PledgeData {
  name: string;
  pledgedAt: string; // ISO date string
}

export const colors = {
  primary: '#0B6E4F',
  primaryDark: '#08543C',
  secondary: '#3AAED8',
  background: '#F5FAF8',
  card: '#FFFFFF',
  textPrimary: '#1B2B27',
  textSecondary: '#5A6B66',
  danger: '#D64545',
  warning: '#E0A000',
  success: '#0B6E4F',
  border: '#E1EAE6',
};

interface AppContextValue {
  isLoading: boolean;
  onboardingComplete: boolean;
  setOnboardingComplete: (value: boolean) => Promise<void>;
  pledge: PledgeData | null;
  setPledge: (pledge: PledgeData) => Promise<void>;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (value: boolean) => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [onboardingComplete, setOnboardingCompleteState] = useState(false);
  const [pledge, setPledgeState] = useState<PledgeData | null>(null);
  const [notificationsEnabled, setNotificationsEnabledState] = useState(true);

  useEffect(() => {
    (async () => {
      const [onboarded, savedPledge, notifPref] = await Promise.all([
        getItem<boolean>(STORAGE_KEYS.ONBOARDING_COMPLETE),
        getItem<PledgeData>(STORAGE_KEYS.PLEDGE),
        getItem<boolean>(STORAGE_KEYS.NOTIFICATIONS_ENABLED),
      ]);
      setOnboardingCompleteState(!!onboarded);
      setPledgeState(savedPledge);
      setNotificationsEnabledState(notifPref ?? true);
      setIsLoading(false);
    })();
  }, []);

  const setOnboardingComplete = async (value: boolean) => {
    setOnboardingCompleteState(value);
    await setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, value);
  };

  const setPledge = async (newPledge: PledgeData) => {
    setPledgeState(newPledge);
    await setItem(STORAGE_KEYS.PLEDGE, newPledge);
  };

  const setNotificationsEnabled = async (value: boolean) => {
    setNotificationsEnabledState(value);
    await setItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED, value);
  };

  return (
    <AppContext.Provider
      value={{
        isLoading,
        onboardingComplete,
        setOnboardingComplete,
        pledge,
        setPledge,
        notificationsEnabled,
        setNotificationsEnabled,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return ctx;
}
