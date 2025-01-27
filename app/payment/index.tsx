import React, { useState } from 'react';
import { StyleSheet, View, Platform, Pressable, Alert } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { PaymentForm } from '@/components/payment/PaymentForm';
import { MobilePaymentForm } from '@/components/payment/MobilePaymentForm';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { ThemedButton } from '@/components/ui/ThemedButton';
import { Colors } from '@/constants/Colors';
import { FR } from '@/constants/translations';
import { useSafeHaptics } from '@/utils/haptics';
import type { PaymentFormData } from '@/types/payment';

export default function PaymentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    selectedSeats: string;
    totalPrice: string;
    tripId: string;
    busNumber?: string;
    departureTime?: string;
    arrivalTime?: string;
    from?: string;
    to?: string;
  }>();
  const [isLoading, setIsLoading] = useState(false);
  const haptics = useSafeHaptics();

  const handlePayment = async (paymentData: PaymentFormData) => {
    try {
      setIsLoading(true);
      await haptics.success();
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to ticket screen with mock data
      router.push({
        pathname: '/ticket',
        params: {
          ticketNumber: `TKT-${new Date().getTime()}`,
          busNumber: params.busNumber || 'BUS-2024',
          departureTime: params.departureTime || '08:30',
          arrivalTime: params.arrivalTime || '14:30',
          from: params.from || 'Bamako',
          to: params.to || 'Kayes',
          seatNumber: params.selectedSeats,
          passengerName: 'John Doe',
          paymentStatus: 'Payé',
          paymentDate: new Date().toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          totalPrice: params.totalPrice,
          tripId: params.tripId,
        },
      });
    } catch (error) {
      console.error('Payment error:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors du paiement. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleError = (message: string) => {
    haptics.notification('error');
    Alert.alert(FR.error, message);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.payment,
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: Colors.background,
          headerLeft: () => (
            <Pressable 
              onPress={() => {
                haptics.selection();
                router.back();
              }}
              style={styles.backButton}
            >
              <IconSymbol name="chevron.left" color={Colors.background} size={24} />
            </Pressable>
          ),
        }}
      />

      {Platform.OS !== 'web' ? (
        <MobilePaymentForm
          amount={Number(params.totalPrice)}
          paymentMethod="orange_money"
          onSuccess={() => handlePayment({ provider: 'orange' })}
          onError={handleError}
          onCancel={() => router.back()}
        />
      ) : (
        <PaymentForm
          provider="card"
          amount={Number(params.totalPrice)}
          onSubmit={handlePayment}
          isLoading={isLoading}
          onCancel={() => router.back()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  backButton: {
    padding: 10,
  },
});
