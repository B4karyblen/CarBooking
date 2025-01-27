import React from 'react';
import { View, Pressable, StyleSheet, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolateColor,
  useDerivedValue,
  withTiming,
  useSharedValue,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/theme';
import { useSafeHaptics } from '@/utils/haptics';

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = width * 0.92; // 92% of screen width
const TAB_WIDTH = TAB_BAR_WIDTH / 4; // Width for each tab
const INDICATOR_SIZE = 40;

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

type IconName = keyof typeof Ionicons.glyphMap;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedIonicons = Animated.createAnimatedComponent(Ionicons);

export const CustomTabBar: React.FC<TabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const haptics = useSafeHaptics();
  const insets = useSafeAreaInsets();
  const activeIndex = useSharedValue(0);

  const getTabIcon = (routeName: string, isFocused: boolean): IconName => {
    const iconMap: { [key: string]: { active: IconName; inactive: IconName } } = {
      index: {
        active: 'home',
        inactive: 'home-outline',
      },
      search: {
        active: 'compass',
        inactive: 'compass-outline',
      },
      bookings: {
        active: 'bus',
        inactive: 'bus-outline',
      },
      profile: {
        active: 'person',
        inactive: 'person-outline',
      },
    };

    const icons = iconMap[routeName] || iconMap.index;
    return isFocused ? icons.active : icons.inactive;
  };

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(state.index * (TAB_WIDTH), {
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
      <Animated.View style={styles.tabBar}>
        <Animated.View style={[styles.indicator, indicatorStyle]} />
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const iconName = getTabIcon(route.name, isFocused);
          
          const onPress = () => {
            haptics.selection();
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
              activeIndex.value = withSpring(index);
            }
          };

          const tabStyle = useAnimatedStyle(() => {
            const scale = interpolate(
              activeIndex.value,
              [index - 1, index, index + 1],
              [0.9, 1, 0.9]
            );

            return {
              transform: [{ scale }],
            };
          });

          return (
            <AnimatedPressable
              key={route.key}
              onPress={onPress}
              style={[styles.tab, tabStyle]}
            >
              <Animated.View style={styles.iconContainer}>
                <AnimatedIonicons
                  name={iconName}
                  size={24}
                  color={isFocused ? COLORS.primary : COLORS.textSecondary}
                  style={styles.icon}
                />
                <Animated.Text
                  style={[
                    styles.label,
                    isFocused && styles.activeLabel,
                  ]}
                >
                  {options.title}
                </Animated.Text>
              </Animated.View>
            </AnimatedPressable>
          );
        })}
      </Animated.View>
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
    marginHorizontal: 'auto',
    marginBottom: 12,
    width: TAB_BAR_WIDTH,
    height: 65,
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 35,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  indicator: {
    position: 'absolute',
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: INDICATOR_SIZE / 2,
    backgroundColor: COLORS.primary,
    top: (65 - INDICATOR_SIZE) / 2,
    left: (TAB_WIDTH - INDICATOR_SIZE) / 2,
    zIndex: 0,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    zIndex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: 5,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginBottom: 4,
  },
  label: {
    fontSize: 11,
    color: COLORS.textSecondary,
    opacity: 0.8,
  },
  activeLabel: {
    color: COLORS.primary,
    fontWeight: '600',
    opacity: 1,
  },
});
