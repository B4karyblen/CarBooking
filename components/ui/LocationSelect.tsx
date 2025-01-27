import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  Dimensions,
  Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { FR } from '@/constants/translations';

const CITIES = [
  'Bamako',
  'Kayes',
  'Koulikoro',
  'Sikasso',
  'Ségou',
  'Mopti',
  'Tombouctou',
  'Gao',
  'Kidal',
  'Ménaka',
  'Taoudéni',
  'Koutiala',
  'San',
  'Bougouni',
  'Kati',
];

interface LocationSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  label?: string;
}

export function LocationSelect({
  value,
  onValueChange,
  placeholder,
  label,
}: LocationSelectProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredCities, setFilteredCities] = useState(CITIES);

  useEffect(() => {
    if (modalVisible) {
      setSearchText(value);
      setFilteredCities(
        CITIES.filter((city) =>
          city.toLowerCase().includes(value.toLowerCase())
        )
      );
    }
  }, [modalVisible, value]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    setFilteredCities(
      CITIES.filter((city) =>
        city.toLowerCase().includes(text.toLowerCase())
      )
    );
  };

  const handleSelect = (city: string) => {
    onValueChange(city);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity
        style={styles.inputContainer}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="location" size={24} color={Colors.primary} />
        <Text
          style={[
            styles.input,
            !value && { color: Colors.gray },
          ]}
        >
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color={Colors.gray} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <BlurView intensity={90} style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="arrow-back" size={24} color={Colors.primary} />
              </TouchableOpacity>
              <TextInput
                style={styles.searchInput}
                value={searchText}
                onChangeText={handleSearch}
                placeholder={FR.searchCity}
                placeholderTextColor={Colors.gray}
                autoFocus
              />
            </View>

            <FlatList
              data={filteredCities}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.cityItem}
                  onPress={() => handleSelect(item)}
                >
                  <Ionicons
                    name="location-outline"
                    size={20}
                    color={Colors.primary}
                  />
                  <Text style={styles.cityText}>{item}</Text>
                </TouchableOpacity>
              )}
              style={styles.cityList}
            />
          </BlurView>
        </View>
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
    color: Colors.gray,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    marginLeft: 12,
    marginRight: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Platform.select({
      ios: 'transparent',
      default: 'rgba(0, 0, 0, 0.5)',
    }),
  },
  modalContent: {
    flex: 1,
    marginTop: Platform.OS === 'ios' ? 50 : 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.light.background,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  cityList: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  cityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cityText: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 12,
  },
});
