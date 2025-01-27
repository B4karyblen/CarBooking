import React, { forwardRef, PropsWithChildren } from 'react';
import { View, ViewProps, useColorScheme, Platform, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../constants/Colors';

interface ThemedViewProps extends Omit<ViewProps, 'style'> {
  lightBg?: string;
  darkBg?: string;
  useShadow?: boolean;
  style?: ViewStyle | ViewStyle[];
}

const ThemedView = forwardRef<View, PropsWithChildren<ThemedViewProps>>(
  ({ style, lightBg, darkBg, children, useShadow, ...props }, ref) => {
    const colorScheme = useColorScheme();
    const backgroundColor = colorScheme === 'dark' 
      ? (darkBg || Colors.dark.background)
      : (lightBg || Colors.light.background);

    return (
      <View
        ref={ref}
        style={[
          { backgroundColor },
          useShadow && styles.shadow,
          style
        ].filter(Boolean)}
        {...props}
      >
        {children}
      </View>
    );
  }
);

ThemedView.displayName = 'ThemedView';

const styles = StyleSheet.create({
  shadow: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    android: {
      elevation: 4,
    },
  }) as ViewStyle,
});

export default ThemedView;
