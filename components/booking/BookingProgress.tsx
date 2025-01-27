import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { ThemedText } from '../ThemedText';
import { BlurView } from 'expo-blur';
import { FR } from '@/constants/translations';

const { width } = Dimensions.get('window');

export type BookingStep = {
  id: string;
  title: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  completed?: boolean;
  current?: boolean;
};

const STEPS: BookingStep[] = [
  { id: 'search', title: FR.search, icon: 'magnify' },
  { id: 'select', title: FR.selectCompany, icon: 'bus' },
  { id: 'seat', title: FR.selectSeats, icon: 'seat' },
  { id: 'payment', title: FR.payment, icon: 'credit-card' },
  { id: 'confirm', title: FR.confirmation, icon: 'check-circle' },
];

interface Props {
  currentStep: string;
  completedSteps: string[];
}

export const BookingProgress: React.FC<Props> = ({ currentStep, completedSteps }) => {
  const progressWidth = useSharedValue(0);

  React.useEffect(() => {
    const currentIndex = STEPS.findIndex(step => step.id === currentStep);
    const progress = (currentIndex) / (STEPS.length - 1);
    progressWidth.value = withSpring(progress, {
      damping: 15,
      stiffness: 120,
    });
  }, [currentStep]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%`,
  }));

  return (
    <BlurView intensity={20} tint="light" style={styles.container}>
      <View style={styles.stepsContainer}>
        <Animated.View style={[styles.progressBar, progressStyle]} />
        
        {STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === step.id;
          
          return (
            <View key={step.id} style={styles.step}>
              <View style={[
                styles.iconContainer,
                isCompleted && styles.completedIcon,
                isCurrent && styles.currentIcon,
              ]}>
                <MaterialCommunityIcons
                  name={isCompleted ? 'check' : step.icon}
                  size={20}
                  color={isCompleted || isCurrent ? COLORS.surface : COLORS.textSecondary}
                />
              </View>
              <ThemedText
                style={[
                  styles.stepTitle,
                  (isCompleted || isCurrent) && styles.activeText
                ]}
              >
                {step.title}
              </ThemedText>
            </View>
          );
        })}
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  stepsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    position: 'relative',
  },
  progressBar: {
    position: 'absolute',
    left: 0,
    top: '50%',
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 1.5,
    zIndex: 0,
  },
  step: {
    alignItems: 'center',
    zIndex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: COLORS.border,
    elevation: 2,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  completedIcon: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  currentIcon: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stepTitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: 80,
  },
  activeText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
