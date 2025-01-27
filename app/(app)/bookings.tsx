import { View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import ThemedView  from '@/components/ThemedView';
import { FR } from '@/constants/translations';

export default function BookingsScreen() {
  return (
    <ThemedView style={{ flex: 1, padding: 16 }}>
      <View style={{ paddingTop: 60 }}>
        <ThemedText style={{ fontSize: 24, fontWeight: 'bold' }}>
          {FR.myBookings}
        </ThemedText>
      </View>
    </ThemedView>
  );
}
