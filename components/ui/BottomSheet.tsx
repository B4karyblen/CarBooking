import React from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { COLORS } from '@/constants/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAX_TRANSLATE_Y = -SCREEN_HEIGHT + 50;

type BottomSheetProps = {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  snapPoints?: number[];
};

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export const BottomSheet: React.FC<BottomSheetProps> = ({
  children,
  isOpen,
  onClose,
  snapPoints = [0.5, 0.9],
}) => {
  const translateY = useSharedValue(0);
  const context = useSharedValue({ y: 0 });
  const active = useSharedValue(false);

  React.useEffect(() => {
    if (isOpen) {
      translateY.value = withSpring(-SCREEN_HEIGHT * snapPoints[0], {
        damping: 20,
        stiffness: 90,
      });
    } else {
      translateY.value = withSpring(0, {
        damping: 20,
        stiffness: 90,
      });
    }
  }, [isOpen]);

  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = { y: translateY.value };
      active.value = true;
    })
    .onUpdate((event) => {
      translateY.value = event.translationY + context.value.y;
      translateY.value = Math.max(translateY.value, MAX_TRANSLATE_Y);
    })
    .onEnd(() => {
      active.value = false;
      const snapPoint = snapPoints.map(point => -SCREEN_HEIGHT * point);
      const currentPosition = translateY.value;
      
      const nearestPoint = snapPoint.reduce((prev, curr) => {
        return Math.abs(curr - currentPosition) < Math.abs(prev - currentPosition)
          ? curr
          : prev;
      });

      if (currentPosition > -SCREEN_HEIGHT * 0.2) {
        translateY.value = withSpring(0, {
          damping: 20,
          stiffness: 90,
        });
        runOnJS(onClose)();
      } else {
        translateY.value = withSpring(nearestPoint, {
          damping: 20,
          stiffness: 90,
        });
      }
    });

  const rBottomSheetStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const rBackdropStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isOpen ? 1 : 0),
    };
  });

  if (!isOpen) return null;

  return (
    <View style={styles.container}>
      <AnimatedBlurView
        intensity={20}
        tint="dark"
        style={[styles.backdrop, rBackdropStyle]}
      >
        <Pressable style={styles.backdropPressable} onPress={onClose} />
      </AnimatedBlurView>
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.bottomSheet, rBottomSheetStyle]}>
          <View style={styles.handle} />
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  backdropPressable: {
    flex: 1,
  },
  bottomSheet: {
    position: 'absolute',
    top: SCREEN_HEIGHT,
    left: 0,
    right: 0,
    height: SCREEN_HEIGHT,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.border,
    alignSelf: 'center',
    marginTop: 10,
    borderRadius: 2,
  },
});
