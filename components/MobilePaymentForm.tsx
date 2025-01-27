import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeIn,
  FadeInDown,
  Layout,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { impact, notification } from '@/utils/haptics';
import { FR } from '@/constants/translations';

export type PaymentMethod = 'orange_money' | 'wave' | 'moov_money';

const PAYMENT_METHODS = [
  { id: 'orange_money' as const, name: FR.orangeMoney, icon: 'phone-portrait' },
  { id: 'wave' as const, name: 'Wave', icon: 'wallet' },
  { id: 'moov_money' as const, name: FR.mobileMoney, icon: 'cash' },
] as const;

interface MobilePaymentFormProps {
  paymentMethod: PaymentMethod;
  amount: number;
  onSuccess: (success: boolean) => void;
  onError?: (error: string) => void;
  onCancel?: () => void;
}

export const MobilePaymentForm: React.FC<MobilePaymentFormProps> = ({
  paymentMethod,
  amount,
  onSuccess,
  onError = () => {},
  onCancel = () => {},
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePhoneNumberChange = (text: string) => {
    setPhoneNumber(text);
  };

  const handleSubmit = async () => {
    if (!isValid) {
      await notification('error');
      onError(FR.invalidPaymentPhone);
      return;
    }
    
    try {
      setIsProcessing(true);
      
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      await notification('success');
      onSuccess(true);
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : typeof error === 'string'
          ? error
          : FR.paymentError;
      
      await notification('error');
      onError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const isValid = phoneNumber.length >= 8;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Animated.ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeIn.delay(300)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>{FR.enterPhoneNumber}</Text>
          <View style={styles.phoneInput}>
            <Text style={styles.prefix}>+223</Text>
            <TextInput
              style={styles.input}
              value={phoneNumber}
              onChangeText={handlePhoneNumberChange}
              placeholder="70 XXX XX XX"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
        </Animated.View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>{FR.totalAmount}</Text>
          <Text style={styles.totalAmount}>
            {FR.formatString(FR.priceFormat, { price: amount })}
          </Text>
        </View>

        <Pressable
          style={[
            styles.submitButton,
            (!isValid || isProcessing) && styles.disabledButton,
          ]}
          onPress={handleSubmit}
          disabled={!isValid || isProcessing}
        >
          {isProcessing ? (
            <Animated.View entering={FadeIn}>
              <Text style={styles.buttonText}>{FR.processingPayment}</Text>
            </Animated.View>
          ) : (
            <Animated.View 
              entering={FadeIn}
              style={styles.buttonContent}
            >
              <Text style={styles.buttonText}>{FR.pay}</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </Animated.View>
          )}
        </Pressable>
      </Animated.ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  methods: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  methodCard: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedMethod: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.transparent.primary,
  },
  methodContent: {
    padding: 16,
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  methodName: {
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'center',
  },
  selectedMethodText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 4,
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  prefix: {
    paddingHorizontal: 12,
    color: COLORS.textSecondary,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  totalLabel: {
    fontSize: 16,
    color: COLORS.text,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});
