import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ApplicationProvider, useApplications } from '../src/context/ApplicationContext';
import { Theme } from '../src/theme';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { isOnboarded, loading } = useApplications();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inOnboardingGroup = segments[0] === 'onboarding';

    if (!isOnboarded && !inOnboardingGroup) {
      // Redirect to onboarding if not onboarded
      router.replace('/onboarding');
    } else if (isOnboarded && inOnboardingGroup) {
      // Redirect to home if already onboarded
      router.replace('/');
    }
  }, [isOnboarded, loading, segments]);

  useEffect(() => {
    if (!loading) {
      SplashScreen.hideAsync();
    }
  }, [loading]);

  if (loading) return null;

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Theme.colors.background,
        },
        headerTitleStyle: {
          fontWeight: '800',
          color: Theme.colors.text,
        },
        headerTintColor: Theme.colors.primary,
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: Theme.colors.background,
        }
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Başvurularım',
          headerLargeTitle: true,
        }}
      />
      <Stack.Screen
        name="add"
        options={{
          title: 'Yeni Başvuru',
          presentation: 'modal',
          headerStyle: {
            backgroundColor: Theme.colors.card,
          }
        }}
      />
      <Stack.Screen
        name="application/[id]"
        options={{
          title: 'Detaylar',
          headerStyle: {
            backgroundColor: Theme.colors.background,
          }
        }}
      />
      <Stack.Screen
        name="onboarding/index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="onboarding/setup"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Celebration } from '../src/components/Celebration';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ApplicationProvider>
        <RootLayoutNav />
        <Celebration />
        <StatusBar style="light" />
      </ApplicationProvider>
    </GestureHandlerRootView>
  );
}
