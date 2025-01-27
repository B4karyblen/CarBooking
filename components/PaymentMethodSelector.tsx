import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
import * as Haptics from 'expo-haptics';
import { PaymentMethod } from './MobilePaymentForm';

export const PAYMENT_METHODS = [
  {
    id: 'orange_money' as PaymentMethod,
    name: 'Orange Money',
    icon: 'cellphone',
    color: '#FF6B00'
  },
  {
    id: 'wave' as PaymentMethod,
    name: 'Wave',
    icon: 'wave',
    color: '#30C9D5'
  },
  {
    id: 'moov_money' as PaymentMethod,
    name: 'Moov Money',
    icon: 'cash',
    color: '#2ECC71'
  }
];

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod | null;
  onSelectMethod: (method: PaymentMethod) => void;
}

export function PaymentMethodSelector({ selectedMethod, onSelectMethod }: PaymentMethodSelectorProps) {
  const handleMethodSelect = (methodId: PaymentMethod) => {
    Haptics.selectionAsync();
    onSelectMethod(methodId);
  };

  return (
    <View style={styles.container}>
      {PAYMENT_METHODS.map(method => (
        <TouchableOpacity
          key={method.id}
          style={[
            styles.method,
            selectedMethod === method.id && styles.selectedMethod
          ]}
          onPress={() => handleMethodSelect(method.id)}
        >
          <View style={[styles.iconContainer, { backgroundColor: method.color }]}>
            <MaterialCommunityIcons
              name={method.icon as any}
              size={24}
              color="white"
            />
          </View>
          <ThemedText style={styles.methodName}>{method.name}</ThemedText>
          {selectedMethod === method.id && (
            <MaterialCommunityIcons
              name="check-circle"
              size={24}
              color={COLORS.primary}
            />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    marginBottom: 32,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMethod: {
    borderColor: COLORS.primary,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  methodName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
});
