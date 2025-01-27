import React from 'react';
import { StyleSheet, View, Share } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { TicketCard3D } from '@/components/ticket/TicketCard3D';
import { TicketDetails } from '@/components/ticket/TicketDetails';
import { ThemedButton } from '@/components/ui/ThemedButton';
import { Colors } from '@/constants/Colors';
import { FR } from '@/constants/translations';
import * as haptics from '@/utils/haptics';
import type { TicketParams } from '@/types/ticket';
import '@/types/route';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export default function TicketScreen() {
  const searchParams = useLocalSearchParams();
  const params = searchParams as unknown as TicketParams;

  const handleShare = async () => {
    await haptics.selection();
    try {
      const message = `
🎫 Billet de bus
${FR.ticketFlowBookingRef}: ${params.ticketNumber}
${FR.ticketFlowBus}: ${params.busNumber}
${FR.ticketFlowFrom}: ${params.from}
${FR.ticketFlowTo}: ${params.to}
${FR.ticketFlowTime}: ${params.departureTime} - ${params.arrivalTime}
${FR.ticketFlowSeat}: ${params.seatNumber}
${FR.ticketFlowPrice}: ${params.totalPrice} FCFA
      `.trim();

      await Share.share({
        message,
        title: FR.ticketFlowTitle,
      });
    } catch (error) {
      console.error('Error sharing ticket:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.ticketFlowTitle,
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: Colors.white,
        }}
      />

      <AnimatedLinearGradient
        entering={FadeIn}
        colors={[Colors.primaryLight, Colors.primary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        <TicketCard3D>
          <TicketDetails ticket={params} />
        </TicketCard3D>

        <View style={styles.actions}>
          <ThemedButton onPress={handleShare}>
            {FR.ticketFlowShare}
          </ThemedButton>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  actions: {
    padding: 20,
    paddingBottom: 40,
  },
});
