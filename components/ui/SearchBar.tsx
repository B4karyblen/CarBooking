import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  useSharedValue,
  interpolateColor,
  Extrapolate,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { MaterialIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Text } from './Text';
import { theme } from '../../theme';

interface Prediction {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
}

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSelectPrediction?: (prediction: Prediction) => void;
  predictions?: Prediction[];
  placeholder?: string;
  isLoading?: boolean;
  glassmorphism?: boolean;
}

export const SearchBar = ({
  value,
  onChangeText,
  onSelectPrediction,
  predictions = [],
  placeholder = 'Search...',
  isLoading = false,
  glassmorphism = true,
  ...props
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const scale = useSharedValue(1);
  const focused = useSharedValue(0);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    focused.value = withTiming(1, { duration: 200 });
    scale.value = withSpring(1.02, {
      mass: 1,
      damping: 15,
      stiffness: 150,
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    focused.value = withTiming(0, { duration: 200 });
    scale.value = withSpring(1, {
      mass: 1,
      damping: 15,
      stiffness: 150,
    });
  }, []);

  const handlePredictionSelect = useCallback(
    (prediction: Prediction) => {
      onSelectPrediction?.(prediction);
      inputRef.current?.blur();
      Keyboard.dismiss();
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    },
    [onSelectPrediction]
  );

  useEffect(() => {
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      inputRef.current?.blur();
    });

    return () => {
      keyboardDidHideListener.remove();
    };
  }, []);

  const containerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      backgroundColor: interpolateColor(
        focused.value,
        [0, 1],
        ['rgba(255, 255, 255, 0.03)', 'rgba(255, 255, 255, 0.06)']
      ),
    };
  });

  const predictionsStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isFocused && predictions.length > 0 ? 1 : 0, {
        duration: 200,
      }),
      transform: [
        {
          translateY: withTiming(
            isFocused && predictions.length > 0 ? 0 : -10,
            { duration: 200 }
          ),
        },
      ],
    };
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.container, containerStyle]}>
        {glassmorphism && (
          <BlurView intensity={12} tint="dark" style={StyleSheet.absoluteFill} />
        )}
        <MaterialIcons
          name="search"
          size={24}
          color={theme.colors.text.secondary}
          style={styles.icon}
        />
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.text.secondary}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[
            styles.input,
            { color: theme.colors.text.primary },
          ]}
          {...props}
        />
        {isLoading && (
          <ActivityIndicator
            size="small"
            color={theme.colors.text.secondary}
            style={styles.loading}
          />
        )}
      </Animated.View>
      <Animated.View style={[styles.predictions, predictionsStyle]}>
        {predictions.map((prediction) => (
          <TouchableOpacity
            key={prediction.id}
            style={styles.prediction}
            onPress={() => handlePredictionSelect(prediction)}
          >
            {prediction.icon && (
              <MaterialIcons
                name={prediction.icon as any}
                size={20}
                color={theme.colors.text.secondary}
                style={styles.predictionIcon}
              />
            )}
            <View style={styles.predictionText}>
              <Text
                style={[
                  styles.predictionTitle,
                  { color: theme.colors.text.primary },
                ]}
              >
                {prediction.title}
              </Text>
              {prediction.subtitle && (
                <Text
                  style={[
                    styles.predictionSubtitle,
                    { color: theme.colors.text.secondary },
                  ]}
                >
                  {prediction.subtitle}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: theme.colors.primary.main,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  icon: {
    marginLeft: theme.spacing.md,
  },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: theme.spacing.md,
    fontSize: 16,
    fontFamily: 'System',
  },
  loading: {
    marginRight: theme.spacing.md,
  },
  predictions: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: theme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    zIndex: 1,
  },
  prediction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  predictionIcon: {
    marginRight: theme.spacing.md,
  },
  predictionText: {
    flex: 1,
  },
  predictionTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  predictionSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
});
