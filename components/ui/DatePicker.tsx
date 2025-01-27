import React, { useState, useCallback, useEffect, useMemo } from 'react';
import {
  View,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Platform,
  Dimensions,
  BackHandler,
  processColor,
  ColorValue,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  useSharedValue,
  runOnJS,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { theme } from '@/theme';
import { Text } from './Text';
import { Button } from './Button';
import { useSafeHaptics } from '@/utils/haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

interface DatePickerProps {
  value: Date;
  onValueChange: (date: Date) => void;
  label?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  disabled?: boolean;
  isLoading?: boolean;
  format?: string;
  glassmorphism?: boolean;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export function DatePicker({
  value,
  onValueChange,
  label = 'Select Date',
  minimumDate = new Date(),
  maximumDate,
  disabled = false,
  isLoading = false,
  format: dateFormat = 'MMM dd, yyyy',
  glassmorphism = true,
}: DatePickerProps) {
  const haptics = useSafeHaptics();
  const [modalVisible, setModalVisible] = useState(false);
  const [tempDate, setTempDate] = useState(value);
  const modalAnimation = useSharedValue(0);
  const inputAnimation = useSharedValue(0);

  const primaryColorString = useMemo(() => toColorString(theme.colors.primary.main), [theme.colors.primary.main]);
  const textColorString = useMemo(() => toColorString(theme.colors.text.primary), [theme.colors.text.primary]);
  const borderColorString = useMemo(() => toColorString(theme.colors.border.light), [theme.colors.border.light]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (modalVisible) {
        hideModal();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [modalVisible]);

  const showModal = useCallback(() => {
    if (disabled || isLoading) return;
    setModalVisible(true);
    modalAnimation.value = withSpring(1, {
      ...theme.animations.spring,
      stiffness: 80,
    });
    inputAnimation.value = withSpring(1, theme.animations.spring);
    haptics.impact('light');
  }, [disabled, isLoading, modalAnimation, inputAnimation, haptics]);

  const hideModal = useCallback(() => {
    modalAnimation.value = withSpring(0, {
      ...theme.animations.spring,
      stiffness: 80,
    }, () => runOnJS(setModalVisible)(false));
    inputAnimation.value = withSpring(0, theme.animations.spring);
    haptics.impact('light');
  }, [modalAnimation, inputAnimation, haptics]);

  const handleChange = useCallback((event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      hideModal();
    }
    
    if (selectedDate) {
      if (
        (minimumDate && selectedDate < minimumDate) ||
        (maximumDate && selectedDate > maximumDate)
      ) {
        haptics.notification('error');
        return;
      }
      
      setTempDate(selectedDate);
      haptics.selection();
      if (Platform.OS === 'android') {
        onValueChange(selectedDate);
      }
    }
  }, [minimumDate, maximumDate, hideModal, haptics, onValueChange]);

  const handleConfirm = useCallback(() => {
    onValueChange(tempDate);
    hideModal();
    haptics.notification('success');
  }, [tempDate, hideModal, onValueChange, haptics]);

  const handleCancel = useCallback(() => {
    setTempDate(value);
    hideModal();
    haptics.impact('light');
  }, [value, hideModal, haptics]);

  const containerStyle = useAnimatedStyle(() => {
    const scale = interpolate(inputAnimation.value, [0, 1], [1, 1.02]);
    return {
      transform: [{ scale }],
    };
  });

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: withTiming(interpolate(
      modalAnimation.value,
      [0, 1],
      [0, 0.5]
    ), theme.animations.timing),
  }));

  const modalStyle = useAnimatedStyle(() => ({
    opacity: modalAnimation.value,
    transform: [{
      translateY: interpolate(
        modalAnimation.value,
        [0, 1],
        [50, 0],
        'clamp'
      ),
    }],
  }));

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={showModal}
        disabled={disabled || isLoading}
      >
        <Animated.View style={[styles.input, containerStyle]}>
          {glassmorphism && (
            <AnimatedBlurView
              intensity={12}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
          )}
          <AnimatedLinearGradient
            colors={[
              'rgba(255, 255, 255, 0.03)',
              'rgba(255, 255, 255, 0.06)',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.inputContent}>
            <Ionicons
              name="calendar"
              size={20}
              color={disabled ? toColorString(theme.colors.text.disabled) : textColorString}
              style={styles.icon}
            />
            <View>
              <Text
                variant="small"
                color={toColorString(theme.colors.text.secondary)}
                style={styles.label}
              >
                {label}
              </Text>
              <Text
                variant="body"
                color={toColorString(disabled ? theme.colors.text.disabled : theme.colors.text.primary)}
              >
                {format(value, dateFormat)}
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-down"
            size={20}
            color={disabled ? toColorString(theme.colors.text.disabled) : textColorString}
          />
        </Animated.View>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        statusBarTranslucent
        animationType="none"
        onRequestClose={hideModal}
      >
        <View style={styles.modalContainer}>
          <Animated.View style={[styles.overlay, overlayStyle]} />
          <AnimatedBlurView
            intensity={20}
            tint="dark"
            style={[styles.modalContent, modalStyle]}
          >
            <View style={styles.header}>
              <Button
                variant="ghost"
                size="sm"
                onPress={handleCancel}
                leftIcon={<Ionicons name="close" size={20} color={toColorString(theme.colors.text.primary)} />}
              >
                Cancel
              </Button>
              <Text 
                variant="h3" 
                color={toColorString(theme.colors.text.primary)}
              >
                {label}
              </Text>
              <Button
                variant="ghost"
                size="sm"
                onPress={handleConfirm}
                leftIcon={<Ionicons name="checkmark" size={20} color={primaryColorString} />}
              >
                Confirm
              </Button>
            </View>

            <View style={styles.pickerContainer}>
              {glassmorphism && (
                <AnimatedBlurView
                  intensity={8}
                  tint="dark"
                  style={StyleSheet.absoluteFill}
                />
              )}
              <AnimatedLinearGradient
                colors={[
                  'rgba(255, 255, 255, 0.03)',
                  'rgba(255, 255, 255, 0.06)',
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
              <DateTimePicker
                value={tempDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'inline' : 'default'}
                onChange={handleChange}
                minimumDate={minimumDate}
                maximumDate={maximumDate}
                style={styles.picker}
              />
            </View>
          </AnimatedBlurView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: theme.colors.background.secondary,
    overflow: 'hidden',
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
  inputContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: theme.spacing.md,
  },
  label: {
    marginBottom: theme.spacing.xs,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  modalContent: {
    width: SCREEN_WIDTH * 0.9,
    maxWidth: 400,
    borderRadius: 24,
    backgroundColor: theme.colors.background.secondary,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: theme.colors.primary.main,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 24,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  pickerContainer: {
    padding: theme.spacing.md,
    borderRadius: 16,
    overflow: 'hidden',
  },
  picker: {
    backgroundColor: 'transparent',
    height: 300,
  },
});
