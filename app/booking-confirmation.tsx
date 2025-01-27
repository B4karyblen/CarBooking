import { View, StyleSheet } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { COLORS } from '@/constants/theme';
import { FR } from '@/constants/translations';
import { IconSymbol } from '@/components/ui/IconSymbol';
import * as haptics from '@/utils/haptics';
import { ThemedText } from '@/components/ThemedText';
import { ThemedButton } from '@/components/ui/ThemedButton';
import { TYPOGRAPHY } from '@/utils/theme';

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    selectedSeats: string;
    totalPrice: string;
    tripId: string;
  }>();

  const handleViewTicket = async () => {
    await haptics.selection();
    router.push({
      pathname: '/(app)/(booking)/ticket',
      params: {
        selectedSeats: params.selectedSeats,
        totalPrice: params.totalPrice,
        tripId: params.tripId,
      },
    });
  };

  const handleBackToHome = async () => {
    await haptics.selection();
    router.push('/');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.bookingConfirmed,
          headerShown: true,
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.background,
        }}
      />
      
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <IconSymbol name="checkmark.circle.fill" size={80} color={COLORS.success} />
        </View>

        <ThemedText style={styles.title}>{FR.bookingConfirmed}</ThemedText>
        <ThemedText style={styles.subtitle}>{FR.bookingConfirmedMessage}</ThemedText>

        <View style={styles.details}>
          <ThemedText style={styles.detailLabel}>{FR.selectedSeats}</ThemedText>
          <ThemedText style={styles.detailValue}>{params.selectedSeats}</ThemedText>

          <ThemedText style={styles.detailLabel}>{FR.totalAmount}</ThemedText>
          <ThemedText style={styles.detailValue}>
            {FR.formatString(FR.priceFormat, { price: params.totalPrice })}
          </ThemedText>
        </View>

        <View style={styles.buttons}>
          <ThemedButton
            variant="primary"
            onPress={handleViewTicket}
            style={styles.primaryButton}
          >
            {FR.viewTicket}
          </ThemedButton>

          <ThemedButton
            variant="secondary"
            onPress={handleBackToHome}
            style={styles.secondaryButton}
          >
            {FR.backToHome}
          </ThemedButton>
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    ...TYPOGRAPHY.h2,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    ...TYPOGRAPHY.body2,
    textAlign: 'center',
    color: COLORS.textSecondary,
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
    ...TYPOGRAPHY.body2,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  detailValue: {
    ...TYPOGRAPHY.body1,
    marginBottom: 16,
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
