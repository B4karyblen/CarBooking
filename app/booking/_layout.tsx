import { Stack, useRouter } from 'expo-router';
import { useColorScheme, Platform } from 'react-native';
import { COLORS } from '@/constants/theme';
import { useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';

export default function BookingLayout() {
  const colorScheme = useColorScheme();
  const isDark = true; // Always use dark mode colors
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const commonModalOptions: NativeStackNavigationOptions = {
    presentation: 'modal',
    animation: Platform.OS === 'ios' ? 'slide_from_bottom' : 'fade',
    headerStyle: {
      backgroundColor: COLORS.dark.background,
    },
    headerTintColor: COLORS.dark.text,
    headerTitleStyle: {
      fontFamily: 'Poppins_600SemiBold',
      fontSize: 16,
    },
    headerShadowVisible: false,
    headerBackVisible: true,
    contentStyle: {
      backgroundColor: COLORS.dark.background,
      paddingTop: insets.top,
    },
    gestureEnabled: true,
    gestureDirection: Platform.OS === 'ios' ? 'vertical' : undefined,
    animationDuration: 250,
  };

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.dark.background,
        },
        headerTintColor: COLORS.dark.text,
        headerTitleStyle: {
          fontFamily: 'Poppins_600SemiBold',
          fontSize: 16,
        },
        headerBackVisible: true,
        headerShadowVisible: false,
        animation: Platform.OS === 'ios' ? 'slide_from_right' : 'fade',
        animationDuration: 200,
        contentStyle: {
          backgroundColor: COLORS.dark.background,
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="seat-selection"
        options={{
          ...commonModalOptions,
          headerTitle: 'Select Your Seat',
        }}
      />
      <Stack.Screen
        name="payment"
        options={{
          ...commonModalOptions,
          headerTitle: 'Payment Details',
        }}
      />
      <Stack.Screen
        name="confirmation"
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
