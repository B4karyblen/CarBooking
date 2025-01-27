import { Platform } from 'react-native';

export type PaymentMethod = 'orange_money' | 'moov_money' | 'wave';

export interface PaymentDetails {
  method: PaymentMethod;
  amount: number;
  phoneNumber: string;
  currency: string;
  description: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  error?: string;
  timestamp?: string;
}

// Simulate payment processing delay
const simulatePaymentDelay = () => new Promise(resolve => setTimeout(resolve, 2000));

// Mock payment validation
const validatePayment = (details: PaymentDetails): boolean => {
  const { phoneNumber, amount } = details;
  
  // Basic validation
  if (!phoneNumber.match(/^(7[0-9]|6[0-9])\d{7}$/)) {
    throw new Error('Invalid phone number format. Must be a valid Mali mobile number.');
  }
  
  if (amount <= 0) {
    throw new Error('Invalid payment amount');
  }

  return true;
};

// Simulate payment processing
export const processPayment = async (details: PaymentDetails): Promise<PaymentResult> => {
  try {
    // Validate payment details
    validatePayment(details);

    // Simulate API call delay
    await simulatePaymentDelay();

    // Simulate success rate (90% success)
    const isSuccess = Math.random() < 0.9;

    if (isSuccess) {
      return {
        success: true,
        transactionId: Math.random().toString(36).substring(2, 15).toUpperCase(),
        timestamp: new Date().toISOString(),
      };
    } else {
      throw new Error('Payment failed. Please try again.');
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
};

// Get available payment methods based on platform
export const getAvailablePaymentMethods = (): PaymentMethod[] => {
  // In a real app, this would check device capabilities and user location
  return ['orange_money', 'moov_money', 'wave'];
};

// Get payment method details
export const getPaymentMethodDetails = (method: PaymentMethod) => {
  const details = {
    orange_money: {
      name: 'Orange Money',
      icon: 'orange-money-icon',
      processingFee: 100, // CFA
      minAmount: 500, // CFA
      maxAmount: 1000000, // CFA
    },
    moov_money: {
      name: 'Moov Money',
      icon: 'moov-money-icon',
      processingFee: 100, // CFA
      minAmount: 500, // CFA
      maxAmount: 1000000, // CFA
    },
    wave: {
      name: 'Wave',
      icon: 'wave-icon',
      processingFee: 0, // CFA
      minAmount: 500, // CFA
      maxAmount: 1000000, // CFA
    },
  };

  return details[method];
};
