import React, { useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withSequence,
  withDelay,
  withTiming,
  runOnJS,
  useSharedValue,
} from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { COLORS } from '@/constants/theme';
import { useSafeHaptics } from '@/utils/haptics';
import loadingAnimation from '../assets/animations/loading.json';
import successAnimation from '../assets/animations/success.json';
import errorAnimation from '../assets/animations/error.json';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface PaymentStatusProps {
  status: 'processing' | 'success' | 'error';
  message: string;
  onComplete?: () => void;
}

export const PaymentStatus: React.FC<PaymentStatusProps> = ({
  status,
  message,
  onComplete,
}) => {
  const haptics = useSafeHaptics();
  const translateY = useSharedValue(SCREEN_HEIGHT);

  useEffect(() => {
    if (status === 'success') {
      haptics.notification('success');
    } else if (status === 'error') {
      haptics.notification('error');
    }
  }, [status]);

  useEffect(() => {
    translateY.value = withSequence(
      withSpring(0, { damping: 15 }),
      withDelay(
        2000,
        withSpring(SCREEN_HEIGHT, {
          damping: 15,
          restDisplacementThreshold: 0.1,
        }, () => {
          if (onComplete) {
            runOnJS(onComplete)();
          }
        })
      )
    );
  }, []);

  const getAnimation = useCallback(() => {
    switch (status) {
      case 'processing':
        return loadingAnimation;
      case 'success':
        return successAnimation;
      case 'error':
        return errorAnimation;
      default:
        return loadingAnimation;
    }
  }, [status]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <BlurView intensity={90} style={styles.blurContainer}>
        <View style={styles.content}>
          <LottieView
            source={getAnimation()}
            autoPlay
            loop={status === 'processing'}
            style={styles.animation}
          />
          <Text style={styles.message}>{message}</Text>
          {status === 'processing' && (
            <Text style={styles.subtitle}>
              Veuillez ne pas fermer l'application...
            </Text>
          )}
        </View>
      </BlurView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  blurContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Platform.select({
      ios: 'transparent',
      android: 'rgba(0,0,0,0.5)',
    }),
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  animation: {
    width: 100,
    height: 100,
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
