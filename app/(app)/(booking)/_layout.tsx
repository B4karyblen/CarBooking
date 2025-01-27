import { Stack } from 'expo-router';
import { COLORS } from '@/constants/theme';

export default function BookingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: COLORS.background,
        },
      }}
    >
      <Stack.Screen name="bus-list" />
      <Stack.Screen name="seat-selection/index" />
      <Stack.Screen name="payment/index" />
      <Stack.Screen name="booking-confirmation" />
      <Stack.Screen name="ticket" />
    </Stack>
  );
}
