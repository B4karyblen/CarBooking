export interface NotificationDetails {
  type: 'email' | 'sms';
  to: string;
  templateId: string;
  data: Record<string, any>;
}

export interface NotificationResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

// Template IDs for different notification types
export const NOTIFICATION_TEMPLATES = {
  BOOKING_CONFIRMATION: 'booking_confirmation',
  PAYMENT_CONFIRMATION: 'payment_confirmation',
  BOOKING_REMINDER: 'booking_reminder',
  TICKET_ISSUED: 'ticket_issued',
};

// Simulate notification delay
const simulateNotificationDelay = () => new Promise(resolve => setTimeout(resolve, 1000));

// Mock email validation
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Mock phone number validation for Mali
const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^(7[0-9]|6[0-9])\d{7}$/;
  return phoneRegex.test(phone);
};

// Send notification (email or SMS)
export const sendNotification = async (details: NotificationDetails): Promise<NotificationResult> => {
  try {
    const { type, to, templateId, data } = details;

    // Validate recipient
    if (type === 'email' && !validateEmail(to)) {
      throw new Error('Invalid email address');
    } else if (type === 'sms' && !validatePhoneNumber(to)) {
      throw new Error('Invalid phone number');
    }

    // Simulate API call delay
    await simulateNotificationDelay();

    // Simulate success rate (95% success)
    const isSuccess = Math.random() < 0.95;

    if (isSuccess) {
      return {
        success: true,
        messageId: Math.random().toString(36).substring(2, 15).toUpperCase(),
      };
    } else {
      throw new Error(`Failed to send ${type}`);
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
};

// Generate notification content based on template and data
export const generateNotificationContent = (templateId: string, data: Record<string, any>) => {
  const templates = {
    [NOTIFICATION_TEMPLATES.BOOKING_CONFIRMATION]: {
      subject: 'Confirmation de Réservation - CarBooking',
      message: `Cher/Chère ${data.passengerName},

Merci d'avoir choisi CarBooking ! Voici les détails de votre réservation :

Référence de réservation : ${data.bookingId}
Trajet : ${data.origin} à ${data.destination}
Date : ${data.date}
Heure : ${data.time}
Siège(s) : ${data.seats}
Montant total : ${data.amount} CFA

Votre billet électronique vous sera envoyé prochainement.

Bon voyage !
L'équipe CarBooking`,
    },
    [NOTIFICATION_TEMPLATES.PAYMENT_CONFIRMATION]: {
      subject: 'Confirmation de Paiement - CarBooking',
      message: `Cher/Chère ${data.passengerName},

Votre paiement de ${data.amount} CFA a été traité avec succès.

ID de transaction : ${data.transactionId}
Mode de paiement : ${data.paymentMethod}
Date : ${data.date}

Merci d'avoir choisi CarBooking !`,
    },
    [NOTIFICATION_TEMPLATES.BOOKING_REMINDER]: {
      subject: 'Rappel de Voyage - CarBooking',
      message: `Cher/Chère ${data.passengerName},

Ceci est un rappel pour votre prochain voyage :

Trajet : ${data.origin} à ${data.destination}
Date : ${data.date}
Heure : ${data.time}
Référence de réservation : ${data.bookingId}

Bon voyage !
L'équipe CarBooking`,
    },
    [NOTIFICATION_TEMPLATES.TICKET_ISSUED]: {
      subject: 'Votre Billet Électronique - CarBooking',
      message: `Cher/Chère ${data.passengerName},

Votre billet électronique a été émis pour votre prochain voyage :

Numéro de billet : ${data.ticketNumber}
Trajet : ${data.origin} à ${data.destination}
Date : ${data.date}
Heure : ${data.time}
Siège(s) : ${data.seats}

Veuillez présenter ce billet lors de l'embarquement.

Bon voyage !
L'équipe CarBooking`,
    },
  };

  return templates[templateId] || {
    subject: 'CarBooking Notification',
    message: 'No template found for this notification type.',
  };
};
