import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import QRCode from 'react-native-qrcode-svg';
import { IconSymbol } from '@/components/ui/IconSymbol';
import type { IconSymbolName } from '@/components/ui/IconSymbol';
import { ThemedText } from '@/components/ThemedText';
import { COLORS } from '@/constants/theme';
import { FR } from '@/constants/translations';
import type { TicketParams } from '@/types/ticket';

interface TicketDetailsProps {
  ticket: TicketParams;
}

interface DetailRowProps {
  icon: IconSymbolName;
  label: string;
  value: string;
}

function DetailRow({ icon, label, value }: DetailRowProps) {
  return (
    <Animated.View 
      entering={FadeIn.delay(300)} 
      style={styles.detailRow}
    >
      <View style={styles.iconContainer}>
        <IconSymbol name={icon} size={20} color={COLORS.primary} />
      </View>
      <View style={styles.textContainer}>
        <ThemedText style={styles.label}>{label}</ThemedText>
        <ThemedText style={styles.value}>{value}</ThemedText>
      </View>
    </Animated.View>
  );
}

export function TicketDetails({ ticket }: TicketDetailsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.ticketNumber}>
          {ticket.ticketNumber}
        </ThemedText>
        <View style={styles.statusBadge}>
          <ThemedText style={styles.statusText}>
            {ticket.paymentStatus}
          </ThemedText>
        </View>
      </View>

      <View style={styles.qrContainer}>
        <QRCode
          value={ticket.ticketNumber}
          size={120}
          color={COLORS.primary}
          backgroundColor="transparent"
        />
      </View>

      <View style={styles.details}>
        <DetailRow
          icon="ticket.fill"
          label={FR.ticketFlowBus}
          value={ticket.busNumber}
        />
        <DetailRow
          icon="person.fill"
          label={FR.ticketFlowPassenger}
          value={ticket.passengerName}
        />
        <DetailRow
          icon="chair.fill"
          label={FR.ticketFlowSeat}
          value={ticket.seatNumber}
        />
        <DetailRow
          icon="arrow.forward"
          label={FR.ticketFlowFrom}
          value={ticket.from}
        />
        <DetailRow
          icon="arrow.forward"
          label={FR.ticketFlowTo}
          value={ticket.to}
        />
        <DetailRow
          icon="clock.fill"
          label={FR.ticketFlowTime}
          value={`${ticket.departureTime} - ${ticket.arrivalTime}`}
        />
        <DetailRow
          icon="calendar"
          label={FR.ticketFlowDate}
          value={ticket.paymentDate}
        />
        <DetailRow
          icon="creditcard.fill"
          label={FR.ticketFlowPrice}
          value={`${ticket.totalPrice} FCFA`}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  ticketNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
  },
  statusBadge: {
    backgroundColor: COLORS.success + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: '600',
  },
  qrContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
    borderRadius: 16,
  },
  details: {
    gap: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
});
