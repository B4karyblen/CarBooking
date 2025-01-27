import type { PropsWithChildren, ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from 'react-native-reanimated';

import  ThemedView  from '@/components/ThemedView';
import { useBottomTabOverflow } from '@/components/ui/TabBarBackground';
import { useColorScheme } from '@/hooks/useColorScheme';

interface Props extends PropsWithChildren {
  parallaxHeaderHeight?: number;
  renderParallaxHeader?: () => ReactElement;
  style?: any;
}

export default function ParallaxScrollView({
  children,
  parallaxHeaderHeight = 300,
  renderParallaxHeader,
  style,
}: Props) {
  const colorScheme = useColorScheme() ?? 'light';
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollViewOffset(scrollRef);
  const bottom = useBottomTabOverflow();

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollOffset.value,
      [0, parallaxHeaderHeight],
      [0, -parallaxHeaderHeight / 2],
      'clamp'
    );

    const opacity = interpolate(
      scrollOffset.value,
      [0, parallaxHeaderHeight / 2],
      [1, 0],
      'clamp'
    );

    return {
      transform: [{ translateY }],
      opacity,
    };
  });

  return (
    <ThemedView style={[styles.container, style]}>
      <Animated.ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: renderParallaxHeader ? parallaxHeaderHeight : 0,
          paddingBottom: bottom,
        }}
      >
        {children}
      </Animated.ScrollView>

      {renderParallaxHeader && (
        <Animated.View style={[styles.parallaxHeader, { height: parallaxHeaderHeight }, headerAnimatedStyle]}>
          {renderParallaxHeader()}
        </Animated.View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  parallaxHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
});
