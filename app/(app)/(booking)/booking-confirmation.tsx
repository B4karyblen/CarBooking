import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
import { FR } from '@/constants/translations';
import LottieView from 'lottie-react-native';
import * as Haptics from 'expo-haptics';

export default function BookingConfirmation() {
  const router = useRouter();
  const params = useLocalSearchParams();

  React.useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const handleViewBookings = () => {
    router.push('/bookings');
  };

  const handleHome = () => {
    router.push('/');
  };

  const handleViewTicket = () => {
    router.push({
      pathname: '/ticket',
      params: {
        ...params,
        ticketId: Math.random().toString(36).substring(2, 8).toUpperCase()
      }
    });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      <View style={styles.content}>
        <LottieView
          autoPlay
          style={styles.animation}
          source={require('@/assets/animations/success.json')}
        />

        <View style={styles.textContainer}>
          <ThemedText style={styles.title}>
            {FR.bookingConfirmed}
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            {FR.bookingConfirmedMessage}
          </ThemedText>
        </View>

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <MaterialCommunityIcons
              name="map-marker-distance"
              size={24}
              color={COLORS.primary}
            />
            <View style={styles.detailText}>
              <ThemedText style={styles.detailLabel}>{FR.route}</ThemedText>
              <ThemedText style={styles.detailValue}>
                {params.from} → {params.to}
              </ThemedText>
            </View>
          </View>

          <View style={styles.detailRow}>
            <MaterialCommunityIcons
              name="calendar"
              size={24}
              color={COLORS.primary}
            />
            <View style={styles.detailText}>
              <ThemedText style={styles.detailLabel}>{FR.date}</ThemedText>
              <ThemedText style={styles.detailValue}>{params.date}</ThemedText>
            </View>
          </View>

          <View style={styles.detailRow}>
            <MaterialCommunityIcons
              name="cash"
              size={24}
              color={COLORS.primary}
            />
            <View style={styles.detailText}>
              <ThemedText style={styles.detailLabel}>{FR.price}</ThemedText>
              <ThemedText style={styles.detailValue}>{params.price} €</ThemedText>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={handleHome}
        >
          <ThemedText style={styles.buttonText}>{FR.backToHome}</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={handleViewTicket}
        >
          <ThemedText style={[styles.buttonText, styles.primaryButtonText]}>
            {FR.viewTicket}
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  animation: {
    width: 200,
    height: 200,
  },
  textContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  details: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  detailText: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttons: {
    padding: 24,
    gap: 16,
  },
  button: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryButtonText: {
    color: 'white',
  },
});
