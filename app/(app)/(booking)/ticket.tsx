import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Share, Platform, Dimensions } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { COLORS, SHADOWS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
import { FR } from '@/constants/translations';

const { width } = Dimensions.get('window');
const SPRING_CONFIG = {
  damping: 15,
  mass: 1,
  stiffness: 100,
};

type TicketParams = {
  bookingRef?: string;
  paymentMethod?: string;
  paymentStatus?: string;
  date?: string;
  from?: string;
  to?: string;
  price?: string | string[];
  seatNumber?: string;
};

export default function Ticket() {
  const params = useLocalSearchParams();
  const router = useRouter();

  // Ensure params are strings
  const bookingRef = Array.isArray(params.bookingRef) ? params.bookingRef[0] : params.bookingRef || '';
  const from = Array.isArray(params.from) ? params.from[0] : params.from || '';
  const to = Array.isArray(params.to) ? params.to[0] : params.to || '';
  const date = Array.isArray(params.date) ? params.date[0] : params.date || '';
  const seatNumber = Array.isArray(params.seatNumber) ? params.seatNumber[0] : params.seatNumber || '';
  const price = Array.isArray(params.price) ? params.price[0] : params.price || '0';

  // Animation values
  const ticketScale = useSharedValue(0.95);
  const ticketOpacity = useSharedValue(0);
  const contentSlide = useSharedValue(50);

  useEffect(() => {
    // Animate ticket on mount
    ticketScale.value = withSpring(1, SPRING_CONFIG);
    ticketOpacity.value = withTiming(1, { duration: 800 });
    contentSlide.value = withSpring(0, SPRING_CONFIG);
  }, []);

  const ticketAnimatedStyle = useAnimatedStyle(() => ({
    opacity: ticketOpacity.value,
    transform: [
      { scale: ticketScale.value },
      { translateY: contentSlide.value }
    ],
  }));

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${FR.ticketShareMessage}\n\n${FR.ticketId}: ${bookingRef}\n${FR.from}: ${from}\n${FR.to}: ${to}\n${FR.date}: ${date}`,
      });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error('Error sharing ticket:', error);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleDownload = async () => {
    // In production, this would download a PDF ticket
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleBackToHome = () => {
    router.push('/');
  };

  // Ensure we have all required data
  if (!bookingRef || !from || !to || !date) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={[COLORS.error, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.backgroundGradient]}
        />
        
        <Animated.View 
          entering={FadeInDown.delay(200).springify()}
          style={[styles.errorContainer, ticketAnimatedStyle]}
        >
          <BlurView intensity={80} tint="light" style={styles.errorCard}>
            <MaterialCommunityIcons 
              name="alert-circle" 
              size={64} 
              color={COLORS.error} 
              style={styles.errorIcon}
            />
            <ThemedText style={styles.errorTitle}>{FR.invalidTicket}</ThemedText>
            <ThemedText style={styles.errorMessage}>{FR.missingInformation}</ThemedText>
            <TouchableOpacity 
              style={styles.errorButton}
              onPress={handleBackToHome}
              onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
            >
              <ThemedText style={styles.errorButtonText}>{FR.backToHome}</ThemedText>
            </TouchableOpacity>
          </BlurView>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <LinearGradient
        colors={COLORS.gradient.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFill, styles.backgroundGradient]}
      />

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View 
          entering={FadeInDown.delay(200).springify()}
          style={[styles.content, ticketAnimatedStyle]}
        >
          <View style={styles.header}>
            <ThemedText style={styles.title}>{FR.yourTicket}</ThemedText>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.actionButton} 
                onPress={handleShare}
                onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <MaterialCommunityIcons name="share" size={24} color={COLORS.surface} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton} 
                onPress={handleDownload}
                onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <MaterialCommunityIcons name="download" size={24} color={COLORS.surface} />
              </TouchableOpacity>
            </View>
          </View>

          <BlurView intensity={80} tint="light" style={styles.ticketContainer}>
            <View style={styles.qrContainer}>
              <QRCode
                value={bookingRef}
                size={200}
                color={COLORS.primary}
                backgroundColor="transparent"
                logoBackgroundColor="transparent"
                quietZone={16}
              />
              <ThemedText style={styles.scanText}>{FR.scanToVerify}</ThemedText>
            </View>

            <View style={styles.divider} />

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>{FR.ticketNumber}</ThemedText>
                <ThemedText style={styles.value}>{bookingRef}</ThemedText>
              </View>
              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>{FR.from}</ThemedText>
                <ThemedText style={styles.value}>{from}</ThemedText>
              </View>
              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>{FR.to}</ThemedText>
                <ThemedText style={styles.value}>{to}</ThemedText>
              </View>
              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>{FR.date}</ThemedText>
                <ThemedText style={styles.value}>
                  {new Date(date).toLocaleDateString('fr-FR')}
                </ThemedText>
              </View>
              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>{FR.seatNumber}</ThemedText>
                <ThemedText style={styles.value}>{seatNumber || '-'}</ThemedText>
              </View>
              <View style={styles.detailRow}>
                <ThemedText style={styles.label}>{FR.price}</ThemedText>
                <ThemedText style={styles.value}>
                  {FR.formatString(FR.priceFormat, { price })}
                </ThemedText>
              </View>
            </View>
          </BlurView>

          <TouchableOpacity 
            style={styles.homeButton}
            onPress={handleBackToHome}
            onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
          >
            <ThemedText style={styles.homeButtonText}>{FR.backToHome}</ThemedText>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backgroundGradient: {
    opacity: 0.15,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  content: {
    flex: 1,
    gap: SPACING.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.text,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.medium,
  },
  ticketContainer: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.transparent.white,
    ...SHADOWS.large,
  },
  qrContainer: {
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.transparent.white,
  },
  scanText: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.lg,
  },
  details: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  label: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
  },
  value: {
    ...TYPOGRAPHY.value,
    color: COLORS.text,
  },
  homeButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  homeButtonText: {
    ...TYPOGRAPHY.subtitle,
    color: COLORS.surface,
  },
  // Error State Styles
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorCard: {
    width: '100%',
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.transparent.white,
    ...SHADOWS.large,
  },
  errorIcon: {
    marginBottom: SPACING.md,
  },
  errorTitle: {
    ...TYPOGRAPHY.title,
    color: COLORS.error,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  errorMessage: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  errorButton: {
    backgroundColor: COLORS.error,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.medium,
  },
  errorButtonText: {
    ...TYPOGRAPHY.subtitle,
    color: COLORS.surface,
  },
});
