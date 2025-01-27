import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Platform } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import ThemedView from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { FR } from '@/constants/translations';
import { COLORS } from '@/constants/theme';
import { SPACING } from '@/constants/theme';
import { impact, notification } from '@/utils/haptics';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export type PaymentMethod = 'orange_money' | 'wave' | 'moov_money';

const PAYMENT_METHODS = [
  { id: 'orange_money' as const, name: FR.orangeMoney, icon: 'phone.fill', color: '#FF6600' },
  { id: 'wave' as const, name: 'Wave', icon: 'wallet.pass.fill', color: '#00A1E0' },
  { id: 'moov_money' as const, name: FR.mobileMoney, icon: 'banknote.fill', color: '#0066B3' },
] as const;

interface MobilePaymentFormProps {
  paymentMethod: PaymentMethod;
  amount: number;
  onSuccess: (data: { method: PaymentMethod; phoneNumber: string }) => void;
  onError: (error: string) => void;
  onCancel: () => void;
}

const AnimatedThemedView = Animated.createAnimatedComponent(ThemedView);

type AnimatedThemedViewProps = React.ComponentProps<typeof AnimatedThemedView>;

export function MobilePaymentForm({
  paymentMethod,
  amount,
  onSuccess,
  onError,
  onCancel,
}: MobilePaymentFormProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedMethod = PAYMENT_METHODS.find((method) => method.id === paymentMethod);

  const handlePayment = async () => {
    if (!phoneNumber || phoneNumber.length < 9) {
      await notification('error');
      onError?.(FR.invalidPaymentPhone);
      return;
    }

    try {
      setIsProcessing(true);
      await impact();
      
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      await notification('success');
      onSuccess({ method: paymentMethod, phoneNumber });
    } catch (error) {
      await notification('error');
      onError?.(error instanceof Error ? error.message : FR.paymentFailed);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatedThemedView 
      entering={FadeIn} 
      style={[styles.container, { backgroundColor: COLORS.background }]}
    >
      <AnimatedThemedView 
        entering={FadeInDown.delay(150)} 
        style={[styles.card, { backgroundColor: COLORS.card }]}
      >
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: selectedMethod?.color }]}>
            <IconSymbol
              name={selectedMethod?.icon || 'creditcard.fill'}
              size={24}
              color={COLORS.white}
            />
          </View>
          <ThemedText type="title" style={styles.title}>
            {selectedMethod?.name}
          </ThemedText>
        </View>

        <View style={styles.form}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            {FR.paymentPhone}
          </ThemedText>
          <View style={styles.inputContainer}>
            <ThemedText type="defaultSemiBold" style={styles.prefix}>
              +221
            </ThemedText>
            <TextInput
              style={[styles.input, { color: COLORS.text }]}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="77 123 45 67"
              placeholderTextColor={COLORS.gray[400]}
              keyboardType="phone-pad"
              maxLength={9}
            />
          </View>

          <View style={styles.amountContainer}>
            <ThemedText type="defaultSemiBold" style={styles.amountLabel}>
              {FR.amount}
            </ThemedText>
            <ThemedText type="title" style={styles.amountValue}>
              {amount.toLocaleString()} {FR.currency}
            </ThemedText>
          </View>

          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: selectedMethod?.color || COLORS.primary },
              isProcessing && styles.buttonDisabled
            ]}
            onPress={handlePayment}
            disabled={isProcessing}
          >
            <ThemedText type="defaultSemiBold" style={styles.buttonText}>
              {isProcessing ? FR.processing : FR.pay}
            </ThemedText>
          </TouchableOpacity>

          {onCancel && (
            <TouchableOpacity 
              style={styles.cancelButton} 
              onPress={onCancel}
            >
              <ThemedText type="defaultSemiBold" style={[styles.cancelButtonText, { color: COLORS.gray[600] }]}>
                {FR.cancel}
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </AnimatedThemedView>
    </AnimatedThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    marginLeft: SPACING.md,
  },
  form: {
    padding: SPACING.lg,
  },
  label: {
    marginBottom: SPACING.sm,
    color: COLORS.gray[600],
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.background,
  },
  prefix: {
    marginRight: SPACING.sm,
    color: COLORS.gray[600],
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    fontWeight: '500',
  },
  amountContainer: {
    marginBottom: SPACING.xl,
    padding: SPACING.lg,
    borderRadius: 12,
    backgroundColor: COLORS.gray[100],
  },
  amountLabel: {
    color: COLORS.gray[600],
    marginBottom: SPACING.xs,
  },
  amountValue: {
    fontSize: 24,
    color: COLORS.text,
  },
  button: {
    padding: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
  },
  cancelButton: {
    padding: SPACING.md,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
  },
});
