import React from 'react';
import {
  StyleSheet,
  View,
  Image,
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
  Platform,
  Pressable,
  ColorValue,
  processColor,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { theme } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type AvatarVariant = 'circular' | 'rounded' | 'square';

interface AvatarProps {
  source?: ImageSourcePropType;
  size?: AvatarSize;
  variant?: AvatarVariant;
  fallback?: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  glassmorphism?: boolean;
  status?: 'online' | 'offline' | 'away' | 'busy';
}

export function Avatar({
  source,
  size = 'md',
  variant = 'circular',
  fallback,
  style,
  onPress,
  glassmorphism = true,
  status,
}: AvatarProps) {
  const scale = useSharedValue(1);

  const getSize = () => {
    switch (size) {
      case 'xs':
        return 24;
      case 'sm':
        return 32;
      case 'lg':
        return 48;
      case 'xl':
        return 64;
      default:
        return 40;
    }
  };

  const getBorderRadius = () => {
    const size = getSize();
    switch (variant) {
      case 'rounded':
        return size * 0.2;
      case 'square':
        return 0;
      default:
        return size / 2;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return toColorString(theme.colors.success.main);
      case 'away':
        return toColorString(theme.colors.warning.main);
      case 'busy':
        return toColorString(theme.colors.error.main);
      default:
        return toColorString(theme.colors.text.tertiary);
    }
  };

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.95, theme.animations.spring);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      scale.value = withSpring(1, theme.animations.spring);
    }
  };

  const containerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const avatarSize = getSize();
  const borderRadius = getBorderRadius();

  const renderContent = () => (
    <View
      style={[
        styles.container,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius,
        },
        style,
      ]}
    >
      {glassmorphism && (
        <AnimatedBlurView
          intensity={8}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      )}
      {source ? (
        <Image
          source={source}
          style={[
            styles.image,
            {
              width: avatarSize,
              height: avatarSize,
              borderRadius,
            },
          ]}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: avatarSize,
              height: avatarSize,
              borderRadius,
            },
          ]}
        >
          <AnimatedLinearGradient
            colors={[
              toColorString(theme.colors.primary.main),
              toColorString(theme.colors.primary.light),
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          {fallback ? (
            <Animated.Text style={[styles.fallbackText, { fontSize: avatarSize * 0.4 }]}>
              {fallback.slice(0, 2).toUpperCase()}
            </Animated.Text>
          ) : (
            <Ionicons
              name="person"
              size={avatarSize * 0.6}
              color={theme.colors.text.primary}
            />
          )}
        </View>
      )}
      {status && (
        <View
          style={[
            styles.status,
            {
              backgroundColor: getStatusColor(),
              width: avatarSize * 0.3,
              height: avatarSize * 0.3,
              borderRadius: avatarSize * 0.15,
              borderWidth: avatarSize * 0.06,
            },
          ]}
        />
      )}
    </View>
  );

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={containerStyle}
      >
        {renderContent()}
      </AnimatedPressable>
    );
  }

  return renderContent();
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    ...Platform.select({
      ios: {
        shadowColor: theme.colors.primary.main,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  image: {
    resizeMode: 'cover',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fallbackText: {
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
  status: {
    position: 'absolute',
    bottom: '5%',
    right: '5%',
    borderColor: theme.colors.background.primary,
  },
});
