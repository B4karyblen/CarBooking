import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  Modal,
  Platform,
} from 'react-native';
import { COLORS } from '@/constants/theme';
import { IconSymbol } from './IconSymbol';
import { TRANSPORT_COMPANIES } from '@/constants/locations';

export interface Company {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

interface CompanyPickerProps {
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
}

export function CompanyPicker({
  value,
  onValueChange,
  label = 'Compagnie de transport',
  disabled = false,
}: CompanyPickerProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const companies = TRANSPORT_COMPANIES;
  const selectedCompany = companies.find(c => c.id === value);

  const handleSelect = (company: Company) => {
    onValueChange(company.id);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <Pressable
        style={[styles.picker, disabled && styles.disabled]}
        onPress={() => !disabled && setModalVisible(true)}
        disabled={disabled}
      >
        {selectedCompany ? (
          <View style={styles.selectedCompany}>
            <Image
              source={{ uri: selectedCompany.logo }}
              style={styles.companyLogo}
            />
            <View style={styles.companyTextContainer}>
              <Text style={styles.companyName}>{selectedCompany.name}</Text>
              <Text style={styles.companySubtitle}>{selectedCompany.shortName}</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.placeholder}>Sélectionner une compagnie</Text>
        )}
        <IconSymbol 
          name="chevron.down" 
          size={20} 
          color={COLORS.textSecondary} 
        />
      </Pressable>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable 
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHandle} />
              
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Choisir une compagnie</Text>
                <Pressable
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <IconSymbol name="xmark" size={24} color={COLORS.text} />
                </Pressable>
              </View>

              <ScrollView 
                style={styles.companiesList}
                showsVerticalScrollIndicator={false}
              >
                {companies.map((company) => (
                  <Pressable
                    key={company.id}
                    style={[
                      styles.companyItem,
                      value === company.id && styles.selectedItem
                    ]}
                    onPress={() => handleSelect(company)}
                  >
                    <Image
                      source={{ uri: company.logo }}
                      style={styles.companyLogo}
                    />
                    <View style={styles.companyInfo}>
                      <Text style={styles.companyItemName}>{company.name}</Text>
                      <Text style={styles.companyItemShortName}>{company.shortName}</Text>
                    </View>
                    {value === company.id && (
                      <View style={styles.checkmarkContainer}>
                        <IconSymbol
                          name="checkmark"
                          size={20}
                          color={COLORS.surface}
                        />
                      </View>
                    )}
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  disabled: {
    opacity: 0.5,
  },
  selectedCompany: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  companyTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  placeholder: {
    fontSize: 16,
    color: COLORS.textSecondary,
    flex: 1,
  },
  companyLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  companyName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  companySubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalContent: {
    paddingTop: 8,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
  },
  closeButton: {
    padding: 8,
    marginRight: -8,
  },
  companiesList: {
    padding: 16,
  },
  companyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedItem: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  companyInfo: {
    flex: 1,
    marginRight: 12,
  },
  companyItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  companyItemShortName: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  checkmarkContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
