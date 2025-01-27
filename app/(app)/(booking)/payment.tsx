import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { COLORS } from '@/constants/theme';
import { TYPOGRAPHY } from '@/utils/theme';
import { ThemedText } from '@/components/ThemedText';
import { BookingProgress } from '@/components/booking/BookingProgress';
import { FR } from '@/constants/translations';
import { PaymentMethodCard } from '@/components/payment/PaymentMethodCard';
import { PaymentForm } from '@/components/payment/PaymentForm';
import { PaymentProvider, PaymentDetails, PaymentResult } from '@/types/payment';
import * as Haptics from 'expo-haptics';

const PAYMENT_PROVIDERS: PaymentProvider[] = ['orange', 'wave', 'moov'];

export default function Payment() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedProvider, setSelectedProvider] = useState<PaymentProvider | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedSteps] = useState(['search', 'select', 'seat']);

  // Parse price from params, defaulting to 0 if not present or invalid
  const amount = Number(params.price) || 0;

  const handlePayment = async (details: PaymentDetails) => {
    try {
      setIsProcessing(true);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate booking reference
      const bookingRef = `BK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const currentDate = new Date().toISOString();

      // Navigate to ticket screen
      await router.push({
        pathname: '/(app)/(booking)/ticket',
        params: {
          bookingRef,
          paymentProvider: details.provider,
          paymentStatus: 'success',
          date: params.date || currentDate,
          from: params.from || '',
          to: params.to || '',
          price: details.amount.toString(),
          seatNumber: params.seatNumber || ''
        }
      });
    } catch (error) {
      console.error('Payment error:', error);
      Alert.alert(
        FR.error,
        FR.paymentError,
        [{ text: FR.ok, style: 'default' }]
      );
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.payment,
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: COLORS.background,
          },
          headerTitleStyle: styles.headerTitle,
        }}
      />

      <BookingProgress 
        currentStep="payment"
        completedSteps={completedSteps}
      />

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.title}>{FR.selectPaymentMethod}</ThemedText>
        
        <View style={styles.methods}>
          {PAYMENT_PROVIDERS.map((provider) => (
            <PaymentMethodCard
              key={provider}
              provider={provider}
              selected={selectedProvider === provider}
              onSelect={() => setSelectedProvider(provider)}
              disabled={isProcessing}
            />
          ))}
        </View>

        {selectedProvider && (
          <PaymentForm
            provider={selectedProvider}
            amount={amount}
            onSubmit={handlePayment}
            isLoading={isProcessing}
            onCancel={() => setSelectedProvider(null)}
          />
        )}
      </ScrollView>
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
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    ...TYPOGRAPHY.h2,
    marginBottom: 24,
  },
  methods: {
    marginBottom: 24,
  },
  headerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
  },
});
