import React, { useEffect, createContext, useContext } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  useSharedValue,
  withSequence,
  withTiming,
  interpolate,
  Extrapolate,
  runOnJS,
  SharedValue,
  useDerivedValue
} from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import type { NavigationHelpers, ParamListBase, TabNavigationState } from '@react-navigation/native';
import { EdgeInsets, useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const TAB_WIDTH = width / 3;
const ICON_SIZE = 24;
const TAB_HEIGHT = 65;

const tabIcons = {
  index: {
    icon: 'home',
    label: 'Accueil'
  },
  bookings: {
    icon: 'calendar-clock',
    label: 'Réservations'
  },
  profile: {
    icon: 'account-circle',
    label: 'Profil'
  },
} as const;

type TabBarScrollManager = {
  scrollY: SharedValue<number>;
  isScrolling: SharedValue<boolean>;
  lastScrollY: SharedValue<number>;
  isVisible: SharedValue<boolean>;
};

const TabBarScrollContext = createContext<TabBarScrollManager | null>(null);

export const TabBarScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const scrollManager: TabBarScrollManager = {
    scrollY: useSharedValue(0),
    isScrolling: useSharedValue(false),
    lastScrollY: useSharedValue(0),
    isVisible: useSharedValue(true),
  };

  return (
    <TabBarScrollContext.Provider value={scrollManager}>
      {children}
    </TabBarScrollContext.Provider>
  );
};

export const useTabBarScroll = () => {
  const context = useContext(TabBarScrollContext);
  if (!context) {
    throw new Error('useTabBarScroll must be used within a TabBarScrollProvider');
  }
  return context;
};

export const FuturisticTabBar = ({ 
  state, 
  descriptors, 
  navigation,
  insets 
}: BottomTabBarProps) => {
  const safeAreaInsets = useSafeAreaInsets();
  const translateY = useSharedValue(0);
  const scaleValues: SharedValue<number>[] = state.routes.map(() => useSharedValue(1));
  const translateYValues: SharedValue<number>[] = state.routes.map(() => useSharedValue(0));
  const indicatorPosition = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scrollManager = useTabBarScroll();

  // Update indicator position and tab positions when tab changes
  useEffect(() => {
    indicatorPosition.value = withSpring(state.index * TAB_WIDTH, {
      damping: 15,
      stiffness: 120,
    });

    // Animate all tabs
    state.routes.forEach((_, index) => {
      translateYValues[index].value = withSpring(
        index === state.index ? -8 : 0,
        {
          damping: 15,
          stiffness: 120,
        }
      );
    });
  }, [state.index]);

  // Track scroll position changes
  useDerivedValue(() => {
    const value = scrollManager.scrollY.value;
    const delta = value - scrollManager.lastScrollY.value;
    
    if (Math.abs(delta) < 10) return; // Ignore small movements
    
    if (delta > 0 && scrollManager.isVisible.value) {
      // Scrolling down - hide
      translateY.value = withSpring(100, { damping: 15 });
      opacity.value = withTiming(0, { duration: 200 });
      scrollManager.isVisible.value = false;
    } else if (delta < 0 && !scrollManager.isVisible.value) {
      // Scrolling up - show
      translateY.value = withSpring(0, { damping: 15 });
      opacity.value = withTiming(1, { duration: 200 });
      scrollManager.isVisible.value = true;
    }
    
    scrollManager.lastScrollY.value = value;
  });

  const tabBarStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: indicatorPosition.value }],
    };
  });

  const handlePress = (route: { key: string; name: string }, isFocused: boolean, index: number) => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      // Animate the pressed icon
      scaleValues[index].value = withSequence(
        withSpring(0.8, { damping: 15 }),
        withSpring(1.2, { damping: 12 }),
        withSpring(1, { damping: 15 })
      );
      navigation.navigate(route.name);
    }
  };

  return (
    <Animated.View 
      style={[
        styles.container, 
        tabBarStyle,
        { paddingBottom: safeAreaInsets.bottom }
      ]}
    >
      <BlurView intensity={40} tint="light" style={styles.blurContainer}>
        {/* Animated Background Indicator */}
        <Animated.View 
          style={[
            styles.backgroundIndicator,
            { width: TAB_WIDTH },
            indicatorStyle,
          ]} 
        />

        <View style={styles.content}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const routeName = route.name as keyof typeof tabIcons;
            const tabIcon = tabIcons[routeName];

            // Skip rendering tab if no icon configuration is found
            if (!tabIcon) return null;

            const iconStyle = useAnimatedStyle(() => {
              const scale = scaleValues[index].value;
              const translateY = translateYValues[index].value;
              const opacity = interpolate(
                scale,
                [0.8, 1, 1.2],
                [0.8, 1, 1],
                Extrapolate.CLAMP
              );

              return {
                transform: [
                  { scale },
                  { translateY }
                ],
                opacity,
              };
            });

            return (
              <TouchableOpacity
                key={route.key}
                onPress={() => handlePress(route, isFocused, index)}
                style={[styles.tab, { width: TAB_WIDTH }]}
                activeOpacity={0.7}
              >
                <Animated.View style={[styles.tabContent, iconStyle]}>
                  <View style={styles.iconContainer}>
                    <MaterialCommunityIcons
                      name={tabIcon.icon}
                      size={ICON_SIZE}
                      color={isFocused ? COLORS.primary : COLORS.textSecondary}
                    />
                  </View>
                  <Animated.Text
                    style={[
                      styles.label,
                      { 
                        color: isFocused ? COLORS.primary : COLORS.textSecondary,
                        opacity: isFocused ? 1 : 0.7,
                      }
                    ]}
                  >
                    {tabIcon.label}
                  </Animated.Text>
                </Animated.View>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 15,
    right: 15,
    height: TAB_HEIGHT,
    borderRadius: 32,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadow,
        shadowOffset: {
          width: 0,
          height: 10,
        },
        shadowOpacity: 0.12,
        shadowRadius: 16,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  blurContainer: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  backgroundIndicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.15,
    borderRadius: 32,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tab: {
    height: TAB_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
});
