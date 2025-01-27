import React from 'react';
import { StyleSheet, Share } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutUp,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, TYPOGRAPHY, SPACING } from '@/constants/theme';
import ThemedView from '@/components/ThemedView';
import { ThemedText } from '../ui/ThemedText';
import { ThemedButton } from '../ui/ThemedButton';
import type { Trip } from '@/types/trip';
import type { Seat } from '@/types/seat';

interface BookingConfirmationCardProps {
  trip: Trip;
  selectedSeats: Seat[];
  bookingReference: string;
  onDownloadTicket: () => void;
}

export const BookingConfirmationCard: React.FC<BookingConfirmationCardProps> = ({
  trip,
  selectedSeats,
  bookingReference,
  onDownloadTicket,
}) => {
  const handleShare = async () => {
    try {
      await Share.share({
        message: `J'ai réservé un voyage de ${trip.departureLocation.city} à ${
          trip.arrivalLocation.city
        } le ${new Date(trip.time.departure).toLocaleDateString('fr-FR', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        })}. Référence de réservation: ${bookingReference}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const totalAmount = selectedSeats.length * trip.price.amount;

  return (
    <Animated.View
      entering={FadeInDown.delay(800)}
      exiting={FadeOutUp}
      style={styles.container}
    >
      <ThemedView style={styles.card}>
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>Détails de la réservation</ThemedText>
          <ThemedText
            color={COLORS.textSecondary}
            style={styles.reference}
          >
            Ref: {bookingReference}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedView style={styles.row}>
            <Ionicons name="location" size={24} color={COLORS.primary} />
            <ThemedView style={styles.locationInfo}>
              <ThemedText style={styles.cityText}>{trip.departureLocation.city}</ThemedText>
              <ThemedText style={styles.terminalText} color={COLORS.textSecondary}>
                {trip.departureLocation.terminal}
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={[styles.row, styles.middleRow]}>
            <Ionicons name="time" size={24} color={COLORS.primary} />
            <ThemedView style={styles.timeInfo}>
              <ThemedText style={styles.timeText}>
                {new Date(trip.time.departure).toLocaleTimeString('fr-FR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </ThemedText>
              <ThemedText style={styles.durationText} color={COLORS.textSecondary}>
                {trip.time.duration}
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.row}>
            <Ionicons name="location" size={24} color={COLORS.primary} />
            <ThemedView style={styles.locationInfo}>
              <ThemedText style={styles.cityText}>{trip.arrivalLocation.city}</ThemedText>
              <ThemedText style={styles.terminalText} color={COLORS.textSecondary}>
                {trip.arrivalLocation.terminal}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        <ThemedView style={[styles.section, styles.seatsSection]}>
          <ThemedText style={styles.sectionTitle}>Sièges sélectionnés</ThemedText>
          <ThemedView style={styles.seatsList}>
            {selectedSeats.map((seat) => (
              <ThemedView key={seat.id} style={styles.seatItem}>
                <ThemedText style={styles.seatText}>
                  {seat.id}
                </ThemedText>
                {seat.isPremium && (
                  <Ionicons name="star" size={14} color={COLORS.warning} />
                )}
              </ThemedView>
            ))}
          </ThemedView>
        </ThemedView>

        <ThemedView style={[styles.section, styles.totalSection]}>
          <ThemedText style={styles.totalLabel}>Total</ThemedText>
          <ThemedText style={styles.totalAmount} color={COLORS.primary}>
            {totalAmount.toLocaleString('fr-FR', {
              style: 'currency',
              currency: trip.price.currency,
            })}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.actions}>
          <ThemedButton
            onPress={onDownloadTicket}
            style={styles.downloadButton}
          >
            Télécharger le billet
          </ThemedButton>
          <ThemedButton
            variant="outline"
            onPress={handleShare}
            style={styles.shareButton}
          >
            Partager
          </ThemedButton>
        </ThemedView>
      </ThemedView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SIZES.padding,
  },
  card: {
    borderRadius: SIZES.radius.large,
    backgroundColor: COLORS.card,
    overflow: 'hidden',
    ...SHADOWS.large,
  },
  header: {
    padding: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: TYPOGRAPHY.title.fontSize,
    fontWeight: '600',
  },
  reference: {
    fontSize: TYPOGRAPHY.label.fontSize,
    marginTop: SPACING.xs,
  },
  section: {
    padding: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  middleRow: {
    marginVertical: SPACING.md,
  },
  locationInfo: {
    marginLeft: SPACING.sm,
    flex: 1,
  },
  cityText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
  },
  terminalText: {
    fontSize: TYPOGRAPHY.label.fontSize,
  },
  timeInfo: {
    marginLeft: SPACING.sm,
  },
  timeText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
  },
  durationText: {
    fontSize: TYPOGRAPHY.label.fontSize,
  },
  seatsSection: {
    flexDirection: 'column',
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
    marginBottom: SPACING.sm,
  },
  seatsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  seatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radius.small,
    ...SHADOWS.small,
  },
  seatText: {
    fontSize: TYPOGRAPHY.body.fontSize,
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
  },
  totalAmount: {
    fontSize: TYPOGRAPHY.title.fontSize,
    fontWeight: '700',
  },
  actions: {
    padding: SIZES.padding,
    gap: SPACING.sm,
  },
  downloadButton: {
    width: '100%',
  },
  shareButton: {
    width: '100%',
  },
});
