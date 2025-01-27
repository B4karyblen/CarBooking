import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { COLORS } from '@/constants/theme';
import { FR } from '@/constants/translations';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useSafeHaptics } from '@/utils/haptics';

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    selectedSeats: string;
    totalPrice: string;
    tripId: string;
  }>();
  const haptics = useSafeHaptics();

  const handleViewTicket = () => {
    haptics.selection();
    router.push({
      pathname: '/ticket',
      params: {
        selectedSeats: params.selectedSeats,
        totalPrice: params.totalPrice,
        tripId: params.tripId,
      },
    });
  };

  const handleBackToHome = () => {
    haptics.selection();
    router.replace('/(app)');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.bookingConfirmed,
          headerShown: true,
        }}
      />
      
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <IconSymbol name="checkmark.circle.fill" size={80} color={COLORS.success} />
        </View>

        <Text style={styles.title}>{FR.bookingConfirmed}</Text>
        <Text style={styles.subtitle}>{FR.bookingConfirmedMessage}</Text>

        <View style={styles.details}>
          <Text style={styles.detailLabel}>{FR.selectedSeats}</Text>
          <Text style={styles.detailValue}>{params.selectedSeats}</Text>

          <Text style={styles.detailLabel}>{FR.totalAmount}</Text>
          <Text style={styles.detailValue}>
            {FR.formatString(FR.price, { price: params.totalPrice })}
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, styles.primaryButton]}
            onPress={handleViewTicket}
          >
            <Text style={styles.buttonText}>{FR.viewTicket}</Text>
          </Pressable>

          <Pressable
            style={[styles.button, styles.secondaryButton]}
            onPress={handleBackToHome}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              {FR.backToHome}
            </Text>
          </Pressable>
        </View>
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
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  details: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  detailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
    marginBottom: 16,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  button: {
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.background,
  },
  secondaryButtonText: {
    color: COLORS.text,
  },
});
