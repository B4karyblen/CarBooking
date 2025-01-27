import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PaymentResult, PaymentDetails, PaymentProvider } from '@/types/payment';

// Simulate successful payment 80% of the time
const SIMULATION_SUCCESS_RATE = 0.8;

const validatePhoneNumber = (phoneNumber: string): boolean => {
  // Basic validation for Mali phone numbers
  const phoneRegex = /^(7[0-9]|6[0-9]|2[0-9])[0-9]{7}$/;
  return phoneRegex.test(phoneNumber.replace(/\s/g, ''));
};

const generateTransactionId = () => {
  return 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

export const initializeMobilePayment = async (
  provider: PaymentProvider,
  amount: number,
  phoneNumber: string
): Promise<PaymentResult> => {
  try {
    if (!validatePhoneNumber(phoneNumber)) {
      return {
        success: false,
        error: 'Numéro de téléphone invalide',
        status: 'failed'
      };
    }

    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate success/failure
    const isSuccess = Math.random() < SIMULATION_SUCCESS_RATE;
    
    if (isSuccess) {
      const transactionId = generateTransactionId();
      return {
        success: true,
        transactionId,
        provider,
        amount,
        status: 'completed',
        timestamp: new Date().toISOString()
      };
    } else {
      return {
        success: false,
        error: 'La transaction a échoué. Veuillez réessayer.',
        status: 'failed',
        timestamp: new Date().toISOString()
      };
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Une erreur est survenue',
      status: 'failed',
      timestamp: new Date().toISOString()
    };
  }
};

export const checkPaymentStatus = async (transactionId: string): Promise<PaymentResult> => {
  // Simulate checking payment status
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const isCompleted = Math.random() < 0.9; // 90% chance of completion
  
  return {
    success: isCompleted,
    transactionId,
    status: isCompleted ? 'completed' : 'pending',
    timestamp: new Date().toISOString()
  };
};

export const processPayment = async (
  provider: PaymentProvider,
  amount: number,
  phoneNumber: string
): Promise<PaymentResult> => {
  // Initialize payment
  const initResult = await initializeMobilePayment(provider, amount, phoneNumber);
  
  if (!initResult.success || !initResult.transactionId) {
    return initResult;
  }

  // Check status a few times
  let attempts = 0;
  while (attempts < 3) {
    const statusResult = await checkPaymentStatus(initResult.transactionId);
    if (statusResult.status === 'completed') {
      return {
        ...statusResult,
        provider,
        amount
      };
    }
    attempts++;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return {
    success: false,
    error: 'Le paiement a expiré. Veuillez réessayer.',
    status: 'failed',
    timestamp: new Date().toISOString()
  };
};
