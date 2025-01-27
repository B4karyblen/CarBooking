import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '../ThemedText';
import { COLORS } from '@/constants/theme';
import { TYPOGRAPHY } from '@/utils/theme';
import { PaymentProvider } from '@/types/payment';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';

interface PaymentMethodCardProps {
  provider: PaymentProvider;
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

const PROVIDER_ICONS: Record<PaymentProvider, keyof typeof Ionicons.glyphMap> = {
  orange: 'phone-portrait-outline',
  wave: 'wallet-outline',
  moov: 'cash-outline',
  card: 'card-outline',
};

const PROVIDER_NAMES: Record<PaymentProvider, string> = {
  orange: 'Orange Money',
  wave: 'Wave',
  moov: 'Moov Money',
  card: 'Carte bancaire',
};

export const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({
  provider,
  selected,
  onSelect,
  disabled = false,
}) => {
  const handlePress = () => {
    if (!disabled) {
      Haptics.selectionAsync();
      onSelect();
    }
  };

  return (
    <Pressable
      style={[styles.container, selected && styles.selected, disabled && styles.disabled]}
      onPress={handlePress}
      disabled={disabled}
    >
      <BlurView intensity={10} style={styles.blur}>
        <View style={styles.content}>
          <Ionicons
            name={PROVIDER_ICONS[provider]}
            size={24}
            color={selected ? COLORS.primary : COLORS.text}
          />
          <ThemedText style={[styles.text, selected && styles.selectedText]}>
            {PROVIDER_NAMES[provider]}
          </ThemedText>
          {selected && (
            <View style={styles.checkmark}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
            </View>
          )}
        </View>
      </BlurView>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selected: {
    borderColor: COLORS.primary,
  },
  disabled: {
    opacity: 0.5,
  },
  blur: {
    overflow: 'hidden',
    borderRadius: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  text: {
    ...TYPOGRAPHY.body1,
    marginLeft: 12,
    flex: 1,
  },
  selectedText: {
    color: COLORS.primary,
  },
  checkmark: {
    marginLeft: 8,
  },
});
