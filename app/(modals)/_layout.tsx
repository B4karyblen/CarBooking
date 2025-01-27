import { Stack } from 'expo-router';
import { COLORS } from '@/constants/theme';

export default function ModalLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: COLORS.background,
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: COLORS.background,
        },
        presentation: 'modal',
        animation: 'slide_from_bottom',
      }}
    />
  );
}
