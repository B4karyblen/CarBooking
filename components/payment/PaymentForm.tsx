import React, { useState } from 'react';
import { View, StyleSheet, TextInput, ActivityIndicator } from 'react-native';
import { ThemedText } from '../ui/ThemedText';
import { ThemedButton } from '../ui/ThemedButton';
import { Colors } from '@/constants/Colors';
import { FR } from '@/constants/translations';
import { useSafeHaptics } from '@/utils/haptics';
import type { PaymentProvider, PaymentFormData, PaymentDetails } from '@/types/payment';

interface PaymentFormProps {
  provider: PaymentProvider;
  amount: number;
  onSubmit: (formData: PaymentFormData) => Promise<void>;
  isLoading?: boolean;
  onCancel?: () => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  provider,
  amount,
  onSubmit,
  isLoading = false,
  onCancel,
}) => {
  const [formData, setFormData] = useState<PaymentFormData>({
    provider,
    phoneNumber: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    savePaymentMethod: false,
  });
  const haptics = useSafeHaptics();

  const handleSubmit = async () => {
    try {
      await haptics.selection();
      await onSubmit(formData);
    } catch (error) {
      await haptics.error();
      console.error('Payment form error:', error);
    }
  };

  const handleCancel = async () => {
    await haptics.impact('light');
    onCancel?.();
  };

  const isCardPayment = provider === 'card';

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        {isCardPayment ? (
          <>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>{FR.cardNumber}</ThemedText>
              <TextInput
                style={styles.input}
                placeholder={FR.enterCardNumber}
                value={formData.cardNumber}
                onChangeText={(value) => setFormData({ ...formData, cardNumber: value })}
                keyboardType="number-pad"
                maxLength={16}
              />
            </View>
            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.flex1]}>
                <ThemedText style={styles.label}>{FR.expiryDate}</ThemedText>
                <TextInput
                  style={styles.input}
                  placeholder={FR.enterExpiryDate}
                  value={formData.expiryDate}
                  onChangeText={(value) => setFormData({ ...formData, expiryDate: value })}
                  maxLength={5}
                />
              </View>
              <View style={[styles.inputGroup, styles.flex1]}>
                <ThemedText style={styles.label}>CVV</ThemedText>
                <TextInput
                  style={styles.input}
                  placeholder="***"
                  value={formData.cvv}
                  onChangeText={(value) => setFormData({ ...formData, cvv: value })}
                  keyboardType="number-pad"
                  maxLength={3}
                  secureTextEntry
                />
              </View>
            </View>
          </>
        ) : (
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>{FR.paymentPhone}</ThemedText>
            <TextInput
              style={styles.input}
              placeholder={FR.enterPhoneNumber}
              value={formData.phoneNumber}
              onChangeText={(value) => setFormData({ ...formData, phoneNumber: value })}
              keyboardType="phone-pad"
            />
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <ThemedButton
          onPress={handleCancel}
          variant="ghost"
          style={styles.cancelButton}
        >
          {FR.cancel}
        </ThemedButton>
        <ThemedButton
          onPress={handleSubmit}
          disabled={isLoading}
          style={styles.submitButton}
        >
          {isLoading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            `${FR.pay} ${amount} ${FR.currency}`
          )}
        </ThemedButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formContainer: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    color: Colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: Colors.text,
    backgroundColor: Colors.background,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  flex1: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.gray + '20',
  },
  cancelButton: {
    flex: 1,
    marginRight: 8,
  },
  submitButton: {
    flex: 2,
  },
});
