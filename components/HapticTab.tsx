import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import * as Haptics from 'expo-haptics';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withSequence,
  withDelay 
} from 'react-native-reanimated';
import { Platform, GestureResponderEvent } from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(PlatformPressable);

export function HapticTab(props: BottomTabBarButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handlePressIn = (ev: GestureResponderEvent) => {
    scale.value = withSequence(
      withSpring(0.9, { damping: 15 }),
      withDelay(50, withSpring(1, { damping: 15 }))
    );

    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      // Light haptic for Android
      Haptics.selectionAsync();
    }
    props.onPressIn?.(ev);
  };

  const handlePress = (e: GestureResponderEvent) => {
    if (props.accessibilityState?.selected) {
      // Already selected, provide feedback
      if (Platform.OS === 'ios') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
    props.onPress?.(e);
  };

  return (
    <AnimatedPressable
      {...props}
      onPressIn={handlePressIn}
      onPress={handlePress}
      style={[props.style, animatedStyle]}
    />
  );
}
