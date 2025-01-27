export type PaymentProvider = 'orange' | 'wave' | 'moov' | 'card';

/**
 * Interface for payment form data.
 */
export interface PaymentFormData {
  /**
   * The payment provider.
   */
  provider: PaymentProvider;
  /**
   * The phone number (optional).
   */
  phoneNumber?: string;
  /**
   * The card number (optional).
   */
  cardNumber?: string;
  /**
   * The expiry date (optional).
   */
  expiryDate?: string;
  /**
   * The CVV (optional).
   */
  cvv?: string;
  /**
   * The name (optional).
   */
  name?: string;
  /**
   * Whether to save the payment method (optional).
   */
  savePaymentMethod?: boolean;
}

/**
 * Interface for payment details.
 */
export interface PaymentDetails {
  /**
   * The payment provider.
   */
  provider: PaymentProvider;
  /**
   * The amount.
   */
  amount: number;
  /**
   * The phone number.
   */
  phoneNumber: string;
  /**
   * The currency.
   */
  currency: string;
  /**
   * The country.
   */
  country: string;
  /**
   * The card number (optional).
   */
  cardNumber?: string;
  /**
   * The expiry date (optional).
   */
  expiryDate?: string;
}

/**
 * Interface for payment result.
 */
export interface PaymentResult {
  /**
   * Whether the payment was successful.
   */
  success: boolean;
  /**
   * The transaction ID (optional).
   */
  transactionId?: string;
  /**
   * The payment provider (optional).
   */
  provider?: PaymentProvider;
  /**
   * The amount (optional).
   */
  amount?: number;
  /**
   * The error message (optional).
   */
  error?: string;
  /**
   * The payment status (optional).
   */
  status?: PaymentStatus;
  /**
   * The timestamp (optional).
   */
  timestamp?: string;
}

/**
 * Type for payment method.
 */
export type PaymentMethod = {
  /**
   * The payment provider ID.
   */
  id: PaymentProvider;
  /**
   * The payment method name.
   */
  name: string;
  /**
   * The payment method icon.
   */
  icon: string;
  /**
   * Whether the payment method requires a card (optional).
   */
  requiresCard?: boolean;
  /**
   * Whether the payment method requires a phone number (optional).
   */
  requiresPhone?: boolean;
  /**
   * The payment method description (optional).
   */
  description?: string;
  /**
   * The minimum amount (optional).
   */
  minAmount?: number;
  /**
   * The maximum amount (optional).
   */
  maxAmount?: number;
  /**
   * The fees (optional).
   */
  fees?: number;
  /**
   * The currency (optional).
   */
  currency?: string;
};

/**
 * Type for payment status.
 */
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed';
