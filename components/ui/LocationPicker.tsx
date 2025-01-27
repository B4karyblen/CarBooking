import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Platform,
  processColor,
  ColorValue,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  useSharedValue,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/theme';
import { Text } from './Text';
import { Card } from './Card';
import { SearchBar } from './SearchBar';
import { Button } from './Button';
import { useLocationSuggestions, LocationSuggestion } from '@/hooks/useLocationSuggestions';
import { useSafeHaptics } from '@/utils/haptics';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

interface LocationPickerProps {
  value: string;
  onValueChange: (location: string) => void;
  label: string;
  excludeLocation?: string;
  disabled?: boolean;
  isLoading?: boolean;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export function LocationPicker({
  value,
  onValueChange,
  label,
  excludeLocation,
  disabled = false,
  isLoading = false,
}: LocationPickerProps) {
  const haptics = useSafeHaptics();
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const modalAnimation = useSharedValue(0);

  const primaryColor = useThemeColor('primary', { variant: 'main' });
  const backgroundColor = useThemeColor('background', { variant: 'primary' });
  const textColor = useThemeColor('text', { variant: 'primary' });
  const secondaryTextColor = useThemeColor('text', { variant: 'secondary' });
  const disabledTextColor = useThemeColor('text', { variant: 'disabled' });
  
  const primaryColorString = useMemo(() => toColorString(primaryColor), [primaryColor]);
  const textColorString = useMemo(() => toColorString(textColor), [textColor]);
  const secondaryTextColorString = useMemo(() => toColorString(secondaryTextColor), [secondaryTextColor]);
  const disabledTextColorString = useMemo(() => toColorString(disabledTextColor), [disabledTextColor]);

  const {
    recentLocations,
    suggestions,
    loading,
    saveToRecent,
    getSuggestions,
  } = useLocationSuggestions(excludeLocation);

  const showModal = () => {
    if (disabled || isLoading) return;
    setModalVisible(true);
    modalAnimation.value = withSpring(1, theme.animations.spring);
    haptics.impact('light');
  };

  const hideModal = () => {
    modalAnimation.value = withSpring(0, theme.animations.spring);
    setTimeout(() => setModalVisible(false), 300);
    haptics.impact('light');
  };

  const handleLocationSelect = (location: LocationSuggestion) => {
    onValueChange(location.name);
    saveToRecent(location).then(() => {
      hideModal();
      haptics.selection();
    });
  };

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    getSuggestions(query);
    if (query.length > 0) {
      haptics.impact('light');
    }
  }, [getSuggestions]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: interpolate(modalAnimation.value, [0, 1], [0, 0.5]),
  }));

  const modalStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          modalAnimation.value,
          [0, 1],
          [SCREEN_HEIGHT, 0]
        ),
      },
    ],
  }));

  const renderLocation = useCallback(({ item }: { item: LocationSuggestion }) => (
    <TouchableOpacity
      style={styles.locationItem}
      onPress={() => handleLocationSelect(item)}
      disabled={item.name === excludeLocation}
    >
      <View style={styles.locationIcon}>
        {item.type === 'recent' ? (
          <Ionicons name="time-outline" size={24} color={secondaryTextColorString} />
        ) : item.type === 'popular' ? (
          <Ionicons name="star-outline" size={24} color={secondaryTextColorString} />
        ) : (
          <Ionicons name="location-outline" size={24} color={secondaryTextColorString} />
        )}
      </View>
      <View style={styles.locationInfo}>
        <Text 
          variant="body" 
          color={textColorString}
        >
          {item.name}
        </Text>
        {item.subtitle && (
          <Text 
            variant="caption" 
            color={secondaryTextColorString}
          >
            {item.subtitle}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  ), [excludeLocation, secondaryTextColorString, textColorString]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={showModal}
        disabled={disabled || isLoading}
        style={[styles.input, disabled && styles.disabled]}
      >
        <BlurView intensity={20} tint="dark" style={styles.inputContent}>
          <Ionicons
            name="location-outline"
            size={20}
            color={secondaryTextColorString}
            style={styles.icon}
          />
          <View style={styles.textContainer}>
            <Text
              variant="caption"
              color={secondaryTextColorString}
              style={styles.label}
            >
              {label}
            </Text>
            <Text
              variant="body"
              color={disabled ? disabledTextColorString : textColorString}
            >
              {value || 'Select location'}
            </Text>
          </View>
          {isLoading ? (
            <ActivityIndicator color={primaryColor} />
          ) : (
            <Ionicons
              name="chevron-down"
              size={20}
              color={secondaryTextColorString}
            />
          )}
        </BlurView>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        statusBarTranslucent
      >
        <View style={styles.modalContainer}>
          <Animated.View style={[styles.overlay, overlayStyle]} />
          <Animated.View style={[styles.modalContent, modalStyle]}>
            <Card variant="glass" style={styles.card}>
              <View style={styles.header}>
                <Text variant="h3">{label}</Text>
                <TouchableOpacity onPress={hideModal}>
                  <Ionicons
                    name="close"
                    size={24}
                    color={textColorString}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.searchContainer}>
                <SearchBar
                  placeholder="Search locations..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  isLoading={loading}
                  glassmorphism
                />
              </View>

              {loading ? (
                <ActivityIndicator
                  color={primaryColor}
                  style={styles.loader}
                />
              ) : (
                <FlatList
                  data={[
                    ...(searchQuery ? [] : recentLocations),
                    ...suggestions,
                  ]}
                  renderItem={renderLocation}
                  keyExtractor={item => item.id}
                  style={styles.list}
                  contentContainerStyle={styles.listContent}
                  showsVerticalScrollIndicator={false}
                  ListHeaderComponent={
                    !searchQuery && recentLocations.length > 0 ? (
                      <Text
                        variant="caption"
                        color={secondaryTextColorString}
                        style={styles.sectionTitle}
                      >
                        Recent Locations
                      </Text>
                    ) : null
                  }
                  ListEmptyComponent={
                    <View style={styles.emptyState}>
                      <Ionicons
                        name="location-outline"
                        size={48}
                        color={secondaryTextColorString}
                      />
                      <Text
                        variant="body"
                        color={secondaryTextColorString}
                        style={styles.emptyText}
                      >
                        No locations found
                      </Text>
                    </View>
                  }
                />
              )}
            </Card>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  input: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    backgroundColor: theme.colors.background.primary,
    paddingHorizontal: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  locationInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    marginBottom: theme.spacing.xs,
  },
  icon: {
    marginRight: theme.spacing.sm,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: theme.colors.background.primary,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: SCREEN_HEIGHT * 0.8,
    paddingTop: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  searchContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: 12,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.background.secondary,
  },
  locationText: {
    flex: 1,
    marginLeft: theme.spacing.sm,
  },
  blurView: {
    ...StyleSheet.absoluteFillObject,
  },
  disabled: {
    opacity: 0.5,
  },
  inputContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background.glass,
  },
  textContainer: {
    flex: 1,
  },
  sectionTitle: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    marginLeft: theme.spacing.md,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    marginBottom: theme.spacing.lg,
  },
  card: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
});
