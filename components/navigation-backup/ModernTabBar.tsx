import React from 'react';
import { View, Pressable, StyleSheet, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolateColor,
  useDerivedValue,
  withTiming,
  useSharedValue,
  interpolate,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/theme';
import { useSafeHaptics } from '@/utils/haptics';
import { ThemedText } from '@/components/ThemedText';

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = width * 0.92;
const TAB_WIDTH = TAB_BAR_WIDTH / 4;
const INDICATOR_SIZE = 48;

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export const ModernTabBar: React.FC<TabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const haptics = useSafeHaptics();
  const insets = useSafeAreaInsets();

  const getTabLabel = (routeName: string): string => {
    const labelMap: { [key: string]: string } = {
      index: 'Home',
      search: 'Search',
      bookings: 'Trips',
      profile: 'Profile',
    };
    return labelMap[routeName] || labelMap.index;
  };

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(state.index * TAB_WIDTH, {
            damping: 15,
            stiffness: 150,
          }),
        },
      ],
    };
  });

  return (
    <BlurView
      intensity={95}
      tint="dark"
      style={[styles.container, { paddingBottom: insets.bottom }]}
    >
      <View style={styles.tabBar}>
        <AnimatedLinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.indicator, indicatorStyle]}
        />
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label = getTabLabel(route.name);

          const onPress = () => {
            haptics.selection();
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <AnimatedPressable
              key={route.key}
              onPress={onPress}
              style={[styles.tab]}
            >
              <ThemedText
                style={[
                  styles.label,
                  isFocused && styles.labelFocused,
                ]}
              >
                {label}
              </ThemedText>
            </AnimatedPressable>
          );
        })}
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  tabBar: {
    flexDirection: 'row',
    marginHorizontal: width * 0.04,
    marginBottom: 8,
    height: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 32,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  indicator: {
    position: 'absolute',
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: INDICATOR_SIZE / 2,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  tab: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
  },
  labelFocused: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
