import React from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  ListRenderItemInfo,
} from 'react-native';
import { COLORS } from '@/constants/theme';
import { SPACING } from '@/utils/theme';
import ThemedView from './ThemedView';
import { ThemedText } from './ui/ThemedText';
import { MobileTripCard } from './MobileTripCard';
import type { Trip } from '@/types/trip';

interface TripListProps {
  trips: Trip[];
  isLoading?: boolean;
  onRefresh?: () => void;
  onTripSelect?: (trip: Trip) => void;
  ListEmptyComponent?: React.ReactElement;
}

export const TripList: React.FC<TripListProps> = ({
  trips,
  isLoading = false,
  onRefresh,
  onTripSelect,
  ListEmptyComponent,
}) => {
  const renderItem = ({ item, index }: ListRenderItemInfo<Trip>) => (
    <MobileTripCard
      trip={item}
      index={index}
      onPress={onTripSelect}
    />
  );

  const renderEmpty = () => {
    if (ListEmptyComponent) return ListEmptyComponent;
    
    return (
      <ThemedView style={styles.emptyContainer}>
        <ThemedText variant="h3" centered>
          Aucun voyage trouvé
        </ThemedText>
        <ThemedText
          variant="body2"
          color={COLORS.gray[500]}
          centered
          style={styles.emptyText}
        >
          Essayez de modifier vos critères de recherche
        </ThemedText>
      </ThemedView>
    );
  };

  return (
    <FlatList
      data={trips}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={renderEmpty}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={isLoading}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        ) : undefined
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingVertical: SPACING.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  emptyText: {
    marginTop: SPACING.sm,
  },
});
