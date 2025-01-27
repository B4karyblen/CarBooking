import { Stack } from 'expo-router';
import { ThemeProvider } from '../theme/ThemeProvider';
import { BookingProvider } from '@/context/BookingContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <ThemeProvider>
        <BookingProvider>
          <Stack>
            <Stack.Screen
              name="(auth)"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="(app)"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="(modals)"
              options={{
                headerShown: false,
                presentation: 'modal',
              }}
            />
          </Stack>
        </BookingProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
