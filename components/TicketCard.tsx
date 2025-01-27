import React, { useCallback } from 'react';
import { StyleSheet, View, Share, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  interpolate,
  Extrapolate,
  FadeIn,
} from 'react-native-reanimated';
import { ThemedText } from './ThemedText';
import { COLORS } from '@/constants/theme';
import { FR } from '@/constants/translations';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

interface TicketCardProps {
  ticketNumber: string;
  busNumber: string;
  departureTime: string;
  arrivalTime: string;
  departureLocation: string;
  arrivalLocation: string;
  seatNumber: string;
  passengerName: string;
  paymentStatus?: string;
  paymentDate?: string;
  onPress?: () => void;
}

export const TicketCard = ({
  ticketNumber,
  busNumber,
  departureTime,
  arrivalTime,
  departureLocation,
  arrivalLocation,
  seatNumber,
  passengerName,
  paymentStatus,
  paymentDate,
  onPress,
}: TicketCardProps) => {
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const handlePress = useCallback(() => {
    pressed.value = withSequence(
      withSpring(1, { damping: 15, stiffness: 100 }),
      withSpring(0, { damping: 15, stiffness: 100 })
    );
    
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    onPress?.();
  }, [onPress]);

  const handleShare = async () => {
    try {
      if (Platform.OS === 'ios') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
      
      await Share.share({
        message: `${FR.ticketShareMessage}\n\n${FR.ticketFlowBookingRef}: ${ticketNumber}\n${FR.ticketFlowFrom}: ${departureLocation}\n${FR.ticketFlowTo}: ${arrivalLocation}\n${FR.ticketFlowTime}: ${departureTime} - ${arrivalTime}\n${FR.ticketFlowSeat}: ${seatNumber}\n${FR.ticketFlowPassenger}: ${passengerName}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    const elevation = interpolate(pressed.value, [0, 1], [2, 8], Extrapolate.CLAMP);
    
    return {
      transform: [
        { scale: interpolate(pressed.value, [0, 1], [1, 0.98], Extrapolate.CLAMP) }
      ],
      elevation,
      shadowOpacity: interpolate(pressed.value, [0, 1], [0.2, 0.4], Extrapolate.CLAMP),
      shadowRadius: elevation,
    };
  });

  return (
    <Animated.View 
      entering={FadeIn}
      style={[styles.wrapper]}
    >
      <BlurView intensity={60} tint="light" style={StyleSheet.absoluteFill} />
      <AnimatedTouchable 
        style={[styles.container, animatedStyle]} 
        onPress={handlePress}
      >
        <LinearGradient
          colors={[COLORS.primary, COLORS.primary + '80']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View>
            <ThemedText type="defaultSemiBold" style={styles.headerLabel}>
              {FR.ticketFlowBookingRef}
            </ThemedText>
            <ThemedText type="title" style={styles.headerValue}>
              #{ticketNumber}
            </ThemedText>
          </View>
          <View style={styles.qrContainer}>
            <QRCode
              value={ticketNumber}
              size={60}
              backgroundColor="transparent"
              color={COLORS.white}
            />
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.row}>
            <View style={styles.locationContainer}>
              <ThemedText type="defaultSemiBold" style={styles.label}>
                {FR.ticketFlowFrom}
              </ThemedText>
              <ThemedText type="title" style={styles.value}>
                {departureLocation}
              </ThemedText>
              <ThemedText type="default" style={styles.time}>
                {departureTime}
              </ThemedText>
            </View>
            <View style={styles.arrow}>
              <Ionicons name="arrow-forward" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.locationContainer}>
              <ThemedText type="defaultSemiBold" style={styles.label}>
                {FR.ticketFlowTo}
              </ThemedText>
              <ThemedText type="title" style={styles.value}>
                {arrivalLocation}
              </ThemedText>
              <ThemedText type="default" style={styles.time}>
                {arrivalTime}
              </ThemedText>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <ThemedText type="defaultSemiBold" style={styles.detailLabel}>
                {FR.ticketFlowBus}
              </ThemedText>
              <ThemedText type="title" style={styles.detailValue}>
                {busNumber}
              </ThemedText>
            </View>
            <View style={styles.detailItem}>
              <ThemedText type="defaultSemiBold" style={styles.detailLabel}>
                {FR.ticketFlowSeat}
              </ThemedText>
              <ThemedText type="title" style={styles.detailValue}>
                {seatNumber}
              </ThemedText>
            </View>
            <View style={[styles.detailItem, styles.detailItemFull]}>
              <ThemedText type="defaultSemiBold" style={styles.detailLabel}>
                {FR.ticketFlowPassenger}
              </ThemedText>
              <ThemedText type="title" style={styles.detailValue}>
                {passengerName}
              </ThemedText>
            </View>
          </View>

          {paymentStatus && (
            <View style={styles.paymentStatus}>
              <ThemedText type="defaultSemiBold" style={[styles.statusText, { color: COLORS.success }]}>
                {paymentStatus}
              </ThemedText>
              {paymentDate && (
                <ThemedText type="default" style={styles.paymentDate}>
                  {paymentDate}
                </ThemedText>
              )}
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Ionicons name="share-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>

        <View style={styles.validityContainer}>
          <ThemedText type="default" style={styles.validityText}>
            {FR.ticketValidityMessage}
          </ThemedText>
        </View>
      </AnimatedTouchable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    margin: 16,
    borderRadius: 24,
    overflow: 'hidden',
  },
  container: {
    borderRadius: 24,
    backgroundColor: COLORS.card,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  headerLabel: {
    color: COLORS.white + '80',
    marginBottom: 4,
  },
  headerValue: {
    color: COLORS.white,
    fontSize: 24,
  },
  qrContainer: {
    padding: 8,
    backgroundColor: COLORS.white + '20',
    borderRadius: 12,
  },
  content: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  locationContainer: {
    flex: 1,
  },
  arrow: {
    width: 40,
    alignItems: 'center',
  },
  label: {
    color: COLORS.gray[600],
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    marginBottom: 4,
  },
  time: {
    color: COLORS.gray[600],
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  detailItem: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  detailItemFull: {
    width: '100%',
  },
  detailLabel: {
    color: COLORS.gray[600],
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
  },
  paymentStatus: {
    marginTop: 8,
    padding: 12,
    backgroundColor: COLORS.success + '10',
    borderRadius: 12,
  },
  statusText: {
    textAlign: 'center',
    marginBottom: 4,
  },
  paymentDate: {
    textAlign: 'center',
    color: COLORS.gray[600],
    fontSize: 12,
  },
  shareButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  validityContainer: {
    padding: 12,
    backgroundColor: COLORS.gray[100],
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  validityText: {
    textAlign: 'center',
    color: COLORS.gray[600],
    fontSize: 12,
  },
});
