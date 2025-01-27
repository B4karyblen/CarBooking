import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Colors } from '../constants/Colors';
import { IconSymbol } from './ui/IconSymbol';
import { FR } from '../constants/translations';

const { width } = Dimensions.get('window');
const isSmallDevice = width < 375;

type PassengerFormProps = {
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
  }) => Promise<void>;
  totalPrice: number;
  selectedSeats: string[];
};

export function PassengerForm({ onSubmit, totalPrice, selectedSeats }: PassengerFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!name) newErrors.name = FR.requiredField;
    if (!email) newErrors.email = FR.requiredField;
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = FR.emailFormatError;
    if (!phone) newErrors.phone = FR.requiredField;
    else if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) newErrors.phone = FR.invalidPassengerPhone;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      await onSubmit({ name, email, phone });
    } catch (error) {
      console.error(error);
      // Handle error appropriately
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.form}>
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>{FR.bookingSummary}</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{FR.selectedSeats}:</Text>
              <Text style={styles.summaryValue} numberOfLines={1} ellipsizeMode="tail">
                {selectedSeats.join(', ')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{FR.totalPrice}:</Text>
              <Text style={styles.summaryValue}>{totalPrice.toLocaleString()} CFA</Text>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>{FR.passengerName}</Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              value={name}
              onChangeText={setName}
              placeholder={FR.enterName}
              placeholderTextColor={Colors.gray}
              returnKeyType="next"
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>{FR.passengerEmail}</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              value={email}
              onChangeText={setEmail}
              placeholder={FR.enterEmail}
              placeholderTextColor={Colors.gray}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
            />
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>{FR.passengerPhone}</Text>
            <TextInput
              style={[styles.input, errors.phone && styles.inputError]}
              value={phone}
              onChangeText={setPhone}
              placeholder={FR.enterPhone}
              placeholderTextColor={Colors.gray}
              keyboardType="phone-pad"
              returnKeyType="done"
            />
            {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={Colors.white} />
              <Text style={styles.submitButtonText}>{FR.loading}</Text>
            </View>
          ) : (
            <>
              <Text style={styles.submitButtonText}>{FR.next}</Text>
              <IconSymbol name="chevron.right" size={20} color={Colors.white} />
            </>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: isSmallDevice ? 12 : 16,
    paddingBottom: 24,
  },
  form: {
    flex: 1,
    gap: 20,
  },
  summary: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: Colors.text,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: isSmallDevice ? 14 : 16,
    color: Colors.gray,
    flex: 1,
  },
  summaryValue: {
    fontSize: isSmallDevice ? 14 : 16,
    color: Colors.text,
    fontWeight: '500',
    flex: 2,
    textAlign: 'right',
  },
  inputContainer: {
    gap: 4,
  },
  label: {
    fontSize: isSmallDevice ? 14 : 16,
    color: Colors.text,
    marginBottom: 4,
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: isSmallDevice ? 12 : 16,
    fontSize: isSmallDevice ? 14 : 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputError: {
    borderColor: Colors.error,
  },
  errorText: {
    color: Colors.error,
    fontSize: isSmallDevice ? 12 : 14,
    marginTop: 4,
  },
  footer: {
    padding: 16,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    padding: isSmallDevice ? 12 : 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: isSmallDevice ? 14 : 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
