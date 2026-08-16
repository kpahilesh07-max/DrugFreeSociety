// File: src/navigation/AppNavigator.tsx
import React from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, useAppContext } from '../context/AppContext';

import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import LearnListScreen from '../screens/LearnListScreen';
import LearnDetailScreen from '../screens/LearnDetailScreen';
import SelfCheckScreen from '../screens/SelfCheckScreen';
import SelfCheckResultScreen from '../screens/SelfCheckResultScreen';
import HelplinesScreen from '../screens/HelplinesScreen';
import PledgeScreen from '../screens/PledgeScreen';
import PledgeConfirmScreen from '../screens/PledgeConfirmScreen';
import DailyTipScreen from '../screens/DailyTipScreen';
import AboutScreen from '../screens/AboutScreen';

// ---- Param lists (typed navigation) ----

export type MainTabParamList = {
  Home: undefined;
  LearnList: undefined;
  Helplines: undefined;
  DailyTip: undefined;
  About: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: { screen?: keyof MainTabParamList } | undefined;
  LearnList: undefined;
  LearnDetail: { topicId: string };
  SelfCheck: undefined;
  SelfCheckResult: { total: number; maxPossible: number };
  Helplines: undefined;
  Pledge: undefined;
  PledgeConfirm: undefined;
  DailyTip: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Simple emoji-based tab icons to avoid extra icon-font dependencies.
const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Home: '\u{1F3E0}',
  LearnList: '\u{1F4DA}',
  Helplines: '\u{1F4DE}',
  DailyTip: '\u{1F31F}',
  About: '\u2139\uFE0F',
};

function TabIcon({ name, focused }: { name: keyof MainTabParamList; focused: boolean }) {
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{TAB_ICONS[name]}</Text>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarIcon: ({ focused }) => (
          <TabIcon name={route.name as keyof MainTabParamList} focused={focused} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="LearnList"
        component={LearnListScreen}
        options={{ title: 'Learn' }}
      />
      <Tab.Screen name="Helplines" component={HelplinesScreen} options={{ title: 'Help' }} />
      <Tab.Screen name="DailyTip" component={DailyTipScreen} options={{ title: 'Tip' }} />
      <Tab.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isLoading, onboardingComplete } = useAppContext();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={onboardingComplete ? 'MainTabs' : 'Onboarding'}
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.textPrimary,
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen
          name="Onboarding"
          component={OnboardingScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="LearnDetail"
          component={LearnDetailScreen}
          options={{ title: 'Learn' }}
        />
        <Stack.Screen
          name="SelfCheck"
          component={SelfCheckScreen}
          options={{ title: 'Self-Check' }}
        />
        <Stack.Screen
          name="SelfCheckResult"
          component={SelfCheckResultScreen}
          options={{ title: 'Your Result', headerBackVisible: false }}
        />
        <Stack.Screen
          name="Pledge"
          component={PledgeScreen}
          options={{ title: 'Take the Pledge' }}
        />
        <Stack.Screen
          name="PledgeConfirm"
          component={PledgeConfirmScreen}
          options={{ title: 'Pledge Confirmed', headerBackVisible: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
