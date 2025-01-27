import React from 'react';
import { StyleSheet, useWindowDimensions, ViewStyle, Platform } from 'react-native';
import {
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { SPRING_CONFIG, CARD_CONFIG } from '@/utils/animations';
import { COLORS } from '@/constants/theme';

interface TicketCard3DProps {
  children: React.ReactNode;
}

export function TicketCard3D({ children }: TicketCard3DProps) {
  const { width: screenWidth } = useWindowDimensions();
  const rotateX = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const gesture = Gesture.Pan()
    .onBegin(() => {
      scale.value = withSpring(0.95, SPRING_CONFIG);
    })
    .onUpdate((event) => {
      rotateX.value = interpolate(
        event.y,
        [-200, 200],
        [CARD_CONFIG.rotateX, -CARD_CONFIG.rotateX]
      );
      rotateY.value = interpolate(
        event.x,
        [-200, 200],
        [-CARD_CONFIG.rotateY, CARD_CONFIG.rotateY]
      );
    })
    .onFinalize(() => {
      rotateX.value = withSpring(0, SPRING_CONFIG);
      rotateY.value = withSpring(0, SPRING_CONFIG);
      scale.value = withSpring(1, SPRING_CONFIG);
    });

  const rStyle = useAnimatedStyle(() => {
    const transform = [
      { perspective: CARD_CONFIG.perspective },
      { scale: scale.value },
      { rotateX: `${rotateX.value}deg` },
      { rotateY: `${rotateY.value}deg` },
    ];

    return {
      transform,
    };
  });

  const floatingAnimation = () => {
    scale.value = withSequence(
      withTiming(1.02, { duration: 2000 }),
      withTiming(1, { duration: 2000 })
    );
  };

  React.useEffect(() => {
    const interval = setInterval(floatingAnimation, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.container, rStyle]}>
        <BlurView intensity={90} tint="light" style={styles.blurContainer}>
          {children}
        </BlurView>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  blurContainer: {
    padding: 20,
  },
});
