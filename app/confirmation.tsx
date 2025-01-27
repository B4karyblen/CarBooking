import React from 'react';
import { StyleSheet, View, Platform, ScrollView } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import QRCode from 'react-native-qrcode-svg';
import { BlurView } from 'expo-blur';
import { IconSymbol, IconSymbolName } from '@/components/ui/IconSymbol';
import { ThemedText } from '@/components/ThemedText';
import { ThemedButton } from '@/components/ui/ThemedButton';
import { COLORS } from '@/constants/theme';
import { FR } from '@/constants/translations';
import * as haptics from '@/utils/haptics';
import type { TicketParams } from '@/types/ticket';
import '../types/route';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    selectedSeats: string;
    totalPrice: string;
    tripId: string;
    from?: string;
    to?: string;
    departureTime?: string;
    arrivalTime?: string;
    busNumber?: string;
  }>();

  const formattedDate = new Date().toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const ticketNumber = `TKT-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${String(new Date().getTime()).slice(-6)}`;

  const handleViewTicket = async () => {
    await haptics.selection();

    const ticketData: Record<keyof TicketParams, string> = {
      ticketNumber,
      busNumber: params.busNumber as string,
      departureTime: params.departureTime as string,
      arrivalTime: params.arrivalTime as string,
      from: params.from as string,
      to: params.to as string,
      seatNumber: params.selectedSeats as string,
      passengerName: 'John Doe', // This should come from user profile
      paymentStatus: 'Payé',
      paymentDate: formattedDate,
      totalPrice: params.totalPrice as string,
      tripId: params.tripId as string
    };

    router.push({
      pathname: '/ticket',
      params: ticketData,
    });
  };

  const handleBackToHome = async () => {
    await haptics.selection();
    router.replace('/(app)');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.bookingConfirmed,
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.white,
        }}
      />

      <AnimatedLinearGradient
        entering={FadeIn}
        colors={[COLORS.primaryLight, COLORS.primary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View 
          entering={FadeIn.delay(200)}
          style={styles.content}
        >
          <BlurView intensity={90} tint="light" style={styles.ticketContainer}>
            <View style={styles.header}>
              <ThemedText type="title" style={styles.title}>
                {FR.bookingConfirmed}
              </ThemedText>
            </View>

            <ThemedText style={styles.subtitle}>
              {FR.bookingConfirmedMessage}
            </ThemedText>

            <View style={styles.qrContainer}>
              <QRCode
                value={params.tripId}
                size={160}
                color={COLORS.primary}
                backgroundColor="transparent"
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.details}>
              <DetailRow
                icon="calendar"
                label={FR.ticketDate}
                value={new Date().toLocaleDateString('fr-FR')}
              />
              <DetailRow
                icon="clock.fill"
                label={FR.ticketTime}
                value={params.departureTime || '08:30'}
              />
              <DetailRow
                icon="map.fill"
                label={FR.from}
                value={params.from || 'Bamako'}
              />
              <DetailRow
                icon="map.fill"
                label={FR.to}
                value={params.to || 'Kayes'}
              />
              <DetailRow
                icon="person.2.fill"
                label={FR.seats}
                value={params.selectedSeats}
              />
              <DetailRow
                icon="creditcard.fill"
                label={FR.totalAmount}
                value={FR.formatString(FR.ticketPrice, { price: params.totalPrice })}
              />
            </View>

            <View style={styles.actions}>
              <ThemedButton
                onPress={handleViewTicket}
                style={styles.actionButton}
              >
                {FR.viewTicket}
              </ThemedButton>
              <ThemedButton
                onPress={handleBackToHome}
                variant="secondary"
                style={styles.actionButton}
              >
                {FR.backToHome}
              </ThemedButton>
            </View>
          </BlurView>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function DetailRow({ icon, label, value }: { icon: IconSymbolName; label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIconContainer}>
        <IconSymbol name={icon} size={24} color={COLORS.primary} />
      </View>
      <View style={styles.detailTextContainer}>
        <ThemedText style={styles.detailLabel}>{label}</ThemedText>
        <ThemedText style={styles.detailValue}>{value}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  ticketContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 24,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  header: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
    color: COLORS.textSecondary,
  },
  qrContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
    marginHorizontal: 20,
  },
  details: {
    padding: 20,
    gap: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  actions: {
    padding: 20,
    gap: 12,
  },
  actionButton: {
    marginTop: 8,
  },
});
